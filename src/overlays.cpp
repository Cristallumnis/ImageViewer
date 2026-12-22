// ViewerWindow, part 3: what is drawn over the image (decision D-34). The information panel (P)
// with every detail and the notices (infopanel.cpp), the compact information bar at the top (E14, I),
// the side-zone buttons (D-31) and an error's message. Each is a small premultiplied texture the
// renderer composites at SDR white, so none of them changes the viewport.
#include "viewer.h"

#include <QFileInfo>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLocale>
#include <QPainter>
#include <QPainterPath>

#include <algorithm>
#include <cmath>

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

} // namespace

QString zoomNumber(double zoom, const QLocale &locale)
{
    return zoom == 1.0 ? locale.toString(100) : locale.toString(zoom * 100.0, 'f', 1);
}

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
    frame->overlayRects[Renderer::ScopesLayer] = scopesRect(); // the quality checks' (D-169)
    frame->overlayRects[Renderer::InfoBarLayer] = infoBarRect();
    frame->overlayRects[Renderer::ToolbarLayer] = mainToolbarRect();
    frame->overlayRects[Renderer::SlideshowLayer] = slideshowToolbarRect();
    placePicker(frame); // the color picker's panel, loupe and swatches (D-115)
    frame->overlayRects[Renderer::TooltipLayer] = tipRect(); // over everything (D-116)
    if (m_hoverZone == Zone::Previous || m_hoverZone == Zone::Next) // one at a time: one layer (D-140)
        frame->overlayRects[Renderer::NavigationButtonLayer] = zoneButtonRect(m_hoverZone);
    placeMagnifier(frame); // under every layer (D-125)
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
