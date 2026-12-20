// The A/B comparison (O3; D-138, D-140): the image open (A) beside another (B), zoom and pan shared, in
// one of four modes. A module of its own: the CMake option IMAGEVIEWER_COMPARISON builds it or leaves it
// out (D-140 (3)); the window's glue is comparing.cpp, and the renderer only offers a second image
// (Renderer::Frame::Second). This class holds the comparison's state (on, the mode, the sides swapped, the
// image the toggle shows, the wipe's divider), how B follows A by name, the geometry that places B in A's
// view, and the difference's measure (ΔE_ITP, ITU-R BT.2124) with its colour bands: the CPU reference of
// image.frag's. Tested alone by tests/unit_tests.cpp (D-102).
#pragma once

#include <QPointF>
#include <QRectF>
#include <QSizeF>
#include <QString>
#include <QStringList>

#include <array>

class Comparison {
public:
    // In the order of their value (D-138): a divider dragged across the view, A at its left; A and B in
    // the same place, one at a time; the same region in each half of the window; a map of ΔE_ITP.
    enum class Mode { Wipe, Toggle, SideBySide, Difference };
    static constexpr std::array<Mode, 4> kModes = {Mode::Wipe, Mode::Toggle, Mode::SideBySide, Mode::Difference};

    bool on() const { return m_on; }
    // Turned on, the toggle shows A first.
    void setOn(bool on);
    Mode mode() const { return m_mode; }
    // Another mode: the toggle starts again with A, and what it showed never changes the sides (D-145).
    void setMode(Mode mode);
    // Shift+A (Swap A and B): in the toggle mode B shows instead of A, or A again (showsSecond()); in the
    // others A and B change sides (swapped()), and they keep them through the toggle (D-145). The
    // difference is the same either way.
    void swap();
    bool swapped() const { return m_swapped; }
    bool showsSecond() const { return m_showsSecond; }
    // The wipe's divider across the two images, 0 to 1 of their width in the window (the middle at first,
    // the owner, D-165): it stays where it was left, in proportion, as the window or the zoom changes it.
    double divider() const { return m_divider; }
    void setDivider(double fraction);

    // How B's file follows A's: B's base name is `addPrefix` + A's base name without `dropPrefix` and
    // `dropSuffix` + `addSuffix`, in B's folder, with any supported extension; or B stays (`follows`
    // false), a reference. Learnt from the pair the user chose (learn()).
    struct Pairing {
        QString folder; // B's, absolute
        QString dropPrefix, dropSuffix, addPrefix, addSuffix;
        QString extension; // B's own, preferred when several files have the name
        bool follows = false;
        bool operator==(const Pairing &) const = default;
    };
    // B chosen for A in another folder: the same base name, or one with an affix the other lacks at its
    // start or its end, set off by a character that is neither a letter nor a digit ("foo" and "foo_4x",
    // "foo@2x", "4x-foo"), follows A, a batch; any other pair stays (D-140 (1)), a reference: "photo1"
    // and "photo2" are two photos, and a B in A's own folder is always one (the owner, D-142).
    static Pairing learn(const QString &aPath, const QString &bPath);
    void choose(const QString &aPath, const QString &bPath); // the user's B: learns the pairing
    QString chosen() const { return m_chosen; }              // empty: none chosen; else the B that stays
    // A reference's B moved by the arrows to another image of its folder, the pairing kept (D-142).
    void moveTo(const QString &bPath);
    // The arrows while a reference is compared (D-142): A stays and B moves through its folder's images,
    // `files` in the window's order, passing over `skip` (A's file, in the same folder). The index of the
    // image `delta` (+1, -1) from `at`, round the ends with `loop`; from an end when `at` is -1 (B not
    // listed); -1: none other. endB(): the first or the last of them.
    static qsizetype stepB(const QStringList &files, qsizetype at, int delta, bool loop, const QString &skip);
    static qsizetype endB(const QStringList &files, bool last, const QString &skip);
    const Pairing &pairing() const { return m_pairing; }
    // B for A: the chosen B when it stays; else the file of `names` (B's folder's files, by name or by
    // path) with the pairing's name, B's own extension first, then in their order, the name's case first
    // as written, never A itself; empty: none ("no B").
    QString counterpart(const QString &aPath, const QStringList &names) const;

