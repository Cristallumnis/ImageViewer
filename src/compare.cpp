// The A/B comparison (D-138, D-140): see compare.h.
#include "compare.h"

#include "color.h"  // nitsToPqDouble
#include "folder.h" // kFileNameCase

#include <QDir>
#include <QFileInfo>

#include <algorithm>
#include <cmath>

namespace {

// An affix is set off from the name by a character that is neither a letter nor a digit: "_4x", "@2x",
// "-upscaled", " (1)", ".final" at the name's end; "4x_" at its start.
bool affixAtEnd(const QString &affix)
{
    return !affix.isEmpty() && !affix.front().isLetterOrNumber();
}

bool affixAtStart(const QString &affix)
{
    return !affix.isEmpty() && !affix.back().isLetterOrNumber();
}

// ICtCp (ITU-R BT.2100) of a linear scRGB colour in working units: I, then T and P as ITU-R BT.2124
// scales them (T = Ct / 2). PQ (SMPTE ST 2084) in double precision, as image.frag's pqEncode().
std::array<double, 3> itp(const float rgb[3])
{
    constexpr double kNitsPerUnit = 203.0; // SDR white, ITU-R BT.2408 (color::kSdrReferenceWhiteNits)
    // BT.709 to BT.2020 (ITU-R BT.2087), as image.frag's BT709_TO_BT2020; outside BT.2020, none.
    const double r = 0.6274039 * rgb[0] + 0.3292830 * rgb[1] + 0.0433131 * rgb[2];
    const double g = 0.0690973 * rgb[0] + 0.9195404 * rgb[1] + 0.0113623 * rgb[2];
    const double b = 0.0163914 * rgb[0] + 0.0880133 * rgb[1] + 0.8955953 * rgb[2];
    const double R = std::max(r, 0.0) * kNitsPerUnit, G = std::max(g, 0.0) * kNitsPerUnit,
                 B = std::max(b, 0.0) * kNitsPerUnit;
    const double l = color::nitsToPqDouble((1688.0 * R + 2146.0 * G + 262.0 * B) / 4096.0);
    const double m = color::nitsToPqDouble((683.0 * R + 2951.0 * G + 462.0 * B) / 4096.0);
    const double s = color::nitsToPqDouble((99.0 * R + 309.0 * G + 3688.0 * B) / 4096.0);
    const double i = 0.5 * l + 0.5 * m;
    const double ct = (6610.0 * l - 13613.0 * m + 7003.0 * s) / 4096.0;
    const double cp = (17933.0 * l - 17390.0 * m - 543.0 * s) / 4096.0;
    return {i, 0.5 * ct, cp};
}

} // namespace

void Comparison::setOn(bool on)
{
    if (on && !m_on)
        m_showsSecond = false;
    if (on != m_on)
        m_line = QRectF(); // side by side's line drawn anew (D-165)
    m_on = on;
}

void Comparison::setMode(Mode mode)
{
    if (mode != m_mode) {
        m_showsSecond = false;
        m_line = QRectF(); // side by side's line drawn anew (D-165)
    }
    m_mode = mode;
}

void Comparison::swap()
{
    if (m_mode == Mode::Toggle)
        m_showsSecond = !m_showsSecond;
    else
        m_swapped = !m_swapped;
}

void Comparison::setDivider(double fraction)
{
    m_divider = std::isfinite(fraction) ? std::clamp(fraction, 0.0, 1.0) : 0.5;
}

Comparison::Pairing Comparison::learn(const QString &aPath, const QString &bPath)
{
    const QFileInfo a(aPath), b(bPath);
    Pairing p;
    p.folder = b.absolutePath();
    p.extension = b.suffix();
    const QString aBase = a.completeBaseName(), bBase = b.completeBaseName();
    // In A's own folder B is never a batch's: the arrows move B and A stays (the owner, D-142). Paths
    // compare as the file system does: "/Photos" is "/photos" on Windows and macOS.
    if (aBase.isEmpty() || bBase.isEmpty() || p.folder.compare(a.absolutePath(), kFileNameCase) == 0)
        return p;
    if (aBase == bBase) {
        p.follows = true;
    } else if (bBase.startsWith(aBase) && affixAtEnd(bBase.mid(aBase.size()))) {
        p.addSuffix = bBase.mid(aBase.size());
        p.follows = true;
    } else if (bBase.endsWith(aBase) && affixAtStart(bBase.left(bBase.size() - aBase.size()))) {
        p.addPrefix = bBase.left(bBase.size() - aBase.size());
        p.follows = true;
    } else if (aBase.startsWith(bBase) && affixAtEnd(aBase.mid(bBase.size()))) {
        p.dropSuffix = aBase.mid(bBase.size());
        p.follows = true;
    } else if (aBase.endsWith(bBase) && affixAtStart(aBase.left(aBase.size() - bBase.size()))) {
        p.dropPrefix = aBase.left(aBase.size() - bBase.size());
        p.follows = true;
    }
    return p;
}

