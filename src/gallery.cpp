// The gallery (D-60): the folder's images as thumbnails in a bar at the bottom. The one under the
// pointer enlarges (the zoom), a click shows that image (the window's navigation), the wheel
// scrolls. Thumbnails are decoded on their own threads, colour-managed to sRGB like the clipboard,
// and drawn into one texture the renderer composites at SDR white, like the information panels.
// A class of its own since D-102 (it was part of ViewerWindow).
#include "gallery.h"

#include "viewer.h" // kComponentSpacing, kPanelRadius

#include <QFileInfo>
#include <QPainter>

#include <algorithm>
#include <cmath>
#include <optional>

namespace {
constexpr double kBorder = 8.0;       // between thumbnails and around them
constexpr double kSideFree = 128.0;   // left free on each side of the window
constexpr double kTileMargin = 3.0;   // the tiles reach this far around a thumbnail
constexpr int kPrefetch = 1;          // thumbnails decoded ahead: this many rows' worth either side
} // namespace

Gallery::Gallery(const Settings &settings, const QStringList &files, Decode decode, QObject *parent)
    : QObject(parent), m_settings(settings), m_files(files), m_decode(std::move(decode))
{
    // The gallery's thumbnails never hold up the image shown: at a lower priority than its decode, and
    // within one memory limit with it (DecodeMemory).
    m_pool.setMaxThreadCount(std::clamp(QThread::idealThreadCount(), 2, 4));
    m_pool.setThreadPriority(QThread::LowPriority);
}

Gallery::~Gallery()
{
    stop();
}

void Gallery::stop()
{
    m_cancel.store(true, std::memory_order_relaxed);
    m_queue.clear();
    m_pool.clear();
    m_pool.waitForDone();
}

bool Gallery::wanted() const
{
    return m_settings.showGallery && !m_files.isEmpty();
}

double Gallery::thumbnailSide() const
{
    return m_settings.galleryThumbnailSize; // square
}

int Gallery::zoom() const
{
    return m_settings.galleryZoom ? m_settings.galleryEnlargement : 0;
}

double Gallery::reachAbove() const
{
    // The thumbnail under the pointer grows by the zoom upward from its square's bottom, which stays
    // where it was (Above, the owner, D-159), or about the bar's middle line (Center); its tile, and
    // the bar's background behind it, reach this far above the bar.
    const double grows = m_settings.galleryZoomPosition == GalleryZoomPosition::Above ? zoom() : zoom() / 2.0;
    return std::max(0.0, grows + kTileMargin - kBorder);
}

double Gallery::reachBelow() const
{
    // Below the bar only where it grows about the bar's middle line (Center): as far as above.
    return m_settings.galleryZoomPosition == GalleryZoomPosition::Above ? 0.0 : reachAbove();
}

int Gallery::capacity(double windowWidth) const
{
    // n thumbnails of side t take n·t + (n + 1)·8 px, the zoom widens the row by its own size, and 128 px
    // stay free on either side.
    const double room = windowWidth - 2 * kSideFree - kBorder - zoom();
    return std::max(1, int(std::floor(room / (thumbnailSide() + kBorder))));
}

double Gallery::bottomMargin() const
{
    // From the window's bottom to the bar: kComponentSpacing, or more when the zoom's enlarged tile
    // reaches further below the bar (Center); it then touches the bottom, the spacing's one exception
    // (D-61, the owner, D-151). The bar stays there whether a thumbnail is enlarged or not (the owner,
    // D-154: never rising and coming down with the pointer). Growing upward (Above, the default), the
    // tile never reaches below the bar: kComponentSpacing (the owner, D-159).
    return std::max(kComponentSpacing, reachBelow());
}

double Gallery::reserve() const
{
    // The bar and its margin below: the information panel, the color picker and the notices stay
    // kComponentSpacing above the bar, the zoom on or off; the thumbnail the zoom enlarges reaches
    // over them, the gallery's layer drawn above theirs (the owner, D-157).
    return m_size.isEmpty() ? 0.0 : bottomMargin() + thumbnailSide() + 2 * kBorder;
}

int Gallery::fileAt(int slot) const
{
    // Navigation's loop makes the gallery a ring: after the last image, the first again.
    const int count = int(m_files.size());
    const int file = m_first + slot;
    if (m_settings.loop && count > 0)
        return (file % count + count) % count;
    return file >= 0 && file < count ? file : -1;
}

