#include "menustyle.h"

#include "appearance.h"

#include <QAction>
#include <QFontMetrics>
#include <QMenu>
#include <QPainter>
#include <QPainterPath>
#include <QStyleOptionMenuItem>

#include <algorithm>

namespace {

constexpr char kGlyphProperty[] = "menuGlyph";

// The keys' column of `menu`, as QMenu measures it: the text after a tab, or the first key of an action
// that shows it (qmenu.cpp, QMenuPrivate::updateActionRects()). QMenu adds it to the widest row.
int keyColumn(const QMenu *menu)
{
    const QFontMetrics metrics = menu->fontMetrics();
    int width = 0;
    for (const QAction *action : menu->actions()) {
        if (action->isSeparator() || !action->isVisible())
            continue;
        const QString text = action->text();
        if (const qsizetype tab = text.indexOf(QLatin1Char('\t')); tab != -1)
            width = std::max(width, metrics.horizontalAdvance(text.mid(tab + 1)));
        else if (action->isShortcutVisibleInContextMenu() && !action->shortcut().isEmpty())
            width = std::max(width, metrics.horizontalAdvance(action->shortcut().toString(QKeySequence::NativeText)));
    }
    return width;
}

} // namespace

MenuStyle::MenuStyle() = default;

QColor MenuStyle::panelFor(const QPalette &palette)
{
    if (!isDarkPalette(palette))
        return QColor(kPanel);
    QColor window = palette.color(QPalette::Active, QPalette::Window);
    window.setAlpha(255); // opaque whatever the palette's alpha
    return window;
}

void MenuStyle::setLook(const Look &look)
{
    m_look = look;
}

void MenuStyle::apply(QMenu *menu)
{
    if (!menu)
        return;
    const auto take = [this](QMenu *m) {
        if (m->style() != this) {
            // As Qt's own styles make their translucent menus (its macOS and Windows 11 styles), before
            // the window exists: no frame nor shadow of the system's, the rounded panel ours alone.
            const bool rightToLeft = m->testAttribute(Qt::WA_RightToLeft);
            m->setAttribute(Qt::WA_TranslucentBackground);
            m->setAttribute(Qt::WA_OpaquePaintEvent, false);
            m->setAutoFillBackground(false);
            m->setWindowFlag(Qt::FramelessWindowHint);
            m->setWindowFlag(Qt::NoDropShadowWindowHint);
            m->setAttribute(Qt::WA_RightToLeft, rightToLeft);
            m->setStyle(this);
            // A submenu made while its menu opens (none yet: Open With's applications are rows) takes it too.
            connect(m, &QMenu::aboutToShow, this, [this, m] { apply(m); });
        }
        m->setFont(m_look.font); // a window of its own: a menu's font is never its parent's
    };
    take(menu);
    for (QMenu *submenu : menu->findChildren<QMenu *>())
        take(submenu);
}

void MenuStyle::setGlyph(QAction *action, Glyph glyph)
{
    action->setProperty(kGlyphProperty, int(glyph));
}

std::optional<Glyph> MenuStyle::glyph(const QAction *action)
{
    const QVariant value = action ? action->property(kGlyphProperty) : QVariant();
    return value.isValid() ? std::optional<Glyph>(Glyph(value.toInt())) : std::nullopt;
}

void MenuStyle::polish(QWidget *widget)
{
    // Nothing of the system's style on our menus: its translucency, opacity, palette or shadow (Qt's
    // Windows 11 style adds a drop shadow effect) would differ from one system to the next.
    if (!qobject_cast<QMenu *>(widget))
        QProxyStyle::polish(widget);
}

void MenuStyle::unpolish(QWidget *widget)
{
    if (!qobject_cast<QMenu *>(widget))
        QProxyStyle::unpolish(widget);
}

