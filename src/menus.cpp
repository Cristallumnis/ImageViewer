// ViewerWindow, part 11 (D-08: split from commands.cpp, D-136): the menus. The context menu and the
// menus of their own (the toolbar's Open Recent, Open With, Grid Lines and A/B Comparison buttons, and
// its "…"), which Qt draws in our look (MenuStyle, D-148), and on macOS the menu bar, which the system
// draws: all made from the command table (D-30) by the same functions, and what any of them chose runs
// once it is gone, through run() (D-85).
#include "viewer.h"

#include <QActionGroup>
#include <QApplication>
#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>
#include <QMenu>
#include <QMenuBar>
#include <QLoggingCategory>
#include <QTranslator>

#ifdef Q_OS_MACOS
#include <CoreFoundation/CoreFoundation.h>
#include <objc/message.h>
#include <objc/runtime.h>
#endif

#include <iterator>
#include <utility>

Q_DECLARE_LOGGING_CATEGORY(lcCommands) // imageviewer.commands (commands.cpp)

// A submenu keeps the menus' spacing from its menu, half the components' (the owner, D-151).
static_assert(double(MenuStyle::kMenuSpacing) == kComponentSpacing / 2);

namespace {

// Whether a menu is the menu bar's, or one of its submenus: the system draws those.
bool inMenuBar(const QWidget *menu, const QMenuBar *bar)
{
    for (const QWidget *widget = menu; widget && bar; widget = widget->parentWidget()) {
        if (widget == bar)
            return true;
    }
    return false;
}

#ifdef Q_OS_MACOS
// Qt names the application menu's About and Settings items itself, in English ("About %1",
// "Preferences..."), through QCoreApplication::translate() in the contexts "QMenuBar" and
// "MAC_APPLICATION_MENU" (qcocoamenuitem.mm): this translator answers with our own translations of
// those two commands, the context menu's, in the language shown (the owner, D-96). Installed after
// the application's catalogs, so asked before them.
class ApplicationMenuTranslator : public QTranslator
{
public:
    QString about;    // "About %1": the application's name, which Qt puts in, as %1
    QString settings; // "Settings…"

