// ViewerWindow, part 7: the pointer's tools (D-08: split from input.cpp when it reached its
// threshold, D-126). The color picker's work with the pointer (D-115): the pixel under it, a click
// that picks (input.cpp gives it the press), its panel, the file's own value read again and the copies
// of its values; and the magnifier's (D-125 to D-127): on and off, its lens under the pointer, its
// zoom on the wheel over the lens and its radius on Ctrl and the wheel. The two are never on together.
#include "viewer.h"

#include <QClipboard>
#include <QCoreApplication>
#include <QFileInfo>
#include <QGuiApplication>
#include <QtConcurrent/QtConcurrentRun>
#include <QLoggingCategory>
#include <QPainter>
#include <QWheelEvent>

#include <algorithm>
#include <cmath>

// What the color picker picks, reads from the file and copies (D-115): the tests read it.
Q_LOGGING_CATEGORY(lcPicker, "imageviewer.picker", QtWarningMsg)
// The magnifier turned on and off, its zoom and its radius (D-125 to D-127): the tests read it.
Q_LOGGING_CATEGORY(lcMagnifier, "imageviewer.magnifier", QtWarningMsg)

void ViewerWindow::togglePicker()
{
    if (!m_pickerOn && m_magnifier.on())
        toggleMagnifier(); // one mode of the pointer at a time (the owner, D-125)
    m_pickerOn = !m_pickerOn;
    m_pickPress = false;
    m_pickerPress = -1;
    if (m_pickerOn) { // the side zones rest, and the pointer stays
        setHoverZone(Zone::None);
        m_pointerTimer.stop();
        m_pointerHidden = false;
        // The picker reads the pixels, which the window does not keep (navigation.cpp): the cache's
        // copy, or the file decoded again.
        if (m_image.width > 0 && m_image.error.isEmpty() && !m_image.pixels) { // isValid() needs the pixels
            const std::optional<Image> kept = m_cache.find(m_image.path, m_shownLimit);
            if (kept && kept->pixels && kept->width == m_image.width && kept->height == m_image.height) {
                m_image.pixels = kept->pixels;
                m_image.alternatePixels = kept->alternatePixels;
            } else {
                m_imageStale = true;
                scheduleWork();
            }
        }
#ifdef IMAGEVIEWER_COMPARISON
        keepSecondPixels(); // A/B comparison (D-140): B's, for a click on B
#endif
    } else {
        m_picker.setHover(-1);
        m_image.pixels.reset(); // the cache, or the GPU alone, keeps them
        m_image.alternatePixels.reset();
#ifdef IMAGEVIEWER_COMPARISON
        m_second.pixels.reset(); // A/B comparison (D-140): B's as well
        m_second.alternatePixels.reset();
#endif
        m_fileSamples.reset();
        pointerActive();
    }
    qCInfo(lcPicker) << (m_pickerOn ? "picker on" : "picker off");
    updateCursor();
    updateOverlay(); // the panel, and the information layer's room for it
}

ColorPicker::Look ViewerWindow::pickerLook() const
{
    ColorPicker::Look look;
    look.devicePixelRatio = devicePixelRatio();
    look.panel = m_settings.panelBackground(activeTheme());
    look.ink = m_settings.panelText(activeTheme().valueGrey);
    look.label = m_settings.panelText(activeTheme().labelGrey);
    look.hover = m_settings.highlightTile(activeTheme(), true); // the gallery's hovered tile (D-114)
    look.font = QGuiApplication::font();
    look.radius = kPanelRadius;
    return look;
}

ColorPicker::Source ViewerWindow::pickerSource() const
{
    ColorPicker::Source source;
    source.colour = m_image.colour;
    source.cmyk = m_image.sourceCmyk;
    source.gray = m_image.sourceGray;
    source.isFloat = m_image.sourceFloat;
    source.bits = m_image.sourceBits;
    source.hasAlpha = m_image.hasAlpha;
    source.hdr = m_image.colour.isHdr() || m_image.maxComponent > 1.0f;
    source.gainMap = m_settings.gainMap;
    source.firstFrame = m_frameIndex == 0 || !m_animation;
    return source;
}

void ViewerWindow::updatePicker()
{
    if (!m_rendererReady)
        return;
    m_picker.setLook(pickerLook());
    const QImage panel = m_pickerOn && m_image.width > 0 ? m_picker.texture() : QImage();
    if (const qint64 key = panel.isNull() ? 0 : panel.cacheKey(); key != m_pickerTexture) {
        if (!panel.isNull() && (m_pickerTexture == 0 || panel.size() != m_pickerTextureSize))
            qCInfo(lcPicker) << "picker panel" << int(m_picker.size().height()) << "px";
        m_pickerTexture = key;
        m_pickerTextureSize = panel.size();
        m_renderer.setOverlay(Renderer::PickerLayer, panel);
    }
    requestUpdate();
}