int MenuStyle::pixelMetric(PixelMetric metric, const QStyleOption *option, const QWidget *widget) const
{
    switch (metric) {
    case PM_MenuPanelWidth:
    case PM_MenuDesktopFrameWidth: return 0;
    case PM_MenuHMargin:
    case PM_MenuVMargin: return kPadding;
    // A submenu kMenuSpacing to the right of its menu, its first row level with the row that opened it:
    // QMenu puts it at the row's right edge, which is kPadding inside the panel, plus this
    // (qmenu.cpp, QMenu::internalDelayedPopup()).
    case PM_SubMenuOverlap: return kPadding + 1 + kMenuSpacing;
    default: return QProxyStyle::pixelMetric(metric, option, widget);
    }
}

int MenuStyle::styleHint(StyleHint hint, const QStyleOption *option, const QWidget *widget, QStyleHintReturn *data) const
{
    switch (hint) {
    case SH_Menu_Mask:            // the corners are the panel's, drawn translucent
    case SH_Menu_SupportsSections: // a section is a separator
        return 0;
    default: return QProxyStyle::styleHint(hint, option, widget, data);
    }
}

QSize MenuStyle::sizeFromContents(ContentsType type, const QStyleOption *option, const QSize &size, const QWidget *widget) const
{
    const auto *menu = qobject_cast<const QMenu *>(widget);
    if (type == CT_Menu && menu)
        return size; // the margins are the padding's, already in
    const auto *item = qstyleoption_cast<const QStyleOptionMenuItem *>(option);
    if (type != CT_MenuItem || !item || !menu)
        return QProxyStyle::sizeFromContents(type, option, size, widget);
    if (item->menuItemType == QStyleOptionMenuItem::Separator)
        return QSize(1, kSeparator);
    // The glyph's square, the name (`size`'s width, QMenu's measure of it), the gap to the keys' column
    // when the menu has one, and the end margin; QMenu then adds the keys' column to the widest row. A
    // submenu's chevron sits in that column, which it widens when it is narrower than the chevron.
    const int keys = keyColumn(menu);
    int width = kRow + kNameGap + size.width() + kEndMargin;
    if (item->menuItemType == QStyleOptionMenuItem::SubMenu)
        width += kKeyGap + std::max(0, kChevron - keys);
    else if (keys > 0)
        width += kKeyGap;
    return QSize(width, kRow);
}

void MenuStyle::drawPrimitive(PrimitiveElement element, const QStyleOption *option, QPainter *painter, const QWidget *widget) const
{
    if (!qobject_cast<const QMenu *>(widget)) {
        QProxyStyle::drawPrimitive(element, option, painter, widget);
        return;
    }
    switch (element) {
    case PE_PanelMenu: // the panel, on the window's transparent pixels
        painter->save();
        painter->setRenderHint(QPainter::Antialiasing);
        painter->setPen(Qt::NoPen);
        painter->setBrush(m_look.panel);
        painter->drawRoundedRect(QRectF(option->rect), m_look.radius, m_look.radius);
        painter->restore();
        return;
    case PE_FrameMenu: // none
        return;
    default:
        QProxyStyle::drawPrimitive(element, option, painter, widget);
    }
}