    bool isEmpty() const override { return false; }
    QString translate(const char *context, const char *source, const char *, int) const override
    {
        if (qstrcmp(context, "MAC_APPLICATION_MENU") != 0 && qstrcmp(context, "QMenuBar") != 0)
            return {};
        if (qstrcmp(source, "About %1") == 0)
            return about;
        if (qstrcmp(source, "Preferences...") == 0)
            return settings;
        return {};
    }
};

// AppKit adds items of its own to a menu it takes for the Edit menu, once the application has launched
// and again when it likes: AutoFill (macOS 14), Writing Tools (macOS 15, with Apple Intelligence),
// whatever a later macOS adds. No default leaves AutoFill out, as prepareMenuBar()'s do for the others.
// The owner's Edit menu has none of them (D-136): Writing Tools is asked not to come, and every item
// Qt did not make (Qt's are of its class QCocoaNSMenuItem, separators included) is removed. Nothing is
// removed if a Qt of the future names its class otherwise (quit_test.py on CI tells).
void removeAppKitItems(QMenu *menu)
{
    const auto native = reinterpret_cast<id>(menu->toNSMenu());
    const Class qtItem = objc_lookUpClass("QCocoaNSMenuItem");
    if (!native || !qtItem)
        return;
    const auto responds = reinterpret_cast<BOOL (*)(id, SEL, SEL)>(objc_msgSend);
    const auto setFlag = reinterpret_cast<void (*)(id, SEL, BOOL)>(objc_msgSend);
    const SEL writingTools = sel_registerName("setAutomaticallyInsertsWritingToolsItems:"); // macOS 15
    if (responds(native, sel_registerName("respondsToSelector:"), writingTools))
        setFlag(native, writingTools, NO);
    const auto count = reinterpret_cast<long (*)(id, SEL)>(objc_msgSend);
    const auto itemAt = reinterpret_cast<id (*)(id, SEL, long)>(objc_msgSend);
    const auto isKindOf = reinterpret_cast<BOOL (*)(id, SEL, Class)>(objc_msgSend);
    const auto removeAt = reinterpret_cast<void (*)(id, SEL, long)>(objc_msgSend);
    for (long i = count(native, sel_registerName("numberOfItems")) - 1; i >= 0; --i) {
        if (!isKindOf(itemAt(native, sel_registerName("itemAtIndex:"), i), sel_registerName("isKindOfClass:"), qtItem))
            removeAt(native, sel_registerName("removeItemAtIndex:"), i);
    }
}

// Qt keeps two places at the top of the application menu (qcocoamenuloader.mm): About's, which it names
// itself ("About %1"), then About Qt's, which shows its item's own name. Check for Updates takes the
// second and, once Qt has put it there, is moved before About (the owner, D-137): Qt holds the two
// items, never their places.
void putFirstInApplicationMenu(const QString &title)
{
    const auto send = reinterpret_cast<id (*)(id, SEL)>(objc_msgSend);
    const auto count = reinterpret_cast<long (*)(id, SEL)>(objc_msgSend);
    const auto itemAt = reinterpret_cast<id (*)(id, SEL, long)>(objc_msgSend);
    const id application = send(reinterpret_cast<id>(objc_lookUpClass("NSApplication")), sel_registerName("sharedApplication"));
    const id menuBar = application ? send(application, sel_registerName("mainMenu")) : nullptr;
    if (title.isEmpty() || !menuBar || count(menuBar, sel_registerName("numberOfItems")) < 1)
        return;
    const id menu = send(itemAt(menuBar, sel_registerName("itemAtIndex:"), 0), sel_registerName("submenu"));
    if (!menu || count(menu, sel_registerName("numberOfItems")) < 2)
        return;
    const id item = itemAt(menu, sel_registerName("itemAtIndex:"), 1);
    if (QString::fromCFString(reinterpret_cast<CFStringRef>(send(item, sel_registerName("title")))) != title)
        return; // not there yet, or moved already
    send(item, sel_registerName("retain")); // the menu lets it go in between
    reinterpret_cast<void (*)(id, SEL, long)>(objc_msgSend)(menu, sel_registerName("removeItemAtIndex:"), 1);
    reinterpret_cast<void (*)(id, SEL, id, long)>(objc_msgSend)(menu, sel_registerName("insertItem:atIndex:"), item, 0);
    send(item, sel_registerName("release"));
}

// No Services in the application menu (the owner, D-139). Qt's menu loader makes the submenu, after
// Settings… and its separator, and hands it to AppKit as the application's services menu
// (qcocoamenuloader.mm), which AppKit then fills with other applications' services. The item goes, with
// the separator after it, and AppKit is left without a services menu, so it fills none; Qt keeps its
// own hold on the item, which it only renames. Once done, there is nothing left to find.
void removeServicesMenu()
{
    const auto send = reinterpret_cast<id (*)(id, SEL)>(objc_msgSend);
    const auto count = reinterpret_cast<long (*)(id, SEL)>(objc_msgSend);
    const auto itemAt = reinterpret_cast<id (*)(id, SEL, long)>(objc_msgSend);
    const auto removeAt = reinterpret_cast<void (*)(id, SEL, long)>(objc_msgSend);
    const auto isSeparator = reinterpret_cast<BOOL (*)(id, SEL)>(objc_msgSend);
    const id application = send(reinterpret_cast<id>(objc_lookUpClass("NSApplication")), sel_registerName("sharedApplication"));
    const id services = application ? send(application, sel_registerName("servicesMenu")) : nullptr;
    const id menuBar = application ? send(application, sel_registerName("mainMenu")) : nullptr;
    if (!services || !menuBar || count(menuBar, sel_registerName("numberOfItems")) < 1)
        return;
    const id menu = send(itemAt(menuBar, sel_registerName("itemAtIndex:"), 0), sel_registerName("submenu"));
    if (!menu)
        return;
    for (long i = 0; i < count(menu, sel_registerName("numberOfItems")); ++i) {
        if (send(itemAt(menu, sel_registerName("itemAtIndex:"), i), sel_registerName("submenu")) != services)
            continue;
        removeAt(menu, sel_registerName("removeItemAtIndex:"), i);
        if (i < count(menu, sel_registerName("numberOfItems"))
            && isSeparator(itemAt(menu, sel_registerName("itemAtIndex:"), i), sel_registerName("isSeparatorItem")))
            removeAt(menu, sel_registerName("removeItemAtIndex:"), i);
        reinterpret_cast<void (*)(id, SEL, id)>(objc_msgSend)(application, sel_registerName("setServicesMenu:"), nullptr);
        return;
    }
}
#endif

} // namespace

