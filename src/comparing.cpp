// ViewerWindow, part 12: the A/B comparison (D-138, D-140), a module of its own. Built only with the
// CMake option IMAGEVIEWER_COMPARISON; every point where the rest of the window meets it is marked
// "A/B comparison (D-140)" (or D-142). The image open is A; B is chosen with Ctrl+B. In another folder, a
// B of a related name follows A by name, a batch (Comparison::counterpart()); any other B stays, a
// reference, and the arrows move it through its folder while A stays (D-142). B's folder and the B shown
// are watched on disk as A's. B is decoded through A's path (the decode thread, the worker processes,
// DecodeMemory) and kept in the preload cache beside A (retained()); the screen changes a pair at a time,
// once the new A and its B are both ready. Here its commands and menu, B chosen, listed, watched and moved,
// and the pair's schedule; on screen, comparingview.cpp.
#include "viewer.h"

#include "folder.h"

#include <QActionGroup>
#include <QCursor>
#include <QFileInfo>
#include <QLoggingCategory>
#include <QMenu>
#include <QtConcurrent/QtConcurrentRun>

#include <algorithm>
#include <utility>

// The comparison turned on and off, its mode, B chosen and shown, the divider: the tests read it.
Q_LOGGING_CATEGORY(lcComparison, "imageviewer.comparison", QtWarningMsg)

namespace {
constexpr int kToggleHintMs = 5000;    // the toggle's hint on screen, 5 s (the owner, D-145)...
constexpr int kToggleHintRestMs = 500; // ...then while the pointer is on it, looked at again this often

const char *modeName(Comparison::Mode mode)
{
    switch (mode) {
    case Comparison::Mode::Wipe: return "wipe";
    case Comparison::Mode::Toggle: return "toggle";
    case Comparison::Mode::SideBySide: return "side by side";
    case Comparison::Mode::Difference: return "difference";
    }
    return "";
}

Comparison::Mode modeOf(ViewerWindow::Command command)
{
    switch (command) {
    case ViewerWindow::Command::CompareToggle: return Comparison::Mode::Toggle;
    case ViewerWindow::Command::CompareSideBySide: return Comparison::Mode::SideBySide;
    case ViewerWindow::Command::CompareDifference: return Comparison::Mode::Difference;
    default: return Comparison::Mode::Wipe;
    }
}
} // namespace

bool ViewerWindow::isComparisonCommand(Command command)
{
    switch (command) {
    case Command::Comparison:
    case Command::Compare:
    case Command::CompareWipe:
    case Command::CompareToggle:
    case Command::CompareSideBySide:
    case Command::CompareDifference:
    case Command::LoadComparisonA:
    case Command::LoadComparisonB:
    case Command::SwapComparison: return true;
    default: return false;
    }
}

QString ViewerWindow::comparisonCommandText(Command command) const
{
    switch (command) {
    //: The A/B comparison's menu and toolbar button: the image open (A) beside another (B).
    case Command::Comparison: return tr("A/B Comparison");
    //: Turns the A/B comparison on and off.
    case Command::Compare: return tr("Show Comparison");
    //: The A/B comparison's mode: a divider dragged across the image, A on one side, B on the other.
    case Command::CompareWipe: return tr("Wipe");
    //: The A/B comparison's mode: A and B in the same place, one at a time, a click or a key showing the other.
    case Command::CompareToggle: return tr("Toggle A/B");
    //: The A/B comparison's mode: A and B each in one half of the window.
    case Command::CompareSideBySide: return tr("Side by Side");
    //: The A/B comparison's mode: a map of the colour difference between A and B.
    case Command::CompareDifference: return tr("Difference");
    case Command::LoadComparisonA: return tr("Load Image A…");
    case Command::LoadComparisonB: return tr("Load Image B…");
    case Command::SwapComparison: return tr("Swap A and B");
    default: return {};
    }
}