void Gallery::hide()
{
    m_queue.clear();
    if (m_size.isEmpty())
        return;
    m_size = QSize();
    m_key.clear(); // drawn again when it shows again
    m_slots.clear();
    m_columns.clear();
    m_hover = -1;
    Q_EMIT textureChanged(QImage());
}

void Gallery::update(const Scene &scene)
{
    m_scene = scene;
    if (!wanted()) {
        hide();
        return;
    }
    const int count = int(m_files.size());
    const double width = scene.window.width(), height = scene.window.height();
    // When not every image fits, an odd number: the current thumbnail then sits in the middle.
    const int capacity = this->capacity(width);
    const int shown = count <= capacity ? count : std::max(1, capacity % 2 ? capacity : capacity - 1);
    // The current image comes to the centre whenever it changes; the wheel moves away from it.
    // When the window holds more or fewer thumbnails, the middle one stays (both counts are odd);
    // but a row that held every image was not centred on the current one, which comes to the
    // centre then (it went out of sight when the window narrowed).
    if (!m_slots.isEmpty()) {
        if (int(m_slots.size()) >= count)
            m_first = std::max(0, scene.current) - shown / 2;
        else
            m_first += (int(m_slots.size()) - shown) / 2;
    }
    if (scene.current != m_centredOn) {
        m_centredOn = scene.current;
        m_first = std::max(0, scene.current) - shown / 2;
    }
    m_first = m_settings.loop && count > shown ? fileAt(0) : std::clamp(m_first, 0, count - shown);
    if (m_hover >= shown)
        m_hover = -1;

    // Thumbnails for what is shown first, then a row's worth either side. Asked again at every
    // change: what scrolled out of reach before its turn is never decoded (the pool's own queue
    // would decode it before what is shown now).
    QStringList wanted;
    for (int i = 0; i < shown; ++i)
        wanted << m_files.at(fileAt(i));
    for (int i = -kPrefetch * shown; i < (kPrefetch + 1) * shown; ++i)
        if (const int file = fileAt(i); file >= 0)
            wanted << m_files.at(file);
    const double dpr = scene.devicePixelRatio;
    m_queue.clear();
    for (const QString &path : std::as_const(wanted))
        if (lacks(path) && !m_pending.contains(path) && !m_queue.contains(path) && !scene.awaited.contains(path))
            m_queue << path;
    std::stable_partition(m_queue.begin(), m_queue.end(), [this](const QString &path) { return !m_huge.contains(path); });
    startThumbnails();

    const int zoom = this->zoom();
    const double above = reachAbove(), below = reachBelow(); // the enlarged tile's room about the bar
    const bool upward = m_settings.galleryZoomPosition == GalleryZoomPosition::Above;
    const double side = thumbnailSide();
    const double barHeight = side + 2 * kBorder;
    const QSizeF logical(shown * (side + kBorder) + kBorder + zoom, above + barHeight + below);

    QString key = QStringLiteral("%1|%2|%3|%4|%5|%6|%7|%8|")
                      .arg(m_first).arg(shown).arg(m_hover).arg(scene.current).arg(dpr)
                      .arg(m_settings.backgroundOpacity).arg(zoom).arg(side)
                  + m_settings.highlight.name(QColor::HexRgb) + QColor(scene.theme->panel).name(QColor::HexRgb)
                  + (upward ? QStringLiteral("|above|") : QStringLiteral("|center|"));
    for (int i = 0; i < shown; ++i) { // which file, and its thumbnail's sharpness, if it is there yet
        const QString &path = m_files.at(fileAt(i));
        const auto thumbnail = m_thumbnails.constFind(path);
        key += (thumbnail == m_thumbnails.cend() ? QStringLiteral("-") : QString::number(thumbnail->devicePixelRatio))
               + QLatin1Char(':') + QString::number(qHash(path), 36);
    }
    m_rect = QRectF(QPointF(std::round((width - logical.width()) / 2.0 * dpr),
                            std::round((height - bottomMargin() - barHeight - above) * dpr)),
                    logical * dpr);
    if (key == m_key)
        return;
    m_key = key;

    // The bar is as wide with a thumbnail enlarged as without one (the owner, D-154): without one,
    // the zoom's room is shared out evenly among the gaps between the thumbnails, the bar's two ends
    // kept at kBorder (the owner, D-155), each place on a whole device pixel; a lone thumbnail, with
    // no gap between, sits in the middle. With one enlarged, the gaps are kBorder again and the
    // thumbnail under the pointer is larger by the zoom, the others moving aside. The zoom off, both
    // are the same. Laid out in device pixels, the first thumbnail's left and the last's on the same
    // whole device pixels either way, the others moving aside from them: at a scale such as 125 %,
    // what the rounding leaves (under a pixel) goes into the gaps beside the enlarged thumbnail, and
    // the outer ends never move (the owner, D-157). Upward (Above, the default), the enlarged square's
    // bottom stays on the others', the image centred in it as always: one line for every image, wide
    // or tall (the owner, D-159).
    const double rowWidth = logical.width();
    const double end = shown > 1 ? kBorder : kBorder + zoom / 2.0;  // each end, without one enlarged
    const double gap = shown > 1 ? kBorder + double(zoom) / (shown - 1) : kBorder; // between two
    const double middle = above + barHeight / 2.0; // thumbnails grow evenly about it (Center)
    const double base = above + barHeight - kBorder; // or upward from it, their squares' bottom (Above, D-159)
    const double first = std::round(kBorder * dpr), last = std::round((rowWidth - kBorder - side) * dpr);
    const double step = (side + kBorder) * dpr, grown = zoom * dpr; // device pixels
    QList<QRectF> places;
    for (int i = 0; i < shown; ++i) {
        double left; // device pixels
        if (shown == 1)
            left = m_hover >= 0 ? kBorder * dpr : std::round(end * dpr);
        else if (m_hover < 0)
            left = first + std::round(i * (last - first) / (shown - 1));
        else if (i < m_hover)
            left = first + i * step;
        else if (i > m_hover)
            left = last - (shown - 1 - i) * step;
        else if (i == 0)
            left = first;
        else if (i == shown - 1)
            left = last - grown;
        else { // between its neighbours, the two gaps either side of it equal
            const double from = first + (i - 1) * step + side * dpr, to = last - (shown - 2 - i) * step;
            left = (from + to - side * dpr - grown) / 2.0;
        }
        const double size = side + (i == m_hover ? zoom : 0);
        places << QRectF(left / dpr, upward ? base - size : middle - size / 2.0, size, size);
    }
    const auto tileOf = [](const QRectF &place) {
        return place.adjusted(-kTileMargin, -kTileMargin, kTileMargin, kTileMargin);
    };

    QImage image(QSize(int(std::ceil(logical.width() * dpr)), int(std::ceil(logical.height() * dpr))),
                 QImage::Format_RGBA8888_Premultiplied);
    image.setDevicePixelRatio(dpr);
    image.fill(Qt::transparent);
    QPainter painter(&image);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setRenderHint(QPainter::SmoothPixmapTransform);
    // The background: the bar, and around the enlarged thumbnail exactly its tile, at one opacity
    // where they overlap (two translucent shapes drawn over each other would darken there): the
    // tile replaces what is under it. The bar is drawn as it is either way, so that its rounded ends
    // stay the same pixels when a thumbnail is enlarged (the owner, D-157; their union, made of
    // straight lines, moved the corners' edges); the pointer is over the gallery within the union.
    QPainterPath background;
    background.addRoundedRect(QRectF(0, above, rowWidth, barHeight), kPanelRadius, kPanelRadius);
    painter.setPen(Qt::NoPen);
    const Theme &theme = *scene.theme;
    painter.fillPath(background, m_settings.panelBackground(theme)); // the one opacity over the image (D-114)
    if (m_hover >= 0) {
        QPainterPath tile;
        tile.addRoundedRect(tileOf(places.at(m_hover)), kPanelRadius / 2, kPanelRadius / 2);
        painter.setCompositionMode(QPainter::CompositionMode_Source);
        painter.fillPath(tile, m_settings.panelBackground(theme));
        painter.setCompositionMode(QPainter::CompositionMode_SourceOver);
        background = background.united(tile);
    }
    m_shape = background;

    // The pointer is matched against the places without a thumbnail enlarged: matched against the
    // enlarged one, a thumbnail growing under the pointer pushed it onto its neighbour, which grew in
    // turn, and the hover flickered between them. Each place takes half the gap either side, the
    // first and the last to half a border from the bar's ends, so the slots fill the bar. A slot's
    // column, for its tooltip, is its thumbnail's as drawn.
    m_slots.clear();
    m_columns.clear();
    for (int i = 0; i < shown; ++i) {
        const double left = end + i * (side + gap);
        const double from = i == 0 ? kBorder / 2.0 : left - gap / 2.0;
        const double to = i == shown - 1 ? rowWidth - kBorder / 2.0 : left + side + gap / 2.0;
        m_slots << QRectF(from, 0, to - from, logical.height());
        m_columns << QRectF(places.at(i).left(), 0, places.at(i).width(), logical.height());
    }

    for (int i = 0; i < shown; ++i) {
        const QRectF &place = places.at(i);
        const QString &path = m_files.at(fileAt(i));
        // One colour behind the current thumbnail and the hovered one, at the background's opacity;
        // the hovered one a little fainter, unless it is the current one (the toolbars' discs alike).
        if (fileAt(i) == scene.current || i == m_hover) {
            painter.setBrush(m_settings.highlightTile(*scene.theme, fileAt(i) != scene.current));
            painter.drawRoundedRect(tileOf(place), kPanelRadius / 2, kPanelRadius / 2);
        }
        const QImage thumbnail = m_thumbnails.value(path).image;
        if (thumbnail.isNull()) {
            QColor unread(theme.mark); // still being decoded, or unreadable: a faint tile
            unread.setAlpha(28);
            painter.setBrush(unread);
            painter.drawRoundedRect(place, kPanelRadius / 2, kPanelRadius / 2);
        } else {
            const QSizeF fitted = QSizeF(thumbnail.size()).scaled(place.size(), Qt::KeepAspectRatio);
            painter.drawImage(QRectF(place.center() - QPointF(fitted.width(), fitted.height()) / 2.0, fitted), thumbnail);
        }
    }
    painter.end();
    m_size = image.size();
    Q_EMIT textureChanged(image);
}