std::optional<Glyph> ViewerWindow::menuGlyphFor(Command command)
{
    // A toolbar button's glyph, or the menus' own for the commands that are no button (D-148): every
    // command's row has one; a row that is no command (a file, an application, a grid's choice) none.
    if (const std::optional<Glyph> button = glyphFor(command))
        return button;
    switch (command) {
    case Command::ClearRecent: return Glyph::ClearRecent;
    case Command::OpenWithOther: return Glyph::OpenWithOther;
    case Command::MoreGridLines: return Glyph::MoreGridLines;
    case Command::FewerGridLines: return Glyph::FewerGridLines;
    case Command::Toolbar: return Glyph::Toolbar;
    case Command::FillScreen: return Glyph::FillScreen; // drawn in no menu yet: macOS's menu bar has none (D-152)
    case Command::CenterWindow: return Glyph::CenterWindow;
    case Command::About: return Glyph::About;
    case Command::AboutQt: return Glyph::AboutQt;
#ifdef IMAGEVIEWER_COMPARISON
    case Command::Compare: return Glyph::Compare; // A/B comparison (D-140): Show Comparison, as its menu
    case Command::LoadComparisonA: return Glyph::LoadComparisonA;
    case Command::LoadComparisonB: return Glyph::LoadComparisonB;
    case Command::SwapComparison: return Glyph::SwapComparison;
    case Command::CompareWipe: return Glyph::CompareWipe; // the mode shown: its disc, as a switch that is on
    case Command::CompareToggle: return Glyph::CompareToggle;
    case Command::CompareSideBySide: return Glyph::CompareSideBySide;
    case Command::CompareDifference: return Glyph::CompareDifference;
#endif
    default: return std::nullopt;
    }
}

QAction *ViewerWindow::addCommand(QMenu *menu, Command command)
{
    const bool menuBar = inMenuBar(menu, m_menuBar.bar.get());
    // The context menu's words in the menu bar too (the owner, D-137). No space after a label on macOS any
    // more (D-97): our menus lay their keys out themselves (D-148), the menu bar's are the system's.
    auto *action = new QAction(commandText(command), menu);
    if (const std::optional<Glyph> glyph = menuGlyphFor(command); glyph && !menuBar)
        MenuStyle::setGlyph(action, *glyph); // the menu bar's are the system's, without glyphs
    // Where its name says: Qt would move an item named "About…", "Settings…" or "Copy" from the menu
    // bar's menus into the application menu, or give it the system's own copying (D-136). Before it is
    // in the menu, which the system's menu then follows at once.
    action->setMenuRole(QAction::NoRole);
    action->setProperty("command", int(command)); // the menu bar's items are brought up to date by it
    if (const QList<QKeySequence> shortcuts = shortcutsFor(command); !shortcuts.isEmpty()) {
        // The first is the one shown; the menu bar's item takes no other, nor gives it: the keys are the
        // window's (D-136).
        if (menuBar)
            action->setShortcut(shortcuts.constFirst());
        else
            action->setShortcuts(shortcuts);
        action->setShortcutVisibleInContextMenu(true);
    }
    bool checkable = false;
    const bool checked = isCommandChecked(command, &checkable);
    action->setCheckable(checkable);
    action->setChecked(checked);
    action->setEnabled(isCommandEnabled(command));
    connect(action, &QAction::triggered, this, [this, command] { m_menuChoice = [this, command] { run(command); }; });
    menu->addAction(action);
    return action;
}

QMenu *ViewerWindow::addSubmenu(QMenu *menu, const QString &title, Glyph glyph)
{
    QMenu *submenu = menu->addMenu(title);
    MenuStyle::setGlyph(submenu->menuAction(), glyph);
    return submenu;
}

void ViewerWindow::styleMenu(QMenu &menu)
{
    // In the panels' look (D-148), as they are now in the theme the application is in: their text,
    // tiles and font, on the window colour of the theme's scheme, opaque, as the dialogs' (D-161, D-164),
    // read at every menu so that it follows the system's changes.
    const Theme &theme = activeTheme();
    const MenuStyle::Look look{MenuStyle::panelFor(QApplication::palette(), theme), m_settings.panelText(theme.valueGrey),
                               m_settings.panelText(theme.labelGrey), m_settings.highlightTile(theme, false),
                               m_settings.highlightTile(theme, true), QGuiApplication::font(), kPanelRadius};
    if (look.panel != m_menuStyle.look().panel)
        qCInfo(lcCommands).noquote() << "menu panel" << look.panel.name();
    m_menuStyle.setLook(look);
    m_menuStyle.apply(&menu);
}