void Comparison::choose(const QString &aPath, const QString &bPath)
{
    m_chosen = QFileInfo(bPath).absoluteFilePath();
    m_pairing = learn(aPath, bPath);
}

void Comparison::moveTo(const QString &bPath)
{
    m_chosen = QFileInfo(bPath).absoluteFilePath();
}

qsizetype Comparison::stepB(const QStringList &files, qsizetype at, int delta, bool loop, const QString &skip)
{
    const qsizetype n = files.size();
    if (at >= n)
        at = -1;
    const int direction = delta > 0 ? 1 : -1;
    qsizetype i = at >= 0 ? at : (direction > 0 ? -1 : n); // not listed: from the end it steps away from
    for (qsizetype steps = 0; steps < n; ++steps) {
        i += direction;
        if (i < 0 || i >= n) {
            if (!loop || at < 0)
                return -1;
            i = (i + n) % n;
        }
        if (i == at)
            return -1; // round the folder: no other image
        if (files.at(i).compare(skip, kFileNameCase) != 0) // A as opened may differ in case from its entry
            return i;
    }
    return -1;
}

qsizetype Comparison::endB(const QStringList &files, bool last, const QString &skip)
{
    const qsizetype n = files.size();
    for (qsizetype k = 0; k < n; ++k) {
        const qsizetype i = last ? n - 1 - k : k;
        if (files.at(i).compare(skip, kFileNameCase) != 0) // A as opened may differ in case from its entry
            return i;
    }
    return -1;
}

QString Comparison::counterpart(const QString &aPath, const QStringList &names) const
{
    if (m_chosen.isEmpty())
        return {};
    if (!m_pairing.follows)
        return m_chosen;
    const QFileInfo a(aPath);
    QString core = a.completeBaseName();
    if (!core.startsWith(m_pairing.dropPrefix) || !core.endsWith(m_pairing.dropSuffix)
        || core.size() <= m_pairing.dropPrefix.size() + m_pairing.dropSuffix.size())
        return {}; // not a name of the batch
    core = core.mid(m_pairing.dropPrefix.size(), core.size() - m_pairing.dropPrefix.size() - m_pairing.dropSuffix.size());
    const QString wanted = m_pairing.addPrefix + core + m_pairing.addSuffix;
    const QString self = a.absoluteFilePath();
    const QDir folder(m_pairing.folder);
    // The name's case as written, then any case (a case-sensitive file system may hold "Foo.PNG"); in
    // each, B's own extension first.
    for (const Qt::CaseSensitivity cs : {Qt::CaseSensitive, Qt::CaseInsensitive}) {
        QString found;
        for (const QString &name : names) {
            const QFileInfo candidate(name);
            if (candidate.completeBaseName().compare(wanted, cs) != 0)
                continue;
            const QString path = folder.absoluteFilePath(name);
            if (path.compare(self, kFileNameCase) == 0)
                continue; // never A against itself
            if (candidate.suffix().compare(m_pairing.extension, Qt::CaseInsensitive) == 0)
                return path;
            if (found.isEmpty())
                found = path;
        }
        if (!found.isEmpty())
            return found;
    }
    return {};
}

QRectF Comparison::placeInside(const QRectF &rect, const QSizeF &size)
{
    if (rect.isEmpty() || size.isEmpty())
        return {};
    const double scale = std::min(rect.width() / size.width(), rect.height() / size.height());
    const QSizeF placed = size * scale;
    return QRectF(rect.center() - QPointF(placed.width(), placed.height()) / 2.0, placed);
}

double Comparison::unitFactor(const QSizeF &a, const QSizeF &b)
{
    if (a.isEmpty() || b.isEmpty())
        return 1.0;
    // A at 1 device pixel per pixel: B's device pixels per pixel of its own, by extent.
    const QRectF placed = placeInside(QRectF(QPointF(), a), b);
    const double bScale = placed.width() / b.width();
    return bScale > 0.0 && std::isfinite(bScale) ? std::max(1.0, 1.0 / bScale) : 1.0;
}

QSizeF Comparison::viewSize(const QSizeF &window) const
{
    if (!m_on || m_mode != Mode::SideBySide)
        return window;
    return QSizeF(std::floor(window.width() / 2.0), window.height());
}

QPointF Comparison::viewOrigin(const QSizeF &window) const
{
    if (!m_on || m_mode != Mode::SideBySide || !m_swapped)
        return {};
    return QPointF(window.width() - std::floor(window.width() / 2.0), 0.0);
}

namespace {
// Where the two images lie in the window, A's and B's rectangles together, as far as the window shows them;
// the window where it shows neither.
QRectF imagesSpan(const Comparison::Layout &l, const QRectF &whole)
{
    const QRectF span = l.a.united(l.b).intersected(whole);
    return span.isEmpty() ? whole : span;
}
} // namespace

