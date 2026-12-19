// The menus' look (D-148): every menu of ours, the context menu, the toolbar's (its buttons' and its
// "…"'s) and the information panel's histogram choice, drawn as the panels over the image and the same
// on Windows, macOS and Linux (the owner, 2026-12-10): rows of a glyph (glyphs.h), a name and a key on
// an opaque panel, the window colour of the theme's scheme (panelFor(), D-161, D-164), with round corners
// (D-160); the row under the pointer, or chosen with the keys, on the
// gallery's hovered tile; a switch that is on with the disc of the current thumbnail behind its glyph;
// an exclusive choice's dot while it is the one; a submenu's chevron in the keys' place. QMenu does all
// the rest, the keys, the submenus, the screen's edges and accessibility, and the system's own style
// still answers how a menu behaves (its delays, its keys); only the drawing and the sizes are ours.
// The macOS menu bar stays the system's (D-136).
#pragma once

#include "glyphs.h"

#include <QColor>
#include <QPalette>
#include <QFont>
#include <QProxyStyle>

#include <optional>

class QAction;
class QMenu;
struct Theme;

class MenuStyle final : public QProxyStyle {
public:
    struct Look {
        QColor panel; // behind the rows, opaque (panelFor())
        QColor ink;   // the glyphs and the names (the theme's panel text, at its opacity)
        QColor key;   // the keys (the theme's panel labels, at the text's opacity, D-49)
        QColor on;    // the disc behind a switch that is on (Settings::highlightTile(theme, false))
        QColor hover; // behind the row under the pointer (Settings::highlightTile(theme, true))
        QFont font;   // the rows' (the panels' own, QGuiApplication::font())
        double radius = 8.0; // the panel's corners (kPanelRadius)
        bool operator==(const Look &) const = default;
    };
    // Logical pixels, as the toolbar's "…" panel had them (D-113): a row is a glyph's square, the name,
    // and at the right the key, or a submenu's chevron.
    static constexpr int kRow = 32;
    static constexpr int kPadding = 6;      // inside the panel, around the rows
    static constexpr int kGlyph = 20;       // a little smaller than the toolbar's 24, as a menu's icons are
    static constexpr int kDisc = 28;        // behind a switch's glyph that is on
    static constexpr int kNameGap = 8;      // from the glyph's square to the name
    static constexpr int kKeyGap = 24;      // at least, from the longest name to the keys
    static constexpr int kEndMargin = 12;   // after the keys, or the chevron
    static constexpr int kChevron = 5;      // a submenu's chevron, wide
    static constexpr int kSeparator = 9;    // a separator's row, its line in the middle
    static constexpr int kMenuSpacing = 4;  // half kComponentSpacing: every menu from what opens it (D-151 to D-153)
    // Behind the rows: opaque (the owner, D-160). A menu is a window of its own, which the system's
    // compositor blends over the image as it chooses (Windows in linear light where Advanced Color is
    // on, and otherwise under Night light), so a translucent menu cannot match the panels over the
    // image. Its colour is the window colour of the palette of the theme's scheme, as the dialogs' behind
    // it (the owner, D-161, D-164); the theme's own (Theme::menuPanel) where the palette is of the other
    // scheme, under high contrast, the rows' ink kept legible.
    static QColor panelFor(const QPalette &palette, const Theme &theme);

    MenuStyle(); // over the system's own style, which still answers how a menu behaves
    void setLook(const Look &look);
    const Look &look() const { return m_look; }
    // `menu` and every submenu it holds take this style and the look's font, as a translucent window
    // without the system's frame and shadow; before it shows, and again for a submenu added later.
    void apply(QMenu *menu);
    // The glyph of an action's row; none: nothing, or an exclusive choice's dot while it is the one.
    static void setGlyph(QAction *action, Glyph glyph);
    static std::optional<Glyph> glyph(const QAction *action);

    void polish(QWidget *widget) override;
    void unpolish(QWidget *widget) override;
    using QProxyStyle::polish;
    using QProxyStyle::unpolish;
    int pixelMetric(PixelMetric metric, const QStyleOption *option, const QWidget *widget) const override;
    int styleHint(StyleHint hint, const QStyleOption *option, const QWidget *widget,
                  QStyleHintReturn *data) const override;
    QSize sizeFromContents(ContentsType type, const QStyleOption *option, const QSize &size,
                           const QWidget *widget) const override;
    void drawPrimitive(PrimitiveElement element, const QStyleOption *option, QPainter *painter,
                       const QWidget *widget) const override;
    void drawControl(ControlElement element, const QStyleOption *option, QPainter *painter,
                     const QWidget *widget) const override;

private:
    Look m_look;
};