void ViewerWindow::popUpMenu(QMenu &menu, const QPoint &globalPos)
{
    styleMenu(menu);
    makeTransient(menu, this);
    cancelPress(); // the menu takes the release of a left press held meanwhile
    m_menuChoice = nullptr;
    menu.exec(globalPos);
    // What was chosen runs once the menu is gone, from the event loop, as a key's command does
    // (D-85): run from inside the menu's own events, a dialog lost the focus on macOS.
    if (std::function<void()> choice = std::exchange(m_menuChoice, nullptr))
        QMetaObject::invokeMethod(this, std::move(choice), Qt::QueuedConnection);
}

void ViewerWindow::fillViewMenu(QMenu *view, bool menuBar)
{
    // The magnifier, a closer look, heads the zoom's commands (D-125); Full Screen heads what is shown in
    // the context menu (the owner, D-139), then the gallery and the toolbar (the owner, D-137).
    addCommand(view, Command::Magnifier);
    addCommand(view, Command::ZoomIn);
    addCommand(view, Command::ZoomOut);
    addCommand(view, Command::LockZoom);
    view->addSeparator();
    addCommand(view, Command::Fit);
    addCommand(view, Command::FitWidth);
    addCommand(view, Command::FitHeight);
    addCommand(view, Command::Fill);
    addCommand(view, Command::ActualSize);
    view->addSeparator();
    if (!menuBar) // the menu bar's is in its Window menu (the owner, D-136)
        addCommand(view, Command::FullScreen);
    addCommand(view, Command::Gallery);
    addCommand(view, Command::Toolbar);
    addCommand(view, Command::Info);
    addCommand(view, Command::InfoBar);
    QMenu *grid = addSubmenu(view, commandText(Command::GridLines), Glyph::GridLines);
    grid->menuAction()->setProperty("command", int(Command::GridLines)); // its title follows the language
    fillGridLinesMenu(grid, true);
    addCommand(view, Command::Checkerboard);
    view->addSeparator();
    addCommand(view, Command::Slideshow);
}

void ViewerWindow::fillImageMenu(QMenu *image)
{
#ifdef IMAGEVIEWER_COMPARISON
    // A/B comparison (D-140): its menu first, as Grid Lines' in the View menu (the owner, D-142).
    QMenu *compare = addSubmenu(image, commandText(Command::Comparison), Glyph::Compare);
    compare->menuAction()->setProperty("command", int(Command::Comparison)); // its title follows the language
    fillComparisonMenu(compare);
    image->addSeparator();
#endif
    addCommand(image, Command::RotateCounterclockwise); // left, then right, as on the toolbar
    addCommand(image, Command::RotateClockwise);
    image->addSeparator();
    addCommand(image, Command::FlipHorizontal);
    addCommand(image, Command::FlipVertical);
}

void ViewerWindow::fillColorMenu(QMenu *color)
{
    addCommand(color, Command::ExposureUp);
    addCommand(color, Command::ExposureDown);
    addCommand(color, Command::ExposureReset);
    addCommand(color, Command::ToneMap);
    addCommand(color, Command::GainMap);
    color->addSeparator(); // as the Settings' groups: how the image is shown, then its checks (the owner, D-172)
    addCommand(color, Command::ClipWarning);
    addCommand(color, Command::FalseColor); // the quality checks (O7, D-169)
    addCommand(color, Command::GamutWarning);
    QMenu *gamut = addSubmenu(color, gamutMenuTitle(), Glyph::WarningGamut);
    gamut->menuAction()->setProperty("gamutMenu", true); // its title follows the language
    fillGamutMenu(gamut);
    addCommand(color, Command::Waveform);
    color->addSeparator();
    addCommand(color, Command::ColorPicker); // a tool of colour (D-115)
}

void ViewerWindow::fillJumpMenu(QMenu *go)
{
    addCommand(go, Command::First);
    addCommand(go, Command::Last);
    go->addSeparator();
    addCommand(go, Command::Previous);
    addCommand(go, Command::Next);
    go->addSeparator();
    addCommand(go, Command::PlayPause);
    addCommand(go, Command::PreviousFrame);
    addCommand(go, Command::NextFrame);
}

