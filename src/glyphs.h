// The glyphs of the toolbar's buttons (D-87, D-112): drawn by us (D-86), lines in the panels' grey
// with round caps and joins on a 24-unit square, after the owner's reference (2026-11-18). Drawn
// rather than read from files: sharp at any device pixel ratio and in HDR, and one shape for every
// state of a button (its disc says hovered, pressed or on).
#pragma once

#include <QColor>
#include <QIcon>

#include <functional>
#include <initializer_list>

class QPainter;

enum class Glyph {
    // The commands' own, in the order of the command table.
    Open, OpenRecent, ShowInFolder, OpenWith, CopyImage, CopyPath, Rename, MoveToTrash, DeletePermanently, UndoTrash,
    Settings, Quit, Previous, Next, First, Last, ZoomIn, ZoomOut, Fit, FitWidth, FitHeight, Fill, ActualSize,
    LockZoom, FullScreen, Minimize, Info, InfoBar, GridLines, Checkerboard, Gallery, RotateClockwise,
    RotateCounterclockwise, FlipHorizontal, FlipVertical, ColorPicker, Magnifier,
#ifdef IMAGEVIEWER_COMPARISON
    Compare, // A/B comparison (D-140)
#endif
    ExposureUp, ExposureDown, ExposureReset, ToneMap, GainMap, ClipWarning, FalseColor, GamutWarning, Waveform,
    PlayPause, PreviousFrame, NextFrame, Slideshow,
    // The slideshow's states in its button's place, and the button of what a narrow toolbar cannot hold.
    Pause, Play, Stop, More,
    // The slideshow's first design, a picture on the screen, kept at the owner's word (2026-11-18).
    SlideshowPicture,
    // The menus' own (D-148): the context menu's submenus, and the commands that are no toolbar button.
    View, Image, ColorAndHdr, JumpTo, Help, Toolbar, FillScreen, CenterWindow, ClearRecent, OpenWithOther,
    MoreGridLines, FewerGridLines, WarningGamut, About, AboutQt,
#ifdef IMAGEVIEWER_COMPARISON
    LoadComparisonA, LoadComparisonB, SwapComparison, // A/B comparison (D-140)
    CompareWipe, CompareToggle, CompareSideBySide, CompareDifference, // ...and its modes
#endif
};

// A disabled row's or button's ink: about a third of the look's, as the toolbar's (D-112) and the
// menus' (D-148).
inline QColor disabledInk(QColor ink)
{
    ink.setAlphaF(ink.alphaF() * 0.35f);
    return ink;
}

// Draws `glyph` in `colour` on the 24-unit square at the painter's origin; scale the painter for
// another size. The painter's state is left as it was.
void drawGlyph(QPainter &painter, Glyph glyph, const QColor &colour);

// `glyph` as an icon for the widgets (the Settings dialog's list of buttons), at 16 to 32 pixels.
QIcon glyphIcon(Glyph glyph, const QColor &colour);

// An icon `draw` paints on a grid of `design` pixels (antialiased), at each of `sizes` logical pixels
// and the usual device pixel ratios: sharp on any screen. The glyphs' icons and appearance.cpp's.
QIcon drawnIcon(int design, std::initializer_list<int> sizes, const std::function<void(QPainter &)> &draw);