bool ViewerWindow::isComparisonCommandEnabled(Command command) const
{
    const bool hasImage = m_image.width > 0;
    switch (command) {
    case Command::Compare: return m_comparison.on() || hasImage; // one on can always be turned off
    case Command::LoadComparisonA: return true;                    // with no image, as Open
    case Command::SwapComparison: return m_comparison.on();
    default: return hasImage; // its menu, its modes, B
    }
}

bool ViewerWindow::isComparisonCommandChecked(Command command) const
{
    switch (command) {
    case Command::Comparison: // the toolbar button's disc while it is on
    case Command::Compare: return m_comparison.on();
    default: return m_comparison.on() && m_comparison.mode() == modeOf(command); // the mode shown; none while off
    }
}

void ViewerWindow::executeComparison(Command command)
{
    switch (command) {
    case Command::Comparison: showComparisonMenu(QCursor::pos(screen())); break;
    case Command::Compare: setComparisonOn(!m_comparison.on()); break;
    case Command::CompareWipe:
    case Command::CompareToggle:
    case Command::CompareSideBySide:
    case Command::CompareDifference: setComparisonMode(modeOf(command)); break;
    case Command::LoadComparisonA: loadComparisonImage(false); break;
    case Command::LoadComparisonB: loadComparisonImage(true); break;
    case Command::SwapComparison:
        m_comparison.swap();
        if (m_comparison.mode() == Comparison::Mode::Toggle) {
            qCInfo(lcComparison) << "toggle shows" << (m_comparison.showsSecond() ? "B" : "A");
            hideToggleHint(); // it was read (D-145)
        } else {
            qCInfo(lcComparison) << "swapped" << m_comparison.swapped();
        }
        clampPan(); // side by side: A's half moves
        updateCursor();
        updateOverlay();
        requestUpdate();
        break;
    default: break;
    }
}

void ViewerWindow::fillComparisonMenu(QMenu *menu)
{
    // Show Comparison first, set apart, ticked while it is on: the menu's way to turn it off, as A (the
    // owner, D-145, which brings back D-140's); its modes, the one shown ticked: a mode chosen shows the
    // comparison in it, the ticked one chosen again turns it off (D-142); loading A and B; the swap last.
    addCommand(menu, Command::Compare);
    menu->addSeparator();
    auto *modes = new QActionGroup(menu);
    modes->setExclusionPolicy(QActionGroup::ExclusionPolicy::ExclusiveOptional);
    for (const Command command : {Command::CompareWipe, Command::CompareToggle, Command::CompareSideBySide,
                                  Command::CompareDifference})
        modes->addAction(addCommand(menu, command));
    menu->addSeparator();
    addCommand(menu, Command::LoadComparisonA);
    addCommand(menu, Command::LoadComparisonB);
    menu->addSeparator();
    addCommand(menu, Command::SwapComparison);
}

void ViewerWindow::showComparisonMenu(const QPoint &globalPos)
{
    QMenu menu; // the toolbar's button
    fillComparisonMenu(&menu);
    popUpMenu(menu, globalPos);
}

void ViewerWindow::setComparisonOn(bool on)
{
    if (on == m_comparison.on())
        return;
    if (on && m_comparison.chosen().isEmpty()) {
        loadComparisonImage(true); // no B yet: its dialog, which turns the comparison on (D-140)
        return;
    }
    m_comparison.setOn(on);
    qCInfo(lcComparison) << (on ? "comparison on" : "comparison off") << modeName(m_comparison.mode());
    if (on && m_comparison.mode() == Comparison::Mode::Toggle)
        showToggleHint(); // the toggle starts (D-145)
    if (!on) {
        hideToggleHint();
        // B's pixels go; its path stays for the session (D-140). An A held for its B shows now.
        clearSecond();
        m_dividerDrag = false;
        forgetSecondFolder();
        if (std::optional<WaitingImage> held = std::exchange(m_firstWaiting, std::nullopt);
            held && held->image.path == currentPath())
            showImage(std::move(held->image), held->limit);
    }
    clampPan(); // side by side lays the image out in half the window
    updateCursor();
    updateOverlay();
    scheduleWork(); // B decoded, or the cache's list without it
    requestUpdate();
}