QRectF ViewerWindow::pickerRect() const
{
    if (!m_pickerOn || m_image.width <= 0 || m_pickerTexture == 0)
        return {};
    // Above the information panel and its notices' place (overlays.cpp), at the window's left edge.
    const double dpr = devicePixelRatio();
    const double margin = kComponentSpacing * dpr;
    const QSizeF size((m_picker.size() * dpr).toSize());
    const double x = QGuiApplication::layoutDirection() == Qt::RightToLeft ? deviceSize().width() - margin - size.width()
                                                                          : margin;
    const double below = (galleryShown() ? m_gallery.reserve() : 0.0) + m_pickerOffset;
    return QRectF(QPointF(std::round(x), std::round(deviceSize().height() - margin - below * dpr - size.height())), size);
}

bool ViewerWindow::overPicker(const QPointF &position) const
{
    return pickerRect().contains(position * devicePixelRatio());
}

int ViewerWindow::pickerRowAt(const QPointF &position) const
{
    const QRectF panel = pickerRect();
    const double dpr = devicePixelRatio();
    if (!panel.contains(position * dpr))
        return -1;
    return m_picker.rowAt((position * dpr - panel.topLeft()) / dpr);
}

std::optional<QPoint> ViewerWindow::texelAt(const QPointF &position) const
{
    if (m_image.width <= 0)
        return std::nullopt;
    Renderer::Frame frame;
    frame.imageRect = imageRect();
    frame.quarterTurns = m_quarterTurns;
    frame.mirrored = m_mirrored;
    const QPointF uv = Renderer::textureCoordinates(frame, position * devicePixelRatio());
    if (!(uv.x() >= 0.0 && uv.y() >= 0.0 && uv.x() < 1.0 && uv.y() < 1.0))
        return std::nullopt;
    return QPoint(std::min(int(uv.x() * m_image.width), m_image.width - 1),
                  std::min(int(uv.y() * m_image.height), m_image.height - 1));
}

ColorPicker::Sample ViewerWindow::sampleOf(const Image &image, const PixelBuffer &pixels, QPoint texel)
{
    const std::size_t at = (std::size_t(texel.y()) * std::size_t(image.width) + std::size_t(texel.x())) * 4;
    const auto straight = [at](const PixelBuffer &from, float alpha, float *rgb) {
        for (std::size_t c = 0; c < 3; ++c)
            rgb[c] = alpha > 0.0f ? float((*from)[at + c]) / alpha : 0.0f;
    };
    ColorPicker::Sample sample;
    sample.alpha = float((*pixels)[at + 3]);
    straight(pixels, sample.alpha, sample.rgb);
    if (image.alternate && image.alternatePixels && image.alternatePixels->size() == pixels->size()) {
        sample.other.emplace().mix = image.alternate->mix;
        straight(image.alternatePixels, sample.alpha, sample.other->rgb);
    }
    return sample;
}

void ViewerWindow::pickAt(const QPointF &position)
{
#ifdef IMAGEVIEWER_COMPARISON
    if (pickCompared(position)) // A/B comparison (D-140): B under the pointer, or neither
        return;
#endif
    const std::optional<QPoint> texel = texelAt(position);
    const PixelBuffer pixels = m_framePixels ? m_framePixels : m_image.pixels; // the frame on screen
    const std::size_t count = std::size_t(m_image.width) * std::size_t(m_image.height);
    if (!texel || !pixels || pixels->size() < count * 4)
        return; // outside the image: nothing to pick
    ColorPicker::Sample sample = sampleOf(m_image, pixels, *texel);
    // In the file's own pixels: the texture may be smaller (reduced for the GPU) or an SVG drawn at a scale.
    sample.position = ColorPicker::filePixel(*texel, QSize(m_image.width, m_image.height),
                                             QSize(m_image.sourceWidth, m_image.sourceHeight),
                                             m_image.vector && m_image.documentScale > 0.0 ? sourceScale() : 0.0);
    m_picker.pick(sample, pickerSource(), QLocale());
    m_pickPath = m_image.path;
    QStringList values;
    for (const ColorPicker::Row &row : m_picker.rows())
        values << row.label + QLatin1Char('=') + row.copy;
    qCInfo(lcPicker).noquote() << "picked" << QFileInfo(m_image.path).fileName() << values.join(QStringLiteral("; "));
    fillFileValue();
    updateOverlay(); // the panel grows with its values
}