void ViewerWindow::showContextMenu(const QPoint &globalPos)
{
    // Grouped like the menus of desktop applications (decision D-30): frequent file actions
    // at the top level, view, image and colour controls in submenus, application last.
    QMenu menu;
    addCommand(&menu, Command::Open);
    fillRecentMenu(addSubmenu(&menu, commandText(Command::OpenRecent), Glyph::OpenRecent));
    addCommand(&menu, Command::ShowInFolder);
    // The applications are looked up when the submenu opens (a scan of the system's registry).
    QMenu *openWithMenu = addSubmenu(&menu, commandText(Command::OpenWith), Glyph::OpenWith);
    openWithMenu->setEnabled(isCommandEnabled(Command::OpenWith));
    connect(openWithMenu, &QMenu::aboutToShow, this, [this, openWithMenu] {
        if (openWithMenu->isEmpty())
            fillOpenWithMenu(openWithMenu);
    });
    menu.addSeparator();
    addCommand(&menu, Command::CopyImage);
    addCommand(&menu, Command::CopyPath);
    menu.addSeparator();
    addCommand(&menu, Command::Rename);
    addCommand(&menu, Command::MoveToTrash);
    addCommand(&menu, Command::DeletePermanently);
    addCommand(&menu, Command::UndoTrash);
    menu.addSeparator();
    fillViewMenu(addSubmenu(&menu, tr("View"), Glyph::View), false);
    fillImageMenu(addSubmenu(&menu, tr("Image"), Glyph::Image));
    //: "&&" is shown as a single "&".
    fillColorMenu(addSubmenu(&menu, tr("Color && HDR"), Glyph::ColorAndHdr));
    fillJumpMenu(addSubmenu(&menu, tr("Jump to"), Glyph::JumpTo));
    menu.addSeparator();
    addCommand(&menu, Command::Settings);
    QMenu *help = addSubmenu(&menu, tr("Help"), Glyph::Help);
    addCommand(help, Command::About); // the owner's order (D-139), as in the menu bar's Help
    addCommand(help, Command::AboutQt);
    menu.addSeparator();
    addCommand(&menu, Command::Quit);
    popUpMenu(menu, globalPos);
}

void ViewerWindow::fillRecentMenu(QMenu *menu)
{
    // The one list of the menus, the context menu's submenu, the toolbar's (D-125) and the menu bar's,
    // read when one opens: with the files other instances opened meanwhile.
    m_recent = loadRecentFiles();
    menu->setToolTipsVisible(true);
    // Not checked for existence here (a network path can take seconds): openFile() reports
    // a missing file and drops it from the list.
    for (const QString &file : std::as_const(m_recent)) {
        QString label = displayFileName(QFileInfo(file).fileName());
        label.replace(QLatin1Char('&'), QStringLiteral("&&")); // not a mnemonic
        QAction *action = menu->addAction(label);
        // A file name is never markup: Qt would render "<font size=7>…" in a plain tooltip.
        action->setToolTip(QStringLiteral("<p style='white-space:pre'>%1</p>")
                               .arg(displayFileName(QDir::toNativeSeparators(file)).toHtmlEscaped()));
        connect(action, &QAction::triggered, this, [this, file] { m_menuChoice = [this, file] { openFile(file); }; });
    }
    if (!menu->isEmpty())
        menu->addSeparator();
    addCommand(menu, Command::ClearRecent);
}

void ViewerWindow::showRecentMenu(const QPoint &globalPos)
{
    // The context menu's Open Recent as a menu of its own: the toolbar's button, or its command's key.
    QMenu menu;
    fillRecentMenu(&menu);
    popUpMenu(menu, globalPos);
}

void ViewerWindow::fillGridLinesMenu(QMenu *menu, bool withCommands)
{
    // The Settings' choices, the one shown ticked, None set apart (the owner, D-135, D-142): a choice shows
    // its lines at once, so Show Grid Lines is its key's alone (L). In the View menu also More and Fewer,
    // there with their keys.
    auto *choices = new QActionGroup(menu);
    for (int choice = int(GridLines::None); choice <= int(GridLines::ThirtySeconds); ++choice) {
        const auto lines = GridLines(choice);
        QAction *action = menu->addAction(gridLinesName(lines));
        action->setCheckable(true);
        action->setChecked(lines == m_settings.gridLines);
        action->setEnabled(isCommandEnabled(Command::GridLines)); // with an image, as the button (D-145)
        action->setProperty("gridLines", choice); // the menu bar's tick is brought up to date by it
        choices->addAction(action);
        connect(action, &QAction::triggered, this, [this, lines] { m_menuChoice = [this, lines] { setGridLines(lines, false); }; });
        if (lines == GridLines::None)
            menu->addSeparator();
    }
    if (!withCommands)
        return;
    menu->addSeparator();
    addCommand(menu, Command::MoreGridLines);
    addCommand(menu, Command::FewerGridLines);
}

