// ViewerWindow, part 3: what is drawn over the image (decision D-34). The information
// panel (P) with every detail, the compact information bar at the top (E14, I), the side-zone
// buttons (D-31) and notices. Each is a small premultiplied texture the renderer
// composites at SDR white, so none of them changes the viewport.
#include "viewer.h"

#include <QFileInfo>
#include <QDir>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLocale>
#include <QPainter>
#include <QPainterPath>

#include <algorithm>
#include <cmath>
#include <utility>

Q_DECLARE_LOGGING_CATEGORY(lcPicker) // imageviewer.picker (pointertools.cpp): the tests read it
#ifdef IMAGEVIEWER_COMPARISON
Q_DECLARE_LOGGING_CATEGORY(lcComparison) // imageviewer.comparison (comparing.cpp)
#endif

// What an overlay is painted on: transparent, `logical` pixels at the screen's device pixel ratio.
QImage overlayCanvas(const QSizeF &logical, qreal dpr)
{
    QImage image((logical * dpr).toSize(), QImage::Format_RGBA8888_Premultiplied);
    image.setDevicePixelRatio(dpr);
    image.fill(Qt::transparent);
    return image;
}

// In right-to-left interfaces a value (a path, a file name) is laid out in its own direction,
// as a unit: without the isolate, "/tmp/a" showed as "tmp/a/" and "(1) photo" as "photo (1)".
QString isolated(const QString &text)
{
    return QGuiApplication::layoutDirection() == Qt::RightToLeft ? QChar(0x2068) + text + QChar(0x2069) : text;
}

// Both information panels share one look (D-49, Settings::panelBackground()): the optional ring
// around the glyphs, the panel's own black or white (D-164), keeps the text readable over anything, HDR
// highlights included.
void drawPanelText(QPainter &painter, const QRectF &rect, int flags, const QString &text, const QColor &colour,
                   bool outline)
{
    if (outline) {
        const int edge = qGray(colour.rgb()) < 128 ? 255 : 0; // light text in a black ring, dark in a white one
        painter.setPen(QColor(edge, edge, edge, colour.alpha()));
        for (const QPointF offset : {QPointF(-1, -1), QPointF(0, -1), QPointF(1, -1), QPointF(-1, 0), QPointF(1, 0),
                                     QPointF(-1, 1), QPointF(0, 1), QPointF(1, 1)})
            painter.drawText(rect.translated(offset), flags, text);
    }
    painter.setPen(colour);
    painter.drawText(rect, flags, text);
}