void ViewerWindow::setComparisonMode(Comparison::Mode mode)
{
    // A mode chosen shows the comparison in it; the one shown, chosen again, turns it off, as its tick
    // in the menu says (the owner, D-142).
    if (m_comparison.on() && mode == m_comparison.mode()) {
        setComparisonOn(false);
        return;
    }
    if (mode != m_comparison.mode()) {
        m_comparison.setMode(mode); // the toggle starts again with A, the sides as they were (D-145)
        qCInfo(lcComparison) << "mode" << modeName(mode);
        if (m_comparison.on() && mode == Comparison::Mode::Toggle)
            showToggleHint(); // the toggle starts (D-145)
        else
            hideToggleHint();
    }
    if (!m_comparison.on()) {
        setComparisonOn(true); // lays the window out for it
        return;
    }
    clampPan();
    updateCursor();
    updateOverlay();
    requestUpdate();
}

void ViewerWindow::loadComparisonImage(bool second, const QString &forA)
{
    // Ctrl+B with an image open; Ctrl+A at any time, as Open, then B's dialog when none is chosen. Either
    // turns the comparison on (D-140). B's names are learnt against A: the image open, or the one just
    // chosen with Ctrl+A (forA), which may not be decoded yet.
    const QString a = forA.isEmpty() ? m_image.path : forA;
    if (second && a.isEmpty())
        return;
    QString start;
    if (second && !m_comparison.chosen().isEmpty())
        start = m_comparison.pairing().folder; // where the last B was
    else if (!a.isEmpty())
        start = QFileInfo(a).absolutePath();
    else
        start = m_lastDirectory;
    const QString path = chooseImageFile(second ? tr("Load Image B") : tr("Load Image A"), start);
    if (path.isEmpty())
        return;
    if (!second) {
        openFile(path); // its folder, as Open; B follows it by name
        if (m_comparison.chosen().isEmpty())
            QMetaObject::invokeMethod(this, [this, path] { loadComparisonImage(true, path); }, Qt::QueuedConnection);
        else
            setComparisonOn(true);
        return;
    }
    m_comparison.choose(a, path);
    qCInfo(lcComparison).noquote() << "B chosen:" << QFileInfo(path).fileName()
                                   << (m_comparison.pairing().follows ? "follows A" : "stays");
    clearSecond();
    forgetSecondFolder(); // listed again: the folder may be another
    if (!m_comparison.on())
        setComparisonOn(true);
    else {
        updateOverlay();
        scheduleWork();
        requestUpdate();
    }
}

void ViewerWindow::setUpComparison()
{
    m_secondTimer.setSingleShot(true);
    m_secondTimer.setInterval(kFolderSettleMs);
    connect(&m_secondTimer, &QTimer::timeout, this, &ViewerWindow::refreshSecond);
    connect(&m_secondWatcher, &QFileSystemWatcher::directoryChanged, &m_secondTimer, qOverload<>(&QTimer::start));
    connect(&m_secondWatcher, &QFileSystemWatcher::fileChanged, &m_secondTimer, qOverload<>(&QTimer::start));
    m_toggleHintTimer.setSingleShot(true);
    connect(&m_toggleHintTimer, &QTimer::timeout, this, [this] {
        // While the pointer is on the hint it stays, for its "Don't show again" (D-145).
        if (m_pointerIn && toggleHintRect().contains(m_pointer * devicePixelRatio()))
            m_toggleHintTimer.start(kToggleHintRestMs);
        else
            hideToggleHint();
    });
}

void ViewerWindow::showToggleHint()
{
    // When Toggle A/B starts (the owner, D-145): how to flip A and B, unless the user said "Don't show
    // again" (Settings::toggleHint, which the Settings dialog turns on again).
    if (!m_settings.toggleHint)
        return;
    m_toggleHint = true;
    m_toggleHintTicked = false;
    m_toggleHintTimer.start(kToggleHintMs);
    qCInfo(lcComparison) << "toggle hint shown";
    updateOverlay();
    requestUpdate();
}