void Gallery::invalidate()
{
    m_key.clear();
}

bool Gallery::lacks(const QString &path) const
{
    // Missing, or decoded for a screen less sharp than this one (the window moved to a 2x screen).
    const auto thumbnail = m_thumbnails.constFind(path);
    return thumbnail == m_thumbnails.cend()
           || (!thumbnail->image.isNull() && thumbnail->devicePixelRatio < m_scene.devicePixelRatio);
}

int Gallery::decodedPixels() const
{
    // The largest size the zoom can show with the largest thumbnails, reduced in linear light: another
    // thumbnail size then decodes nothing again.
    return int(std::ceil((Settings::kGalleryThumbnailSizes.back() + Settings::kMaxGalleryEnlargement)
                         * m_scene.devicePixelRatio));
}

void Gallery::startThumbnails()
{
    while (!m_queue.isEmpty() && m_pending.size() < m_pool.maxThreadCount()) {
        if (m_huge.contains(m_queue.constFirst()) && (m_scene.decoding || !m_pending.isEmpty()))
            return; // its turn comes when the window or the last thumbnail is done: update() again
        decodeThumbnail(m_queue.takeFirst());
    }
}

void Gallery::decodeThumbnail(const QString &path)
{
    m_pending.insert(path);
    const qreal dpr = m_scene.devicePixelRatio;
    const qint64 maxPixels = m_huge.contains(path) ? 0 : m_scene.maxPixels;
    m_pool.start([this, decode = m_decode, path, pixels = decodedPixels(), dpr, maxPixels] {
        Thumbnail thumbnail;
        thumbnail.devicePixelRatio = dpr;
        const QFileInfo info(path); // before decoding: a file changed meanwhile is decoded again
        thumbnail.fileSize = info.size();
        thumbnail.modified = info.lastModified();
        const std::optional<QImage> image = decode(path, pixels, maxPixels, &m_cancel);
        if (m_cancel.load(std::memory_order_relaxed))
            return; // perhaps ended early: not an unreadable file
        thumbnail.image = image.value_or(QImage());
        const bool huge = !image && maxPixels > 0;
        QMetaObject::invokeMethod(
            this, [this, path, thumbnail, huge] { arrived(path, thumbnail, huge); }, Qt::QueuedConnection);
    });
}