void MenuStyle::drawControl(ControlElement element, const QStyleOption *option, QPainter *painter, const QWidget *widget) const
{
    const auto *menu = qobject_cast<const QMenu *>(widget);
    const auto *item = qstyleoption_cast<const QStyleOptionMenuItem *>(option);
    if (element == CE_MenuEmptyArea && menu)
        return; // the panel is drawn already
    if (element != CE_MenuItem || !menu || !item) {
        QProxyStyle::drawControl(element, option, painter, widget);
        return;
    }
    const QRectF row(item->rect);
    const Qt::LayoutDirection direction = item->direction;
    // A part of the row, `from` its start (its left, or its right right to left) and `width` wide.
    const auto part = [&](double from, double width) {
        const QRectF logical(row.left() + from, row.top(), width, row.height());
        return direction == Qt::RightToLeft ? QRectF(row.right() - (logical.right() - row.left()), row.top(), width, row.height())
                                            : logical;
    };
    painter->save();
    painter->setRenderHint(QPainter::Antialiasing);
    painter->setPen(Qt::NoPen);
    if (item->menuItemType == QStyleOptionMenuItem::Separator) {
        QColor line = m_look.ink;
        line.setAlphaF(line.alphaF() * 0.25f);
        painter->setPen(QPen(line, 1.0));
        const double y = row.top() + kSeparator / 2.0;
        painter->drawLine(QPointF(row.left() + kPadding, y), QPointF(row.right() - kPadding, y));
        painter->restore();
        return;
    }
    const bool enabled = item->state & State_Enabled;
    if (enabled && (item->state & State_Selected)) { // under the pointer, or chosen with the keys
        painter->setBrush(m_look.hover);
        painter->drawRoundedRect(row.adjusted(0, 1, 0, -1), m_look.radius / 2, m_look.radius / 2);
    }
    const QColor ink = enabled ? m_look.ink : disabledInk(m_look.ink);
    const QRectF square = part(0, kRow);
    const bool checked = item->checkType != QStyleOptionMenuItem::NotCheckable && item->checked;
    if (const std::optional<Glyph> glyph = MenuStyle::glyph(menu->actionAt(item->rect.center()))) {
        if (checked) { // a switch that is on, as the current thumbnail
            painter->setBrush(m_look.on);
            painter->drawEllipse(square.center(), kDisc / 2.0, kDisc / 2.0);
        }
        painter->save();
        painter->translate(square.center() - QPointF(kGlyph / 2.0, kGlyph / 2.0));
        painter->scale(kGlyph / 24.0, kGlyph / 24.0);
        drawGlyph(*painter, *glyph, ink);
        painter->restore();
    } else if (checked && item->checkType == QStyleOptionMenuItem::Exclusive) { // the choice made: a dot
        painter->setBrush(ink);
        painter->drawEllipse(square.center(), 3.0, 3.0);
    } else if (checked) { // a switch without a glyph (none of ours): a check
        const QPointF c = square.center();
        painter->setPen(QPen(ink, 1.6, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
        const double s = direction == Qt::RightToLeft ? -1.0 : 1.0;
        painter->drawPolyline(QPolygonF({c + QPointF(-5 * s, 0), c + QPointF(-1.5 * s, 3.5), c + QPointF(5 * s, -4)}));
    }
    const qsizetype tab = item->text.indexOf(QLatin1Char('\t'));
    const QString name = tab == -1 ? item->text : item->text.left(tab);
    const QString key = tab == -1 ? QString() : item->text.mid(tab + 1);
    const double textStart = kRow + kNameGap;
    const QRectF text = part(textStart, row.width() - textStart - kEndMargin);
    const int flags = Qt::AlignVCenter | Qt::TextSingleLine | Qt::TextHideMnemonic;
    painter->setFont(item->font);
    painter->setPen(ink);
    painter->drawText(text, flags | int(QStyle::visualAlignment(direction, Qt::AlignLeft)), name);
    if (!key.isEmpty()) { // the panels' label grey (D-49), at the text's opacity
        const QColor grey(190, 190, 190, m_look.ink.alpha());
        painter->setPen(enabled ? grey : disabledInk(grey));
        painter->drawText(text, flags | int(QStyle::visualAlignment(direction, Qt::AlignRight)), key);
    }
    if (item->menuItemType == QStyleOptionMenuItem::SubMenu) { // a chevron, towards where the submenu opens
        const QRectF place = part(row.width() - kEndMargin - kChevron, kChevron);
        const double y = row.center().y();
        const bool rtl = direction == Qt::RightToLeft;
        QPainterPath chevron;
        chevron.moveTo(rtl ? place.right() : place.left(), y - 4);
        chevron.lineTo(rtl ? place.left() : place.right(), y);
        chevron.lineTo(rtl ? place.right() : place.left(), y + 4);
        painter->setPen(QPen(ink, 1.5, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
        painter->setBrush(Qt::NoBrush);
        painter->drawPath(chevron);
    }
    painter->restore();
}