void ViewerWindow::fillFileValue()
{
    if (!m_picker.waitsForFileValue())
        return;
    if (m_fileSamples && m_fileSamples->path() == m_pickPath) {
        m_picker.setFileValue({m_fileSamples->at(m_picker.picked()->position), m_fileSamples->bits(),
                               m_fileSamples->isFloat()});
        for (const ColorPicker::Row &row : m_picker.rows())
            if (row.label == QCoreApplication::translate("ColorPicker", "File"))
                qCInfo(lcPicker).noquote() << "file value:" << row.text;
        updateOverlay();
        return;
    }
    if (m_samplesBusy)
        return; // fileSamplesRead() fills it
    // The file read again, once for as long as it shows: its own samples hold the exact values.
    m_samplesBusy = true;
    m_samplesPath = m_pickPath;
    m_samplesWatcher.setFuture(QtConcurrent::run(&m_samplesPool, [path = m_samplesPath] { return FileSamples::read(path); }));
}

void ViewerWindow::fileSamplesRead()
{
    m_samplesBusy = false;
    std::shared_ptr<const FileSamples> samples = m_samplesWatcher.result();
    if (!m_pickerOn)
        return;
    if (m_samplesPath != m_pickPath) {
        fillFileValue(); // a pixel of another file was picked meanwhile: its own
        return;
    }
    if (!samples) { // the panel says so, and the next pick tries again
        if (m_picker.waitsForFileValue() && m_picker.setFileValue({}))
            updateOverlay();
        return;
    }
    m_fileSamples = std::move(samples);
    fillFileValue();
}

void ViewerWindow::placePicker(Renderer::Frame *frame) const
{
    const QRectF panel = pickerRect();
    if (panel.isEmpty())
        return;
    const double dpr = devicePixelRatio();
    frame->overlayRects[Renderer::PickerLayer] = panel;
    const auto place = [&](const QRectF &r) {
        return QRectF(panel.topLeft() + QPointF(std::round(r.left() * dpr), std::round(r.top() * dpr)),
                      QSizeF(std::round(r.width() * dpr), std::round(r.height() * dpr)));
    };
    frame->loupeRect = place(m_picker.loupeRect());
    frame->currentRect = place(m_picker.currentRect());
    frame->pickedRect = place(m_picker.pickedRect());
    frame->loupeCells = ColorPicker::kCells;
    frame->pickerCheck = float(std::round(5.0 * dpr));
    // The texture's pixel under the pointer, also beyond the image's edge (the loupe shows the edge);
    // away from the window, none of it.
    QPoint texel(-1000000, -1000000);
    if (m_pointerIn && m_image.width > 0 && !frame->imageRect.isEmpty()) { // as drawn: during a glide too
        const QPointF uv = Renderer::textureCoordinates(*frame, m_pointer * dpr);
        texel = QPoint(int(std::floor(uv.x() * m_image.width)), int(std::floor(uv.y() * m_image.height)));
    }
    frame->loupeTexel = texel;
    if (const std::optional<ColorPicker::Sample> &picked = m_picker.picked()) {
        const float base[4] = {picked->rgb[0], picked->rgb[1], picked->rgb[2], 1.0f};
        float colour[4] = {base[0], base[1], base[2], base[3]};
        if (m_settings.gainMap && picked->other) { // as the image shows it (D-183)
            const float other[4] = {picked->other->rgb[0], picked->other->rgb[1], picked->other->rgb[2], 1.0f};
            picked->other->mix.mix(Renderer::gainWeight(m_renderer.output(), picked->other->mix), base, other, colour);
        }
        for (int c = 0; c < 3; ++c)
            frame->pickedColour[c] = colour[c] * picked->alpha;
        frame->pickedColour[3] = picked->alpha;
    }
}

void ViewerWindow::toggleMagnifier()
{
    if (m_pickerOn && !m_magnifier.on())
        togglePicker(); // one mode of the pointer at a time (the owner, D-125)
    m_magnifier.setOn(!m_magnifier.on());
    qCInfo(lcMagnifier) << (m_magnifier.on() ? "magnifier on" : "magnifier off") << m_settings.magnifierZoom
                        << m_settings.magnifierRadius;
    if (m_magnifier.on()) { // the side zones rest, and the pointer stays, as while picking
        setHoverZone(Zone::None);
        m_pointerTimer.stop();
        m_pointerHidden = false;
        showNotice(magnifierZoomNotice());
    } else {
        pointerActive();
    }
    updateCursor();
    requestUpdate();
}

