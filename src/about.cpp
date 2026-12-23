// About ImageViewer (D-130): see about.h. Its sentences keep the context they were first translated in,
// ViewerWindow's About dialog (D-78, D-124, D-126), so the 36 translations stay as they are.
#include "about.h"

#include "appearance.h"

#include <QCoreApplication>
#include <QDesktopServices>
#include <QEvent>
#include <QFrame>
#include <QHBoxLayout>
#include <QImage>
#include <QLabel>
#include <QList>
#include <QPainter>
#include <QPushButton>
#include <QUrl>
#include <QVBoxLayout>
#include <QWidget>

#include <utility>

namespace {

// The application's icon (D-66), `size` logical pixels square with 8 around it, drawn at the device
// pixel ratio of the screen it is on, sharp on any.
class Logo final : public QWidget {
public:
    explicit Logo(int size) : m_size(size)
    {
        setFixedSize(size + 2 * kMargin, size + 2 * kMargin);
        setAccessibleName(QStringLiteral("ImageViewer"));
    }

    static constexpr int kMargin = 8; // around the picture, inside the widget

protected:
    void paintEvent(QPaintEvent *) override
    {
        const qreal dpr = devicePixelRatioF();
        if (m_image.isNull() || m_dpr != dpr) { // smoothly scaled once per screen, not at every paint
            static const QImage source(QStringLiteral(":/imageviewer.png"));
            m_image = source.scaled(QSize(m_size, m_size) * dpr, Qt::KeepAspectRatio, Qt::SmoothTransformation);
            m_image.setDevicePixelRatio(dpr);
            m_dpr = dpr;
        }
        QPainter(this).drawImage(QPointF(kMargin, kMargin), m_image);
    }

private:
    int m_size;
    QImage m_image;
    qreal m_dpr = 0.0;
};

// The panel itself: its text column keeps its width for the interface's font, also when the font
// size changes while it is shown (the Settings apply it at once, D-85).
class Panel final : public QWidget {
public:
    explicit Panel(AboutPlace place) : m_place(place) {}
    void setColumn(QList<QLabel *> paragraphs)
    {
        m_paragraphs = std::move(paragraphs);
        fitColumn();
    }

protected:
    void changeEvent(QEvent *event) override
    {
        if (event->type() == QEvent::FontChange)
            fitColumn();
        QWidget::changeEvent(event);
    }

private:
    void fitColumn()
    {
        // In the dialog, as wide for its text at every font size (D-89); in the Settings' tab the text
        // runs to the tab's right side and wraps there, at every font size (the owner, D-131).
        if (m_place != AboutPlace::Dialog)
            return;
        const int width = qRound(500 * fontScale());
        for (QLabel *paragraphs : std::as_const(m_paragraphs))
            paragraphs->setMinimumWidth(width);
    }

    AboutPlace m_place;
    QList<QLabel *> m_paragraphs;
};

// The logo's size in logical pixels, a multiple of 4: 192 in the dialog (the owner, 2026-10-27), 256 in
// the Settings' tab, which has the room (the owner, D-131).
int logoSize(AboutPlace place)
{
    return place == AboutPlace::SettingsTab ? 256 : 192;
}

// The Settings' notes' grey (QPalette::PlaceholderText) as rich text can show it: rich text takes no
// alpha, and Qt's placeholder grey is often the text's at half, so it is blended over the window's
// own colour (the owner, D-126).
QString noteColor(const QPalette &palette)
{
    const QColor note = palette.color(QPalette::PlaceholderText);
    const QColor under = palette.color(QPalette::Window);
    const auto blend = [&](float n, float u) { return n * note.alphaF() + u * (1.0f - note.alphaF()); };
    return QColor::fromRgbF(blend(note.redF(), under.redF()), blend(note.greenF(), under.greenF()),
                            blend(note.blueF(), under.blueF()))
        .name();
}

} // namespace

int aboutMargin(AboutPlace place)
{
    // 28 + the logo's 8: 36 visible pixels in the tab, as the owner's sample has them; 20 + 8 in the
    // dialog, its margin.
    return (place == AboutPlace::SettingsTab ? 36 : 28) - Logo::kMargin;
}