void ViewerWindow::hideToggleHint()
{
    m_toggleHintTimer.stop();
    m_toggleHintPress = false;
    if (!std::exchange(m_toggleHint, false))
        return;
    qCInfo(lcComparison) << "toggle hint hidden";
    updateOverlay();
    updateCursor();
    requestUpdate();
}

void ViewerWindow::tickToggleHint()
{
    // Ticked, the hint shows no more; unticked again before it goes, it does (D-145). Saved at once.
    m_toggleHintTicked = !m_toggleHintTicked;
    savePreference([show = !m_toggleHintTicked](Settings &s) { s.toggleHint = show; });
    qCInfo(lcComparison) << "toggle hint: don't show again" << m_toggleHintTicked;
    updateOverlay();
    requestUpdate();
}

QString ViewerWindow::secondPathFor(const QString &aPath) const
{
    if (aPath.isEmpty() || m_comparison.chosen().isEmpty())
        return {};
    if (!m_comparison.pairing().follows)
        return m_comparison.chosen(); // a reference: the same B for every A
    // By B's folder's names as last listed, none before. Every frame asks (secondShown()): each answer
    // is kept until the names change.
    if (!secondKnown())
        return {};
    auto it = m_counterparts.constFind(aPath);
    if (it == m_counterparts.constEnd()) {
        if (m_counterparts.size() >= 256) // a long walk through A's folder: the neighbours' come back at once
            m_counterparts.clear();
        it = m_counterparts.insert(aPath, m_comparison.counterpart(aPath, m_secondFiles));
    }
    return *it;
}

bool ViewerWindow::secondKnown() const
{
    return !m_comparison.pairing().follows || m_secondListed.folder == m_comparison.pairing().folder;
}

ViewerWindow::SecondListing ViewerWindow::wantedSecondListing() const
{
    // A batch's names whatever the window's filter: B follows A by its name. A reference's images as the
    // window sorts and filters its folder, for the arrows (D-142).
    SecondListing wanted;
    wanted.folder = m_comparison.pairing().folder;
    wanted.follows = m_comparison.pairing().follows;
    if (!wanted.follows) {
        wanted.sort = m_settings.sortBy;
        wanted.descending = m_settings.sortDescending;
        wanted.only = filterSuffixes(m_settings.folderFilter, m_settings.filterExtensions);
    }
    return wanted;
}

void ViewerWindow::listSecondFolder(bool again)
{
    // Off the interface's thread, as A's folder (a network share answers in milliseconds): a batch's
    // pairs wait for it (scheduleComparison()); a reference shows meanwhile, its arrows on the last listing.
    // Listed once, again for another order or filter, and `again` when the folder changed on disk.
    if (m_comparison.chosen().isEmpty())
        return;
    const SecondListing wanted = wantedSecondListing();
    if (!again && (m_secondListing.folder.isEmpty() ? m_secondListed == wanted : m_secondListing == wanted))
        return;
    m_secondListing = wanted;
    const quint64 generation = ++m_secondListingGeneration;
    QtConcurrent::run(&listImages, wanted.folder, wanted.sort, wanted.descending, wanted.only, m_comparison.chosen())
        .then(this, [this, generation](FolderListing listing) {
            if (generation != m_secondListingGeneration) // turned off, another B, or listed again meanwhile
                return;
            applySecondListing(std::move(listing.files));
        });
    watchSecond();
}