void ViewerWindow::showGridLinesMenu(const QPoint &globalPos)
{
    // The choices as a menu of their own: the toolbar's button.
    QMenu menu;
    fillGridLinesMenu(&menu, false);
    popUpMenu(menu, globalPos);
}

void ViewerWindow::prepareMenuBar()
{
#ifdef Q_OS_MACOS
    // AppKit adds items of its own to an application's menus: Enter Full Screen (⌃⌘F), which our
    // Window menu has, and in an Edit menu Start Dictation and Emoji & Symbols, which a viewer has no
    // text for (the owner, D-136). Its defaults that leave them out, set before the application object
    // makes the menus, in the registration domain: for this run only, nothing written to the user's
    // preferences, and below any value the user set.
    const void *keys[] = {CFSTR("NSFullScreenMenuItemEverywhere"), CFSTR("NSDisabledDictationMenuItem"),
                          CFSTR("NSDisabledCharacterPaletteMenuItem")};
    const void *values[] = {kCFBooleanFalse, kCFBooleanTrue, kCFBooleanTrue};
    static_assert(std::size(keys) == std::size(values));
    const CFDictionaryRef defaults = CFDictionaryCreate(kCFAllocatorDefault, keys, values, CFIndex(std::size(keys)),
                                                        &kCFTypeDictionaryKeyCallBacks, &kCFTypeDictionaryValueCallBacks);
    // [[NSUserDefaults standardUserDefaults] registerDefaults:defaults], through the Objective-C runtime:
    // a CFDictionary is an NSDictionary (toll-free bridged).
    const auto send = reinterpret_cast<id (*)(id, SEL)>(objc_msgSend);
    const auto sendObject = reinterpret_cast<void (*)(id, SEL, id)>(objc_msgSend);
    const id userDefaults = send(reinterpret_cast<id>(objc_getClass("NSUserDefaults")), sel_registerName("standardUserDefaults"));
    sendObject(userDefaults, sel_registerName("registerDefaults:"), static_cast<id>(const_cast<void *>(static_cast<const void *>(defaults))));
    CFRelease(defaults);
#endif
}