QString ViewerWindow::magnifierZoomNotice() const
{
    //: The magnifier's zoom, as its radius's notice says "Magnifier radius: 125 px"; %1 is e.g. "4:1".
    return tr("Magnifier zoom: %1").arg(magnifierZoomText(m_settings.magnifierZoom));
}

bool ViewerWindow::magnifierWheel(const QWheelEvent *e)
{
    // While it is on, Ctrl and the wheel change its radius and never zoom the view, wherever the
    // wheel is not the gallery's or a bar's; over the lens the wheel alone changes its zoom (the
    // owner, D-125, D-126), and so does a trackpad's two-finger scroll, as ⌘ and the scroll change
    // its radius (the owner, D-130: there it panned, and the lens's zoom could not be reached).
    // Each change is saved, as the Settings save it: the magnifier comes back as it was left.
    if (!m_magnifier.on())
        return false;
    if (e->modifiers() & Qt::ControlModifier) {
        const int radius = m_magnifier.wheelRadius(m_settings.magnifierRadius, e->angleDelta().y());
        if (radius != m_settings.magnifierRadius) {
            savePreference([radius](Settings &s) { s.magnifierRadius = radius; });
            qCInfo(lcMagnifier) << "magnifier radius" << radius;
            //: The magnifier's radius, changed with Ctrl and the wheel: %1 a number of pixels.
            showNotice(tr("Magnifier radius: %1 px").arg(QLocale().toString(radius)));
            requestUpdate();
        }
        return true;
    }
    if (!magnifierShows())
        return false;
    const int factor = m_magnifier.wheelFactor(m_settings.magnifierZoom, e->angleDelta().y());
    if (factor != m_settings.magnifierZoom) {
        savePreference([factor](Settings &s) { s.magnifierZoom = factor; });
        qCInfo(lcMagnifier) << "magnifier zoom" << factor;
        showNotice(magnifierZoomNotice());
        requestUpdate();
    }
    return true;
}

bool ViewerWindow::overInterface(const QPointF &position) const
{
    const QPointF device = position * devicePixelRatio();
    for (const QRectF &r : {mainToolbarRect(), slideshowToolbarRect(), infoBarRect(), infoPanelRect(), pickerRect(),
                            scopesRect()})
        if (r.contains(device))
            return true;
    return galleryShown() && m_gallery.contains(position);
}

bool ViewerWindow::magnifierShows() const
{
    // Over the image and nothing drawn over it: the lens takes the pointer's place there alone.
    bool overImage = imageRect().contains(m_pointer * devicePixelRatio());
#ifdef IMAGEVIEWER_COMPARISON
    if (const int compared = comparedImageAt(m_pointer); compared >= 0) // A/B comparison (D-140)
        overImage = compared != 0; // A or B as the view shows them, never an image hidden there
#endif
    return m_magnifier.on() && m_pointerIn && m_image.width > 0 && overImage && !overInterface(m_pointer);
}

void ViewerWindow::placeMagnifier(Renderer::Frame *frame) const
{
    if (!magnifierShows())
        return;
    // Its zoom counts the file's pixels, as the view's per cent does: over the view's own zoom.
    const double dpr = devicePixelRatio();
    frame->lensCentre = m_pointer * dpr;
    frame->lensRadius = m_settings.magnifierRadius * dpr;
    frame->lensMagnification = Magnifier::magnification(m_settings.magnifierZoom, shownZoom());
    frame->lensRing = float(std::round(2.0 * dpr));
    frame->lensLine = float(std::max(1.0, std::round(dpr)));
    frame->lensRingGrey = float(activeTheme().valueGrey) / 255.0f; // the panels' text grey (D-49)
    frame->lensRingOpacity = float(m_settings.textOpacity) / 100.0f;
}

void ViewerWindow::copyPickerValue(int row)
{
    if (row < 0 || row >= m_picker.rows().size())
        return;
    const QString text = m_picker.rows().at(row).copy;
    if (text.isEmpty())
        return; // the file's value, still being read
    QGuiApplication::clipboard()->setText(text);
    qCInfo(lcPicker).noquote() << "copied:" << text;
    //: A notice: a color picker's value was copied, e.g. "Copied: #F79134".
    showNotice(tr("Copied: %1").arg(text));
}