void ViewerWindow::applySecondListing(QStringList files)
{
    const qsizetype before = m_secondIndex;
    m_secondListed = std::exchange(m_secondListing, SecondListing());
    m_secondFiles = std::move(files);
    m_counterparts.clear();
    const QString chosen = m_comparison.chosen();
    m_secondIndex = m_secondFiles.indexOf(chosen);
    if (m_secondIndex < 0 && QFileInfo::exists(chosen)) {
        // The name as it was chosen may differ in case from the directory entry (Windows, macOS).
        const QString name = QFileInfo(chosen).fileName();
        for (qsizetype i = 0; i < m_secondFiles.size() && m_secondIndex < 0; ++i)
            if (QFileInfo(m_secondFiles.at(i)).fileName().compare(name, kFileNameCase) == 0)
                m_secondIndex = i;
    } else if (m_secondIndex < 0 && comparingReference()) {
        // The B compared was deleted or moved away: the next image takes its place, or the last, as A's
        // (applyListing()); with none, B's error says why (D-142).
        const qsizetype from = std::max<qsizetype>(-1, std::min(before, m_secondFiles.size()) - 1);
        qsizetype next = Comparison::stepB(m_secondFiles, from, +1, false, currentPath());
        if (next < 0)
            next = Comparison::endB(m_secondFiles, true, currentPath());
        if (next >= 0) {
            qCInfo(lcComparison).noquote() << "B gone:" << QFileInfo(chosen).fileName();
            moveSecond(next, +1);
            return;
        }
        if (m_second.path == chosen) { // decoded again: its error
            m_cache.remove(chosen);
            m_secondStale = true;
        }
    }
    updateOverlay(); // the labels; the arrows' buttons and side zones
    scheduleWork();
}

void ViewerWindow::forgetSecondFolder()
{
    ++m_secondListingGeneration; // a listing under way is dropped when it arrives
    m_secondListing = {};
    m_secondListed = {};
    m_secondFiles.clear();
    m_secondIndex = -1;
    m_counterparts.clear();
    m_secondTimer.stop();
    watchSecond(); // off: nothing; another B: its folder
}

void ViewerWindow::watchSecond()
{
    // B's folder (images added, removed, renamed) and the B shown (rewritten), as A's (D-142).
    QStringList wanted;
    if (m_comparison.on() && !m_comparison.chosen().isEmpty()) {
        wanted << m_comparison.pairing().folder;
        if (!m_second.path.isEmpty() && QFileInfo::exists(m_second.path))
            wanted << m_second.path;
    }
    const QStringList watched = m_secondWatcher.files() + m_secondWatcher.directories();
    QStringList gone, added;
    for (const QString &path : watched)
        if (!wanted.contains(path))
            gone << path;
    for (const QString &path : std::as_const(wanted))
        if (!watched.contains(path))
            added << path;
    if (!gone.isEmpty())
        m_secondWatcher.removePaths(gone);
    if (!added.isEmpty())
        m_secondWatcher.addPaths(added);
}

void ViewerWindow::refreshSecond()
{
    if (!m_comparison.on() || m_comparison.chosen().isEmpty())
        return;
    listSecondFolder(true); // a batch's names; a reference's arrows, or its B gone
    // The B shown rewritten (an editor saved it): decoded again, the A on screen kept (as reloadCurrent()).
    const QFileInfo info(m_second.path);
    if (!m_second.path.isEmpty() && info.exists()
        && (info.size() != m_second.fileSize || info.lastModified() != m_second.modified)) {
        qCInfo(lcComparison).noquote() << "B changed on disk:" << info.fileName();
        m_cache.remove(m_second.path);
        if (m_secondWaiting && m_secondWaiting->path == m_second.path)
            m_secondWaiting.reset();
        m_secondStale = true;
        scheduleWork();
    }
    watchSecond(); // replaced by a new file of the same name
}

bool ViewerWindow::comparingReference() const
{
    return m_comparison.on() && !m_comparison.chosen().isEmpty() && !m_comparison.pairing().follows
           && !currentPath().isEmpty();
}

bool ViewerWindow::secondAwaited() const
{
    // The arrows moved B and it is still being decoded: the slideshow waits for it, as for an A.
    return comparingReference() && m_second.path != m_comparison.chosen();
}

bool ViewerWindow::secondHasNeighbour(int delta) const
{
    return Comparison::stepB(m_secondFiles, m_secondIndex, delta, m_settings.loop, currentPath()) >= 0;
}