void ViewerWindow::installMenuBar()
{
#ifdef Q_OS_MACOS
    // The application's menu bar (no parent: every window's; the owner, D-136), made once; its names,
    // keys, ticks and greyed items are brought up to date when one of its menus opens (updateMenuBar()).
    // Closing the viewer's window still quits: the menu bar is no window. The keys are the window's: it
    // takes every key that gives a command (event(), ShortcutOverride), so a key acts once, as on
    // Windows and Linux, and its items act when chosen with the mouse, or for a key the window did not
    // take.
    MenuBar &bar = m_menuBar;
    bar.bar = std::make_unique<QMenuBar>();

    // The application menu's items, by their roles, out of a menu Qt then hides as empty: About
    // ImageViewer, and Check for Updates in the place Qt keeps after About for About Qt, which shows an
    // item's own name, then moved before About (the owner, D-137; putFirstInApplicationMenu()), then
    // Settings… (⌘,), each group with the menu's own separator (D-96, D-136).
    QMenu *application = bar.bar->addMenu(QString());
    const auto applicationItem = [this, application](QAction::MenuRole role, Command command) {
        auto *action = new QAction(application);
        action->setMenuRole(role);
        application->addAction(action);
        connect(action, &QAction::triggered, this, [this, command] { m_menuChoice = [this, command] { run(command); }; });
        return action;
    };
    bar.about = applicationItem(QAction::AboutRole, Command::About);
    bar.updates = applicationItem(QAction::AboutQtRole, Command::CheckForUpdates);
    bar.settings = applicationItem(QAction::PreferencesRole, Command::Settings);

    // The menus as the context menu's groups, in its order and its words (the owner, D-137), but for
    // the Edit menu's (D-139).
    bar.file = bar.bar->addMenu(QString());
    addCommand(bar.file, Command::Open);
    bar.recent = bar.file->addMenu(commandText(Command::OpenRecent));
    bar.recent->menuAction()->setProperty("command", int(Command::OpenRecent));
    fillRecentMenu(bar.recent);
    connect(bar.recent, &QMenu::aboutToShow, this, [this] {
        m_menuBar.recent->clear();
        fillRecentMenu(m_menuBar.recent);
    });
    addCommand(bar.file, Command::ShowInFolder);
    bar.openWith = bar.file->addMenu(commandText(Command::OpenWith));
    bar.openWith->menuAction()->setProperty("command", int(Command::OpenWith));
    addCommand(bar.openWith, Command::OpenWithOther); // the applications come when it opens
    connect(bar.openWith, &QMenu::aboutToShow, this, [this] {
        // The system's menu keeps a submenu enabled: without an image, only its greyed last item.
        m_menuBar.openWith->clear();
        if (isCommandEnabled(Command::OpenWith))
            fillOpenWithMenu(m_menuBar.openWith);
        else
            addCommand(m_menuBar.openWith, Command::OpenWithOther);
    });
    bar.file->addSeparator();
    addCommand(bar.file, Command::Rename);
    addCommand(bar.file, Command::MoveToTrash);
    addCommand(bar.file, Command::DeletePermanently);

    // Undo first, as in every Edit menu, then the context menu's copies (the owner, D-139). The owner's
    // request, a small difference from the context menu, in the menu bar only: the item reads "Undo"
    // while there is nothing to undo, and "Undo Move to Trash" once a file has been moved to the trash
    // (updateMenuBar()); the context menu keeps the command's own name, and its place.
    bar.edit = bar.bar->addMenu(QString());
    addCommand(bar.edit, Command::UndoTrash);
    bar.edit->addSeparator();
    addCommand(bar.edit, Command::CopyImage);
    addCommand(bar.edit, Command::CopyPath);

    bar.view = bar.bar->addMenu(QString());
    fillViewMenu(bar.view, true);
    bar.image = bar.bar->addMenu(QString());
    fillImageMenu(bar.image);
    bar.color = bar.bar->addMenu(QString());
    fillColorMenu(bar.color);
    bar.jump = bar.bar->addMenu(QString());
    fillJumpMenu(bar.jump);

    bar.window = bar.bar->addMenu(QString());
    addCommand(bar.window, Command::Minimize); // the owner's order (D-152)
    addCommand(bar.window, Command::FillScreen);
    addCommand(bar.window, Command::CenterWindow);
    addCommand(bar.window, Command::FullScreen);

    bar.help = bar.bar->addMenu(QString());
    addCommand(bar.help, Command::About); // the owner's order (D-139), as in the context menu's Help
    addCommand(bar.help, Command::AboutQt);

    for (QMenu *menu : {bar.file, bar.edit, bar.view, bar.image, bar.color, bar.jump, bar.window, bar.help})
        connect(menu, &QMenu::aboutToShow, this, &ViewerWindow::updateMenuBar);
    // AppKit's items out of the Edit menu, Check for Updates before About and no Services: before the Edit
    // menu opens, and after AppKit or Qt may have changed them, at the launch and when Qt sets the menu
    // bar again for a window (queued: after Qt).
    const auto menusAsOurs = [this] {
        removeAppKitItems(m_menuBar.edit);
        putFirstInApplicationMenu(m_menuBar.updates->text());
        removeServicesMenu();
    };
    connect(bar.edit, &QMenu::aboutToShow, this, menusAsOurs);
    connect(qGuiApp, &QGuiApplication::applicationStateChanged, this, menusAsOurs, Qt::QueuedConnection);
    connect(qGuiApp, &QGuiApplication::focusWindowChanged, this, menusAsOurs, Qt::QueuedConnection);
    // What an item chose runs once its menu is gone, as with the context menu (D-85): the system calls
    // the item once its menu has closed, and the queue lets the item's own handler choose first. A key
    // the menu bar took while a menu of ours was open does nothing, as before it had one.
    connect(bar.bar.get(), &QMenuBar::triggered, this, [this] {
        std::function<void()> choice = std::exchange(m_menuChoice, nullptr);
        if (choice && !QApplication::activePopupWidget())
            choice();
    }, Qt::QueuedConnection);
    bar.translator = std::make_unique<ApplicationMenuTranslator>();
    translateMenuBar();
    menusAsOurs();
#endif
}