    // Where B lands in A's rectangle on screen: by extent, its own aspect kept, centred (D-138).
    static QRectF placeInside(const QRectF &rect, const QSizeF &size);
    // The zoom of the comparison's 100 % over A's own: one pixel of the image with more pixels per
    // device pixel (D-138), A's pixels enlarged as above 100 % when B has more. `a` and `b`: each image's
    // own pixels at its 100 %, as the view turns them.
    static double unitFactor(const QSizeF &a, const QSizeF &b);

    // Where A and B show this frame, device pixels; `aRect` is A's rectangle as the window lays it out in
    // the view (half the window in side by side, at the window's left), `window` the window's size.
    struct Layout {
        QRectF a, b;         // where each image lands
        QRectF clipA, clipB; // where each shows; empty: nowhere
        bool difference = false; // ΔE_ITP where both land
        double dividerX = -1.0;  // the wipe's divider; < 0: none
        double border = -1.0;    // side by side: where the halves meet; < 0: none
        // Where the divider's line runs, top to bottom: within the two images' place in the window, in the
        // wipe and side by side alike, and across it the wipe's reach (the owner, D-165).
        QRectF dividerSpan;
    };
    Layout layout(const QRectF &aRect, const QSizeF &bSize, const QSizeF &window) const;
    // The view the image is laid out in: half the window in side by side, the window otherwise.
    QSizeF viewSize(const QSizeF &window) const;
    // Where A's view starts in the window: its right half when A shows there.
    QPointF viewOrigin(const QSizeF &window) const;
    // Whose side `p` (device pixels) is on, by the clips alone: 'A', 'B', or 0 for neither. Beyond an
    // image's rectangle on its side, the view shows the window's background, never the other image.
    static char sideAt(const Layout &layout, const QPointF &p);
    // Which image shows at `p`: 'A', 'B', or 0 for none.
    static char imageAt(const Layout &layout, const QPointF &p);
    // Side by side's line as drawn (the owner, D-165, D-167): `span`, where the images lie this frame,
    // joined to the line as first drawn, so that it follows them as they grow and shrink but never gets
    // shorter than at its start; started anew for another `key` (another pair, another window) and
    // whenever the mode or the comparison starts again.
    QRectF holdLine(const QRectF &span, const QString &key);

    // ΔE_ITP (ITU-R BT.2124) between two colours in linear scRGB working units, premultiplied (1.0: SDR
    // white, 203 cd/m², BT.2408): the difference the files hold, before exposure and the output stage.
    static double deltaEItp(const float a[3], const float b[3]);
    // The difference the map shows between two such colours with their alpha (D-140, D-163): the larger of
    // deltaEItp() over black (the colours as they are) and over SDR white (each plus 1 - its alpha), so
    // that a difference in alpha shows whatever the colour; for two opaque colours, deltaEItp() itself.
    static double difference(const float a[4], const float b[4]);
    // Its bands, as the map shows them (D-140): exactly 0; below 1, beneath the threshold of perception;
    // 1, 2, 4, 8 and 16 or more. kBandEdges are the bands' lower ends from the third.
    static constexpr std::array<double, 5> kBandEdges = {1.0, 2.0, 4.0, 8.0, 16.0};
    static constexpr int kBands = 7;
    static int band(double deltaE);
    // A band's colour, sRGB-encoded 0 to 1, drawn as the interface's colours (at SDR white).
    static std::array<float, 3> bandColour(int band);

private:
    bool m_on = false;
    Mode m_mode = Mode::Wipe;
    bool m_swapped = false;     // A and B change sides (wipe, side by side)
    bool m_showsSecond = false; // the toggle shows B
    double m_divider = 0.5;
    QRectF m_line;     // side by side's line as first drawn (holdLine())
    QString m_lineKey; // ...for this pair in this window
    QString m_chosen;
    Pairing m_pairing;
};