void Gallery::decoded(const QString &path, qint64 fileSize, const QDateTime &modified, Reduce reduce)
{
    if (!wanted() || !lacks(path) || m_pending.contains(path) || !m_files.contains(path))
        return;
    m_pending.insert(path);
    m_queue.removeAll(path);
    Thumbnail thumbnail;
    thumbnail.fileSize = fileSize;
    thumbnail.modified = modified;
    thumbnail.devicePixelRatio = m_scene.devicePixelRatio;
    constexpr int kBeforeDecodes = 1; // the next thread free: it takes little time, and holds the image's memory
    m_pool.start([this, reduce = std::move(reduce), path, thumbnail, pixels = decodedPixels()]() mutable {
        thumbnail.image = reduce(pixels);
        QMetaObject::invokeMethod(
            this, [this, path, thumbnail] { arrived(path, thumbnail, false); }, Qt::QueuedConnection);
    }, kBeforeDecodes);
}

void Gallery::arrived(const QString &path, const Thumbnail &thumbnail, bool huge)
{
    m_pending.remove(path);
    if (huge) { // not decoded: over the pixel limit
        m_huge.insert(path);
        Q_EMIT changed(); // asked for again, after the others
        return;
    }
    // Kept when it was read from the content the latest listing saw, file by file: a listing made
    // while it was decoded drops only the thumbnails of the files it found changed (a folder that
    // keeps changing, a download beside the images, never holds the others back). Read from other
    // content, it is asked for again; read twice from the same, it is kept (the listing was the stale
    // one, as on a share that reports no change). A file no longer listed is not kept.
    const auto same = [&thumbnail](const FileStamp &stamp) {
        return stamp.size == thumbnail.fileSize && stamp.modified == thumbnail.modified;
    };
    const auto listed = m_listing.constFind(path);
    const auto retried = m_retried.constFind(path);
    if (listed == m_listing.cend() ? m_files.contains(path)
                                   : same(*listed) || (retried != m_retried.cend() && same(*retried))) {
        m_retried.remove(path);
        keep(path, thumbnail);
        return;
    }
    if (listed != m_listing.cend())
        m_retried.insert(path, {thumbnail.fileSize, thumbnail.modified});
    Q_EMIT changed(); // asked for again
}