QWidget *aboutPanel(AboutPlace place)
{
    auto *panel = new Panel(place);
    const QString grey = noteColor(panel->palette());
    // Every line on the interface's reading side: a label aligns each paragraph by its own text, so in a
    // right-to-left language the Latin ones (the name, the copyright, the link) sat on the left (D-124).
    const Qt::Alignment side = Qt::AlignAbsolute | Qt::AlignTop
                               | (panel->layoutDirection() == Qt::RightToLeft ? Qt::AlignRight : Qt::AlignLeft);
    const auto label = [side](const QString &html) {
        auto *l = new QLabel(html);
        l->setTextFormat(Qt::RichText);
        l->setAlignment(side);
        l->setWordWrap(true);
        return l;
    };

    // The name, large, and its version in the notes' grey below it: sizes relative to the interface's
    // font (rich text), so they follow its size (D-85).
    auto *name = label(QStringLiteral("<span style=\"font-size:xx-large; font-weight:600\">ImageViewer</span>"));
    name->setWordWrap(false);
    name->setTextInteractionFlags(Qt::TextSelectableByMouse);
    // The version reads left to right in every language: "1.3-beta", never "beta-1.3" in Arabic.
    //: About ImageViewer: under the application's name. %1 is the version, e.g. "1.3".
    const QString versionText = QCoreApplication::translate("ViewerWindow", "Version %1");
    auto *version = label(QStringLiteral("<span style=\"color:%1\">%2</span>")
                              .arg(grey, versionText.arg(leftToRight(QCoreApplication::applicationVersion())).toHtmlEscaped()));
    version->setTextInteractionFlags(Qt::TextSelectableByMouse);
    // The button that looks for a newer release (the owner, D-124); nothing is fetched by the application.
    auto *updates = new QPushButton(QCoreApplication::translate("ViewerWindow", "Check for Updates"));
    updates->setAutoDefault(false); // Enter is OK's
    QObject::connect(updates, &QPushButton::clicked, updates, &openReleasesPage);

    // What it is, in the owner's words (D-78): its promise in bold, then what it opens and how it shows it.
    const QString promise = QCoreApplication::translate(
        "ViewerWindow", "An image viewer you can trust. See every image exactly as its file defines it, pixel by "
                        "pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.");
    const QString formats = QCoreApplication::translate(
        "ViewerWindow", "It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, "
                        "with animations played at their own pace, and even the rarest formats are securely handled "
                        "in isolation, so a damaged file can’t take the viewer down.");
    const QString fidelity = QCoreApplication::translate(
        "ViewerWindow", "When a highlight is brighter than your display can show, ImageViewer tells you how it "
                        "handled it instead of quietly deciding for you. Every build is checked against what the "
                        "screen actually receives, so what you see is exactly what the file says.");
    auto *description = label(QStringLiteral("<p><b>%1</b></p><p>%2</p><p>%3</p>").arg(promise, formats, fidelity));
    description->setTextInteractionFlags(Qt::TextSelectableByMouse);
    // Who made it and under which licence; the third-party licences' sentence in the notes' grey (the
    // owner, D-126) is the reference to their texts that LGPL-3.0 4(c) and LGPL-2.1 6 ask for beside a
    // copyright notice; then the project's page.
    const QString licence =
        QCoreApplication::translate("ViewerWindow", "Licensed under the Apache License, Version 2.0.");
    const QString thirdParty = QCoreApplication::translate(
        "ViewerWindow", "The licenses of the third-party components are in the <i>third-party</i> folder installed "
                        "with the application.");
    auto *legal = label(
        QStringLiteral("<p>© 2026 Cristallumnis, Lda.<br>%1</p><p style=\"color:%3\">%2</p>"
                       "<p><a href=\"https://github.com/Cristallumnis/ImageViewer\">github.com/Cristallumnis/ImageViewer</a></p>")
            .arg(licence, thirdParty, grey));
    legal->setTextInteractionFlags(Qt::TextBrowserInteraction);
    legal->setOpenExternalLinks(true);
    panel->setColumn({description, legal});

    // The logo beside the column, centred against it (the owner, D-131); in the column, the name, the
    // version and the button together, then the description and, set apart by a line, the legal lines.
    auto *column = new QVBoxLayout;
    column->setSpacing(0);
    column->addWidget(name);
    column->addSpacing(2);
    column->addWidget(version);
    column->addSpacing(12);
    column->addWidget(updates, 0, Qt::AlignLeading);
    column->addSpacing(16);
    column->addWidget(description);
    auto *line = new QFrame;
    line->setFrameShape(QFrame::HLine);
    line->setFrameShadow(QFrame::Sunken);
    column->addSpacing(10);
    column->addWidget(line);
    column->addSpacing(10);
    column->addWidget(legal);
    auto *row = new QHBoxLayout;
    // In the tab the text ends as far from the tab's side as the picture begins from the other: the
    // tab's margin plus the logo's own, on the text's side.
    // (A layout's margins are not mirrored in a right-to-left language: the text's side is the left there.)
    const int textSide = place == AboutPlace::SettingsTab ? Logo::kMargin : 0;
    if (panel->layoutDirection() == Qt::RightToLeft)
        row->setContentsMargins(textSide, 0, 0, 0);
    else
        row->setContentsMargins(0, 0, textSide, 0);
    // As much room between the picture and the text as at the picture's other side (the owner, D-131):
    // the place's margin there (aboutMargin()) plus the logo's own.
    row->setSpacing(aboutMargin(place));
    row->addWidget(new Logo(logoSize(place)), 0, Qt::AlignVCenter);
    row->addLayout(column, 1);
    // The panel keeps the logo and the text together at their own height, in the middle of whatever
    // height it is given, the dialog's or the tab's alike, and the text runs across its width: a larger
    // dialog spread the room between the paragraphs, which the tab's own stretches had hidden (D-135).
    auto *outer = new QVBoxLayout(panel);
    outer->setContentsMargins(0, 0, 0, 0);
    outer->addStretch(1);
    outer->addLayout(row);
    outer->addStretch(1);
    return panel;
}

void openReleasesPage()
{
    QDesktopServices::openUrl(QUrl(QStringLiteral("https://github.com/Cristallumnis/ImageViewer/releases")));
}