namespace {
constexpr double kNavigationButtonSize = 56.0; // logical pixels
constexpr double kWarningSign = 128.0;          // logical pixels, square (D-63)
constexpr double kWarningGap = 12.0;            // between the sign and the message
constexpr int kNoticeMs = 3000;

// The round previous/next button of a side zone, drawn at `pixels` (device) size.
// The panels' background and ink (D-114), and while pressed the highlight, as a toolbar's button.
QImage navigationButton(bool next, int pixels, const QColor &disc, const QColor &ink)
{
    QImage image(pixels, pixels, QImage::Format_RGBA8888_Premultiplied);
    image.setDevicePixelRatio(pixels / kNavigationButtonSize);
    image.fill(Qt::transparent);
    QPainter painter(&image);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setPen(Qt::NoPen);
    painter.setBrush(disc);
    const double s = kNavigationButtonSize;
    painter.drawEllipse(QRectF(0.5, 0.5, s - 1.0, s - 1.0));
    painter.setPen(QPen(ink, 3.5, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    painter.setBrush(Qt::NoBrush); // the circle's brush filled the open chevron as a dark triangle
    const double c = s / 2.0, half = s * 0.16, depth = s * 0.08;
    const double dir = next ? 1.0 : -1.0;
    QPainterPath chevron;
    chevron.moveTo(c - dir * depth, c - half);
    chevron.lineTo(c + dir * depth, c);
    chevron.lineTo(c - dir * depth, c + half);
    painter.drawPath(chevron);
    return image;
}

// The warning sign over an error (D-63), the shape of the ⚠️ emoji: drawn rather than taken from
// an emoji font, which not every system has (a missing glyph would show an empty box).
void drawWarningSign(QPainter &painter, const QRectF &box)
{
    const double w = box.width();
    const QColor amber(255, 196, 0);
    QPainterPath triangle;
    triangle.moveTo(box.center().x(), box.top() + 0.1 * w);
    triangle.lineTo(box.right() - 0.06 * w, box.top() + 0.88 * w);
    triangle.lineTo(box.left() + 0.06 * w, box.top() + 0.88 * w);
    triangle.closeSubpath();
    painter.setPen(QPen(amber, 0.1 * w, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin)); // rounds the corners
    painter.setBrush(amber);
    painter.drawPath(triangle);
    const double bar = 0.09 * w;
    painter.setPen(Qt::NoPen);
    painter.setBrush(QColor(32, 32, 32));
    painter.drawRoundedRect(QRectF(box.center().x() - bar / 2, box.top() + 0.36 * w, bar, 0.3 * w), bar / 2, bar / 2);
    painter.drawEllipse(QPointF(box.center().x(), box.top() + 0.76 * w), 0.6 * bar, 0.6 * bar);
}

struct Row {
    QString label; // empty: the value spans both columns (messages)
    QString value;
    bool gapBefore = false; // first row of a section
    bool choice = false;    // the histogram's choice (D-116): a value that opens a menu, the plot below it
};

// A zoom as the information bar writes it: "100" only when the image really is shown 1:1 (nearest
// sampling); otherwise one decimal.
QString zoomNumber(double zoom, const QLocale &locale)
{
    return zoom == 1.0 ? locale.toString(100) : locale.toString(zoom * 100.0, 'f', 1);
}

} // namespace

QString fileSizeText(qint64 bytes, const QLocale &locale)
{
#if defined(Q_OS_WIN)
    return locale.formattedDataSize(bytes, 1, QLocale::DataSizeTraditionalFormat);
#else
    return locale.formattedDataSize(bytes, 1, QLocale::DataSizeSIFormat);
#endif
}

void ViewerWindow::showNotice(const QString &text)
{
    m_notice = text;
    m_noticeTimer.start(kNoticeMs);
    updateOverlay();
}

void ViewerWindow::updateTitle()
{
    // The information bar's own fields, or a fixed set, always in its wording and style (D-58).
    using F = InfoBarField;
    static const QList<InfoBarField> name = {F::Name}, details = {F::Name, F::Position, F::Dimensions},
                                     everything = {F::Name, F::Position, F::Dimensions, F::FileSize, F::Zoom};
    const TitleMode mode = m_settings.titleMode;
    const QList<InfoBarField> &fields = mode == TitleMode::InfoBar   ? m_settings.infoBarFields
                                        : mode == TitleMode::Name    ? name
                                        : mode == TitleMode::Details ? details
                                                                     : everything;
    QString text = m_image.path.isEmpty() ? QString() : infoBarParts(fields).join(kFieldSeparator);
    if (!text.isEmpty())
        text += QStringLiteral(" — ");
    text += QStringLiteral("ImageViewer");
    if (text != title())
        setTitle(text);
}

void ViewerWindow::updateOverlay()
{
    updateTitle();
    if (!m_rendererReady)
        return;
    updateGallery(); // the current image, the folder or the window's width may have changed
    updateMessage();
    updateMainToolbar();      // the window's width and the device pixel ratio may have changed
    updateSlideshowToolbar(); // likewise
    updatePicker();           // the color picker's panel: its look, its values (D-115)
#ifdef IMAGEVIEWER_COMPARISON
    updateComparisonLabels(); // A/B comparison (D-140): its labels and the difference's legend
#endif
    m_overlayOutput = m_renderer.output().description;
    const QLocale locale;
    const QString dot = QStringLiteral("  ·  ");
    // A command's notice and the status are a panel of their own, kComponentSpacing above the
    // information panel (D-81, D-149).
    QList<Row> messages;
    if (!m_notice.isEmpty())
        messages.append({QString(), m_notice});
    if (!m_message.isEmpty())
        messages.append({QString(), m_message});

    // The panel's rows while it is on and not hidden by itself (D-113); the notices stay either way.
    const bool panel = m_settings.showInfo && !m_panelHide.hidden();
#ifdef IMAGEVIEWER_COMPARISON
    // A/B comparison (D-160): the side under the pointer asked again whatever changed it (a click or a
    // key that flips A and B, a mode, a B loaded), not only by the pointer that moves.
    m_panelSecond = panelShowsSecond();
#endif
    const Image &image = panelImage(); // A, or the image compared under the pointer (D-140)
    // Its histogram at the top (D-115), counted when the image (the frame on screen) was decoded: a
    // row with the choice of what it shows, which stays when it shows none, and the plot (D-116).
    const std::shared_ptr<const Histogram> counted = m_frameHistogram && &image == &m_image ? m_frameHistogram : image.histogram;
    const bool histogramRow = panel && image.width > 0 && image.error.isEmpty() && counted;
    const bool histogram = histogramRow && m_settings.histogram != HistogramMode::Off;
    // The color picker's panel goes between the information panel and the notices (D-115); its own
    // size here, the panel's width shared below (D-150).
    const bool picker = m_pickerOn && m_image.width > 0;
    const QSizeF pickerSize = picker ? m_picker.naturalSize() : QSizeF();
    // The panels stacked at the window's side, the information panel and the color picker's, take the
    // widest one's width, at once whichever opens first; the notices keep their own (the owner, D-150).
    // The information panel's is set below; the picker's here, through its minimum width.
    const auto stackPicker = [&](double infoWidth, double infoOwn) {
        if (m_picker.setMinimumWidth(infoWidth))
            updatePicker();
        if (picker)
            qCInfo(lcPicker).nospace() << "stacked panels: information " << int(infoWidth) << " px (its own " << int(infoOwn)
                                       << "), picker " << int(m_picker.size().width()) << " px (its own "
                                       << int(pickerSize.width()) << ")";
    };
    QList<Row> rows;
    QString position; // the image's place in its folder, as the information bar writes it (D-58)
    if (panel && !image.path.isEmpty()) {
        const QFileInfo file(image.path);
        // Names are shown without bidi and other format characters, as in the title: a file
        // named "photo\u202Egpj.exe" must not read "photoexe.jpg".
        rows.append({tr("File"), displayFileName(file.fileName())});
        rows.append({tr("Folder"), displayFileName(QDir::toNativeSeparators(file.absolutePath()))});
        if (&image == &m_image) {
            if (const QStringList parts = infoBarParts({InfoBarField::Position}); !parts.isEmpty())
                position = parts.constFirst();
        }
#ifdef IMAGEVIEWER_COMPARISON
        else if (const qsizetype at = secondPosition(); at >= 0) // A/B comparison (D-160): B's, in its folder
            position = QStringLiteral("%1 / %2").arg(locale.toString(at + 1), locale.toString(m_secondFiles.size()));
        if (m_comparison.on()) { // what the panel describes, logged when it changes: the tests read it
            const QString described = QStringLiteral("%1 · %2 · %3").arg(&image == &m_image ? QStringLiteral("A") : QStringLiteral("B"),
                                                                       file.fileName(), position.isEmpty() ? QStringLiteral("no position") : position);
            if (described != std::exchange(m_panelDescribed, described))
                qCInfo(lcComparison).noquote() << "panel describes" << described;
        }
#endif
        if (!position.isEmpty())
            rows.append({tr("Position"), position});
        if (image.fileSize >= 0)
            rows.append({tr("Size"), fileSizeText(image.fileSize, locale)});
        if (image.modified.isValid())
            rows.append({tr("Modified"), locale.toString(image.modified, QLocale::ShortFormat)});
    }
#ifdef IMAGEVIEWER_COMPARISON
    if (!panel || image.path.isEmpty() || !m_comparison.on())
        m_panelDescribed.clear(); // described again, and logged, when it shows again
#endif
    if (panel && image.width > 0) {
        //: Megapixels, e.g. "24.0 MP".
        QString dimensions = QStringLiteral("%1 × %2").arg(locale.toString(image.sourceWidth),
                                                          locale.toString(image.sourceHeight))
                             + dot
                             + tr("%1 MP").arg(locale.toString(double(image.sourceWidth) * image.sourceHeight / 1e6,
                                                               'f', 1));
        if (image.width != image.sourceWidth && !image.vector) // an SVG is drawn at the size shown (D-94)
            dimensions += dot + tr("reduced to %1 × %2 for the GPU")
                                    .arg(locale.toString(image.width), locale.toString(image.height));
        rows.append({tr("Dimensions"), dimensions, true});
        //: Bits per channel of the image file, e.g. "16-bit".
        QStringList format = {image.codec, tr("%1-bit").arg(locale.toString(image.sourceBits))};
        if (image.sourceFloat)
            format << tr("floating point");
        if (image.hasAlpha)
            format << tr("alpha");
        rows.append({tr("Format"), format.join(dot)});
        if (m_animation && &image == &m_image) {
            const int count = m_animation->frameCount();
            //: The frame of an animation on screen, e.g. "frame 3 of 24".
            QString frames = count > 0 ? tr("frame %1 of %2").arg(locale.toString(m_frameIndex + 1), locale.toString(count))
                                       : tr("frame %1").arg(locale.toString(m_frameIndex + 1));
            if (m_animationPaused)
                frames += dot + tr("paused");
            rows.append({tr("Animation"), frames});
        }
        if (image.orientation > 1) {
            //: The EXIF orientation tag (2 to 8) of the file, already applied to the image.
            const QString orientation = tr("EXIF %1, applied").arg(locale.toString(image.orientation));
            rows.append({tr("Orientation"), orientation});
        }
        rows.append({tr("Color"), image.colour.description});
        //: nits: candela per square metre, the unit of luminance.
        const QString peak = tr("%1× SDR white (≈%2 nits)")
                                 .arg(locale.toString(double(image.maxComponent), 'f', 2),
                                      locale.toString(double(image.maxComponent * color::kSdrReferenceWhiteNits), 'f', 0));
        rows.append({tr("Peak"), peak});
        //: Unit after a duration in milliseconds.
        const QString decoded = tr("%1 ms").arg(locale.toString(image.decodeMs, 'f', 0));
        rows.append({tr("Decoded in"), decoded});

        if (const CameraInfo &camera = image.camera; !camera.isEmpty()) {
            // "Canon" and "Canon EOS R5": the model often repeats the make.
            QString body = camera.model;
            if (!camera.make.isEmpty() && !camera.model.startsWith(camera.make, Qt::CaseInsensitive))
                body = camera.model.isEmpty() ? camera.make : camera.make + QLatin1Char(' ') + camera.model;
            bool first = true;
            const auto add = [&](const QString &label, const QString &value) {
                if (value.isEmpty())
                    return;
                rows.append({label, value, std::exchange(first, false)});
            };
            add(tr("Camera"), body);
            add(tr("Lens"), camera.lens);
            QStringList shot;
            if (camera.exposureTime > 0)
                //: Exposure time of a photograph, e.g. "1/250 s".
                shot << tr("%1 s").arg(exposureTimeText(camera.exposureTime, locale));
            if (camera.fNumber > 0)
                shot << QStringLiteral("f/") + locale.toString(double(camera.fNumber), 'f', 1);
            if (camera.iso > 0)
                shot << QStringLiteral("ISO ") + locale.toString(camera.iso);
            if (camera.focalLength > 0)
                //: Focal length of the lens, e.g. "50 mm".
                shot << tr("%1 mm").arg(locale.toString(double(camera.focalLength), 'f', 0));
            //: Label of the photograph's shooting settings: exposure time, aperture, ISO, focal length.
            add(tr("Exposure"), shot.join(dot));
            if (camera.taken.isValid())
                //: Label of the date the photograph was taken.
                add(tr("Taken"), locale.toString(camera.taken, QLocale::ShortFormat));
        }
    }
    if (panel) {
        QStringList view;
        if (image.width > 0) {
            //: A zoom percentage, e.g. "100 %"; write the percent sign as your language does.
            view << tr("%1 %").arg(zoomNumber(percentZoom(), locale));
            if (m_quarterTurns != 0)
                //: The view is rotated clockwise by this many degrees.
                view << tr("rotated %1°").arg(locale.toString(m_quarterTurns * 90));
            if (m_mirrored)
                view << tr("mirrored");
        }
        if (m_exposureEv != 0.0f)
            //: The viewer's exposure adjustment in EV (photographic stops), e.g. "exposure +1.5 EV".
            view << tr("exposure %1 EV")
                        .arg((m_exposureEv > 0 ? locale.positiveSign() : QString())
                             + locale.toString(double(m_exposureEv), 'f', 1));
        if (m_settings.clipWarning)
            view << tr("altered pixels highlighted");
        if (!view.isEmpty())
            rows.append({infoBarFieldName(InfoBarField::Zoom), view.join(dot), true});
        rows.append({tr("Output"), m_renderer.output().description + dot + m_renderer.backendName(), view.isEmpty()});
        if (image.width > 0) {
            // Whether the image is shown as is, tone mapped or clipped (criteria H4, H6).
            const Renderer::Output &out = m_renderer.output();
            Renderer::Frame frame = imageFrame();
#ifdef IMAGEVIEWER_COMPARISON
            fillSecondStage(&frame); // A/B comparison (D-140): one EETF for both, each image its scale
#endif
            const color::OutputStage stage = Renderer::stageFor(out, frame, &image != &m_image);
            const double toNits = out.nitsPerUnit;
            const double peakNits = stage.peak * toNits;
            if (stage.sourcePeak > stage.peak) {
                //: nits: candela per square metre, the unit of luminance.
                QString line = tr("BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits")
                                   .arg(locale.toString(stage.sourcePeak * toNits, 'f', 0),
                                        locale.toString(peakNits, 'f', 0),
                                        locale.toString(color::eetfKneeNits(float(stage.sourcePeak * toNits),
                                                                            float(peakNits)),
                                                        'f', 0));
                if (double(image.maxComponent) * stage.exposure * stage.scale * toNits > color::kPqPeakNits)
                    //: nits: candela per square metre, the unit of luminance.
                    line += dot + tr("clipped above %1 nits").arg(locale.toString(double(color::kPqPeakNits), 'f', 0));
                rows.append({tr("Highlights"), line});
            } else if (image.maxComponent * stage.exposure * stage.scale > stage.peak) {
                rows.append({tr("Highlights"),
                             //: nits: candela per square metre, the unit of luminance.
                             (m_settings.toneMap ? tr("clipped above %1 nits (colors outside the output gamut)")
                                        //: nits: candela per square metre, the unit of luminance.
                                        : tr("clipped above %1 nits (tone mapping off)"))
                                 .arg(locale.toString(peakNits, 'f', 0))});
            }
        }
    }

    if (histogramRow) { // first, the plot under it, then the file's facts after a gap
        const QString shows = histogramModeName(m_settings.histogram);
        if (!rows.isEmpty())
            rows.first().gapBefore = true;
        //: The information panel's row that chooses what its histogram shows.
        rows.prepend({tr("Histogram"), shows, false, true});
    }
    const qreal dpr = devicePixelRatio();
    const QFont font = QGuiApplication::font();
    // The panel is drawn again only when what it shows changes, not on every animation frame,
    // wheel step or resize event (each text is drawn nine times with the outline); with nothing
    // to show, the key is empty whatever the window's size.
    QString key;
    if (!messages.isEmpty() || !rows.isEmpty()) {
        key = QStringLiteral("%1|%2|%3|%4|%5|%6|%7|%8|%9")
                  .arg(m_settings.backgroundOpacity)
                  .arg(m_settings.textOpacity)
                  .arg(m_settings.overlayOutline)
                  .arg(width())
                  .arg(height())
                  .arg(m_gallery.reserve()) // the panel's room above the gallery
                  .arg(dpr)
                  .arg(int(QGuiApplication::layoutDirection()))
                  .arg(font.key())
              + QStringLiteral("|%1|%2|%3|%4|%5|%6")
                    .arg(int(activeTheme().scheme)) // the theme's colours (D-164)
                    .arg(histogram ? int(m_settings.histogram) : -1)
                    .arg(histogram ? quintptr(counted.get()) : 0)
                    .arg(pickerSize.width())
                    .arg(pickerSize.height())
                    .arg(m_histogramChoiceHover);
        for (const QList<Row> *list : {&messages, &rows}) {
            key += QChar(0x1d);
            for (const Row &row : *list)
                key += QChar(0x1e) + row.label + QChar(0x1f) + row.value + (row.gapBefore ? u'+' : u'-');
        }
    }
    if (key == m_panelKey) {
        updateInfoBar();
        requestUpdate();
        return;
    }
    m_panelKey = key;

    m_histogramChoice = QRectF();
    if (messages.isEmpty() && rows.isEmpty()) {
        stackPicker(0.0, 0.0); // the picker alone: its own width
        m_pickerOffset = 0.0;  // the picker's panel right above the gallery
        m_panelSize = {};
        m_renderer.setOverlay(Renderer::InfoLayer, QImage());
        updateInfoBar();
        requestUpdate();
        return;
    }

    const QFontMetricsF metrics(font);
    const qreal padding = 10.0, columnGap = 14.0, sectionGap = 6.0, lineHeight = metrics.height() + 2.0;
    // The histogram: 256 bins at least one logical pixel each, and 128 px tall (the owner, D-150).
    const qreal histogramWidth = Histogram::kBins, histogramHeight = 128.0, histogramGap = 2 * sectionGap;
    struct Layout {
        qreal labelWidth = 0;
        qreal contentWidth = 0;
        qreal height = 0; // with the padding; 0: no panel
    };
    // A section's gap never opens a panel.
    const auto gapBefore = [&](const QList<Row> &list, qsizetype i) { return i > 0 && list.at(i).gapBefore; };
    const auto measure = [&](const QList<Row> &list) {
        Layout layout;
        qreal valueWidth = 0, spanWidth = 0;
        for (qsizetype i = 0; i < list.size(); ++i) {
            const Row &row = list.at(i);
            if (row.label.isEmpty()) {
                spanWidth = std::max(spanWidth, metrics.horizontalAdvance(row.value));
            } else {
                layout.labelWidth = std::max(layout.labelWidth, metrics.horizontalAdvance(row.label));
                valueWidth = std::max(valueWidth, metrics.horizontalAdvance(row.value));
            }
            layout.height += lineHeight + (gapBefore(list, i) ? sectionGap : 0.0);
        }
        if (!list.isEmpty())
            layout.height += 2 * padding - 2.0;
        layout.contentWidth = std::max(spanWidth, layout.labelWidth > 0 ? layout.labelWidth + columnGap + valueWidth : 0.0);
        return layout;
    };
    // At most half a large window (a long folder path must not cover the image), never larger
    // than a small one: long values are elided, rows that do not fit are left out. The messages
    // come first; the information panel takes the height left, while one line fits.
    const qreal maxWidth = std::max(120.0, std::min(this->width() - 2 * kComponentSpacing, std::max(480.0, this->width() * 0.5)));
    const qreal maxHeight = std::max(lineHeight + 2 * padding, this->height() - 2 * kComponentSpacing - m_gallery.reserve());
    const Layout messageLayout = measure(messages), infoLayout = measure(rows);
    const auto panelSize = [&](const Layout &layout, qreal room) {
        return QSizeF(std::ceil(std::min(layout.contentWidth + 2 * padding, maxWidth)), std::ceil(std::min(layout.height, room)));
    };
    Layout infoWithHistogram = infoLayout;
    if (histogram && !rows.isEmpty()) {
        infoWithHistogram.contentWidth = std::max(infoWithHistogram.contentWidth, histogramWidth);
        infoWithHistogram.height += histogramHeight + histogramGap;
    }
    const QSizeF messageSize = messages.isEmpty() ? QSizeF() : panelSize(messageLayout, maxHeight);
    const qreal infoRoom = maxHeight - (messages.isEmpty() ? 0.0 : messageSize.height() + kComponentSpacing)
                           - (picker ? pickerSize.height() + kComponentSpacing : 0.0);
    QSizeF infoSize =
        rows.isEmpty() || infoRoom < lineHeight + 2 * padding ? QSizeF() : panelSize(infoWithHistogram, infoRoom);
    const double infoOwn = infoSize.isEmpty() ? 0.0 : infoSize.width(); // its rows' (a long name widens it, D-150)
    if (picker && !infoSize.isEmpty())
        infoSize.setWidth(std::max(infoOwn, std::min(pickerSize.width(), std::floor(width() - 2 * kComponentSpacing))));
    stackPicker(infoSize.isEmpty() ? 0.0 : infoSize.width(), infoOwn);
    // From the bottom: the information panel, the picker's place (its own layer), the notices.
    m_pickerOffset = infoSize.isEmpty() ? 0.0 : infoSize.height() + kComponentSpacing;
    const qreal pickerPlace = picker ? pickerSize.height() + (infoSize.isEmpty() ? 0.0 : kComponentSpacing) : 0.0;
    const qreal between = messageSize.isEmpty() || (infoSize.isEmpty() && !picker) ? 0.0 : kComponentSpacing;
    const QSizeF logical(std::max(messageSize.width(), infoSize.width()),
                         messageSize.height() + between + pickerPlace + infoSize.height());
    if (logical.isEmpty()) { // the notices and the panel left no room
        m_panelSize = {};
        m_renderer.setOverlay(Renderer::InfoLayer, QImage());
        updateInfoBar();
        requestUpdate();
        return;
    }

    QImage overlay = overlayCanvas(logical, dpr);
    QPainter painter(&overlay);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setLayoutDirection(QGuiApplication::layoutDirection());
    painter.setFont(font);
    const QColor valueColour = m_settings.panelText(activeTheme().valueGrey);
    const QColor labelColour = m_settings.panelText(activeTheme().labelGrey);
    const bool outline = m_settings.overlayOutline;
    // Columns are laid out left to right and mirrored for right-to-left languages; within a
    // cell, AlignLeft is the start of the line (Qt mirrors it in right-to-left layouts). Both
    // panels start at the window's edge, the left one or, right to left, the right one.
    const bool rtl = QGuiApplication::layoutDirection() == Qt::RightToLeft;
    const auto paint = [&](const QList<Row> &list, const Layout &layout, const QRectF &panel, bool withHistogram) {
        painter.setPen(Qt::NoPen);
        painter.setBrush(m_settings.panelBackground(activeTheme()));
        painter.drawRoundedRect(panel, kPanelRadius, kPanelRadius);
        const qreal inner = panel.width() - 2 * padding;
        const qreal labelColumn = std::min(layout.labelWidth, inner / 2.0);
        const auto cell = [&](qreal x, qreal y, qreal w) {
            return QRectF(rtl ? panel.right() - padding - x - w : panel.left() + padding + x, y, w, lineHeight);
        };
        qreal y = panel.top() + padding;
        for (qsizetype i = 0; i < list.size(); ++i) {
            const Row &row = list.at(i);
            y += gapBefore(list, i) ? sectionGap : 0.0;
            if (y + lineHeight > panel.bottom() - padding + 2.0)
                break;
            if (row.choice) { // the histogram's choice: its value a button that opens a menu (D-116)
                const qreal valueX = labelColumn + columnGap;
                drawPanelText(painter, cell(0, y, labelColumn), Qt::AlignLeft | Qt::AlignTop,
                              metrics.elidedText(row.label, Qt::ElideRight, labelColumn), labelColour, outline);
                const qreal textWidth = std::ceil(metrics.horizontalAdvance(row.value));
                const QRectF value = cell(valueX, y, textWidth + 14.0);
                m_histogramChoice = value.adjusted(-4.0, -1.0, 4.0, 1.0);
                if (m_histogramChoiceHover) { // as a hovered button
                    painter.setPen(Qt::NoPen);
                    painter.setBrush(m_settings.highlightTile(activeTheme(), true));
                    painter.drawRoundedRect(m_histogramChoice, kPanelRadius / 2, kPanelRadius / 2);
                }
                const QRectF text = rtl ? value.adjusted(14.0, 0, 0, 0) : value.adjusted(0, 0, -14.0, 0);
                drawPanelText(painter, text, Qt::AlignLeft | Qt::AlignTop, row.value, valueColour, outline);
                // A small chevron: the value opens a menu, as a combo box's.
                const double cx = rtl ? value.left() + 5.0 : value.right() - 5.0, cy = y + lineHeight / 2.0;
                painter.setPen(QPen(valueColour, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
                painter.setBrush(Qt::NoBrush);
                painter.drawPolyline(QPolygonF({QPointF(cx - 3.5, cy - 1.5), QPointF(cx, cy + 2.0), QPointF(cx + 3.5, cy - 1.5)}));
                y += lineHeight;
                if (withHistogram) { // the plot, the panel's width (the owner's reference, D-115)
                    y += histogramGap / 2;
                    const QRectF plot(panel.left() + padding, y, inner, histogramHeight);
                    const bool colors = m_settings.histogram == HistogramMode::Colors;
                    const QColor well(0, 0, 0, 90); // a shade deeper than the dark panel
                    if (activeTheme().scheme == kDarkTheme.scheme) {
                        drawHistogram(painter, plot, *counted, colors, valueColour, well);
                    } else {
                        // In the light theme, the dark theme's well, its panel and that shade in one, so that
                        // the three colours still add up to yellow, cyan, magenta and grey as in every RGB
                        // histogram, and its curve of luminance in the dark theme's ink (the owner, D-164).
                        const QColor under = m_settings.panelBackground(kDarkTheme);
                        QColor dark(kDarkTheme.panel);
                        dark.setAlphaF(under.alphaF() + well.alphaF() * (1.0f - under.alphaF()));
                        painter.save();
                        painter.setPen(Qt::NoPen);
                        painter.setBrush(dark);
                        painter.setCompositionMode(QPainter::CompositionMode_Source); // in place of the white panel
                        painter.drawRoundedRect(plot, kHistogramRadius, kHistogramRadius);
                        painter.restore();
                        drawHistogram(painter, plot, *counted, colors, m_settings.panelText(kDarkTheme.valueGrey),
                                      Qt::transparent);
                    }
                    y += histogramHeight + histogramGap / 2;
                }
                continue;
            }
            if (row.label.isEmpty()) {
                drawPanelText(painter, cell(0, y, inner), Qt::AlignLeft | Qt::AlignTop,
                              isolated(metrics.elidedText(row.value, Qt::ElideRight, inner)), valueColour, outline);
            } else {
                const qreal valueX = labelColumn + columnGap;
                drawPanelText(painter, cell(0, y, labelColumn), Qt::AlignLeft | Qt::AlignTop,
                              metrics.elidedText(row.label, Qt::ElideRight, labelColumn), labelColour, outline);
                const qreal w = std::max<qreal>(0.0, inner - valueX);
                drawPanelText(painter, cell(valueX, y, w), Qt::AlignLeft | Qt::AlignTop,
                              isolated(metrics.elidedText(row.value, Qt::ElideMiddle, w)), valueColour, outline);
            }
            y += lineHeight;
        }
    };
    const auto placed = [&](const QSizeF &size, qreal top) {
        return QRectF(QPointF(rtl ? logical.width() - size.width() : 0.0, top), size);
    };
    if (!messageSize.isEmpty())
        paint(messages, messageLayout, placed(messageSize, 0.0), false);
    if (!infoSize.isEmpty())
        paint(rows, infoLayout, placed(infoSize, logical.height() - infoSize.height()), histogram);
    painter.end();

    m_panelSize = overlay.size();
    m_renderer.setOverlay(Renderer::InfoLayer, overlay);
    updateInfoBar();
    requestUpdate();
}

void ViewerWindow::updateMessage()
{
    // An error, in the middle of the window (D-63): the warning sign and, below it, the message
    // in the panels' look (D-49), its lines wrapped and centred.
#ifdef IMAGEVIEWER_COMPARISON
    if (updateToggleHint()) // A/B comparison (D-145): the toggle's hint, in its place while no error shows
        return;
#endif
    const qreal dpr = devicePixelRatio();
    const QFont font = QGuiApplication::font();
    const QString key = m_error.isEmpty() ? QString()
                                          : QStringLiteral("%1|%2|%3|%4|%5|%6|%7|%8|")
                                                    .arg(int(activeTheme().scheme)) // the theme's colours (D-164)
                                                    .arg(width())
                                                    .arg(dpr)
                                                    .arg(m_settings.backgroundOpacity)
                                                    .arg(m_settings.textOpacity)
                                                    .arg(m_settings.overlayOutline)
                                                    .arg(int(QGuiApplication::layoutDirection()))
                                                    .arg(font.key())
                                                + m_error;
    if (key == m_messageKey)
        return;
    m_messageKey = key;
    if (m_error.isEmpty()) {
        m_messageSize = {};
        m_renderer.setOverlay(Renderer::MessageLayer, QImage());
        return;
    }
    const QFontMetricsF metrics(font);
    const qreal padding = 10.0;
    const int flags = Qt::AlignHCenter | Qt::AlignTop | Qt::TextWordWrap;
    const QString text = isolated(m_error);
    const qreal maxText = std::max(120.0, std::min(560.0, width() - 2 * kComponentSpacing - 2 * padding));
    const QSizeF textSize = metrics.boundingRect(QRectF(0, 0, maxText, 1e6), flags, text).size();
    const QSizeF panel(std::ceil(textSize.width() + 2 * padding), std::ceil(textSize.height() + 2 * padding));
    const QSizeF logical(std::max(panel.width(), kWarningSign), kWarningSign + kWarningGap + panel.height());

    QImage image = overlayCanvas(logical, dpr);
    QPainter painter(&image);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setLayoutDirection(QGuiApplication::layoutDirection());
    drawWarningSign(painter, QRectF((logical.width() - kWarningSign) / 2.0, 0, kWarningSign, kWarningSign));
    const QRectF panelRect((logical.width() - panel.width()) / 2.0, kWarningSign + kWarningGap, panel.width(), panel.height());
    painter.setPen(Qt::NoPen);
    painter.setBrush(m_settings.panelBackground(activeTheme()));
    painter.drawRoundedRect(panelRect, kPanelRadius, kPanelRadius);
    painter.setFont(font);
    drawPanelText(painter, panelRect.adjusted(padding, padding, -padding, -padding), flags, text,
                  m_settings.panelText(activeTheme().valueGrey), m_settings.overlayOutline);
    painter.end();
    m_messageSize = image.size();
    m_renderer.setOverlay(Renderer::MessageLayer, image);
}

InfoBarVisibility ViewerWindow::infoBarMode() const
{
    if (!m_settings.showInfoBar)
        return InfoBarVisibility::Hidden;
    return m_settings.infoBarVisibility; // the same in a window and in full screen (D-113)
}

bool ViewerWindow::infoBarVisible() const
{
    // Not while the toolbar's "…" menu is open over its place: its rows would read through it.
    if (m_infoBarSize.isEmpty() || m_infoBarHide.hidden() || m_mainToolbar.menuOpen())
        return false;
    switch (infoBarMode()) {
    case InfoBarVisibility::Always: return true;
    case InfoBarVisibility::Hover: return m_pointerAtTop;
    case InfoBarVisibility::Hidden: break;
    }
    return false;
}

double ViewerWindow::topActivationHeight() const
{
    // The top band, and the information bar itself once it is shown, below the toolbar where it is on;
    // with the slideshow's toolbar below the bar, down to that toolbar too (reaching for it must not
    // hide the bar, which would move the toolbar up from under the pointer).
    const double dpr = devicePixelRatio();
    const double above = mainToolbarReserve();
    double band = std::max(48.0, above + m_infoBarSize.height() / dpr + 2 * kComponentSpacing);
    if (m_slideshowBarShown)
        band = std::max(band, above + m_infoBarSize.height() / dpr + kComponentSpacing + m_slideshowBar.size().height()
                                  + 2 * kComponentSpacing);
    return band;
}

void ViewerWindow::setPointerAtTop(bool atTop)
{
    if (atTop) {
        m_infoBarTimer.stop();
        if (!m_pointerAtTop) {
            m_pointerAtTop = true;
            requestUpdate();
        }
    } else if (m_pointerAtTop && !m_infoBarTimer.isActive()) {
        m_infoBarTimer.start(m_settings.autoHideMs); // the one delay (D-113)
    }
}

QStringList ViewerWindow::infoBarParts(const QList<InfoBarField> &fields, int *nameIndex) const
{
    const QLocale locale;
    const bool hasImage = m_image.width > 0;
    QStringList parts;
    for (InfoBarField field : fields) {
        switch (field) {
        case InfoBarField::Name:
            if (nameIndex)
                *nameIndex = int(parts.size());
            parts << displayFileName(QFileInfo(m_image.path).fileName());
            break;
        case InfoBarField::Dimensions:
            if (hasImage)
                parts << QStringLiteral("%1 × %2").arg(locale.toString(m_image.sourceWidth),
                                                      locale.toString(m_image.sourceHeight));
            break;
        case InfoBarField::FileSize:
            if (m_image.fileSize >= 0)
                parts << fileSizeText(m_image.fileSize, locale);
            break;
        case InfoBarField::Zoom:
            if (hasImage)
                parts << tr("%1 %").arg(zoomNumber(percentZoom(), locale));
            break;
        case InfoBarField::ColorSpace:
            if (hasImage)
                parts << m_image.colour.description;
            break;
        case InfoBarField::Modified:
            if (m_image.modified.isValid())
                parts << locale.toString(m_image.modified, QLocale::ShortFormat);
            break;
        case InfoBarField::Position:
            if (m_index >= 0 && m_files.value(m_index) == m_image.path)
                parts << QStringLiteral("%1 / %2").arg(locale.toString(m_index + 1), locale.toString(m_files.size()));
            break;
        case InfoBarField::Output:
            if (!m_renderer.output().description.isEmpty()) // none before the first frame
                parts << m_renderer.output().description;
            break;
        }
    }
    return parts;
}

void ViewerWindow::updateInfoBar()
{
    if (!m_rendererReady)
        return;
    QStringList parts;
    int nameIndex = -1; // where the file name is among the parts shown
    // Hidden: nothing to paint or upload on every zoom step.
    if (!m_image.path.isEmpty() && infoBarMode() != InfoBarVisibility::Hidden)
        parts = infoBarParts(m_settings.infoBarFields, &nameIndex);
    const qreal dpr = devicePixelRatio();
    const QString key = parts.isEmpty() ? QString() // hidden, whatever the window's size
                                        : parts.join(QChar(0x1f)) + QStringLiteral("|%1|%2|%3|%4|%5|%6|%7|%8")
                                                                         .arg(int(activeTheme().scheme)) // the theme's colours (D-164)
                                                                         .arg(m_settings.backgroundOpacity)
                                                                         .arg(m_settings.textOpacity)
                                                                         .arg(m_settings.overlayOutline)
                                                                         .arg(width())
                                                                         .arg(dpr)
                                                                         .arg(int(QGuiApplication::layoutDirection()))
                                                                         .arg(QGuiApplication::font().key());
    if (key == m_infoBarKey)
        return;
    m_infoBarKey = key;
    if (parts.isEmpty()) {
        m_infoBarSize = {};
        m_renderer.setOverlay(Renderer::InfoBarLayer, QImage());
        requestUpdate();
        return;
    }

    const QFont font = QGuiApplication::font();
    const QFontMetricsF metrics(font);
    const qreal paddingX = 14.0, paddingY = 6.0;
    const qreal maxText = std::max(60.0, width() - 2 * kComponentSpacing - 2 * paddingX);
    QString text = parts.join(kFieldSeparator);
    // Too wide: shorten the file name first (it is usually the longest part), then the line.
    if (metrics.horizontalAdvance(text) > maxText && nameIndex >= 0) {
        QStringList others = parts;
        others.removeAt(nameIndex);
        const qreal rest = metrics.horizontalAdvance(others.join(kFieldSeparator) + kFieldSeparator);
        parts[nameIndex] = metrics.elidedText(parts.at(nameIndex), Qt::ElideMiddle, std::max(60.0, maxText - rest));
    }
    for (QString &part : parts)
        part = isolated(part);
    text = metrics.elidedText(parts.join(kFieldSeparator), Qt::ElideRight, maxText);
    const QSizeF logical(std::ceil(metrics.horizontalAdvance(text) + 2 * paddingX),
                         std::ceil(metrics.height() + 2 * paddingY));

    QImage bar = overlayCanvas(logical, dpr);
    QPainter painter(&bar);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setLayoutDirection(QGuiApplication::layoutDirection());
    painter.setPen(Qt::NoPen);
    painter.setBrush(m_settings.panelBackground(activeTheme()));
    painter.drawRoundedRect(QRectF(QPointF(0, 0), logical), kPanelRadius, kPanelRadius);
    painter.setFont(font);
    const QRectF textRect(paddingX, paddingY, logical.width() - 2 * paddingX, metrics.height());
    drawPanelText(painter, textRect, Qt::AlignCenter, text, m_settings.panelText(activeTheme().valueGrey),
                  m_settings.overlayOutline);
    painter.end();

    m_infoBarSize = bar.size();
    m_renderer.setOverlay(Renderer::InfoBarLayer, bar);
    requestUpdate();
}

QRectF ViewerWindow::infoPanelRect() const
{
    if (m_panelSize.isEmpty())
        return {};
    const double dpr = devicePixelRatio();
    const double margin = kComponentSpacing * dpr;
    const double x = QGuiApplication::layoutDirection() == Qt::RightToLeft ? deviceSize().width() - margin - m_panelSize.width()
                                                                          : margin;
    // Above the gallery while it shows; down in its place while it hides by itself (D-113).
    const double below = galleryShown() ? m_gallery.reserve() * dpr : 0.0;
    return QRectF(QPointF(std::round(x), std::round(deviceSize().height() - margin - below - m_panelSize.height())),
                  QSizeF(m_panelSize));
}

QRectF ViewerWindow::messageRect() const
{
    if (m_messageSize.isEmpty())
        return {};
    return QRectF(QPointF(std::round((deviceSize().width() - m_messageSize.width()) / 2.0),
                          std::round((deviceSize().height() - m_messageSize.height()) / 2.0)),
                  QSizeF(m_messageSize));
}

void ViewerWindow::placeOverlays(Renderer::Frame *frame) const
{
    if (galleryShown())
        frame->overlayRects[Renderer::GalleryLayer] = m_gallery.rect();
    frame->overlayRects[Renderer::MessageLayer] = messageRect();
    frame->overlayRects[Renderer::InfoLayer] = infoPanelRect();
    frame->overlayRects[Renderer::InfoBarLayer] = infoBarRect();
    frame->overlayRects[Renderer::ToolbarLayer] = mainToolbarRect();
    frame->overlayRects[Renderer::SlideshowLayer] = slideshowToolbarRect();
    placePicker(frame); // the color picker's panel, loupe and swatches (D-115)
    frame->overlayRects[Renderer::TooltipLayer] = tipRect(); // over everything (D-116)
    if (m_hoverZone == Zone::Previous || m_hoverZone == Zone::Next) // one at a time: one layer (D-140)
        frame->overlayRects[Renderer::NavigationButtonLayer] = zoneButtonRect(m_hoverZone);
    placeMagnifier(frame); // under every layer (D-125)
}

const Image &ViewerWindow::panelImage() const
{
#ifdef IMAGEVIEWER_COMPARISON
    if (m_panelSecond && secondShown()) // A/B comparison (D-140): B under the pointer
        return m_second;
#endif
    return m_image;
}

QRectF ViewerWindow::infoBarRect() const
{
    if (!infoBarVisible())
        return {};
    // Centred below the toolbar (D-112).
    return QRectF(QPointF(std::round((deviceSize().width() - m_infoBarSize.width()) / 2.0),
                          std::round((kComponentSpacing + mainToolbarReserve()) * devicePixelRatio())),
                  QSizeF(m_infoBarSize));
}

void ViewerWindow::updateNavigationButtons()
{
    if (!m_rendererReady)
        return;
    const int pixels = int(std::lround(kNavigationButtonSize * devicePixelRatio()));
    const bool pressed = m_pressZone != Zone::None && m_pressZone == m_hoverZone && !m_pressMoved;
    const QColor disc = pressed ? m_settings.highlightTile(activeTheme(), false) : m_settings.panelBackground(activeTheme());
    const QColor ink = m_settings.panelText(activeTheme().valueGrey);
    m_renderer.setOverlay(Renderer::NavigationButtonLayer,
                          m_hoverZone == Zone::Previous || m_hoverZone == Zone::Next
                              ? navigationButton(m_hoverZone == Zone::Next, pixels, disc, ink)
                              : QImage());
    requestUpdate();
}

QRectF ViewerWindow::zoneButtonRect(Zone zone) const
{
    const double dpr = devicePixelRatio();
    const double pixels = std::round(kNavigationButtonSize * dpr);
    const double zoneWidth = sideZoneWidth() * dpr;
    const double centreX = zone == Zone::Previous ? zoneWidth / 2.0 : deviceSize().width() - zoneWidth / 2.0;
    // Whole device pixels: the button texture is sampled 1:1.
    return QRectF(QPointF(std::round(centreX - pixels / 2.0), std::round((deviceSize().height() - pixels) / 2.0)),
                  QSizeF(pixels, pixels));
}