bool ViewerWindow::hasOtherSecond() const
{
    return Comparison::stepB(m_secondFiles, m_secondIndex, +1, true, currentPath()) >= 0;
}

void ViewerWindow::stepSecond(int delta)
{
    if (const qsizetype next = Comparison::stepB(m_secondFiles, m_secondIndex, delta, m_settings.loop, currentPath());
        next >= 0)
        moveSecond(next, delta);
}

void ViewerWindow::endSecond(bool last)
{
    if (const qsizetype end = Comparison::endB(m_secondFiles, last, currentPath()); end >= 0 && end != m_secondIndex)
        moveSecond(end, last ? -1 : +1);
}

void ViewerWindow::moveSecond(qsizetype index, int direction)
{
    // As goTo() for A: B decoded through the cache, the one on screen kept until it arrives (D-142).
    m_secondDirection = direction > 0 ? 1 : -1;
    m_secondIndex = index;
    m_comparison.moveTo(m_secondFiles.at(index));
    m_slideshow.restart();
    qCInfo(lcComparison).noquote() << "B moved to" << QFileInfo(m_comparison.chosen()).fileName();
    scheduleWork();
    updateOverlay();
}

QStringList ViewerWindow::comparedNeighbourhood() const
{
    // A, its B, then each neighbour and its B (D-140): with preloading off, A and B alone. A reference's B
    // is the same for every A and the arrows move it: A, B, then B's neighbours in its folder, first the
    // way the arrows last went (D-142).
    QStringList paths;
    const auto add = [&paths](const QString &path) {
        if (!path.isEmpty() && !paths.contains(path))
            paths << path;
    };
    const QString current = currentPath();
    if (comparingReference()) {
        add(current);
        add(m_comparison.chosen());
        if (m_settings.preload)
            for (const int delta : {m_secondDirection, -m_secondDirection})
                if (const qsizetype i = Comparison::stepB(m_secondFiles, m_secondIndex, delta, m_settings.loop, current);
                    i >= 0)
                    add(m_secondFiles.at(i));
        return paths;
    }
    for (const QString &a : m_settings.preload ? neighbourhood() : QStringList{current}) {
        add(a);
        add(secondPathFor(a));
    }
    return paths;
}

bool ViewerWindow::secondReady(const QString &bPath)
{
    if (bPath.isEmpty())
        return true; // no B: A shows with the sign
    const int limit = textureLimit(bPath);
    if (m_second.path == bPath && m_secondLimit == limit && !m_secondStale)
        return true; // on screen (or failed: not decoded again until the user comes back to it)
    if (m_secondWaiting && m_secondWaiting->path == bPath)
        return true;
    if (std::optional<Image> cached = m_cache.find(bPath, limit)) {
        m_secondWaiting = std::move(*cached);
        return true;
    }
    return false;
}

bool ViewerWindow::scheduleComparison()
{
    if (!m_comparison.on())
        return false;
    const QString a = currentPath();
    if (a.isEmpty())
        return false;
    // B's folder listed first for a batch's names, the screen keeping its pair meanwhile; again for a
    // reference's arrows when the window's order or filter changed. Changes on disk: refreshSecond().
    listSecondFolder();
    if (!secondKnown())
        return true;
    const QString b = secondPathFor(a);
    // What waits for a pair no longer wanted goes (the user moved on).
    if (m_firstWaiting && m_firstWaiting->image.path != a)
        m_firstWaiting.reset();
    if (m_secondWaiting && m_secondWaiting->path != b)
        m_secondWaiting.reset();
    if (!secondReady(b)) {
        // B first: the image on screen stays until the new A and its B are both ready. A decode of
        // another file (a neighbour, an image left) is stopped where it can be; A's own runs on.
        if (!m_decodeBusy)
            startDecode(b, textureLimit(b), 0);
        else if (m_jobPath != b && m_jobPath != a)
            m_jobCancel->store(true, std::memory_order_relaxed);
        return true;
    }
    if (m_firstWaiting && m_firstWaiting->image.path == a) { // A was ready first: the pair shows now
        WaitingImage held = std::move(*m_firstWaiting);
        m_firstWaiting.reset();
        showImage(std::move(held.image), held.limit);
    } else if (m_image.path == a && !needsDisplay(a, textureLimit(a))
               && (m_second.path != b || m_secondStale || (b.isEmpty() && m_second.width > 0))) {
        showSecond(); // A on screen, its B arrived (turned on, chosen anew, a lost device)
    }
    return false;
}