Comparison::Layout Comparison::layout(const QRectF &aRect, const QSizeF &bSize, const QSizeF &window) const
{
    Layout l;
    l.a = aRect;
    const QRectF whole(QPointF(), window);
    switch (m_mode) {
    case Mode::Wipe: {
        l.b = placeInside(aRect, bSize);
        // The divider as tall as the taller image and across the two alone, as far as the window shows
        // them, never beside them (the owner, D-165).
        const QRectF span = imagesSpan(l, whole);
        const double x = std::round(span.left() + m_divider * span.width());
        const QRectF left(0.0, 0.0, x, window.height()), right(x, 0.0, window.width() - x, window.height());
        l.clipA = m_swapped ? right : left;
        l.clipB = m_swapped ? left : right;
        l.dividerX = x;
        l.dividerSpan = span;
        break;
    }
    case Mode::Toggle:
        l.b = placeInside(aRect, bSize);
        (m_showsSecond ? l.clipB : l.clipA) = whole;
        break;
    case Mode::SideBySide: {
        // A is laid out in its half (viewOrigin()); B in the other, at the same place within it.
        const double half = std::floor(window.width() / 2.0), right = window.width() - half;
        const QRectF leftHalf(0.0, 0.0, half, window.height()), rightHalf(right, 0.0, half, window.height());
        l.b = placeInside(aRect, bSize).translated(m_swapped ? -right : right, 0.0);
        l.clipA = m_swapped ? rightHalf : leftHalf;
        l.clipB = m_swapped ? leftHalf : rightHalf;
        l.border = window.width() / 2.0;
        l.dividerSpan = imagesSpan(l, whole); // the line between the halves as tall as the images, as the wipe's (D-165)
        break;
    }
    case Mode::Difference:
        l.b = placeInside(aRect, bSize);
        l.clipA = whole;
        l.difference = true;
        break;
    }
    return l;
}

namespace {
// Pixel centres on a rectangle's top or left edge are in, on its bottom or right edge out (image.frag's within()).
bool holds(const QRectF &r, const QPointF &p)
{
    return r.width() > 0 && p.x() >= r.left() && p.x() < r.right() && p.y() >= r.top() && p.y() < r.bottom();
}
} // namespace

char Comparison::sideAt(const Layout &layout, const QPointF &p)
{
    // The clips never overlap: the wipe and side by side cut the window in two, the toggle and the
    // difference give it to one.
    return holds(layout.clipB, p) ? 'B' : holds(layout.clipA, p) ? 'A' : 0;
}

QRectF Comparison::holdLine(const QRectF &span, const QString &key)
{
    if (key != m_lineKey || m_line.isEmpty()) {
        m_lineKey = key;
        m_line = span;
    } else {
        m_line = m_line.united(span);
    }
    return m_line;
}

char Comparison::imageAt(const Layout &layout, const QPointF &p)
{
    const char side = sideAt(layout, p);
    return side != 0 && holds(side == 'B' ? layout.b : layout.a, p) ? side : 0;
}

double Comparison::deltaEItp(const float a[3], const float b[3])
{
    const std::array<double, 3> x = itp(a), y = itp(b);
    const double di = x[0] - y[0], dt = x[1] - y[1], dp = x[2] - y[2];
    return 720.0 * std::sqrt(di * di + dt * dt + dp * dp);
}

double Comparison::difference(const float a[4], const float b[4])
{
    const double overBlack = deltaEItp(a, b);
    if (a[3] == 1.0f && b[3] == 1.0f)
        return overBlack; // the same over white
    const float clearA = 1.0f - a[3], clearB = 1.0f - b[3];
    const float whiteA[3] = {a[0] + clearA, a[1] + clearA, a[2] + clearA};
    const float whiteB[3] = {b[0] + clearB, b[1] + clearB, b[2] + clearB};
    return std::max(overBlack, deltaEItp(whiteA, whiteB));
}

int Comparison::band(double deltaE)
{
    if (!(deltaE >= 0.0))
        return kBands - 1; // not a number: shown as the largest
    if (deltaE == 0.0)
        return 0;
    int band = 1;
    for (const double edge : kBandEdges) {
        if (deltaE < edge)
            break;
        ++band;
    }
    return band;
}

std::array<float, 3> Comparison::bandColour(int band)
{
    // Black where the files hold the same colour; a dark grey below the threshold of perception; then
    // blue, teal, green, yellow and red (image.frag's kBandColours).
    static constexpr std::array<std::array<int, 3>, kBands> kColours = {{
        {0, 0, 0}, {58, 58, 58}, {48, 96, 192}, {31, 158, 137}, {110, 206, 88}, {253, 231, 37}, {232, 56, 46}}};
    const std::array<int, 3> &c = kColours[std::size_t(std::clamp(band, 0, kBands - 1))];
    return {float(c[0]) / 255.0f, float(c[1]) / 255.0f, float(c[2]) / 255.0f};
}