void Gallery::keep(const QString &path, const Thumbnail &thumbnail)
{
    m_thumbnails.insert(path, thumbnail); // a null one stays: an unreadable file is not tried again
    // Kept: about three rows either side of what is shown.
    const int shown = capacity(m_scene.window.width());
    if (m_thumbnails.size() > 8 * shown + 64) {
        QSet<QString> keep;
        for (int i = -3 * shown; i < 4 * shown; ++i)
            if (const int file = fileAt(i); file >= 0)
                keep.insert(m_files.at(file));
        m_thumbnails.removeIf([&keep](const auto &entry) { return !keep.contains(entry.key()); });
    }
    Q_EMIT changed();
}

void Gallery::forgetChanged(const QHash<QString, FileStamp> &stamps)
{
    // A new listing: the thumbnails of files not in it (another folder, a file gone) go, and a
    // file written again since its thumbnail was made gets a new one. The listing's stamps, not
    // the disk: this runs on the interface's thread.
    m_thumbnails.removeIf([&stamps](const auto &entry) {
        const auto stamp = stamps.constFind(entry.key());
        return stamp == stamps.cend() || stamp->size != entry.value().fileSize || stamp->modified != entry.value().modified;
    });
    m_huge.removeIf([&stamps](const QString &path) { return !stamps.contains(path); });
    // One being decoded now is checked against these stamps when it arrives (arrived()).
    m_listing = stamps;
    m_retried.removeIf([&stamps](const auto &entry) { return !stamps.contains(entry.key()); });
}

void Gallery::rename(const QString &path, const QString &target)
{
    if (m_thumbnails.contains(path)) // the same content under its new name: not decoded again
        m_thumbnails.insert(target, m_thumbnails.take(path));
}

int Gallery::slotAt(const QPointF &position) const
{
    if (!contains(position))
        return -1;
    const QPointF inTexture = position - m_rect.topLeft() / m_scene.devicePixelRatio;
    for (int i = 0; i < m_slots.size(); ++i)
        if (m_slots.at(i).contains(inTexture))
            return i;
    return -1;
}

QRectF Gallery::slotRect(int slot) const
{
    if (m_size.isEmpty() || slot < 0 || slot >= m_columns.size())
        return {};
    return m_columns.at(slot).translated(m_rect.topLeft() / m_scene.devicePixelRatio);
}

bool Gallery::contains(const QPointF &position) const
{
    // The background drawn, not the texture: the room left for the zoom is the image's.
    return !m_size.isEmpty() && m_shape.contains(position - m_rect.topLeft() / m_scene.devicePixelRatio);
}

void Gallery::setHover(int slot)
{
    if (slot == m_hover)
        return;
    m_hover = slot;
    Q_EMIT changed();
}

void Gallery::scroll(int steps)
{
    m_first += steps;
    Q_EMIT changed();
}

int Gallery::wheel(int angleDelta)
{
    m_wheel += angleDelta;
    const int steps = m_wheel / 120;
    m_wheel -= steps * 120;
    return steps;
}

void Gallery::recentre()
{
    m_centredOn = -2;
}