void ViewerWindow::secondDecoded(const Image &image, int limit)
{
    if (!m_comparison.on() || image.overPixelLimit)
        return;
    const QString b = secondPathFor(currentPath());
    if (b.isEmpty() || image.path != b || limit != textureLimit(b))
        return;
    m_secondWaiting = image; // the pixels are shared, not copied
}

bool ViewerWindow::holdForSecond(Image &image, int limit)
{
    // Only a new A that decoded: the same file again (a smaller texture, a lost device, the window's
    // SVG) and an error show at once.
    if (!m_comparison.on() || image.path == m_image.path || !image.isValid())
        return false;
    if (secondKnown() && secondReady(secondPathFor(image.path)))
        return false; // (B's folder still being listed: A waits for it)
    m_firstWaiting = WaitingImage{std::move(image), limit};
    qCInfo(lcComparison).noquote() << "A waits for its B:" << QFileInfo(m_firstWaiting->image.path).fileName();
    return true;
}

void ViewerWindow::showSecond()
{
    if (!m_comparison.on() || m_image.path.isEmpty() || !secondKnown())
        return; // (B's folder being listed: scheduleComparison() shows B once it is)
    const QString b = secondPathFor(m_image.path);
    if (b.isEmpty()) { // no counterpart: A with the sign "no B"
        if (!m_second.path.isEmpty() || m_secondWaiting)
            clearSecond();
        updateOverlay();
        return;
    }
    const int limit = textureLimit(b);
    if (m_second.path == b && m_secondLimit == limit && !m_secondStale)
        return;
    std::optional<Image> image;
    if (m_secondWaiting && m_secondWaiting->path == b)
        image = std::exchange(m_secondWaiting, std::nullopt);
    else if (std::optional<Image> cached = m_cache.find(b, limit))
        image = std::move(cached);
    if (!image)
        return; // being decoded: scheduleComparison() shows it
    m_secondWaiting.reset();
    if (image->isValid()) {
        m_renderer.setSecondImage(image->pixels, QSize(image->width, image->height), image->alternatePixels);
    } else {
        m_renderer.clearSecondImage();
    }
    if (!m_pickerOn || !image->isValid()) { // the cache keeps them, as A's; the window only while the color picker reads them
        image->pixels.reset();
        image->alternatePixels.reset();
    }
    m_second = std::move(*image);
    m_secondLimit = limit;
    m_secondStale = false;
    qCInfo(lcComparison).noquote() << "B shown:" << QFileInfo(m_second.path).fileName()
                                   << (m_second.error.isEmpty() ? QStringLiteral("%1x%2").arg(m_second.width).arg(m_second.height)
                                                                : m_second.error);
    // Watched as A (D-142); changed while it was being decoded, before the watch existed: looked at again.
    watchSecond();
    if (const QFileInfo shown(m_second.path);
        shown.exists() && (shown.size() != m_second.fileSize || shown.lastModified() != m_second.modified))
        m_secondTimer.start();
    if (comparingReference()) { // the arrows moved B: as an A arriving (showImage())
        if (!m_slideshow.waitsForScreen())
            m_slideshow.restart();
        setHoverZone(zoneAt(mapFromGlobal(QCursor::pos(screen()))));
    }
    clampPan(); // 100 % may have changed with it (comparisonUnit())
    updateOverlay();
    requestUpdate();
}

void ViewerWindow::clearSecond()
{
    m_renderer.clearSecondImage();
    m_second = Image();
    m_secondLimit = 0;
    m_secondStale = false;
    m_secondWaiting.reset();
}