void ViewerWindow::translateMenuBar()
{
#ifdef Q_OS_MACOS
    MenuBar &bar = m_menuBar;
    if (!bar.bar)
        return;
    auto *translator = static_cast<ApplicationMenuTranslator *>(bar.translator.get());
    translator->about = commandText(Command::About).replace(QStringLiteral("ImageViewer"), QStringLiteral("%1"));
    translator->settings = commandText(Command::Settings);
    QCoreApplication::removeTranslator(translator);
    QCoreApplication::installTranslator(translator); // after applyLanguage()'s catalogs: asked first
    // A new text makes Qt name the items again, through the translator.
    bar.about->setText(commandText(Command::About));
    bar.updates->setText(commandText(Command::CheckForUpdates));
    bar.settings->setText(commandText(Command::Settings));
    // The standard menus by the names macOS gives them in each language, which are not always the
    // context menu's ("Ablage", not "Datei", in German); ours by the context menu's.
    //: The title of macOS's standard File menu: as macOS names it in your language (German: Ablage).
    bar.file->setTitle(tr("File", "macOS menu bar"));
    //: The title of macOS's standard Edit menu: as macOS names it in your language (German: Bearbeiten).
    bar.edit->setTitle(tr("Edit", "macOS menu bar"));
    //: The title of macOS's standard View menu: as macOS names it in your language (German: Darstellung).
    bar.view->setTitle(tr("View", "macOS menu bar"));
    bar.image->setTitle(tr("Image"));
    bar.color->setTitle(tr("Color && HDR"));
    bar.jump->setTitle(tr("Jump to"));
    //: The title of macOS's standard Window menu: as macOS names it in your language (German: Fenster).
    bar.window->setTitle(tr("Window", "macOS menu bar"));
    //: The title of macOS's standard Help menu: as macOS names it in your language (German: Hilfe).
    bar.help->setTitle(tr("Help", "macOS menu bar"));
    updateMenuBar();
#endif
}

void ViewerWindow::updateMenuBar()
{
    // Every item as the context menu would show it now: its name in the language shown (Edit's Undo
    // aside, D-139), the user's key, its tick and whether it is greyed (D-136). Also after the Settings
    // (keys, language), so that an item never keeps a key the user gave to another command.
    if (!m_menuBar.bar)
        return;
    const std::function<void(QMenu *)> update = [&](QMenu *menu) {
        for (QAction *action : menu->actions()) {
            const QVariant command = action->property("command");
            if (QMenu *submenu = action->menu()) {
                if (command.isValid())
                    action->setText(commandText(Command(command.toInt())));
                else if (action->property("gamutMenu").isValid())
                    action->setText(gamutMenuTitle());
                update(submenu);
            } else if (command.isValid()) {
                const auto c = Command(command.toInt());
                const bool enabled = isCommandEnabled(c);
                // Edit's first item reads "Undo" while there is nothing to undo: the owner's request
                // (D-139), in the menu bar only (installMenuBar()).
                //: The macOS menu bar's Edit menu, its first item while nothing can be undone; once a file
                //: has been moved to the trash it reads "Undo Move to Trash". As macOS names Undo in your language.
                action->setText(c == Command::UndoTrash && !enabled ? tr("Undo", "macOS menu bar") : commandText(c));
                action->setShortcut(shortcutsFor(c).value(0));
                bool checkable = false;
                const bool checked = isCommandChecked(c, &checkable);
                action->setCheckable(checkable);
                action->setChecked(checked);
                action->setEnabled(enabled);
            } else if (const QVariant lines = action->property("gridLines"); lines.isValid()) {
                action->setText(gridLinesName(GridLines(lines.toInt())));
                action->setChecked(GridLines(lines.toInt()) == m_settings.gridLines);
                action->setEnabled(isCommandEnabled(Command::GridLines));
            } else if (const QVariant gamut = action->property("gamut"); gamut.isValid()) {
                action->setChecked(GamutTarget(gamut.toInt()) == m_settings.gamutTarget);
                action->setEnabled(qualityChecksAvailable());
            }
        }
    };
    for (QAction *action : m_menuBar.bar->actions()) {
        if (QMenu *menu = action->menu())
            update(menu);
    }
}
