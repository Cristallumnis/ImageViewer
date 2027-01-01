// ViewerWindow, part 3b: the information panel (P, D-34) with every detail of the image and its
// histogram (D-115), and the notices above it; one texture, drawn again when what it shows changes.
// updateOverlay() also brings everything else over the image up to date. Split from overlays.cpp,
// past 800 lines (D-08, D-169).
#include "viewer.h"

#include <QDir>
#include <QFileInfo>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLocale>
#include <QPainter>
#include <QScopeGuard>

#include <algorithm>
#include <cmath>
#include <utility>

Q_DECLARE_LOGGING_CATEGORY(lcPicker) // imageviewer.picker (pointertools.cpp): the tests read it
#ifdef IMAGEVIEWER_COMPARISON
Q_DECLARE_LOGGING_CATEGORY(lcComparison) // imageviewer.comparison (comparing.cpp)
#endif

namespace {
struct Row {
    QString label; // empty: the value spans both columns (messages)
    QString value;
    bool gapBefore = false; // first row of a section
    bool choice = false;    // the histogram's choice (D-116): a value that opens a menu, the plot below it
    QColor marker = {};     // a disc of this colour before the value; without a label, the row above's next line (D-180)
};
} // namespace

void ViewerWindow::updateOverlay()
{
    updateTitle();
    if (!m_rendererReady)
        return;
    updateGallery(); // the current image, the folder or the window's width may have changed
    updateMessage();
    updateMainToolbar();      // the window's width and the device pixel ratio may have changed
    updateSlideshowToolbar(); // likewise
    m_picker.setGainMap(m_settings.gainMap, QLocale());
    updatePicker();           // the color picker's panel: its look, its values (D-115)
    followHeadroom();
#ifdef IMAGEVIEWER_COMPARISON
    updateComparisonLabels(); // A/B comparison (D-140): its labels and the difference's legend
#endif
    updateInfoBar();
    // The quality checks' panels (D-169), stacked over these: placed once these are measured, drawn on every way out.
    const Scopes scopes = scopesWanted();
    const auto drawn = qScopeGuard([this, &scopes] { drawScopes(scopes); });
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
    const AlternateVersion *hdr = hdrVersion(image); // (D-183)
    const std::shared_ptr<const Histogram> counted = m_frameHistogram && &image == &m_image ? m_frameHistogram
                                                     : hdr                                  ? hdr->histogram
                                                                                            : image.histogram;
    const bool histogramRow = panel && image.width > 0 && image.error.isEmpty() && counted;
    const bool histogram = histogramRow && m_settings.histogram != HistogramMode::Off;
    // The color picker's panel goes between the information panel and the notices (D-115); its own
    // size here, the panel's width shared below (D-150).
    const bool picker = m_pickerOn && m_image.width > 0;
    const QSizeF pickerSize = picker ? m_picker.naturalSize() : QSizeF();
    // The panels stacked at the window's side, the information panel, the color picker's and the quality
    // checks', take the widest one's width, at once whichever opens first; the notices keep their own (the
    // owner, D-150). The information panel's is set below; the picker's here, through its minimum width.
    const auto stackPicker = [&](double minimum, double infoWidth, double infoOwn) {
        if (m_picker.setMinimumWidth(minimum))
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
        if (const QString gainMap = gainMapText(image, locale); !gainMap.isEmpty())
            //: The information panel's row about a photograph's gain map, which holds its HDR version; the term is usually kept in English.
            rows.append({tr("Gain map"), gainMap});
        const float brightest = hdr ? hdr->mix.alternatePeak : image.maxComponent;
        //: nits: candela per square metre, the unit of luminance.
        const QString peak = tr("%1× SDR white (≈%2 nits)")
                                 .arg(locale.toString(double(brightest), 'f', 2),
                                      locale.toString(double(brightest * color::kSdrReferenceWhiteNits), 'f', 0));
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
            const Renderer::Peaks shown = Renderer::shownPeaks(out, gainMapOf(image), image.maxComponent, image.maxLuminance);
            // In single precision, as the peak was divided: back to the very value the Output row rounds (D-174).
            const float toNits = out.nitsPerUnit;
            const double peakNits = double(stage.peak * toNits);
            const QString highlights = tr("Highlights");
            if (stage.sourcePeak > stage.peak) {
                //: nits: candela per square metre, the unit of luminance.
                QString line = tr("BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits")
                                   .arg(locale.toString(double(stage.sourcePeak * toNits), 'f', 0),
                                        locale.toString(peakNits, 'f', 0),
                                        locale.toString(color::eetfKneeNits(float(stage.sourcePeak * toNits),
                                                                            float(peakNits)),
                                                        'f', 0));
                if (double(shown.component) * stage.exposure * stage.scale * toNits > color::kPqPeakNits)
                    //: nits: candela per square metre, the unit of luminance.
                    line += dot + tr("clipped above %1 nits").arg(locale.toString(double(color::kPqPeakNits), 'f', 0));
                rows.append({highlights, line});
            } else if (shown.component * stage.exposure * stage.scale > stage.peak * shown.slack) {
                rows.append({highlights,
                             //: nits: candela per square metre, the unit of luminance.
                             (m_settings.toneMap ? tr("clipped above %1 nits (colors outside the output gamut)")
                                        //: nits: candela per square metre, the unit of luminance.
                                        : tr("clipped above %1 nits (tone mapping off)"))
                                 .arg(locale.toString(peakNits, 'f', 0))});
            }
            // Under it, the colour those pixels are painted in (the owner, D-180); not while False Color shows
            // another image in their place (D-169).
            if (frame.clipWarning)
                rows.append({rows.constLast().label == highlights ? QString() : highlights, tr("altered pixels highlighted"),
                             false, false, m_settings.clipColor});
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
    if (!messages.isEmpty() || !rows.isEmpty() || scopes.width > 0.0) {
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
                    .arg(m_histogramChoiceHover)
              + QStringLiteral("|%1|%2|%3|%4|%5")
                    .arg(scopes.width)
                    .arg(scopes.waveformHeight)
                    .arg(scopes.legendHeight)
                    .arg(scopes.room)
                    .arg(int(m_settings.scopesSide));
        for (const QList<Row> *list : {&messages, &rows}) {
            key += QChar(0x1d);
            for (const Row &row : *list)
                key += QChar(0x1e) + row.label + QChar(0x1f) + row.value + (row.gapBefore ? u'+' : u'-')
                       + (row.marker.isValid() ? row.marker.name() : QString());
        }
    }
    if (key == m_panelKey) {
        requestUpdate();
        return;
    }
    m_panelKey = key;

    m_histogramChoice = QRectF();
    const QFontMetricsF metrics(font);
    const qreal padding = 10.0, columnGap = 14.0, sectionGap = 6.0, lineHeight = metrics.height() + 2.0;
    // The histogram: 256 bins at least one logical pixel each, and 128 px tall (the owner, D-150).
    const qreal histogramWidth = Histogram::kBins, histogramHeight = 128.0, histogramGap = 2 * sectionGap;
    // A row's disc: as tall as a capital letter, and the space to its text.
    const qreal markerSize = std::round(metrics.capHeight()), markerRoom = markerSize + 6.0;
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
            if (row.label.isEmpty() && !row.marker.isValid()) {
                spanWidth = std::max(spanWidth, metrics.horizontalAdvance(row.value));
            } else {
                layout.labelWidth = std::max(layout.labelWidth, metrics.horizontalAdvance(row.label));
                valueWidth = std::max(valueWidth, metrics.horizontalAdvance(row.value) + (row.marker.isValid() ? markerRoom : 0.0));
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
    const double pickerWidth = picker ? std::min(pickerSize.width(), std::floor(width() - 2 * kComponentSpacing)) : 0.0;
    // From the bottom: the information panel, the picker's place and the quality checks' (their own
    // layers), the notices.
    m_pickerOffset = infoSize.isEmpty() ? 0.0 : infoSize.height() + kComponentSpacing;
    const double stackHeight = picker ? m_pickerOffset + pickerSize.height() : infoSize.isEmpty() ? 0.0 : infoSize.height();
    const double stackWidth = placeScopes(scopes, QSizeF(std::max(infoOwn, pickerWidth), stackHeight));
    const bool scopesStacked = m_scopesPlace.at == ScopesPlace::At::Stack;
    if (!infoSize.isEmpty())
        infoSize.setWidth(stackWidth);
    stackPicker(infoSize.isEmpty() && !scopesStacked ? 0.0 : stackWidth, infoSize.isEmpty() ? 0.0 : stackWidth, infoOwn);
    // The notices over all of them; over the quality checks' where the window is not tall enough.
    double noticesUp = stackHeight;
    if (!messageSize.isEmpty() && scopesStacked)
        noticesUp = std::max(stackHeight, std::min(m_scopesPlace.up + m_scopesPlace.height(), maxHeight - messageSize.height() - kComponentSpacing));
    const qreal between = messageSize.isEmpty() || noticesUp <= 0.0 ? 0.0 : kComponentSpacing;
    const QSizeF logical(std::max(messageSize.width(), infoSize.width()), messageSize.height() + between + noticesUp);
    if (logical.isEmpty()) { // the notices and the panel left no room
        m_panelSize = {};
        m_renderer.setOverlay(Renderer::InfoLayer, QImage());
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
                    const QColor ink = drawPlotWell(painter, plot);
                    drawHistogram(painter, plot, *counted, m_settings.histogram == HistogramMode::Colors, ink, Qt::transparent);
                    y += histogramHeight + histogramGap / 2;
                }
                continue;
            }
            if (row.label.isEmpty() && !row.marker.isValid()) {
                drawPanelText(painter, cell(0, y, inner), Qt::AlignLeft | Qt::AlignTop,
                              isolated(metrics.elidedText(row.value, Qt::ElideRight, inner)), valueColour, outline);
            } else {
                qreal valueX = labelColumn + columnGap;
                drawPanelText(painter, cell(0, y, labelColumn), Qt::AlignLeft | Qt::AlignTop,
                              metrics.elidedText(row.label, Qt::ElideRight, labelColumn), labelColour, outline);
                if (row.marker.isValid()) { // its edge the legend's samples', for a colour near the panel's
                    const QRectF place = cell(valueX, y, markerSize);
                    QColor edge = valueColour;
                    edge.setAlphaF(edge.alphaF() * 0.45f);
                    painter.setPen(QPen(edge, 1.0));
                    painter.setBrush(row.marker);
                    painter.drawEllipse(QRectF(place.left(), y + metrics.ascent() - markerSize, markerSize, markerSize));
                    valueX += markerRoom;
                }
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
    requestUpdate();
}

QString ViewerWindow::gainMapText(const Image &image, const QLocale &locale) const
{
    switch (image.gainMapProblem) {
    case GainMap::Problem::None: break;
    //: The information panel, after "Gain map": why the file's gain map is not used; the photograph shows without it.
    case GainMap::Problem::Metadata: return tr("not used (damaged metadata)");
    //: The information panel, after "Gain map": why the file's gain map is not used; "its image" is the map itself, a small image.
    case GainMap::Problem::Image: return tr("not used (its image is missing or damaged)");
    //: The information panel, after "Gain map": why the file's gain map is not used.
    case GainMap::Problem::Unsupported: return tr("not used (unsupported kind)");
    //: The information panel, after "Gain map": why the file's gain map is not used.
    case GainMap::Problem::Memory: return tr("not used (not enough memory)");
    }
    if (!image.alternate)
        return {};
    const GainMapMix &mix = image.alternate->mix;
    const auto appliedText = [&]() -> QString {
        if (!m_settings.gainMap)
            //: The information panel, after "Gain map": turned off by the user (the HDR Gain Map command).
            return tr("turned off");
        const int percent = int(std::lround(Renderer::gainWeight(m_renderer.output(), mix) * 100.0f));
        //: The information panel, after "Gain map": how much of it the display's brightness range uses, e.g. "80 % applied on this display".
        return tr("%1 % applied on this display").arg(locale.toString(percent));
    };
    //: The largest change of brightness a gain map makes, in photographic stops, e.g. "up to 2.3 stops".
    const QStringList parts = {gainMapTypeName(mix.type), tr("up to %1 stops").arg(locale.toString(double(mix.maxStops), 'f', 1)),
                               appliedText()};
    return parts.join(QStringLiteral("  ·  "));
}

QColor ViewerWindow::drawPlotWell(QPainter &painter, const QRectF &plot) const
{
    const QColor well(0, 0, 0, 90); // a shade deeper than the dark panel
    painter.save();
    painter.setPen(Qt::NoPen);
    painter.setBrush(well);
    if (activeTheme().scheme != kDarkTheme.scheme) {
        // In the light theme, the dark theme's well, its panel and that shade in one, so that the
        // histogram's three colours still add up to yellow, cyan, magenta and grey as in every RGB
        // histogram, and its curve of luminance in the dark theme's ink (the owner, D-164).
        const QColor under = m_settings.panelBackground(kDarkTheme);
        QColor dark(kDarkTheme.panel);
        dark.setAlphaF(under.alphaF() + well.alphaF() * (1.0f - under.alphaF()));
        painter.setBrush(dark);
        painter.setCompositionMode(QPainter::CompositionMode_Source); // in place of the white panel
    }
    painter.drawRoundedRect(plot, kHistogramRadius, kHistogramRadius);
    painter.restore();
    return m_settings.panelText(kDarkTheme.valueGrey);
}

const Image &ViewerWindow::panelImage() const
{
#ifdef IMAGEVIEWER_COMPARISON
    if (m_panelSecond && secondShown()) // A/B comparison (D-140): B under the pointer
        return m_second;
#endif
    return m_image;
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
