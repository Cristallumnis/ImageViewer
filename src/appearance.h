// The interface's icons (decision D-86): ours, the same on Windows, macOS and Linux, inside each
// system's own widgets, windows and dialogs; the application's theme, light or dark (D-164); and the
// user's font size (D-85).
#pragma once

#include "settings.h"

#include <QColor>
#include <QIcon>
#include <QMessageBox>
#include <QPalette>

#include <functional>

// The system's own widget style with our icons in it, in the scheme of the theme chosen (the owner,
// D-164), and the user's font size. Called once at startup, before any widget exists.
void applyAppearance(FontSize size, ThemeMode theme);
// The theme chosen in the Settings, at once.
void applyTheme(ThemeMode theme);
// The theme the application is in: the one chosen, or under ThemeMode::System the system's, followed as
// it changes; the dark one where the system names none.
const Theme &activeTheme();
// Called whenever the application changes theme or palette (the system's scheme followed, another
// theme chosen, Qt's own palette imposed or given back), for what is drawn with them to be drawn again.
void setThemeListener(std::function<void()> listener);
// A dark scheme's palette: a window darker than middle grey, under lighter text; a light scheme's: a
// window lighter than middle grey, under darker text.
inline bool isDarkPalette(const QPalette &palette)
{
    const int window = palette.color(QPalette::Active, QPalette::Window).lightness();
    return window < 128 && window < palette.color(QPalette::Active, QPalette::WindowText).lightness();
}
inline bool isLightPalette(const QPalette &palette)
{
    const int window = palette.color(QPalette::Active, QPalette::Window).lightness();
    return window >= 128 && window > palette.color(QPalette::Active, QPalette::WindowText).lightness();
}
// `palette` is of `theme`'s scheme.
inline bool isPaletteOf(const QPalette &palette, const Theme &theme)
{
    return theme.scheme == Qt::ColorScheme::Light ? isLightPalette(palette) : isDarkPalette(palette);
}
// The font size alone, when the user changes it.
void applyFontSize(FontSize size);

// The interface's text against the system's own size: 1 at Small, more at Medium and Large. For
// what is sized in pixels around text (the About dialog's text column).
qreal fontScale();

// Our sign for a message box's `icon`, 64 logical pixels, in the system's own box; centred against
// the text beside it where the box is Qt's own (Windows, Linux).
void setMessageIcon(QMessageBox &box, QMessageBox::Icon icon);

// A magnifying glass in `colour`, for search fields.
QIcon searchIcon(const QColor &colour);
