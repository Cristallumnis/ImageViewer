// Unit tests of the window's parts with state of their own (D-102): the gallery's thumbnails and
// layout, the slideshow's clock, the zoom's detail of an SVG and the toolbar's layout and hiding
// (D-112), and the magnifier's steps and magnification (D-125 to D-127), each driven alone, its decoding handed in;
// and a thumbnail's reduction, against the whole image's conversion (D-176); and the gain maps' readers, given
// damaged metadata, and mix (D-183; tests/gainmap_test.py goes over whole files). The rules here are the ones a defect once broke: a folder that keeps changing never got
// its thumbnails (D-100), a slow image was skipped by the slideshow (D-100), a failed detail was
// asked for again without end (D-95); and the scale an SVG is drawn at for its window, by which the
// window draws an SVG again when the window outgrows it (D-106). Run by CI on the three systems; no
// argument needed (the offscreen platform unless QT_QPA_PLATFORM says otherwise).
#include "colorpicker.h"
#ifdef IMAGEVIEWER_COMPARISON
#include "compare.h"
#endif
#include "convert.h"
#include "decoders.h"
#include "folder.h"
#include "detail.h"
#include "falsecolor.h"
#include "gainmap.h"
#include "gallery.h"
#include "histogram.h"
#include "magnifier.h"
#include "appearance.h" // isPaletteOf(), the themes (D-164)
#include "menustyle.h"
#include "slideshow.h"
#include "toolbar.h"
#include "waveform.h"

#include <QBuffer>
#include <QElapsedTimer>
#include <QFile>
#include <QFileInfo>
#include <QFontMetricsF>
#include <QActionGroup>
#include <QApplication>
#include <QGuiApplication>
#include <QMenu>
#include <QMutex>
#include <QPainter>
#include <QScopeGuard>
#include <QSemaphore>
#include <QSignalSpy>
#include <QTemporaryDir>
#include <QTest>
#include <QThread>
#include <QWaitCondition>
#include <QtEndian>

#include <lcms2.h>

#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <limits>
#include <memory>
#include <optional>
#include <thread>
#include <vector>

// What gainmap.cpp asks the decoders for, without their libraries: the memory there is, and a JPEG's samples.
static qint64 s_memoryBudget = 0;
qint64 decodeMemoryBudget()
{
    return s_memoryBudget;
}
std::unique_ptr<unsigned char[]> decodeReducedJpeg(const QByteArray &, int, int components, int width, int height)
{
    return std::make_unique<unsigned char[]>(std::size_t(width) * std::size_t(height) * std::size_t(components));
}

namespace {

// A decoder whose calls can be held until the test lets them go.
struct Gate {
    QMutex mutex;
    QWaitCondition opened;
    bool open = true;
    QHash<QString, int> calls; // by path

    void close()
    {
        const QMutexLocker lock(&mutex);
        open = false;
    }
    void release()
    {
        const QMutexLocker lock(&mutex);
        open = true;
        opened.wakeAll();
    }
    void pass(const QString &path)
    {
        QMutexLocker lock(&mutex);
        ++calls[path];
        while (!open)
            opened.wait(&mutex);
    }
    int count(const QString &path)
    {
        const QMutexLocker lock(&mutex);
        return calls.value(path);
    }
};

void writeFile(const QString &path, const QByteArray &bytes)
{
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Truncate));
    QCOMPARE(file.write(bytes), bytes.size());
}

QHash<QString, FileStamp> stampsOf(const QStringList &files)
{
    QHash<QString, FileStamp> stamps;
    for (const QString &path : files) {
        const QFileInfo info(path);
        stamps.insert(path, {info.size(), info.lastModified()});
    }
    return stamps;
}

Image pixelsOf(const VectorDetail &job)
{
    Image image;
    image.path = job.path;
    image.width = qRound(job.area.width());
    image.height = qRound(job.area.height());
    image.pixels = std::make_shared<const std::vector<qfloat16>>(std::size_t(image.width) * std::size_t(image.height) * 4);
    return image;
}

} // namespace

class SlideshowTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    void stepsWhenThereIsANextImage()
    {
        Slideshow slideshow;
        slideshow.start(1000);
        QVERIFY(slideshow.running() && slideshow.counting());
        QCOMPARE(slideshow.next({}), Slideshow::Action::Step);
        Slideshow::Conditions last;
        last.hasNext = false;
        QCOMPARE(slideshow.next(last), Slideshow::Action::End);
    }

    void waitsForASlowImageAndGivesItAFullInterval()
    {
        Slideshow slideshow;
        slideshow.start(1000);
        Slideshow::Conditions awaiting;
        awaiting.awaiting = true;
        QCOMPARE(slideshow.next(awaiting), Slideshow::Action::None); // never skipped
        QTest::qWait(300);
        const int before = slideshow.remainingMs(); // about 700 ms
        slideshow.restart(); // the image arrived
        QVERIFY(slideshow.counting());
        QVERIFY(slideshow.remainingMs() > before + 150); // a full interval from its arrival, about 1000 ms
    }

    void waitsOffTheScreenAndBehindADialog()
    {
        Slideshow slideshow;
        slideshow.start(1000);
        Slideshow::Conditions hidden;
        hidden.onScreen = false;
        QCOMPARE(slideshow.next(hidden), Slideshow::Action::None);
        QVERIFY(!slideshow.counting() && slideshow.waitsForScreen());
        slideshow.resumeOnScreen();
        QVERIFY(slideshow.counting() && !slideshow.waitsForScreen());
        Slideshow::Conditions dialog;
        dialog.behindDialog = true;
        QCOMPARE(slideshow.next(dialog), Slideshow::Action::None);
        QVERIFY(slideshow.counting()); // another interval
    }

    void pausedNothingRuns()
    {
        Slideshow slideshow;
        slideshow.start(1000);
        QVERIFY(slideshow.togglePause());
        QVERIFY(!slideshow.counting());
        slideshow.restart();
        slideshow.resumeOnScreen();
        QVERIFY(!slideshow.counting());
        QCOMPARE(slideshow.next({}), Slideshow::Action::None);
        QVERIFY(!slideshow.togglePause());
        QVERIFY(slideshow.counting());
        slideshow.stop();
        QVERIFY(!slideshow.running() && !slideshow.counting() && !slideshow.paused());
    }

    void takesANewIntervalAtOnce()
    {
        Slideshow slideshow;
        slideshow.start(10000);
        slideshow.setInterval(500);
        QVERIFY(slideshow.counting() && slideshow.remainingMs() <= 600); // a coarse timer: within 5 %, not 10 s
        QSignalSpy due(&slideshow, &Slideshow::due);
        slideshow.setInterval(20);
        QVERIFY(due.wait(2000));
    }
};

class GalleryTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    void init()
    {
        m_dir = std::make_unique<QTemporaryDir>();
        QVERIFY(m_dir->isValid());
        m_files.clear();
        for (const char *name : {"a.png", "b.png", "c.png", "d.png", "e.png"}) {
            m_files << m_dir->filePath(QString::fromLatin1(name));
            writeFile(m_files.last(), QByteArray("content"));
        }
        m_settings = Settings();
        m_settings.showGallery = true;
        m_settings.loop = false;
        m_gate = std::make_shared<Gate>();
        m_gallery = std::make_unique<Gallery>(m_settings, m_files, [gate = m_gate](const QString &path, int, qint64, const std::atomic_bool *) {
            gate->pass(path);
            QImage image(4, 4, QImage::Format_RGBA8888_Premultiplied);
            image.fill(Qt::red);
            return image;
        });
        connect(m_gallery.get(), &Gallery::changed, this, [this] { m_gallery->update(scene()); });
    }

    void cleanup()
    {
        m_gate->release();
        m_gallery.reset();
    }

    // D-100: every listing dropped every thumbnail being decoded, so a folder that kept changing
    // (a file added beside the images) never got them.
    void aChangingFolderKeepsTheThumbnailsOfUnchangedFiles()
    {
        m_gate->close();
        m_gallery->update(scene());
        QTRY_VERIFY(m_gate->count(m_files.at(0)) == 1 && m_gate->count(m_files.at(1)) == 1); // two decoding
        for (int i = 0; i < 3; ++i) // listings made while they are decoded, the images unchanged
            m_gallery->forgetChanged(stampsOf(m_files));
        m_gate->release();
        QTRY_VERIFY(m_gallery->idle());
        for (const QString &path : std::as_const(m_files)) {
            QVERIFY2(m_gallery->has(path), qPrintable(path));
            QCOMPARE(m_gate->count(path), 1); // each decoded once
        }
    }

    void aFileWrittenAgainDuringItsDecodeIsDecodedAgain()
    {
        m_gate->close();
        m_gallery->update(scene());
        QTRY_COMPARE(m_gate->count(m_files.at(0)), 1);
        writeFile(m_files.at(0), QByteArray("other, longer content")); // its stamp changes
        m_gallery->forgetChanged(stampsOf(m_files));
        m_gate->release();
        QTRY_VERIFY(m_gallery->idle() && m_gallery->has(m_files.at(0)));
        QCOMPARE(m_gate->count(m_files.at(0)), 2); // read before it was written: asked for again
    }

    void aStaleListingDoesNotHoldAThumbnailBack()
    {
        // A share that reports no change: the listing's stamp is older than the file the decoder reads.
        QHash<QString, FileStamp> stale = stampsOf(m_files);
        stale[m_files.at(0)].size = 1;
        m_gallery->forgetChanged(stale);
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle() && m_gallery->has(m_files.at(0)));
        QCOMPARE(m_gate->count(m_files.at(0)), 2); // read twice from the same content: kept
    }

    void aFileNoLongerListedIsNotKept()
    {
        m_gate->close();
        m_gallery->update(scene());
        QTRY_COMPARE(m_gate->count(m_files.at(0)), 1);
        const QString gone = m_files.takeFirst();
        m_gallery->forgetChanged(stampsOf(m_files));
        m_gate->release();
        QTRY_VERIFY(m_gallery->idle());
        QVERIFY(!m_gallery->has(gone));
        QVERIFY(m_gallery->has(m_files.at(0)));
    }

    void aRenamedFileKeepsItsThumbnail()
    {
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle() && m_gallery->has(m_files.at(0)));
        const QString target = m_dir->filePath(QStringLiteral("renamed.png"));
        QVERIFY(QFile::rename(m_files.at(0), target));
        m_gallery->rename(m_files.at(0), target);
        m_files[0] = target;
        QVERIFY(m_gallery->has(target));
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle());
        QCOMPARE(m_gate->count(target), 0); // never decoded under its new name
    }

    void layoutCentresTheCurrentImageInAnOddRow()
    {
        for (int i = 0; i < 15; ++i) {
            m_files << m_dir->filePath(QStringLiteral("more%1.png").arg(i));
            writeFile(m_files.last(), QByteArray("x"));
        }
        // 1200 px: (1200 - 2·128 - 8) / (96 + 8) = 9 thumbnails, an odd number already.
        QCOMPARE(m_gallery->capacity(1200), 9);
        QCOMPARE(m_gallery->capacity(1250), 9);
        QSignalSpy texture(m_gallery.get(), &Gallery::textureChanged);
        Gallery::Scene centred = scene();
        centred.current = 10;
        m_gallery->update(centred);
        QVERIFY(m_gallery->visible() && !texture.isEmpty() && !texture.last().first().value<QImage>().isNull());
        QCOMPARE(m_gallery->fileAt(4), 10); // the middle of nine
        QCOMPARE(m_gallery->fileAt(-1), 5);
        // The middle slot is under the pointer at the texture's centre.
        const QRectF rect = m_gallery->rect();
        QCOMPARE(m_gallery->slotAt(rect.center()), 4);
        QVERIFY(m_gallery->contains(rect.center()));
        QVERIFY(!m_gallery->contains(QPointF(5, 5)));
        // Off in the settings: its texture goes, once.
        m_settings.showGallery = false;
        texture.clear();
        m_gallery->update(scene());
        QCOMPARE(texture.size(), 1);
        QVERIFY(texture.first().first().value<QImage>().isNull() && !m_gallery->visible() && m_gallery->reserve() == 0.0);
    }

    // A row that held every image is not centred on the current one: when the window narrows, the
    // current image stays in sight (its middle thumbnail stayed, and the first image went out).
    void aNarrowedRowKeepsTheCurrentImage()
    {
        QCOMPARE(m_gallery->capacity(600), 3);
        Gallery::Scene wide = scene(); // all five fit, the first one current
        m_gallery->update(wide);
        QCOMPARE(m_gallery->fileAt(0), 0);
        Gallery::Scene narrow = wide;
        narrow.window.setWidth(600);
        m_gallery->update(narrow);
        QCOMPARE(m_gallery->fileAt(0), 0); // the first image, current, at the row's start
        QCOMPARE(m_gallery->fileAt(2), 2);
    }

    void theRingWhenNavigationLoops()
    {
        for (int i = 0; i < 15; ++i) {
            m_files << m_dir->filePath(QStringLiteral("more%1.png").arg(i));
            writeFile(m_files.last(), QByteArray("x"));
        }
        m_settings.loop = true;
        Gallery::Scene first = scene();
        first.current = 0;
        m_gallery->update(first);
        QCOMPARE(m_gallery->fileAt(4), 0);
        QCOMPARE(m_gallery->fileAt(3), int(m_files.size()) - 1); // before the first, the last
    }

    // The zoom on (the owner, D-154): the bar as wide with a thumbnail enlarged as without one, the
    // zoom's room shared out among the gaps while none is; and, growing about the bar's middle line
    // (Center, D-159), at one height from the window's bottom, the enlarged tile's reach, whether one is
    // enlarged or not.
    void theZoomSharesItsRoomAmongTheGaps()
    {
        m_settings.galleryZoom = true;
        m_settings.galleryEnlargement = 50;
        m_settings.galleryThumbnailSize = 96;
        m_settings.galleryZoomPosition = GalleryZoomPosition::Center;
        QSignalSpy texture(m_gallery.get(), &Gallery::textureChanged);
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle());
        m_gallery->update(scene());
        // Five of 96 px: 5 · 104 + 8 + 50 = 578 px wide; 96 + 16 high, the reach of 50 / 2 + 3 - 8 = 20
        // above and below it, and the bar that reach above the window's bottom.
        const QImage plain = texture.last().first().value<QImage>();
        QCOMPARE(plain.size(), QSize(578, 152));
        const QRectF rect = m_gallery->rect();
        QCOMPARE(rect, QRectF(311, 800 - 20 - 112 - 20, 578, 152));
        QVERIFY(plain.pixelColor(1, 76).alpha() > 0); // the bar to the texture's ends
        // The zoom's room among the four gaps between them only (D-155): 8 + 50 / 4 = 20.5 px each, the
        // bar's ends 8 px, each place on a whole pixel: the first thumbnail at 8, the fourth at 358 to
        // 454, the fifth at 474 to 570, the bar's end 8 px past it.
        const auto red = [](const QImage &image, int x) { return image.pixelColor(x, 76).red() > 200; };
        QVERIFY(!red(plain, 6) && red(plain, 9));
        QVERIFY(red(plain, 359) && red(plain, 453) && !red(plain, 456) && !red(plain, 472) && red(plain, 475)
                && red(plain, 569) && !red(plain, 572));
        // The slots fill the bar, half a gap either side of each thumbnail and half an end at either
        // end, as they lie without the zoom.
        const double y = rect.center().y();
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 3, y)), -1);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 5, y)), 0);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 463, y)), 3);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 464.5, y)), 4);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 573, y)), 4);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 575, y)), -1);
        QCOMPARE(m_gallery->slotRect(4).center().x(), 311 + 474 + 48.0);
        // The fifth under the pointer: the same texture's size and place, the gaps 8 px again, the
        // fifth 146 px from 424, its tooltip's column with it.
        m_gallery->setHover(4);
        const QImage hovered = texture.last().first().value<QImage>();
        QCOMPARE(hovered.size(), plain.size());
        QCOMPARE(m_gallery->rect(), rect);
        QCOMPARE(m_gallery->slotRect(4).center().x(), 311 + 424 + 73.0);
        QCOMPARE(m_gallery->slotAt(QPointF(311 + 464.5, y)), 4); // the slots stay
        // The zoom off: 8 px gaps, the bar 8 px above the bottom.
        m_gallery->setHover(-1);
        m_settings.galleryZoom = false;
        m_gallery->update(scene());
        QCOMPARE(m_gallery->rect(), QRectF(336, 800 - 8 - 112, 528, 112));
        QCOMPARE(m_gallery->slotRect(4).center().x(), 336 + 8 + 4 * 104 + 48.0);
    }

    void theOuterEndsNeverMove()
    {
        // The owner, D-157: at every scale, a thumbnail enlarged or not, the bar's two ends are the same
        // pixels (at 125 % the last thumbnail moved by half a pixel, and the union of the bar and the
        // enlarged tile redrew its rounded corners); what the rounding leaves goes beside the enlarged one.
        // Growing about the bar's middle line (Center) and upward (Above, D-159) alike.
        m_settings.galleryZoom = true;
        m_settings.galleryEnlargement = 50;
        m_settings.galleryThumbnailSize = 96;
        QSignalSpy texture(m_gallery.get(), &Gallery::textureChanged);
        for (const GalleryZoomPosition position : {GalleryZoomPosition::Center, GalleryZoomPosition::Above})
        for (const double dpr : {1.0, 1.25, 1.5, 1.75, 2.0}) {
            m_settings.galleryZoomPosition = position;
            const Gallery::Scene at{QSizeF(1200, 800), dpr, 0, 0};
            disconnect(m_gallery.get(), &Gallery::changed, this, nullptr);
            connect(m_gallery.get(), &Gallery::changed, this, [this, at] { m_gallery->update(at); });
            m_gallery->setHover(-1);
            m_gallery->update(at);
            QTRY_VERIFY(m_gallery->idle());
            m_gallery->invalidate();
            m_gallery->update(at);
            const QImage plain = texture.last().first().value<QImage>();
            const int width = plain.width(), band = int(16 * dpr), row = plain.height() / 2;
            const auto same = [&](const QImage &image, bool left, bool right) {
                for (int y = 0; y < plain.height(); ++y)
                    for (int x = 0; x < band; ++x)
                        if ((left && image.pixel(x, y) != plain.pixel(x, y))
                            || (right && image.pixel(width - 1 - x, y) != plain.pixel(width - 1 - x, y)))
                            return false;
                return true;
            };
            const auto red = [&](const QImage &image, int x) { return image.pixelColor(x, row).red() > 200; };
            const auto firstRed = [&](const QImage &image) { int x = 0; while (x < width && !red(image, x)) ++x; return x; };
            const auto lastRed = [&](const QImage &image) { int x = width - 1; while (x >= 0 && !red(image, x)) --x; return x; };
            const QString scale = QString::number(dpr) + (position == GalleryZoomPosition::Above ? " above" : " center");
            m_gallery->setHover(2);
            QVERIFY2(same(texture.last().first().value<QImage>(), true, true), qPrintable(scale));
            m_gallery->setHover(0); // the first enlarged: its left edge stays, and the far end
            const QImage first = texture.last().first().value<QImage>();
            QVERIFY2(same(first, false, true) && firstRed(first) == firstRed(plain), qPrintable(scale));
            m_gallery->setHover(4); // the last enlarged: its right edge stays, and the far end
            const QImage last = texture.last().first().value<QImage>();
            QVERIFY2(same(last, true, false) && lastRed(last) == lastRed(plain), qPrintable(scale));
        }
        // The panels stay the components' spacing above the bar, the zoom on or off (the owner, D-157):
        // the bar 20 px above the window's bottom, 112 px high, growing about its middle line; 8 px
        // growing upward (D-159).
        m_gallery->setHover(-1);
        m_settings.galleryZoomPosition = GalleryZoomPosition::Center;
        m_gallery->update(scene());
        QCOMPARE(m_gallery->reserve(), 20.0 + 112);
        m_settings.galleryZoomPosition = GalleryZoomPosition::Above;
        m_gallery->update(scene());
        QCOMPARE(m_gallery->reserve(), 8.0 + 112);
        m_settings.galleryZoom = false;
        m_gallery->update(scene());
        QCOMPARE(m_gallery->reserve(), 8.0 + 112);
    }

    // Growing upward (Above, the default, the owner, D-159): the bar the components' spacing above the
    // window's bottom, a thumbnail enlarged or not; the enlarged square's bottom where it was, on the
    // others' line, its tile reaching zoom + 3 - 8 px above the bar and never below it.
    void theZoomGrowsUpwardFromTheBottom()
    {
        QCOMPARE(Settings().galleryZoomPosition, GalleryZoomPosition::Above);
        m_settings.galleryZoom = true;
        m_settings.galleryEnlargement = 50;
        m_settings.galleryThumbnailSize = 96;
        QSignalSpy texture(m_gallery.get(), &Gallery::textureChanged);
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle());
        m_gallery->update(scene());
        // Five of 96 px, 578 px wide as at Center; 45 px above the bar, 112 px of bar, nothing below it.
        const QImage plain = texture.last().first().value<QImage>();
        QCOMPARE(plain.size(), QSize(578, 45 + 112));
        const QRectF rect = m_gallery->rect();
        QCOMPARE(rect, QRectF(311, 800 - 8 - 112 - 45, 578, 157));
        QCOMPARE(m_gallery->reserve(), 8.0 + 112);
        // Without one enlarged, nothing drawn above the bar: the room is the image's; the thumbnails
        // 8 px inside the bar, from 53 to 149 (red: the test images fill their squares).
        const auto red = [](const QImage &image, int x, int y) { return image.pixelColor(x, y).red() > 200; };
        QCOMPARE(plain.pixelColor(240, 20).alpha(), 0);
        QVERIFY(!red(plain, 9, 51) && red(plain, 9, 54) && red(plain, 9, 148) && !red(plain, 9, 151));
        QVERIFY(!m_gallery->contains(QPointF(311 + 240, rect.top() + 20)));
        // The third under the pointer: 146 px, its bottom at 149 still, its top at 3, its tile from 0;
        // the texture and the bar where they were.
        m_gallery->setHover(2);
        const QImage hovered = texture.last().first().value<QImage>();
        QCOMPARE(hovered.size(), plain.size());
        QCOMPARE(m_gallery->rect(), rect);
        const int middle = int(m_gallery->slotRect(2).center().x() - 311);
        QVERIFY(!red(hovered, middle, 1) && red(hovered, middle, 4) && red(hovered, middle, 148)
                && !red(hovered, middle, 151));
        QVERIFY(hovered.pixelColor(middle, 1).alpha() > 0); // its tile, 3 px around it
        QVERIFY(m_gallery->contains(QPointF(311 + middle, rect.top() + 4))); // the pointer stays over it
        // Its neighbours unmoved upward: their bottom on the same line.
        QVERIFY(red(hovered, 9, 148) && !red(hovered, 9, 151) && !red(hovered, 9, 51));
    }

    // Huge images (D-175): over the preload's pixel limit they had no thumbnail (a 181.8-megapixel AVIF,
    // the owner's). Decoded without the limit now, after all the others, one at a time, and only while the
    // window decodes nothing of its own; one that cannot be read is not tried again.
    void hugeImagesComeLastOneAtATime()
    {
        const QStringList huge = {m_files.at(0), m_files.at(2)};
        const QString broken = m_files.at(3);
        QMutex mutex;
        QStringList order;
        int running = 0, runningHuge = 0;
        bool alone = true;
        const auto gone = qScopeGuard([this] { cleanup(); }); // before what its decoder refers to
        m_gallery = std::make_unique<Gallery>(m_settings, m_files, [&](const QString &path, int, qint64 maxPixels, const std::atomic_bool *) -> std::optional<QImage> {
            if (maxPixels > 0 && (huge.contains(path) || path == broken))
                return std::nullopt;
            const bool large = maxPixels == 0;
            {
                const QMutexLocker lock(&mutex);
                order << path;
                ++running;
                runningHuge += large;
                alone = alone && (!runningHuge || running == 1);
            }
            m_gate->pass(path);
            QThread::msleep(5);
            const QMutexLocker lock(&mutex);
            --running;
            runningHuge -= large;
            QImage image(4, 4, QImage::Format_RGBA8888_Premultiplied);
            image.fill(Qt::red);
            return path == broken ? QImage() : image;
        });
        Gallery::Scene shown = scene();
        shown.maxPixels = 100;
        shown.decoding = true; // the window reads the image it shows
        connect(m_gallery.get(), &Gallery::changed, this, [&] { m_gallery->update(shown); });
        m_gallery->update(shown);
        QTRY_VERIFY(m_gallery->has(m_files.at(1)) && m_gallery->has(m_files.at(4)));
        QTest::qWait(50);
        for (const QString &path : {huge.at(0), huge.at(1), broken})
            QVERIFY2(m_gate->count(path) == 0 && !m_gallery->has(path), qPrintable(path)); // they wait for the window
        shown.decoding = false;
        m_gallery->update(shown);
        QTRY_VERIFY(m_gallery->idle());
        for (const QString &path : std::as_const(m_files)) {
            QVERIFY2(m_gallery->has(path), qPrintable(path));
            QCOMPARE(m_gate->count(path), 1); // each decoded once
        }
        QCOMPARE(order.mid(2), QStringList({huge.at(0), huge.at(1), broken}));
        QVERIFY(alone);
        QVERIFY(m_gallery->thumbnail(broken)->image.isNull());
        QVERIFY(!m_gallery->thumbnail(huge.at(0))->image.isNull());
    }

    // Up to four at once (D-176), as many as the processor has threads, and never fewer than two.
    void thumbnailsAreDecodedSeveralAtOnce()
    {
        const int threads = std::clamp(QThread::idealThreadCount(), 2, 4);
        m_gate->close();
        m_gallery->update(scene());
        const auto started = [this] {
            return std::count_if(m_files.cbegin(), m_files.cend(), [this](const QString &path) { return m_gate->count(path) > 0; });
        };
        QTRY_COMPARE(started(), threads);
        QTest::qWait(50);
        QCOMPARE(started(), threads); // five files: the last waits for a thread
        m_gate->release();
        QTRY_VERIFY(m_gallery->idle());
        QCOMPARE(started(), m_files.size());
    }

    // The window's own image is not decoded a second time for its thumbnail (D-176): it waits while the
    // window decodes it, then is made from those pixels; an image the window could not decode is tried.
    void theWindowsImageGivesItsThumbnail()
    {
        Gallery::Scene shown = scene();
        shown.decoding = true;
        shown.awaited = {m_files.at(0), m_files.at(1)};
        disconnect(m_gallery.get(), &Gallery::changed, nullptr, nullptr);
        connect(m_gallery.get(), &Gallery::changed, this, [&] { m_gallery->update(shown); });
        m_gallery->update(shown);
        QTRY_VERIFY(m_gallery->idle() && m_gallery->has(m_files.at(4)));
        QVERIFY(!m_gallery->has(m_files.at(0)) && !m_gallery->has(m_files.at(1)));

        const FileStamp stamp = stampsOf(m_files).value(m_files.at(0));
        int asked = 0;
        const auto blue = [&asked](int pixels) {
            asked = pixels;
            QImage image(2, 2, QImage::Format_RGBA8888_Premultiplied);
            image.fill(Qt::blue);
            return image;
        };
        m_gallery->decoded(m_files.at(0), stamp.size, stamp.modified, blue);
        m_gallery->decoded(m_files.at(4), stamp.size, stamp.modified, blue); // it has its thumbnail
        shown.decoding = false;
        shown.awaited.clear();
        m_gallery->update(shown);
        QTRY_VERIFY(m_gallery->idle());
        QCOMPARE(m_gallery->thumbnail(m_files.at(0))->image.pixelColor(0, 0), QColor(Qt::blue));
        QCOMPARE(m_gallery->thumbnail(m_files.at(4))->image.pixelColor(0, 0), QColor(Qt::red));
        QVERIFY(asked >= Settings::kGalleryThumbnailSizes.back());
        QCOMPARE(m_gate->count(m_files.at(0)), 0);
        QCOMPARE(m_gate->count(m_files.at(1)), 1); // the window gave nothing: decoded here

        // Read before the file was written again: not kept, decoded from the file as it is.
        writeFile(m_files.at(2), QByteArray("other, longer content"));
        m_gallery->forgetChanged(stampsOf(m_files));
        QVERIFY(!m_gallery->has(m_files.at(2)));
        m_gallery->decoded(m_files.at(2), stamp.size, stamp.modified, blue);
        QTRY_VERIFY(m_gallery->idle() && m_gallery->has(m_files.at(2)));
        QCOMPARE(m_gallery->thumbnail(m_files.at(2))->image.pixelColor(0, 0), QColor(Qt::red));
    }

    // Closing the window does not wait for a thumbnail that can stop, nor keeps what it left unfinished.
    void stoppingEndsTheRunningThumbnails()
    {
        std::atomic_int running = 0;
        m_gallery = std::make_unique<Gallery>(m_settings, m_files, [&running](const QString &, int, qint64, const std::atomic_bool *cancel) {
            ++running;
            while (!cancel->load())
                QThread::msleep(1);
            return QImage(); // as for a file that cannot be read
        });
        m_gallery->update(scene());
        QTRY_VERIFY(running >= 2);
        m_gallery->stop();
        QTest::qWait(20);
        for (const QString &path : std::as_const(m_files))
            QVERIFY2(!m_gallery->has(path), qPrintable(path));
        m_gallery.reset(); // before what its decoder refers to
    }

    // The bar in the theme the window gives (the owner, D-164): black at the overlay layers' opacity in
    // the dark theme, white in the light one, drawn again when the theme changes.
    void theBarIsTheThemes()
    {
        QSignalSpy texture(m_gallery.get(), &Gallery::textureChanged);
        m_gallery->update(scene());
        QTRY_VERIFY(m_gallery->idle());
        m_gallery->update(scene());
        const auto bar = [&texture] {
            const QImage image = texture.last().first().value<QImage>();
            return image.pixelColor(3, image.height() / 2); // between the bar's end and the first thumbnail
        };
        QCOMPARE(bar(), QColor(0, 0, 0, 191));
        Gallery::Scene light = scene();
        light.theme = &kLightTheme;
        const qsizetype drawn = texture.size();
        m_gallery->update(light);
        QCOMPARE(texture.size(), drawn + 1);
        QCOMPARE(bar(), QColor(255, 255, 255, 191));
    }

private:
    Gallery::Scene scene() const { return {QSizeF(1200, 800), 1.0, 0, 0}; }

    std::unique_ptr<QTemporaryDir> m_dir;
    QStringList m_files;
    Settings m_settings;
    std::shared_ptr<Gate> m_gate;
    std::unique_ptr<Gallery> m_gallery;
};

class DetailTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    void theScaleAnSvgIsDrawnAt()
    {
        // As svg.cpp draws (D-90, D-94) and the window asks whether a window outgrew it (D-106): its
        // own size, within the GPU's largest texture, never larger than the window; a thumbnail
        // exactly at its side.
        QCOMPARE(vectorDrawScale(4001, 3001, 16384, false, QSize(1280, 800)), 800.0 / 3001);
        QCOMPARE(vectorDrawScale(4001, 3001, 16384, false, QSize(1600, 1000)), 1000.0 / 3001);
        QCOMPARE(vectorDrawScale(4001, 3001, 16384, false, QSize(4000, 4000)), 4000.0 / 4001);
        QCOMPARE(vectorDrawScale(200, 200, 16384, false, QSize(1280, 800)), 1.0);
        QCOMPARE(vectorDrawScale(40000, 20000, 16384, false, QSize()), 16384.0 / 40000);
        QCOMPARE(vectorDrawScale(100, 50, 256, true, QSize(1280, 800)), 2.56);
    }

    void theVisiblePartInEveryTurnAndMirror()
    {
        // A 100 × 100 texture at 4×, its corner at the window's: the window shows its top-left
        // 200 × 100 device pixels.
        DetailView view;
        view.path = QStringLiteral("a.svg");
        view.vector = view.valid = true;
        view.texture = view.source = QSizeF(100, 100);
        view.zoom = view.shownZoom = 4.0;
        view.imageRect = QRectF(0, 0, 400, 400);
        view.window = QSizeF(200, 100);
        view.maxTextureSize = 4096;
        const auto area = [&view](int turns, bool mirrored) {
            view.quarterTurns = turns;
            view.mirrored = mirrored;
            const std::optional<VectorDetail> detail = vectorDetailFor(view);
            return detail ? detail->area : QRectF();
        };
        QCOMPARE(area(0, false), QRectF(0, 0, 200, 100));
        QCOMPARE(area(0, true), QRectF(200, 0, 200, 100));
        QCOMPARE(area(1, false), QRectF(0, 200, 100, 200));
        QCOMPARE(area(2, false), QRectF(200, 300, 200, 100));
        QCOMPARE(area(3, false), QRectF(300, 0, 100, 200));
        const std::optional<VectorDetail> detail = vectorDetailFor(view);
        QVERIFY(detail && detail->rect == QRectF(0.75, 0, 0.25, 0.5) && detail->scale == 4.0);
    }

    void noDetailUnlessAnSvgIsEnlarged()
    {
        DetailView view;
        view.path = QStringLiteral("a.svg");
        view.vector = view.valid = true;
        view.texture = view.source = QSizeF(100, 100);
        view.zoom = view.shownZoom = 1.0;
        view.imageRect = QRectF(0, 0, 100, 100);
        view.window = QSizeF(200, 200);
        view.maxTextureSize = 4096;
        QVERIFY(!vectorDetailFor(view)); // at its own size
        view.zoom = 3.0;
        view.imageRect = QRectF(0, 0, 300, 300);
        QVERIFY(vectorDetailFor(view));
        view.maxTextureSize = 100; // the visible part past the GPU's largest texture
        QVERIFY(!vectorDetailFor(view));
        view.maxTextureSize = 4096;
        view.vector = false; // a raster image has its own pixels
        QVERIFY(!vectorDetailFor(view));
        view.vector = true;
        view.imageRect = QRectF(500, 500, 300, 300); // off the window
        QVERIFY(!vectorDetailFor(view));
    }

    void drawnOnceTheViewSettles()
    {
        std::atomic_int draws{0};
        VectorDetails details([&draws](const VectorDetail &job, const std::atomic_bool *) {
            ++draws;
            return pixelsOf(job);
        });
        details.setSettleMs(20);
        details.drop(QStringLiteral("a.svg"));
        QSignalSpy drawn(&details, &VectorDetails::drawn);
        const VectorDetail wanted{QStringLiteral("a.svg"), 4.0, QRectF(0, 0, 20, 10), QRectF(0, 0, 0.5, 0.5)};
        details.want(wanted);
        QCOMPARE(draws.load(), 0); // not while the view still changes
        QVERIFY(drawn.wait(2000));
        QCOMPARE(details.shown(), wanted);
        details.want(wanted); // the same view: nothing more
        QTest::qWait(60);
        QCOMPARE(draws.load(), 1);
        QSignalSpy cleared(&details, &VectorDetails::cleared);
        details.want(std::nullopt); // back at its own size: the GPU memory back
        QCOMPARE(cleared.size(), 1);
        QVERIFY(details.shown().path.isEmpty());
    }

    // D-95 (5): a failed detail was asked for again without end.
    void aFailedDetailIsNotAskedForAgainWhileTheViewStays()
    {
        std::atomic_int draws{0};
        VectorDetails details([&draws](const VectorDetail &job, const std::atomic_bool *) {
            ++draws;
            Image failed;
            failed.path = job.path;
            failed.error = QStringLiteral("past its memory");
            return failed;
        });
        details.setSettleMs(10);
        details.drop(QStringLiteral("a.svg"));
        QSignalSpy failed(&details, &VectorDetails::failed);
        const VectorDetail wanted{QStringLiteral("a.svg"), 4.0, QRectF(0, 0, 20, 10), QRectF()};
        details.want(wanted);
        QVERIFY(failed.wait(2000));
        details.want(std::nullopt);
        details.want(wanted); // the view back where it failed
        QTest::qWait(80);
        QCOMPARE(draws.load(), 1);
        VectorDetail other = wanted;
        other.area = QRectF(0, 0, 30, 10);
        details.want(other); // another view: tried
        QVERIFY(failed.wait(2000));
        QCOMPARE(draws.load(), 2);
    }

    void aDetailNoLongerWantedIsStoppedAndDropped()
    {
        auto gate = std::make_shared<QSemaphore>(0);
        std::atomic_bool sawCancel{false};
        VectorDetails details([gate, &sawCancel](const VectorDetail &job, const std::atomic_bool *cancel) {
            if (job.area.width() == 20) { // the first: held until the view has moved on
                gate->acquire();
                sawCancel = cancel->load();
            }
            return pixelsOf(job);
        });
        details.setSettleMs(10);
        details.drop(QStringLiteral("a.svg"));
        QSignalSpy drawn(&details, &VectorDetails::drawn);
        const VectorDetail first{QStringLiteral("a.svg"), 4.0, QRectF(0, 0, 20, 10), QRectF()};
        details.want(first);
        QTRY_VERIFY(details.busy());
        VectorDetail second = first;
        second.area = QRectF(0, 0, 30, 10);
        details.want(second);
        gate->release();
        QVERIFY(drawn.wait(2000));
        QVERIFY(sawCancel.load());
        QCOMPARE(drawn.size(), 1);
        QCOMPARE(drawn.first().first().value<VectorDetail>(), second); // the first was never shown
    }

    void anotherImageDiscardsTheRunningJob()
    {
        auto gate = std::make_shared<QSemaphore>(0);
        VectorDetails details([gate](const VectorDetail &job, const std::atomic_bool *) {
            gate->acquire();
            return pixelsOf(job);
        });
        details.setSettleMs(10);
        details.drop(QStringLiteral("a.svg"));
        QSignalSpy drawn(&details, &VectorDetails::drawn);
        details.want(VectorDetail{QStringLiteral("a.svg"), 4.0, QRectF(0, 0, 20, 10), QRectF()});
        QTRY_VERIFY(details.busy());
        details.drop(QStringLiteral("b.svg"));
        gate->release();
        QTRY_VERIFY(!details.busy());
        QTest::qWait(30);
        QCOMPARE(drawn.size(), 0);
        QVERIFY(details.shown().path.isEmpty());
    }
};

// The one limit for the decodes that run at once (D-111): DecodeMemory, with a budget of 100.
class DecodeMemoryTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    void aDecodeAloneIsNeverHeld()
    {
        const DecodeMemory decode;
        DecodeMemory::reserve(90, 100);
        QCOMPARE(DecodeMemory::reserved(), qint64(90));
        DecodeMemory::reserve(60, 100); // less than it holds: nothing changes
        QCOMPARE(DecodeMemory::reserved(), qint64(90));
    }

    void whatADecodeReservedIsFreeWhenItEnds()
    {
        QCOMPARE(DecodeMemory::reserved(), qint64(0));
        DecodeMemory::reserve(50, 100); // outside a decode: nothing is reserved
        QCOMPARE(DecodeMemory::reserved(), qint64(0));
        {
            const DecodeMemory outer;
            DecodeMemory::reserve(30, 100);
            {
                const DecodeMemory inner; // a decode within a decode is the same decode
                DecodeMemory::reserve(40, 100);
            }
            QCOMPARE(DecodeMemory::reserved(), qint64(40));
        }
        QCOMPARE(DecodeMemory::reserved(), qint64(0));
    }

    void aDecodeThatDoesNotFitWaitsForTheOthers()
    {
        QSemaphore holds, mayEnd;
        std::atomic_int through{0}; // the decodes past their reservation
        QThread *first = QThread::create([&] {
            const DecodeMemory decode;
            DecodeMemory::reserve(60, 100);
            holds.release();
            mayEnd.acquire();
        });
        first->start();
        holds.acquire();
        // 60 are held: 50 more do not fit; 30, asked for later, would fit, but does not pass the 50 (in the
        // order asked). Which of the two goes on first once the 60 are free is not observable from here:
        // both then fit.
        QThread *second = QThread::create([&] {
            const DecodeMemory decode;
            DecodeMemory::reserve(50, 100);
            ++through;
            holds.release();
            mayEnd.acquire();
        });
        second->start();
        QTest::qWait(100);
        QThread *third = QThread::create([&] {
            const DecodeMemory decode;
            DecodeMemory::reserve(30, 100);
            ++through;
            holds.release();
        });
        third->start();
        QTest::qWait(200);
        QCOMPARE(through.load(), 0); // both wait
        QCOMPARE(DecodeMemory::reserved(), qint64(60));
        {
            // One that holds some already, or that must not wait, is not held back.
            const DecodeMemory decode;
            DecodeMemory::reserve(70, 100, false);
            QCOMPARE(DecodeMemory::reserved(), qint64(130));
            DecodeMemory::reserve(80, 100);
            QCOMPARE(DecodeMemory::reserved(), qint64(140));
        }
        QCOMPARE(through.load(), 0);
        mayEnd.release(); // the first decode ends: both go on
        QVERIFY(holds.tryAcquire(2, 5000));
        QCOMPARE(through.load(), 2);
        mayEnd.release();
        for (QThread *thread : {first, second, third}) {
            QVERIFY(thread->wait(5000));
            delete thread;
        }
        QCOMPARE(DecodeMemory::reserved(), qint64(0));
    }
};

// The toolbar (D-112): what fits a width and what goes under "…", which button takes a point (none
// is between two), the slideshow's button giving way to stop and pause under the pointer, the
// names, the texture drawn again only on a change; and the hiding of a bar while the pointer is still.
// A thumbnail reduced before its conversion (D-176) is the one converted first and reduced after, whatever the
// samples, the colour and the orientation, read whole or in pieces that arrive in any order.
class ReductionTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    void reducesAsTheWholeImageDoes_data()
    {
        QTest::addColumn<int>("sample");
        QTest::addColumn<int>("channels"); // 1: gray, 2: gray and alpha, 3: RGB, 4: RGBA, 5: ink and alpha
        QTest::addColumn<int>("transfer");
        QTest::addColumn<bool>("associated");
        QTest::addColumn<bool>("wide"); // BT.2020 primaries
        const char *const samples[] = {"U8", "U16", "F16", "F32"};
        const std::pair<color::Transfer, const char *> curves[] = {{color::Transfer::Srgb, "sRGB"}, {color::Transfer::Linear, "linear"},
                                                                   {color::Transfer::Pq, "PQ"}, {color::Transfer::Hlg, "HLG"},
                                                                   {color::Transfer::Power, "power"}};
        for (int sample = 0; sample < 4; ++sample)
            for (const auto &[curve, name] : curves)
                for (const int channels : {1, 2, 3, 4})
                    QTest::addRow("%s %s %d", samples[sample], name, channels) << sample << channels << int(curve) << false << true;
        QTest::newRow("U8 associated alpha") << 0 << 4 << int(color::Transfer::Srgb) << true << false;
        QTest::newRow("F32 associated alpha") << 3 << 4 << int(color::Transfer::Linear) << true << false;
        QTest::newRow("U8 ink") << 0 << 5 << int(color::Transfer::Srgb) << false << false;
    }
    void reducesAsTheWholeImageDoes()
    {
        QFETCH(int, sample);
        QFETCH(int, channels);
        QFETCH(int, transfer);
        QFETCH(bool, associated);
        QFETCH(bool, wide);
        const auto image = [&](int orientation) {
            Decoded dec = blank(Decoded::Sample(sample), channels, orientation);
            dec.associatedAlpha = associated;
            dec.colour.transfer = color::Transfer(transfer);
            dec.colour.gamma = 2.4f;
            if (wide)
                dec.colour.primaries = color::kBt2020;
            fill(&dec, 0);
            return dec;
        };
        const Decoded first = image(1);
        const color::Converter converter(first.colour, sample == 0 ? 8 : sample == 1 ? 16 : 0, first.cmyk);
        QVERIFY(converter.error().isEmpty());
        for (const auto &[factor, orientation] : {std::pair(2, 1), {100, 6}, {7, 1}, {7, 2}, {7, 3}, {7, 4}, {7, 5}, {7, 6}, {7, 7}, {7, 8}}) {
            if (!first.isInteger() && orientation != 1 && orientation != 6)
                continue; // a table of the curve is made each time: enough for the floats' own way
            Decoded whole = image(orientation);
            const Converted expected = convertFrame(whole, converter, factor);
            for (const bool pieces : {false, true}) {
                Decoded dec = image(orientation);
                if (pieces)
                    dec.pieces = std::make_unique<Tiles>(std::move(dec));
                Converted got;
                QVERIFY(reduceFrame(dec, converter, factor, nullptr, &got));
                QCOMPARE(QSize(got.width, got.height), QSize(expected.width, expected.height));
                for (std::size_t i = 0; i < expected.pixels.size(); ++i) {
                    // Half floats, which the whole image's pixels are before their average, tell apart 1/2048 of
                    // a value: of the pixel's largest, as the change of primaries takes one from another.
                    const qfloat16 *pixel = expected.pixels.data() + i / 4 * 4;
                    const float largest = std::max({std::abs(float(pixel[0])), std::abs(float(pixel[1])), std::abs(float(pixel[2]))});
                    const float a = expected.pixels[i], b = got.pixels[i];
                    QVERIFY2(std::abs(a - b) <= std::max(largest, std::abs(a)) * 2e-3f + 1e-5f,
                             qPrintable(QStringLiteral("factor %1, orientation %2, pieces %3, value %4: %5, not %6")
                                            .arg(factor).arg(orientation).arg(pieces).arg(i).arg(b).arg(a)));
                }
            }
        }
    }

    // A damaged piece, pieces that leave a hole, and a thumbnail no longer wanted.
    void anImageNotReadWholeIsNoThumbnail()
    {
        const auto reduce = [](Tiles::Fault fault, const std::atomic_bool *cancel) {
            Decoded dec = blank(Decoded::Sample::U8, 3, 1);
            fill(&dec, 0);
            dec.pieces = std::make_unique<Tiles>(std::move(dec), fault);
            const color::Converter converter(dec.colour, 8);
            Converted got;
            return reduceFrame(dec, converter, 4, cancel, &got);
        };
        std::atomic_bool cancel = false;
        QVERIFY(reduce(Tiles::Fault::None, &cancel));
        QVERIFY(!reduce(Tiles::Fault::Fails, &cancel));
        QVERIFY(!reduce(Tiles::Fault::Hole, &cancel));
        QVERIFY(!reduce(Tiles::Fault::Outside, &cancel));
        QVERIFY_THROWS_EXCEPTION(std::bad_alloc, reduce(Tiles::Fault::Throws, &cancel));
        cancel = true;
        QVERIFY(!reduce(Tiles::Fault::None, &cancel));
    }

    void cleanupTestCase() { stopReductionThreads(); }

private:
    static constexpr int kWidth = 131, kHeight = 77; // no factor divides them

    static Decoded blank(Decoded::Sample sample, int channels, int orientation)
    {
        Decoded dec;
        dec.width = kWidth;
        dec.height = kHeight;
        dec.sample = sample;
        dec.channels = channels;
        dec.alphaIndex = channels % 2 == 0 ? channels - 1 : channels == 5 ? 4 : -1;
        dec.gray = channels <= 2;
        dec.cmyk = channels == 5;
        dec.orientation = orientation;
        return dec;
    }

    static void fill(Decoded *dec, quint32 seed)
    {
        const std::size_t count = std::size_t(dec->width) * std::size_t(dec->height) * std::size_t(dec->channels);
        dec->data.reset(new unsigned char[count * std::size_t(dec->sampleBytes())]);
        quint32 state = seed + 1;
        for (std::size_t i = 0; i < count; ++i) {
            state = state * 1664525u + 1013904223u;
            const quint16 code = quint16(state >> 16);
            const float value = float(code) / 65535.0f * 1.25f - 0.1f; // outside [0, 1] too
            const qfloat16 half(value);
            unsigned char *at = dec->data.get() + i * std::size_t(dec->sampleBytes());
            switch (dec->sample) {
            case Decoded::Sample::U8: *at = static_cast<unsigned char>(code >> 8); break;
            case Decoded::Sample::U16: std::memcpy(at, &code, sizeof code); break;
            case Decoded::Sample::F16: std::memcpy(at, &half, sizeof half); break;
            case Decoded::Sample::F32: std::memcpy(at, &value, sizeof value); break;
            }
        }
    }

    // An image cut in tiles of 40 x 30, handed over from the last to the first.
    class Tiles : public PieceReader {
    public:
        enum class Fault { None, Fails, Hole, Outside, Throws };
        explicit Tiles(Decoded image, Fault fault = Fault::None) : m_image(std::move(image)), m_fault(fault), m_left(kAcross * kDown) {}
        Read next(Decoded *piece, QPoint *at) override
        {
            const int tile = --m_left;
            if (tile < 0)
                return Read::End;
            if (tile == 3 && m_fault == Fault::Fails)
                return Read::Failed;
            if (tile == 3 && m_fault == Fault::Throws)
                throw std::bad_alloc();
            if (tile == 3 && m_fault == Fault::Hole)
                return next(piece, at);
            const QRect area = QRect(tile % kAcross * 40, tile / kAcross * 30, 40, 30) & QRect(0, 0, m_image.width, m_image.height);
            *piece = blank(m_image.sample, m_image.channels, 1);
            piece->associatedAlpha = m_image.associatedAlpha;
            piece->width = area.width();
            piece->height = area.height();
            const std::size_t pixel = std::size_t(m_image.channels) * std::size_t(m_image.sampleBytes());
            const std::size_t row = std::size_t(area.width()) * pixel;
            piece->data.reset(new unsigned char[row * std::size_t(area.height())]);
            for (int y = 0; y < area.height(); ++y)
                std::memcpy(piece->data.get() + std::size_t(y) * row,
                            m_image.data.get() + (std::size_t(area.y() + y) * std::size_t(m_image.width) + std::size_t(area.x())) * pixel, row);
            *at = area.topLeft() + (tile == 3 && m_fault == Fault::Outside ? QPoint(100, 0) : QPoint());
            return Read::Piece;
        }
        int threads() const override { return 3; }

    private:
        static constexpr int kAcross = (kWidth + 39) / 40, kDown = (kHeight + 29) / 30;
        const Decoded m_image;
        const Fault m_fault;
        std::atomic_int m_left;
    };
};

class ToolbarTest : public QObject {
    Q_OBJECT

    // The default toolbar's shape: buttons 1..14 with separators where the owner's design has them.
    static QList<Toolbar::Button> defaults()
    {
        QList<Toolbar::Button> buttons;
        int id = 0;
        const auto add = [&](int count) {
            for (int i = 0; i < count; ++i) {
                ++id;
                buttons.append({id, Glyph::Open, QStringLiteral("Button %1").arg(id)});
            }
        };
        const auto separator = [&] { buttons.append({-1, Glyph::More, {}, true, false, true}); };
        add(1);
        separator();
        add(5);
        separator();
        add(4);
        separator();
        add(3);
        separator();
        add(1);
        return buttons;
    }
    static Toolbar::Look look(bool names = false)
    {
        Toolbar::Look l;
        l.devicePixelRatio = 2.0;
        l.names = names;
        l.panel = QColor(0, 0, 0, 179);
        l.ink = QColor(240, 240, 240);
        l.on = QColor(80, 200, 120, 179);
        l.hover = QColor(80, 200, 120, 128);
        l.font = QGuiApplication::font();
        return l;
    }
    static QList<int> shownIds(const Toolbar &bar)
    {
        QList<int> ids;
        for (double x = 0; x < bar.size().width(); x += 1.0) {
            const int id = bar.buttonAt(QPointF(x, bar.size().height() / 2));
            if (ids.isEmpty() || ids.last() != id)
                ids << id;
        }
        return ids;
    }

private Q_SLOTS:
    void everyButtonFitsAWideWindow()
    {
        Toolbar bar;
        bar.setButtons(defaults());
        bar.setLook(look());
        bar.layout(2000);
        // 14 buttons, 9 spacings between neighbours, 4 separators, the padding at both ends.
        const double expected = 2 * Toolbar::kPadding + 14 * Toolbar::kButton + 9 * Toolbar::kSpacing + 4 * Toolbar::kSeparator;
        QCOMPARE(bar.size(), QSizeF(expected, 2 * Toolbar::kPadding + Toolbar::kButton));
        QVERIFY(bar.overflow().isEmpty());
        QList<int> all;
        for (int id = 1; id <= 14; ++id)
            all << id;
        QCOMPARE(shownIds(bar), all); // every point of the bar takes a button, in order
        QCOMPARE(bar.buttonAt(QPointF(-0.5, 10)), -1);
        QCOMPARE(bar.buttonAt(QPointF(10, bar.size().height())), -1);
        // Between two neighbours the point belongs to the one at its right.
        const QRectF first = bar.buttonRect(2), second = bar.buttonRect(3);
        const double between = (first.right() + second.left()) / 2;
        QCOMPARE(bar.buttonAt(QPointF(between - 0.01, 20)), 2);
        QCOMPARE(bar.buttonAt(QPointF(between, 20)), 3);
    }

    void aNarrowWindowPutsTheLastButtonsUnderMore()
    {
        Toolbar bar;
        bar.setButtons(defaults());
        bar.setLook(look());
        int previousHidden = 15;
        for (const double width : {300.0, 450.0, 600.0}) { // the whole bar needs 642
            bar.layout(width);
            QVERIFY(bar.size().width() <= width);
            const QList<int> ids = shownIds(bar);
            QCOMPARE(ids.last(), Toolbar::kMore);
            const QList<Toolbar::Button> hidden = bar.overflow();
            QVERIFY(!hidden.isEmpty());
            QVERIFY(int(hidden.size()) < previousHidden); // a wider window holds more
            previousHidden = int(hidden.size());
            // What shows and what is under "…" are every button once, in order, without separators.
            QList<int> together = ids.mid(0, ids.size() - 1);
            for (const Toolbar::Button &b : hidden) {
                QVERIFY(!b.separator);
                together << b.id;
            }
            QList<int> all;
            for (int id = 1; id <= 14; ++id)
                all << id;
            QCOMPARE(together, all);
            QVERIFY(bar.button(Toolbar::kMore));
        }
        bar.layout(10); // not even one button: "…" alone holds them all
        QCOMPARE(shownIds(bar), QList<int>{Toolbar::kMore});
        QCOMPARE(bar.overflow().size(), 14);
    }

    void startingTheSlideshowLeavesPauseUnderThePointer()
    {
        // The bar is centred in the window: when the slideshow's button becomes stop and pause, the
        // bar grows by one button and moves left by half of it. The pointer that clicked start is
        // then where stop and pause meet, and pause takes it.
        enum { Slideshow = 100, Stop, Pause };
        QList<Toolbar::Button> buttons = defaults();
        buttons[4] = {Slideshow, Glyph::Slideshow, QStringLiteral("Slideshow")};
        Toolbar bar;
        bar.setLook(look());
        bar.setButtons(buttons);
        bar.layout(2000);
        const double before = bar.size().width();
        const QPointF pointer = bar.buttonRect(Slideshow).center();
        buttons[4] = {Stop, Glyph::Stop, QStringLiteral("Stop")};
        buttons.insert(5, {Pause, Glyph::Pause, QStringLiteral("Pause")});
        QVERIFY(bar.setButtons(buttons));
        bar.layout(2000);
        const double shift = (bar.size().width() - before) / 2;
        QCOMPARE(shift, (Toolbar::kButton + Toolbar::kSpacing) / 2);
        QCOMPARE(bar.buttonAt(pointer + QPointF(shift, 0)), int(Pause));
    }

    void namesWidenTheColumnsAndAddTwoLines()
    {
        Toolbar bar;
        QList<Toolbar::Button> buttons{{1, Glyph::Open, QStringLiteral("Open")},
                                       {2, Glyph::Checkerboard, QStringLiteral("Checkerboard Background")},
                                       {3, Glyph::Settings, QStringLiteral("Supercalifragilisticexpialidocious")}};
        bar.setButtons(buttons);
        bar.setLook(look(true));
        bar.layout(4000);
        const QFontMetricsF metrics(QGuiApplication::font());
        QCOMPARE(bar.size().height(), 2 * Toolbar::kPadding + Toolbar::kButton + 2 * metrics.lineSpacing() + 2);
        // A short name keeps the least column; a long one wraps at the name's width, or at its
        // longest word, which is never cut.
        QVERIFY(bar.buttonRect(1).width() == Toolbar::kButton);
        QVERIFY(bar.texture().width() > 0);
        const double word = metrics.horizontalAdvance(QStringLiteral("Supercalifragilisticexpialidocious"));
        const double third = bar.size().width() - Toolbar::kPadding - bar.buttonRect(3).center().x();
        QVERIFY(2 * third >= word); // its column, centred on the button, holds the word
    }

    void theTextureIsDrawnAgainOnlyOnAChange()
    {
        Toolbar bar;
        bar.setButtons(defaults());
        bar.setLook(look());
        bar.layout(2000);
        const QImage first = bar.texture();
        QCOMPARE(first.size(), (bar.size() * 2.0).toSize());
        QCOMPARE(bar.texture().cacheKey(), first.cacheKey());
        QVERIFY(!bar.setButtons(defaults()));
        QVERIFY(!bar.setLook(look()));
        bar.layout(2000);
        QCOMPARE(bar.texture().cacheKey(), first.cacheKey());
        QVERIFY(bar.setHover(3));
        QVERIFY(!bar.setHover(3));
        const QImage hovered = bar.texture();
        QVERIFY(hovered.cacheKey() != first.cacheKey());
        QVERIFY(hovered != first); // the disc behind the hovered button
    }

    void moreHoldsWhatANarrowWindowCannot()
    {
        // The buttons that do not fit go under "…", whose menu is the window's (D-148); "…" looks pressed
        // while it shows.
        Toolbar bar;
        bar.setButtons(defaults());
        bar.setLook(look());
        bar.layout(300);
        const QList<Toolbar::Button> hidden = bar.overflow();
        QVERIFY(!hidden.isEmpty());
        QVERIFY(bar.button(Toolbar::kMore));
        const QImage closed = bar.texture();
        QVERIFY(!bar.menuOpen());
        QVERIFY(bar.setMenuOpen(true));
        QVERIFY(!bar.setMenuOpen(true));
        QVERIFY(bar.menuOpen());
        QVERIFY(bar.texture() != closed); // the disc behind "…"
        QVERIFY(bar.setMenuOpen(false));
        QCOMPARE(bar.texture(), closed);
        bar.layout(2000); // wide enough for every button: nothing under "…"
        QVERIFY(bar.overflow().isEmpty());
        QVERIFY(!bar.button(Toolbar::kMore));
    }

    void theLastGroupStaysOnTheBar()
    {
        // Settings and Quit, pinned after a separator of their own (the owner, D-115): "…" takes the
        // others and comes before them.
        QList<Toolbar::Button> buttons = defaults();
        buttons.append({-1, Glyph::More, {}, true, false, true});
        buttons.append({15, Glyph::Settings, QStringLiteral("Settings"), true, false, false, {}, true});
        buttons.append({16, Glyph::Quit, QStringLiteral("Quit"), true, false, false, {}, true});
        Toolbar bar;
        bar.setButtons(buttons);
        bar.setLook(look());
        bar.layout(2000);
        QList<int> all;
        for (int id = 1; id <= 16; ++id)
            all << id;
        QCOMPARE(shownIds(bar), all);
        bar.layout(400);
        const QList<int> shown = shownIds(bar);
        QCOMPARE(shown.mid(shown.size() - 3), QList<int>({Toolbar::kMore, 15, 16}));
        const QList<Toolbar::Button> hidden = bar.overflow();
        QVERIFY(!hidden.isEmpty());
        for (const Toolbar::Button &b : hidden)
            QVERIFY(b.id != 15 && b.id != 16);
        QCOMPARE(hidden.last().id, 14); // the last of the others, not of the bar
        // Only the last group: on the bar whatever the width, and no separator first.
        Toolbar alone;
        alone.setButtons({buttons.at(buttons.size() - 2), buttons.last()});
        alone.setLook(look());
        alone.layout(400);
        QCOMPARE(shownIds(alone), QList<int>({15, 16}));
        QCOMPARE(alone.size().width(), 2 * Toolbar::kPadding + 2 * Toolbar::kButton + Toolbar::kSpacing);
    }

    // The Settings' list of the buttons (D-127): the chosen ones in their order; one of the owner's
    // layout that is not chosen at its place (Open Recent and Open With after Open, off at first; a
    // button turned off keeps its place, and one that begins a group stays after its separator);
    // every other command the toolbar can have at the end, in its order; nothing twice.
    void theSettingsListKeepsTheLayoutsPlaces()
    {
        using E = Toolbar::ListEntry;
        const QString sep = QStringLiteral("|");
        const QStringList layout = {"Open", "OpenRecent", "OpenWith", sep, "First", "Previous", "Next", sep, "Gallery", "FullScreen"};
        const QStringList available = {"Open", "OpenRecent", "OpenWith", "Copy", "First", "Previous", "Next",
                                       "Gallery", "FullScreen", "Delete"};
        const QStringList defaults = {"Open", sep, "First", "Previous", "Next", sep, "Gallery", "FullScreen"};
        QCOMPARE(Toolbar::settingsList(defaults, layout, available, sep),
                 QList<E>({{"Open", true}, {"OpenRecent", false}, {"OpenWith", false}, {sep, true}, {"First", true},
                           {"Previous", true}, {"Next", true}, {sep, true}, {"Gallery", true}, {"FullScreen", true},
                           {"Copy", false}, {"Delete", false}}));
        // Open Recent chosen, First and Gallery turned off: each at its place.
        QCOMPARE(Toolbar::settingsList({"Open", "OpenRecent", sep, "Previous", "Next", sep, "FullScreen"}, layout, available, sep),
                 QList<E>({{"Open", true}, {"OpenRecent", true}, {"OpenWith", false}, {sep, true}, {"First", false},
                           {"Previous", true}, {"Next", true}, {sep, true}, {"Gallery", false}, {"FullScreen", true},
                           {"Copy", false}, {"Delete", false}}));
        // The user's own order, Gallery moved first: each button of the layout not chosen after the one
        // before it in the layout, Open at the top and the next ones after it, Full Screen after Gallery.
        QCOMPARE(Toolbar::settingsList({"Gallery", sep, "Next", "Copy"}, layout, available, sep),
                 QList<E>({{"Open", false}, {"OpenRecent", false}, {"OpenWith", false}, {"First", false},
                           {"Previous", false}, {"Gallery", true}, {"FullScreen", false}, {sep, true}, {"Next", true},
                           {"Copy", true}, {"Delete", false}}));
        // An unknown key is dropped, a repeated one listed once.
        QCOMPARE(Toolbar::settingsList({"Open", "Gone", "Open"}, {"Open"}, {"Open"}, sep), QList<E>({{"Open", true}}));
    }

    void autoHideWaitsForAStillPointer()
    {
        bool underPointer = false;
        AutoHide hide([&underPointer] { return underPointer; });
        QSignalSpy changed(&hide, &AutoHide::hiddenChanged);
        hide.configure(false, 30);
        QTest::qWait(80);
        QVERIFY(!hide.hidden()); // off: it never hides
        hide.configure(true, 30);
        QTRY_VERIFY_WITH_TIMEOUT(hide.hidden(), 2000);
        QCOMPARE(changed.size(), 1);
        hide.pointerMoved();
        QVERIFY(!hide.hidden());
        QCOMPARE(changed.size(), 2);
        underPointer = true; // never from under the pointer
        QTest::qWait(150);
        QVERIFY(!hide.hidden());
        underPointer = false;
        QTRY_VERIFY_WITH_TIMEOUT(hide.hidden(), 2000);
    }
};

// color::Encoder against color::Converter, the histogram's counting and the color picker's values
// and panel (D-115).
class MenuStyleTest : public QObject {
    Q_OBJECT

    static MenuStyle::Look look()
    {
        MenuStyle::Look l;
        l.panel = QColor(kDarkTheme.menuPanel);
        l.ink = QColor(240, 240, 240, 255);
        l.key = QColor(190, 190, 190, 255);
        l.on = QColor(0, 200, 0, 179);
        l.hover = QColor(0, 0, 220, 128);
        l.font = QGuiApplication::font();
        l.radius = 8.0;
        return l;
    }
    // The menu as it draws itself, at a pixel ratio of 1, on transparent pixels.
    static QImage drawn(QMenu &menu)
    {
        menu.ensurePolished();
        menu.resize(menu.sizeHint());
        QImage image(menu.size(), QImage::Format_ARGB32_Premultiplied);
        image.fill(Qt::transparent);
        menu.render(&image, QPoint(), QRegion(), QWidget::DrawChildren);
        return image;
    }

private Q_SLOTS:
    void panelIsTheThemesWindow()
    {
        // The menus on the window colour of the theme's scheme, as the dialogs (the owner, D-161, D-164),
        // opaque; the theme's own grey where the palette is of the other scheme (high contrast), the rows'
        // ink kept legible: #3f3f3f in the dark theme, its reverse #c0c0c0 in the light one.
        QPalette dark;
        dark.setColor(QPalette::Window, QColor(0x1e, 0x1e, 0x1e));
        dark.setColor(QPalette::WindowText, Qt::white);
        QCOMPARE(MenuStyle::panelFor(dark, kDarkTheme), QColor(0x1e, 0x1e, 0x1e));
        QCOMPARE(MenuStyle::panelFor(dark, kLightTheme), QColor(0xc0, 0xc0, 0xc0));
        dark.setColor(QPalette::Window, QColor(0x32, 0x32, 0x32, 200));
        QCOMPARE(MenuStyle::panelFor(dark, kDarkTheme), QColor(0x32, 0x32, 0x32)); // opaque whatever its alpha
        QPalette light; // Windows 10's style keeps a light palette under the dark scheme
        light.setColor(QPalette::Window, QColor(0xf0, 0xf0, 0xf0));
        light.setColor(QPalette::WindowText, Qt::black);
        QCOMPARE(MenuStyle::panelFor(light, kDarkTheme), QColor(0x3f, 0x3f, 0x3f));
        QCOMPARE(MenuStyle::panelFor(light, kLightTheme), QColor(0xf0, 0xf0, 0xf0));
        QPalette inverted; // dark, but under darker text: neither scheme's
        inverted.setColor(QPalette::Window, QColor(0x40, 0x40, 0x40));
        inverted.setColor(QPalette::WindowText, Qt::black);
        QCOMPARE(MenuStyle::panelFor(inverted, kDarkTheme), QColor(0x3f, 0x3f, 0x3f));
        QCOMPARE(MenuStyle::panelFor(inverted, kLightTheme), QColor(0xc0, 0xc0, 0xc0));
    }
    void lightThemeIsTheDarksReverse()
    {
        // The two themes, each one block (the owner, D-164): the light one asks for the light scheme,
        // and every grey of ours is the dark one's reverse but the background, #212121 and #d0d0d0.
        QCOMPARE(kDarkTheme.scheme, Qt::ColorScheme::Dark);
        QCOMPARE(kLightTheme.scheme, Qt::ColorScheme::Light);
        QCOMPARE(kDarkTheme.panel, qRgb(0, 0, 0));
        QCOMPARE(kLightTheme.panel, qRgb(255, 255, 255));
        QCOMPARE(kLightTheme.valueGrey, 255 - kDarkTheme.valueGrey);
        QCOMPARE(kLightTheme.labelGrey, 255 - kDarkTheme.labelGrey);
        QCOMPARE(kLightTheme.mark, qRgb(0, 0, 0));
        QCOMPARE(kDarkTheme.mark, qRgb(255, 255, 255));
        QCOMPARE(qGray(kLightTheme.menuPanel), 255 - qGray(kDarkTheme.menuPanel));
        QCOMPARE(kDarkTheme.background, qRgb(0x21, 0x21, 0x21));
        QCOMPARE(kLightTheme.background, qRgb(0xd0, 0xd0, 0xd0));
        // A theme's panels at the overlay layers' opacity, 75 % at first in both; a background each.
        Settings settings;
        QCOMPARE(settings.backgroundOpacity, 75);
        QCOMPARE(settings.theme, ThemeMode::System);
        QCOMPARE(settings.panelBackground(kDarkTheme), QColor(0, 0, 0, 191));
        QCOMPARE(settings.panelBackground(kLightTheme), QColor(255, 255, 255, 191));
        // The highlight's tiles and our tooltips, made for the dark theme, darker over the light one's
        // white (the owner, D-165): their colour as it is, 20 points more opaque, within 100 %.
        QCOMPARE(kDarkTheme.highlightOpacity, 0);
        QCOMPARE(kLightTheme.highlightOpacity, 20);
        QCOMPARE(settings.highlight, QColor(80, 200, 120));
        QCOMPARE(settings.highlightTile(kDarkTheme, false), QColor(80, 200, 120, 191));  // 75 %
        QCOMPARE(settings.highlightTile(kDarkTheme, true), QColor(80, 200, 120, 140));   // 55 %
        QCOMPARE(settings.highlightTile(kLightTheme, false), QColor(80, 200, 120, 242)); // 95 %
        QCOMPARE(settings.highlightTile(kLightTheme, true), QColor(80, 200, 120, 191));  // 75 %
        Settings opaque;
        opaque.backgroundOpacity = 100;
        QCOMPARE(opaque.highlightTile(kLightTheme, false).alpha(), 255);
        QCOMPARE(opaque.highlightTile(kLightTheme, true).alpha(), 255); // 80 + 20 %
        settings.lightBackground = Qt::white;
        QCOMPARE(settings.background(kLightTheme), QColor(Qt::white));
        QCOMPARE(settings.background(kDarkTheme), QColor(0x21, 0x21, 0x21));
        // A palette of each scheme, and one of neither.
        QPalette palette;
        palette.setColor(QPalette::Window, QColor(239, 239, 239));
        palette.setColor(QPalette::WindowText, Qt::black);
        QVERIFY(isPaletteOf(palette, kLightTheme) && !isPaletteOf(palette, kDarkTheme));
        palette.setColor(QPalette::Window, QColor(50, 50, 50));
        palette.setColor(QPalette::WindowText, QColor(240, 240, 240));
        QVERIFY(isPaletteOf(palette, kDarkTheme) && !isPaletteOf(palette, kLightTheme));
        palette.setColor(QPalette::WindowText, Qt::black);
        QVERIFY(!isPaletteOf(palette, kDarkTheme) && !isPaletteOf(palette, kLightTheme));
    }
    void rowsAreTheMorePanelsRows()
    {
        // A row of 32 px, a separator's of 9, the panel's padding of 6 around them (D-113, D-148).
        MenuStyle style;
        style.setLook(look());
        QMenu menu;
        QAction *first = menu.addAction(QStringLiteral("Open"));
        MenuStyle::setGlyph(first, Glyph::Open);
        menu.addSeparator();
        menu.addAction(QStringLiteral("Quit"));
        style.apply(&menu);
        QVERIFY(menu.testAttribute(Qt::WA_TranslucentBackground));
        QVERIFY(menu.windowFlags() & Qt::FramelessWindowHint);
        QVERIFY(menu.windowFlags() & Qt::NoDropShadowWindowHint);
        QCOMPARE(menu.style(), &style);
        menu.ensurePolished();
        QCOMPARE(menu.sizeHint().height(), 2 * MenuStyle::kPadding + 2 * MenuStyle::kRow + MenuStyle::kSeparator);
        QCOMPARE(menu.actionGeometry(first).topLeft(), QPoint(MenuStyle::kPadding, MenuStyle::kPadding));
        QCOMPARE(menu.actionGeometry(first).height(), MenuStyle::kRow);
        QCOMPARE(MenuStyle::glyph(first), std::optional<Glyph>(Glyph::Open));
        QCOMPARE(MenuStyle::glyph(menu.actions().constLast()), std::nullopt);
    }

    void widthIsTheMorePanelsWidth()
    {
        // The glyph's square, 8 px, the longest name, 24 px, the longest key and 12 px, in the padding:
        // the "…" panel's measure (D-113), for the keys of commands and the keys after a tab alike.
        MenuStyle style;
        style.setLook(look());
        QMenu menu;
        QAction *zoom = menu.addAction(QStringLiteral("Zoom In"));
        zoom->setShortcut(QKeySequence(Qt::Key_Plus));
        zoom->setShortcutVisibleInContextMenu(true); // as addCommand() sets it
        QAction *longer = menu.addAction(QStringLiteral("A rather longer name\tCtrl+Shift+F12"));
        style.apply(&menu);
        menu.ensurePolished();
        const QFontMetrics metrics(look().font);
        const auto name = [&metrics](const QString &text) { // as QMenu measures a name
            return metrics.boundingRect(QRect(), Qt::TextSingleLine | Qt::TextShowMnemonic, text).width();
        };
        const int names = std::max(name(QStringLiteral("Zoom In")), name(QStringLiteral("A rather longer name")));
        const int keys = std::max(metrics.horizontalAdvance(QKeySequence(Qt::Key_Plus).toString(QKeySequence::NativeText)),
                                  metrics.horizontalAdvance(QStringLiteral("Ctrl+Shift+F12")));
        QCOMPARE(menu.sizeHint().width(), 2 * MenuStyle::kPadding + MenuStyle::kRow + MenuStyle::kNameGap + names
                                              + MenuStyle::kKeyGap + keys + MenuStyle::kEndMargin);
        QCOMPARE(menu.actionGeometry(longer).width(), menu.sizeHint().width() - 2 * MenuStyle::kPadding);
        // Without keys, no gap for them; a submenu's chevron takes the keys' place.
        QMenu plain;
        plain.addAction(QStringLiteral("Colors"));
        style.apply(&plain);
        plain.ensurePolished();
        QCOMPARE(plain.sizeHint().width(), 2 * MenuStyle::kPadding + MenuStyle::kRow + MenuStyle::kNameGap
                                               + name(QStringLiteral("Colors")) + MenuStyle::kEndMargin);
        QMenu parent;
        parent.addMenu(QStringLiteral("Colors"));
        style.apply(&parent);
        parent.ensurePolished();
        QCOMPARE(parent.sizeHint().width(), plain.sizeHint().width() + MenuStyle::kKeyGap + MenuStyle::kChevron);
    }

    void submenusTakeTheStyleToo()
    {
        MenuStyle style;
        style.setLook(look());
        QMenu menu;
        QMenu *sub = menu.addMenu(QStringLiteral("View"));
        QMenu *subsub = sub->addMenu(QStringLiteral("Grid Lines"));
        style.apply(&menu);
        QCOMPARE(sub->style(), &style);
        QCOMPARE(subsub->style(), &style);
        QVERIFY(subsub->testAttribute(Qt::WA_TranslucentBackground));
        QCOMPARE(sub->font(), look().font);
        // A submenu level with its row, kMenuSpacing past its menu: QMenu puts it at the row's right edge
        // (kPadding inside the panel) plus the overlap.
        QCOMPARE(style.pixelMetric(QStyle::PM_SubMenuOverlap, nullptr, &menu) - MenuStyle::kPadding - 1,
                 MenuStyle::kMenuSpacing);
    }

    void drawsThePanelsLook()
    {
        // The menus' opaque grey inside, nothing at its rounded corners; the row under the pointer on the
        // hover's colour; a switch that is on with the disc behind its glyph, in the ink; a choice of
        // one, the one made, with its dot.
        MenuStyle style;
        style.setLook(look());
        QMenu menu;
        QAction *plain = menu.addAction(QStringLiteral("Plain"));
        QAction *on = menu.addAction(QStringLiteral("Checkerboard"));
        MenuStyle::setGlyph(on, Glyph::Checkerboard);
        on->setCheckable(true);
        on->setChecked(true);
        auto *group = new QActionGroup(&menu);
        QAction *choice = menu.addAction(QStringLiteral("Thirds"));
        choice->setCheckable(true);
        choice->setChecked(true);
        group->addAction(choice);
        style.apply(&menu);
        menu.setActiveAction(plain);
        const QImage image = drawn(menu);
        QCOMPARE(image.pixelColor(0, 0).alpha(), 0); // the corner
        // #3f3f3f, opaque, on every system: nothing of the system's colours nor of its compositor (D-160).
        QCOMPARE(image.pixelColor(image.width() / 2, 2), QColor(0x3f, 0x3f, 0x3f));
        // The hovered row, between the glyph's square and the name, is the hover's blue over the panel.
        const QRect plainRow = menu.actionGeometry(plain);
        const QColor hovered = image.pixelColor(plainRow.left() + MenuStyle::kRow + 2, plainRow.center().y());
        QVERIFY2(hovered.blue() > hovered.red() + 40, qPrintable(hovered.name(QColor::HexArgb)));
        // The switch's disc, green, at the edge of its glyph's square, where the glyph does not reach.
        const QRect onRow = menu.actionGeometry(on);
        const QColor disc = image.pixelColor(onRow.left() + MenuStyle::kRow / 2, onRow.top() + 3);
        QVERIFY2(disc.green() > disc.red() + 40, qPrintable(disc.name(QColor::HexArgb)));
        // The glyph, in the ink, somewhere in its square.
        bool inked = false;
        for (int y = onRow.top() + 6; y < onRow.bottom() - 6 && !inked; ++y)
            for (int x = onRow.left() + 6; x < onRow.left() + MenuStyle::kRow - 6 && !inked; ++x)
                inked = image.pixelColor(x, y).red() > 200;
        QVERIFY(inked);
        // The choice's dot, in the ink, at its square's centre.
        const QRect choiceRow = menu.actionGeometry(choice);
        QVERIFY(image.pixelColor(choiceRow.left() + MenuStyle::kRow / 2, choiceRow.center().y()).red() > 200);
    }
};

class ColorTest : public QObject {
    Q_OBJECT

    static color::Descriptor analytic(const color::Chromaticities &primaries, color::Transfer transfer,
                                      float gamma = 2.2f)
    {
        color::Descriptor d;
        d.source = color::Descriptor::Source::Cicp;
        d.primaries = primaries;
        d.transfer = transfer;
        d.gamma = gamma;
        return d;
    }
    static ColorPicker::Sample sample(double r, double g, double b, double alpha = 1.0) // sRGB-encoded in
    {
        ColorPicker::Sample s;
        s.rgb[0] = color::srgbToLinear(float(r));
        s.rgb[1] = color::srgbToLinear(float(g));
        s.rgb[2] = color::srgbToLinear(float(b));
        s.alpha = float(alpha);
        s.position = QPoint(12, 34);
        return s;
    }
    static QString row(const QList<ColorPicker::Row> &rows, const QString &label, bool copy = true)
    {
        for (const ColorPicker::Row &r : rows)
            if (r.label == label)
                return copy ? r.copy : r.text;
        return QStringLiteral("(none)");
    }

private Q_SLOTS:
    void theEncoderUndoesTheConverter()
    {
        // In float precision the file's signal comes back from linear scRGB, matrix and curve undone.
        const color::Descriptor descriptors[] = {
            analytic(color::kBt709, color::Transfer::Srgb),     analytic(color::kDisplayP3, color::Transfer::Srgb),
            analytic(color::kBt2020, color::Transfer::Pq),      analytic(color::kBt2020, color::Transfer::Hlg),
            analytic(color::kAdobeRgb, color::Transfer::Power), analytic(color::kBt709, color::Transfer::Bt1886),
        };
        for (const color::Descriptor &d : descriptors) {
            const color::Converter converter(d, 0);
            const color::Encoder encoder(d, false);
            QVERIFY(encoder.valid());
            // PQ, HLG and the pure power laws rise so steeply from black that a float's rounding in
            // the matrices moves their darkest signals by up to two 10-bit codes; sRGB starts linear.
            const bool steep = d.transfer != color::Transfer::Srgb;
            const float tolerance = steep ? 2e-3f : 2e-4f;
            for (const float r : {0.0f, 0.1f, 0.5f, 0.75f, 1.0f})
                for (const float g : {0.05f, 0.4f, 0.9f})
                    for (const float b : {0.0f, 0.3f, 1.0f}) {
                        float rgba[4] = {r, g, b, 1.0f};
                        converter.apply(rgba, 1);
                        encoder.encode(rgba);
                        const float in[3] = {r, g, b};
                        for (int c = 0; c < 3; ++c)
                            QVERIFY2(std::abs(rgba[c] - in[c]) < tolerance,
                                     qPrintable(QStringLiteral("%1: %2 back as %3").arg(d.primaries.r[0]).arg(in[c]).arg(rgba[c])));
                    }
        }
        color::Descriptor cmyk;
        QVERIFY(!color::Encoder(cmyk, true).valid()); // ink has no inverse here
    }

    void theEncoderUndoesBlackPointCompensation()
    {
        // A matrix/TRC profile whose curve starts above zero (a measured display's black): Converter
        // leaves it to LittleCMS, whose black-point compensation maps that black to 0, and the Encoder
        // undoes both, or the histogram crowded the shadows into its first bin and shifted the rest (the
        // review before 1.5). RGB and gray; the curve 0.98·x^2.2 + 0.02, LittleCMS's type 5,
        // (a·x)^g + e, which it inverts analytically.
        const double params[7] = {2.2, std::pow(0.98, 1.0 / 2.2), 0.0, 0.0, 0.0, 0.02, 0.02};
        cmsToneCurve *curve = cmsBuildParametricToneCurve(nullptr, 5, params);
        QVERIFY(curve);
        cmsToneCurve *curves[3] = {curve, curve, curve};
        const cmsCIExyY d65 = {0.3127, 0.3290, 1.0};
        const cmsCIExyYTRIPLE p3 = {{0.680, 0.320, 1.0}, {0.265, 0.690, 1.0}, {0.150, 0.060, 1.0}};
        const auto saved = [](cmsHPROFILE profile) {
            cmsUInt32Number size = 0;
            QByteArray bytes;
            if (profile && cmsSaveProfileToMem(profile, nullptr, &size)) {
                bytes.resize(qsizetype(size));
                if (!cmsSaveProfileToMem(profile, bytes.data(), &size))
                    bytes.clear();
            }
            if (profile)
                cmsCloseProfile(profile);
            return bytes;
        };
        const QByteArray rgb = saved(cmsCreateRGBProfile(&d65, &p3, curves));
        const QByteArray gray = saved(cmsCreateGrayProfile(cmsD50_xyY(), curve));
        cmsFreeToneCurve(curve);
        for (const QByteArray *icc : {&rgb, &gray}) {
            QVERIFY(!icc->isEmpty());
            const bool grey = icc == &gray;
            color::Descriptor d;
            d.source = color::Descriptor::Source::Icc;
            d.icc = *icc;
            const color::Converter converter(d, 0);
            QVERIFY(converter.usesLittleCms()); // the black point keeps LittleCMS (initMatrixShaper())
            const color::Encoder encoder(d, false);
            QVERIFY(encoder.valid());
            // Steep from black, as the power laws above: a float's rounding moves the darkest signals.
            for (const float r : {0.0f, 0.05f, 0.1f, 0.5f, 0.75f, 1.0f})
                for (const float g : {0.02f, 0.4f, 0.9f})
                    for (const float b : {0.0f, 0.3f, 1.0f}) {
                        const float in[3] = {r, grey ? r : g, grey ? r : b};
                        float rgba[4] = {in[0], in[1], in[2], 1.0f}; // gray: channel 0, the rest ignored
                        converter.apply(rgba, 1);
                        encoder.encode(rgba);
                        for (int c = 0; c < 3; ++c)
                            QVERIFY2(std::abs(rgba[c] - in[c]) < 2e-3f,
                                     qPrintable(QStringLiteral("%1 profile: %2 back as %3")
                                                    .arg(grey ? QStringLiteral("gray") : QStringLiteral("RGB"))
                                                    .arg(in[c])
                                                    .arg(rgba[c])));
                    }
        }
    }

    void labIsCssLab()
    {
        // CSS Color 4's lab() of #F79134, of sRGB red and of white.
        const auto near = [](const std::array<double, 3> &lab, double l, double a, double b) {
            return std::abs(lab[0] - l) < 0.05 && std::abs(lab[1] - a) < 0.05 && std::abs(lab[2] - b) < 0.05;
        };
        QVERIFY(near(color::scRgbToLab(color::srgbToLinear(247 / 255.0f), color::srgbToLinear(145 / 255.0f),
                                       color::srgbToLinear(52 / 255.0f)),
                     70.32, 34.81, 63.10));
        QVERIFY(near(color::scRgbToLab(1, 0, 0), 54.29, 80.80, 69.89));
        QVERIFY(near(color::scRgbToLab(1, 1, 1), 100.0, 0.0, 0.0));
    }

    // A Lab file's own codes (D-175), in the four encodings of TIFF: photometric interpretation 8, a* and
    // b* signed, and 9, the ICC's, both of 8 and 16 bits. Libtiff's RGB showed white at D50, yellowish.
    void aLabFilesCodes()
    {
        for (const std::array<double, 3> &rgb : {std::array{1.0, 1.0, 1.0}, std::array{0.2, 0.5, 0.05}, std::array{0.0, 0.0, 0.0},
                                                std::array{1.0, 0.0, 0.0}, std::array{0.001, 0.002, 0.0005}}) {
            const auto lab = color::scRgbToLab(rgb[0], rgb[1], rgb[2]);
            const auto back = color::labToScRgb(lab[0], lab[1], lab[2]);
            for (std::size_t c = 0; c < 3; ++c)
                QVERIFY(std::abs(back[c] - rgb[c]) < 1e-9);
        }
        using Lab = color::Descriptor::Lab;
        struct Case {
            Lab lab;
            int bits;
            int code[3]; // L* 100, 50 (or the nearest code), 0; a* and b* below
            int minus10, plus20;
        };
        for (const Case &k : {Case{Lab::Cie, 8, {255, 128, 0}, 246, 20}, Case{Lab::Icc, 8, {255, 128, 0}, 118, 148},
                              Case{Lab::Cie, 16, {65535, 32768, 0}, 62976, 5120},
                              Case{Lab::Icc, 16, {65280, 32640, 0}, 30208, 37888}}) {
            color::Descriptor d;
            d.source = color::Descriptor::Source::FormatAttributes;
            d.lab = k.lab;
            const color::Converter converter(d, k.bits);
            const float most = k.bits == 8 ? 255.0f : 65535.0f;
            const int zero = k.lab == Lab::Cie ? 0 : k.bits == 8 ? 128 : 32768;
            float px[] = {k.code[0] / most, zero / most, zero / most, 0.5f,           // white
                          k.code[2] / most, zero / most, zero / most, 1.0f,           // black
                          k.code[1] / most, k.minus10 / most, k.plus20 / most, 1.0f}; // L* 50 or so, a* -10, b* 20
            converter.apply(px, 3);
            for (int c = 0; c < 3; ++c)
                QVERIFY(std::abs(px[c] - 1.0f) < 1e-5f && std::abs(px[4 + c]) < 1e-6f);
            QCOMPARE(px[3], 0.5f); // the alpha as it came
            const auto lab = color::scRgbToLab(double(px[8]), double(px[9]), double(px[10]));
            QVERIFY(std::abs(lab[0] - (k.bits == 8 ? 100.0 * 128 / 255 : 50.0)) < 1e-3);
            QVERIFY(std::abs(lab[1] + 10.0) < 1e-3 && std::abs(lab[2] - 20.0) < 1e-3);
            QVERIFY(!color::Encoder(d, false).valid()); // no signal of its own on the histogram's axis
        }
    }

    void theHistogramCountsTheFilesCodes()
    {
        // 8-bit sRGB samples: each colour in the bin of its code; a transparent pixel left out; the
        // luminance of a grey in the grey's bin.
        const HistogramCounter counter(analytic(color::kBt709, color::Transfer::Srgb), false, 8);
        const float signal[] = {10 / 255.0f, 128 / 255.0f, 255 / 255.0f, 1.0f, // a colour
                                128 / 255.0f, 128 / 255.0f, 128 / 255.0f, 1.0f, // a grey
                                200 / 255.0f, 0.0f, 0.0f, 0.0f};                 // transparent
        Histogram h = counter.empty();
        QCOMPARE(h.axis, QStringLiteral("sRGB"));
        QCOMPARE(h.referenceWhite, -1.0); // at the axis' end
        counter.countSignal(signal, 3, &h);
        float linear[12];
        std::copy(std::begin(signal), std::end(signal), linear);
        color::Converter(analytic(color::kBt709, color::Transfer::Srgb), 0).apply(linear, 3);
        counter.countLinear(linear, 3, &h);
        QCOMPARE(h.pixels, quint64(2));
        QCOMPARE(h.bins[Histogram::Red][10], quint32(1));
        QCOMPARE(h.bins[Histogram::Red][128], quint32(1));
        QCOMPARE(h.bins[Histogram::Green][128], quint32(2));
        QCOMPARE(h.bins[Histogram::Blue][255], quint32(1));
        QCOMPARE(h.bins[Histogram::Red][200], quint32(0));
        QCOMPARE(h.bins[Histogram::Luminance][128], quint32(1));
        quint64 luminance = 0;
        for (const quint32 n : h.bins[Histogram::Luminance])
            luminance += n;
        QCOMPARE(luminance, quint64(2));
        Histogram other = h;
        other.add(h);
        QCOMPARE(other.pixels, quint64(4));
        QCOMPARE(other.bins[Histogram::Green][128], quint32(4));
    }

    void theHistogramCountsAFilesFloatsWhateverTheyHold()
    {
        // Floats as a file stores them (an sRGB-encoded float TIFF or JPEG XL): past the axis the last
        // bin, below it or NaN the first; no value outside a long, nor infinity, is rounded into a bin
        // (on Windows, where a long has 32 bits, that gave a negative one).
        const HistogramCounter counter(analytic(color::kBt709, color::Transfer::Srgb), false, 0);
        const float signal[] = {std::numeric_limits<float>::infinity(), 1e30f, 0.5f, 1.0f,
                                -1e30f, std::numeric_limits<float>::quiet_NaN(), 0.25f, 1.0f,
                                3e9f, 8.5e6f, 1.0f, 1.0f};
        Histogram h = counter.empty();
        counter.countSignal(signal, 3, &h);
        QCOMPARE(h.bins[Histogram::Red][255], quint32(2));   // infinity, 3e9
        QCOMPARE(h.bins[Histogram::Green][255], quint32(2)); // 1e30, 8.5e6
        QCOMPARE(h.bins[Histogram::Blue][128], quint32(1));  // 0.5: 127.5 rounded away from zero
        QCOMPARE(h.bins[Histogram::Red][0], quint32(1));     // -1e30
        QCOMPARE(h.bins[Histogram::Green][0], quint32(1));   // NaN
        QCOMPARE(h.bins[Histogram::Blue][64], quint32(1));   // 0.25
        QCOMPARE(h.bins[Histogram::Blue][255], quint32(1));  // 1.0
    }

    void theHistogramsAxes()
    {
        // Narrow range: black and white at the axis' ends.
        color::Descriptor narrow = analytic(color::kBt709, color::Transfer::Bt1886);
        narrow.fullRange = false;
        const HistogramCounter video(narrow, false, 8);
        const float codes[] = {16 / 255.0f, 235 / 255.0f, 126 / 255.0f, 1.0f};
        Histogram v = video.empty();
        video.countSignal(codes, 1, &v);
        QCOMPARE(v.bins[Histogram::Red][0], quint32(1));
        QCOMPARE(v.bins[Histogram::Green][255], quint32(1));
        QCOMPARE(v.bins[Histogram::Blue][128], quint32(1)); // (126 − 16) / 219 of the way
        // PQ: SDR white marked where 203 cd/m² is.
        const Histogram pq = HistogramCounter(analytic(color::kBt2020, color::Transfer::Pq), false, 16).empty();
        QVERIFY(pq.axis.startsWith(QStringLiteral("PQ")));
        QVERIFY(std::abs(pq.referenceWhite - color::nitsToPq(203.0f)) < 1e-3);
        // Linear floats (EXR): counted converted, on PQ.
        const HistogramCounter floats(analytic(color::kBt709, color::Transfer::Linear), false, 0);
        Histogram f = floats.empty();
        QCOMPARE(f.axis, QStringLiteral("PQ"));
        const float white[] = {1.0f, 1.0f, 1.0f, 1.0f};
        floats.countSignal(white, 1, &f); // not from the samples
        QCOMPARE(f.pixels, quint64(0));
        floats.countLinear(white, 1, &f);
        const int bin = int(std::lround(color::nitsToPq(203.0f) * 255.0));
        QCOMPARE(f.bins[Histogram::Red][std::size_t(bin)], quint32(1));
        QCOMPARE(f.bins[Histogram::Luminance][std::size_t(bin)], quint32(1));
        // CMYK: the converted colours on the sRGB curve.
        QCOMPARE(HistogramCounter(color::Descriptor(), true, 8).empty().axis, QStringLiteral("sRGB"));
    }

    void thePickersFilePixel()
    {
        // A texel stands for the file's pixel under its centre, each axis by its own ratio, within
        // the file: a 16386 × 3 image reduced for a 16384 texture is 8193 × 2, and its last texel
        // row is the file's row 2 (the width's ratio, 2, gave row 3, outside a 3-row file).
        QCOMPARE(ColorPicker::filePixel({8192, 1}, {8193, 2}, {16386, 3}), QPoint(16385, 2));
        QCOMPARE(ColorPicker::filePixel({0, 0}, {8193, 2}, {16386, 3}), QPoint(1, 0));
        QCOMPARE(ColorPicker::filePixel({4, 7}, {640, 480}, {640, 480}), QPoint(4, 7)); // not reduced
        // An SVG drawn at a scale: so many document pixels a texel, within the document.
        QCOMPARE(ColorPicker::filePixel({199, 99}, {200, 100}, {100, 50}, 0.5), QPoint(99, 49));
        QCOMPARE(ColorPicker::filePixel({100, 50}, {200, 100}, {100, 50}, 0.5), QPoint(50, 25));
    }

    void thePickersValues()
    {
        const QLocale c(QLocale::C);
        ColorPicker::Source srgb;
        QList<ColorPicker::Row> rows = ColorPicker::values(sample(247 / 255.0, 145 / 255.0, 52 / 255.0), srgb, c);
        QCOMPARE(row(rows, QStringLiteral("HEX")), QStringLiteral("#F79134"));
        QCOMPARE(row(rows, QStringLiteral("RGB")), QStringLiteral("rgb(247, 145, 52)"));
        QCOMPARE(row(rows, QStringLiteral("HSL")), QStringLiteral("hsl(29, 92%, 59%)"));
        QCOMPARE(row(rows, QStringLiteral("HSV")), QStringLiteral("hsv(29, 79%, 97%)"));
        QCOMPARE(row(rows, QStringLiteral("CMYK")), QStringLiteral("cmyk(0%, 41%, 79%, 3%)"));
        QCOMPARE(row(rows, QStringLiteral("Lab")), QStringLiteral("lab(70.3% 34.8 63.1)"));
        QCOMPARE(row(rows, QStringLiteral("Pixel")), QStringLiteral("12, 34"));
        QCOMPARE(row(rows, QStringLiteral("File")), QStringLiteral("(none)")); // 8-bit sRGB: the RGB row
        QCOMPARE(row(rows, QStringLiteral("Luminance")), QStringLiteral("(none)")); // SDR

        rows = ColorPicker::values(sample(247 / 255.0, 145 / 255.0, 52 / 255.0, 0.5), srgb, c);
        QCOMPARE(row(rows, QStringLiteral("HEX")), QStringLiteral("#F7913480"));
        QCOMPARE(row(rows, QStringLiteral("RGBA")), QStringLiteral("rgba(247, 145, 52, 0.5)"));
        QCOMPARE(row(rows, QStringLiteral("HSL")), QStringLiteral("hsla(29, 92%, 59%, 0.5)"));
        QCOMPARE(row(rows, QStringLiteral("Lab")), QStringLiteral("lab(70.3% 34.8 63.1 / 0.5)"));

        // Outside sRGB: clipped, and said so; Lab keeps it. HDR: the luminance in cd/m².
        ColorPicker::Sample bright;
        bright.rgb[0] = bright.rgb[1] = bright.rgb[2] = 2.0f;
        ColorPicker::Source hdr;
        hdr.colour = analytic(color::kBt2020, color::Transfer::Pq);
        hdr.bits = 10;
        hdr.hdr = true;
        rows = ColorPicker::values(bright, hdr, c);
        QCOMPARE(row(rows, QStringLiteral("HEX")), QStringLiteral("#FFFFFF"));
        QVERIFY(row(rows, QStringLiteral("HEX"), false).contains(QStringLiteral("sRGB")));
        QCOMPARE(row(rows, QStringLiteral("Luminance")), QStringLiteral("406"));
        QVERIFY(color::scRgbToLab(2, 2, 2)[0] > 100.0);
        // The file's value: "…" until read, then its codes.
        QCOMPARE(row(rows, QStringLiteral("File"), false), QStringLiteral("…"));
        ColorPicker picker;
        picker.pick(bright, hdr, c);
        QVERIFY(picker.waitsForFileValue());
        QVERIFY(picker.setFileValue({{668.0, 668.0, 668.0}, 10, false}));
        QVERIFY(!picker.waitsForFileValue());
        QCOMPARE(row(picker.rows(), QStringLiteral("File")), QStringLiteral("668, 668, 668"));
        QCOMPARE(row(picker.rows(), QStringLiteral("File"), false), QStringLiteral("668, 668, 668 (10-bit)"));
        QVERIFY(picker.setFileValue({}));
        QCOMPARE(row(picker.rows(), QStringLiteral("File"), false), QStringLiteral("—"));
        hdr.firstFrame = false; // an animation's later frame: not read
        QCOMPARE(row(ColorPicker::values(bright, hdr, c), QStringLiteral("File")), QStringLiteral("(none)"));

        // A gain map (D-183): the HDR version's cd/m² while it is used, every other value the base's.
        ColorPicker::Sample mapped = sample(1, 1, 1);
        mapped.other.emplace();
        mapped.other->mix.alternateHeadroom = 2.0f;
        std::fill_n(mapped.other->rgb, 3, 4.0f);
        ColorPicker::Source used = srgb;
        QCOMPARE(row(ColorPicker::values(mapped, used, c), QStringLiteral("Luminance")), QStringLiteral("(none)"));
        used.gainMap = true;
        rows = ColorPicker::values(mapped, used, c);
        QCOMPARE(row(rows, QStringLiteral("Luminance")), QStringLiteral("812"));
        QCOMPARE(row(rows, QStringLiteral("HEX")), QStringLiteral("#FFFFFF"));
        mapped.other->mix.baseHeadroom = 2.0f; // the base is the HDR version
        mapped.other->mix.alternateHeadroom = 0.0f;
        QCOMPARE(row(ColorPicker::values(mapped, used, c), QStringLiteral("Luminance")), QStringLiteral("203"));
        ColorPicker mappedPicker;
        QVERIFY(!mappedPicker.setGainMap(true, c)); // nothing picked
        mappedPicker.pick(mapped, srgb, c);
        QVERIFY(mappedPicker.setGainMap(true, c) && !mappedPicker.setGainMap(true, c));
        QCOMPARE(row(mappedPicker.rows(), QStringLiteral("Luminance")), QStringLiteral("203"));
    }

    // The Pixel row's column and row have no group separators in any language (the owner, D-119 (6)):
    // English grouped them with the comma that separates the two, "12,345, 6,789". The locale's
    // digits stay; the copied text has neither.
    void thePickersPixelRow()
    {
        ColorPicker::Sample far = sample(0.5, 0.5, 0.5);
        far.position = QPoint(12345, 6789);
        const ColorPicker::Source srgb;
        const QList<ColorPicker::Row> english = ColorPicker::values(far, srgb, QLocale(QLocale::English, QLocale::UnitedStates));
        QCOMPARE(row(english, QStringLiteral("Pixel"), false), QStringLiteral("12345, 6789"));
        QCOMPARE(row(english, QStringLiteral("Pixel")), QStringLiteral("12345, 6789"));
        const QLocale arabic(QLocale::Arabic, QLocale::Egypt);
        QString digits; // "12345, 6789" in the locale's digits, each written alone
        for (const QChar ch : QStringLiteral("12345, 6789"))
            digits += ch.isDigit() ? arabic.toString(ch.digitValue()) : QString(ch);
        QCOMPARE(row(ColorPicker::values(far, srgb, arabic), QStringLiteral("Pixel"), false), digits);
    }

    void thePickersPanel()
    {
        ColorPicker picker;
        ColorPicker::Look look;
        look.devicePixelRatio = 2.0;
        look.panel = QColor(0, 0, 0, 179);
        look.ink = QColor(240, 240, 240);
        look.label = QColor(170, 170, 170);
        look.hover = QColor(80, 200, 120, 128);
        look.font = QGuiApplication::font();
        QVERIFY(picker.setLook(look));
        QVERIFY(!picker.setLook(look));
        // Before a pick: the hint, no value to click; the loupe, the swatches inside the panel.
        const QSizeF empty = picker.size();
        QVERIFY(empty.height() >= ColorPicker::kCells * ColorPicker::kCell + 2 * ColorPicker::kPadding);
        QCOMPARE(picker.rowAt(QPointF(empty.width() - 20, ColorPicker::kPadding + 5)), -1);
        const QRectF panel(QPointF(0, 0), empty);
        QVERIFY(panel.contains(picker.loupeRect()) && panel.contains(picker.currentRect()) && panel.contains(picker.pickedRect()));
        QVERIFY(!picker.loupeRect().intersects(picker.currentRect()) && !picker.currentRect().intersects(picker.pickedRect()));
        QImage texture = picker.texture();
        QCOMPARE(texture.size(), (empty * 2.0).toSize());
        // The holes are transparent but for the frame of the centre pixel.
        const QPointF inLoupe = (picker.loupeRect().topLeft() + QPointF(2, 2)) * 2.0;
        QCOMPARE(qAlpha(texture.pixel(inLoupe.toPoint())), 0);
        QCOMPARE(qAlpha(texture.pixel((picker.currentRect().center() * 2.0).toPoint())), 0);
        QVERIFY(qAlpha(texture.pixel(QPoint(2 * int(ColorPicker::kPadding / 2), 2 * int(empty.height() / 2)))) > 0);
        // A pick: a row a value, each under its own place.
        picker.pick(sample(1, 0.5, 0), ColorPicker::Source(), QLocale(QLocale::C));
        const QSizeF size = picker.size();
        QVERIFY(picker.rows().size() >= 7);
        for (int i = 0; i < picker.rows().size(); ++i)
            QCOMPARE(picker.rowAt(QPointF(size.width() - 30, ColorPicker::kPadding + (i + 0.5) * picker.rowHeight())), i);
        // The swatches under the loupe, side by side, as wide as it (the owner, D-116).
        QCOMPARE(picker.currentRect().top(), picker.loupeRect().bottom() + ColorPicker::kGap);
        QCOMPARE(picker.pickedRect().top(), picker.currentRect().top());
        QCOMPARE(picker.pickedRect().right(), picker.loupeRect().right());
        QCOMPARE(picker.rowAt(picker.pickedRect().center()), -1);
        QCOMPARE(picker.rowAt(QPointF(picker.loupeRect().center())), -1); // the loupe is not a value
        const qint64 before = picker.texture().cacheKey();
        QVERIFY(picker.setHover(1));
        QVERIFY(!picker.setHover(1));
        QVERIFY(picker.texture().cacheKey() != before);
        QVERIFY(picker.clear());
        QVERIFY(!picker.clear());
        QVERIFY(!picker.picked());
    }

    // The panels stacked at the window's side take the widest one's width (the owner, D-150): the
    // picker widens to the information panel's, its values' rows with it, and goes back to its own.
    void thePickersWidthInTheStack()
    {
        ColorPicker picker;
        ColorPicker::Look look;
        look.devicePixelRatio = 1.5;
        look.panel = QColor(0, 0, 0, 179);
        look.ink = QColor(240, 240, 240);
        look.label = QColor(170, 170, 170);
        look.font = QGuiApplication::font();
        picker.setLook(look);
        picker.pick(sample(1, 0.5, 0), ColorPicker::Source(), QLocale(QLocale::C));
        const QSizeF own = picker.size();
        QCOMPARE(picker.naturalSize(), own);
        QVERIFY(!picker.setMinimumWidth(own.width() - 40)); // narrower: its own width
        QCOMPARE(picker.size(), own);
        const qint64 before = picker.texture().cacheKey();
        QVERIFY(picker.setMinimumWidth(own.width() + 120.4)); // a whole logical pixel, as the panel's
        QCOMPARE(picker.size(), QSizeF(own.width() + 121, own.height()));
        QCOMPARE(picker.naturalSize(), own);
        QVERIFY(!picker.setMinimumWidth(own.width() + 121));
        const QImage wide = picker.texture();
        QVERIFY(wide.cacheKey() != before);
        QCOMPARE(wide.size(), (picker.size() * 1.5).toSize());
        QVERIFY(qAlpha(wide.pixel(wide.width() - 30, wide.height() / 2)) > 0); // the panel, out to its edge
        QCOMPARE(picker.rowAt(QPointF(picker.size().width() - 20, ColorPicker::kPadding + 0.5 * picker.rowHeight())), 0);
        picker.pick(sample(0.2, 0.4, 0.6), ColorPicker::Source(), QLocale(QLocale::C)); // values laid out again
        QCOMPARE(picker.size().width(), std::max(picker.naturalSize().width(), own.width() + 121));
        QVERIFY(picker.setMinimumWidth(0.0));
        QCOMPARE(picker.size(), picker.naturalSize());
    }
};

class MagnifierTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    // The wheel steps the zoom up from 2:1 through 4:1, 8:1 and 16:1 to 32:1 and back, never past
    // either end, a step for each whole 120 of the wheel's 1/8 degrees; a part of a step does not carry
    // over into the next use, nor into a turn with Ctrl; a zoom that is not one of the five starts from
    // 2:1 (the owner, D-125 to D-127).
    void theWheelStepsThroughTheZooms()
    {
        Magnifier lens;
        QVERIFY(!lens.on());
        lens.setOn(true);
        QCOMPARE(lens.wheelFactor(2, 60), 2); // half a step
        QCOMPARE(lens.wheelFactor(2, 60), 4);
        QCOMPARE(lens.wheelFactor(4, 120), 8);
        QCOMPARE(lens.wheelFactor(8, 240), 32);
        QCOMPARE(lens.wheelFactor(32, 120), 32); // no further than 32:1
        QCOMPARE(lens.wheelFactor(32, -120), 16);
        QCOMPARE(lens.wheelFactor(16, -120 * 9), 2);
        QCOMPARE(lens.wheelFactor(2, -120), 2); // no lower than 2:1
        QCOMPARE(lens.wheelFactor(2, 60), 2);
        lens.setOn(false);
        lens.setOn(true);
        QCOMPARE(lens.wheelFactor(2, 60), 2); // the half step before the turn off is gone
        QCOMPARE(lens.wheelRadius(75, 60), 75);
        QCOMPARE(lens.wheelFactor(2, 60), 2); // nor does half a step with Ctrl count without it
        QCOMPARE(lens.wheelFactor(5, 120), 4); // 5:1 is not one of them (it was, D-125): from 2:1
    }

    // Ctrl and the wheel step the radius by 25 px, from 50 to 250, never past either end; a radius off
    // the step or outside the range goes to the nearest one first (the owner, D-126).
    void ctrlAndTheWheelStepTheRadius()
    {
        Magnifier lens;
        lens.setOn(true);
        QCOMPARE(lens.wheelRadius(75, 120), 100);
        QCOMPARE(lens.wheelRadius(100, 60), 100); // half a step
        QCOMPARE(lens.wheelRadius(100, 60), 125);
        QCOMPARE(lens.wheelRadius(125, 120 * 10), Magnifier::kMaxRadius);
        QCOMPARE(lens.wheelRadius(250, 120), 250);
        QCOMPARE(lens.wheelRadius(250, -120 * 3), 175);
        QCOMPARE(lens.wheelRadius(175, -120 * 10), Magnifier::kMinRadius);
        QCOMPARE(lens.wheelRadius(50, -120), 50);
        QCOMPARE(lens.wheelRadius(80, 0), 75);
        QCOMPARE(lens.wheelRadius(400, 0), 250);
        QCOMPARE(lens.wheelFactor(2, 60), 2);
        QCOMPARE(lens.wheelRadius(75, 60), 75); // half a step without Ctrl does not count with it
    }

    // Its factor counts the file's pixels, whatever the view's zoom: at a fitted 25 % a 2:1 lens shows
    // the image 8 times larger than the view; a view already larger than the factor is not shrunk.
    void theMagnificationCountsTheFilesPixels()
    {
        QCOMPARE(Magnifier::magnification(2, 0.25), 8.0);
        QCOMPARE(Magnifier::magnification(32, 1.0), 32.0);
        QCOMPARE(Magnifier::magnification(8, 2.0), 4.0);
        QCOMPARE(Magnifier::magnification(2, 4.0), 1.0);
        QCOMPARE(Magnifier::magnification(2, 0.0), 1.0);
        QCOMPARE(Magnifier::magnification(2, std::numeric_limits<double>::quiet_NaN()), 1.0);
    }
};

// The HDR quality checks (O7, D-169): False Color's zones, the Gamut Warning's gamuts, the reference of what
// both draw, their legend, and the waveform's counts.
class QualityCheckTest : public QObject {
    Q_OBJECT

    using Rgba = std::array<float, 4>;

    static Waveform counted(const std::vector<Rgba> &pixels, int width, int height, std::size_t band = 0)
    {
        WaveformCounter counter(width, height);
        const std::size_t step = band ? band : pixels.size();
        std::vector<std::thread> threads;
        for (std::size_t begin = 0; begin < pixels.size(); begin += step)
            threads.emplace_back([&, begin] { counter.count(begin, pixels[begin].data(), std::min(step, pixels.size() - begin)); });
        for (std::thread &t : threads)
            t.join();
        return counter.finish();
    }

    // Pixels of every luminance PQ holds, each row and column its own.
    static std::vector<Rgba> scene(int width, int height)
    {
        std::vector<Rgba> pixels(std::size_t(width) * std::size_t(height));
        for (int y = 0; y < height; ++y)
            for (int x = 0; x < width; ++x) {
                const double pq = std::fmod(0.013 * x + 0.029 * y + 0.0007 * x * y, 1.0);
                const float v = float(color::pqToNits(float(pq)) / color::kSdrReferenceWhiteNits);
                pixels[std::size_t(y) * std::size_t(width) + std::size_t(x)] = {v, v, v, 1.0f};
            }
        return pixels;
    }

    // `pixels` as an image of the EXIF orientation `exif` is shown: by the standard's own table, where the
    // stored first row and column lie.
    static std::vector<Rgba> shown(const std::vector<Rgba> &pixels, int width, int height, int exif, QSize *size)
    {
        const bool swapped = exif >= 5;
        *size = swapped ? QSize(height, width) : QSize(width, height);
        std::vector<Rgba> out(pixels.size());
        for (int y = 0; y < height; ++y)
            for (int x = 0; x < width; ++x) {
                const int right = width - 1 - x, bottom = height - 1 - y;
                QPoint to;
                switch (exif) {
                case 1: to = {x, y}; break;          // row at the top, column at the left
                case 2: to = {right, y}; break;      // top, right
                case 3: to = {right, bottom}; break; // bottom, right
                case 4: to = {x, bottom}; break;     // bottom, left
                case 5: to = {y, x}; break;          // left, top
                case 6: to = {bottom, x}; break;     // right, top
                case 7: to = {bottom, right}; break; // right, bottom
                case 8: to = {y, right}; break;      // left, bottom
                }
                out[std::size_t(to.y()) * std::size_t(size->width()) + std::size_t(to.x())] =
                    pixels[std::size_t(y) * std::size_t(width) + std::size_t(x)];
            }
        return out;
    }

private Q_SLOTS:
    void zonesEndAtTheirBounds()
    {
        using Zone = FalseColor::Zone;
        QCOMPARE(FalseColor::zoneOf(0.0f), Zone::Sdr);
        const std::array<Zone, 4> zones = {Zone::Sdr, Zone::Yellow, Zone::Orange, Zone::Red};
        for (std::size_t i = 0; i < FalseColor::kBoundNits.size(); ++i) {
            const float bound = FalseColor::kBoundNits[i];
            QCOMPARE(FalseColor::zoneOf(bound), zones[i]);
            QCOMPARE(FalseColor::zoneOf(bound * 1.004f), zones[i]); // a white that decoding rounded up
            QCOMPARE(FalseColor::zoneOf(bound * 1.006f), zones[i + 1]);
        }
        QCOMPARE(FalseColor::zoneOf(std::numeric_limits<float>::infinity()), Zone::Red);
        // Told apart without their hue too: each darker than the one before.
        double before = 2.0;
        for (const Zone zone : {Zone::Yellow, Zone::Orange, Zone::Red}) {
            const std::array<float, 3> c = FalseColor::zoneColour(zone);
            const double y = color::luminance(color::srgbToLinear(c[0]), color::srgbToLinear(c[1]), color::srgbToLinear(c[2]));
            QVERIFY(y < before);
            before = y;
        }
    }

    void gamutWarningFollowsThePrimaries()
    {
        for (const GamutTarget target : {GamutTarget::Srgb, GamutTarget::DisplayP3, GamutTarget::Bt2020}) {
            const color::Matrix3 fromTarget = color::rgbToRgb(FalseColor::chromaticities(target), color::kBt709);
            const auto working = [&](double r, double g, double b, float *out) { // a colour of the target, through half floats
                for (std::size_t i = 0; i < 3; ++i)
                    out[i] = float(qfloat16(float(fromTarget[i * 3] * r + fromTarget[i * 3 + 1] * g + fromTarget[i * 3 + 2] * b)));
            };
            float rgb[3];
            // Its whole cube, at SDR white and forty times it, lies inside; a little beyond a face, outside.
            for (const double scale : {1.0, 40.0})
                for (int i = 0; i < 17 * 17 * 17; ++i) {
                    const double r = i % 17 / 16.0, g = i / 17 % 17 / 16.0, b = i / 289 / 16.0;
                    working(r * scale, g * scale, b * scale, rgb);
                    QVERIFY2(!FalseColor::outsideGamut(rgb, target), qPrintable(QStringLiteral("%1 %2 %3").arg(r).arg(g).arg(b)));
                }
            for (int channel = 0; channel < 3; ++channel) {
                double c[3] = {0.7, 0.7, 0.7};
                c[channel] = -0.003;
                working(c[0], c[1], c[2], rgb);
                QVERIFY(FalseColor::outsideGamut(rgb, target));
            }
        }
        // Each gamut's purest green is outside the smaller ones.
        const auto purest = [](GamutTarget of, float *out) {
            const color::Matrix3 m = color::rgbToRgb(FalseColor::chromaticities(of), color::kBt709);
            for (std::size_t i = 0; i < 3; ++i)
                out[i] = float(m[i * 3 + 1]);
        };
        float green[3];
        purest(GamutTarget::DisplayP3, green);
        QVERIFY(FalseColor::outsideGamut(green, GamutTarget::Srgb));
        QVERIFY(!FalseColor::outsideGamut(green, GamutTarget::Bt2020));
        purest(GamutTarget::Bt2020, green);
        QVERIFY(FalseColor::outsideGamut(green, GamutTarget::DisplayP3));
        const float black[3] = {0.0f, 0.0f, 0.0f}, dust[3] = {1e-7f, -1e-7f, 0.0f}; // what half floats leave near black
        QVERIFY(!FalseColor::outsideGamut(black, GamutTarget::Srgb));
        QVERIFY(!FalseColor::outsideGamut(dust, GamutTarget::Srgb));
    }

    void paintsZonesStripesAndTranslucency()
    {
        color::OutputStage stage; // scRGB, 1000 cd/m², SDR white at 80
        stage.encoding = color::OutputEncoding::ScRgb;
        stage.scale = 203.0f / 80.0f; // PQ content: absolute
        stage.peak = 1000.0f / 80.0f;
        FalseColor::Checks checks;
        float rgb[3];
        const auto grey = [](double nits, float alpha = 1.0f) {
            const float v = float(nits / color::kSdrReferenceWhiteNits) * alpha;
            return Rgba{v, v, v, alpha};
        };
        const auto encoded = [&](int c) { return color::linearToSrgb(rgb[c]); }; // at white 1
        QVERIFY(!FalseColor::paint(checks, stage, 1.0f, 0, 0, grey(500).data(), rgb)); // neither is on
        checks.falseColor = true;
        QVERIFY(FalseColor::paint(checks, stage, 1.0f, 0, 0, grey(101.5).data(), rgb)); // half of SDR white
        for (const float v : rgb)
            QVERIFY(std::abs(v - 0.5f) < 1e-5f);
        QVERIFY(FalseColor::paint(checks, stage, 1.0f, 0, 0, grey(500).data(), rgb)); // yellow, no stripes
        QVERIFY(std::abs(encoded(1) - 214.0f / 255.0f) < 1e-4f);
        QVERIFY(FalseColor::paint(checks, stage, 2.0f, 0, 0, grey(500).data(), rgb)); // at the interface's white
        QVERIFY(std::abs(rgb[0] - 2.0f) < 1e-5f);
        // Above the peak, half of the period dark, along the diagonal.
        int dark = 0;
        for (int x = 0; x < 80; ++x) {
            QVERIFY(FalseColor::paint(checks, stage, 1.0f, x, 3, grey(3000).data(), rgb));
            const bool striped = encoded(0) < 0.9f;
            dark += striped;
            QVERIFY(FalseColor::paint(checks, stage, 1.0f, x - 1, 4, grey(3000).data(), rgb));
            QCOMPARE(encoded(0) < 0.9f, striped);
        }
        QCOMPARE(dark, 40);
        // Over the window's background by its opacity, as the image.
        stage.background[0] = stage.background[1] = stage.background[2] = 0.2f;
        QVERIFY(FalseColor::paint(checks, stage, 1.0f, 0, 0, grey(101.5, 0.25f).data(), rgb));
        QVERIFY(std::abs(rgb[0] - (0.125f + 0.15f)) < 1e-5f);
        // The Gamut Warning's stripes, on the other diagonal, over either picture; between them the image.
        checks = {};
        checks.gamutWarning = true;
        checks.target = GamutTarget::Srgb;
        const Rgba outside = {-0.1f, 0.5f, 0.2f, 1.0f};
        int cyan = 0;
        for (int x = 0; x < 80; ++x) {
            const bool painted = FalseColor::paint(checks, stage, 1.0f, x, 3, outside.data(), rgb);
            cyan += painted;
            QCOMPARE(FalseColor::paint(checks, stage, 1.0f, x + 1, 4, outside.data(), rgb), painted);
            QVERIFY(!FalseColor::paint(checks, stage, 1.0f, x, 3, grey(100).data(), rgb));
        }
        QCOMPARE(cyan, 30); // 0.375 of them
        checks.falseColor = true;
        for (int x = 0; x < 8; ++x)
            QVERIFY(FalseColor::paint(checks, stage, 1.0f, x, 3, outside.data(), rgb));
    }

    void legendShowsWhatIsOn()
    {
        FalseColor::Legend legend;
        const QFont font;
        QVERIFY(legend.isEmpty());
        QVERIFY(FalseColor::legendSize(legend, font).isEmpty());
        legend.gamut = QStringLiteral("Outside gamut");
        legend.gamutValue = FalseColor::gamutName(GamutTarget::DisplayP3);
        const QSizeF one = FalseColor::legendSize(legend, font);
        legend.zones = true;
        legend.bounds = {QStringLiteral("0"), QStringLiteral("203"), QStringLiteral("1000"), QStringLiteral("4000"), QStringLiteral("cd/m²")};
        legend.peak = QStringLiteral("Above this display's peak");
        legend.peakValue = QStringLiteral("1000 cd/m²");
        const QSizeF all = FalseColor::legendSize(legend, font);
        QVERIFY(all.height() > one.height() && all.width() >= one.width());

        for (const bool rtl : {false, true}) {
            FalseColor::Look look;
            look.ink = look.label = Qt::white;
            look.edge = Qt::transparent;
            look.rightToLeft = rtl;
            look.devicePixelRatio = 2.0;
            QImage image((QSizeF(std::max(320.0, all.width()), all.height()) * 2).toSize(), QImage::Format_ARGB32_Premultiplied);
            image.setDevicePixelRatio(2.0);
            image.fill(Qt::black);
            QPainter painter(&image);
            FalseColor::drawLegend(painter, QRectF(QPointF(0, 0), image.deviceIndependentSize()), legend, look);
            painter.end();
            // The zones, dark to bright from the left in every language, each in the image's own colour.
            for (int zone = 1; zone < 4; ++zone) {
                const std::array<float, 3> c = FalseColor::zoneColour(FalseColor::Zone(zone));
                QCOMPARE(image.pixelColor(image.width() * (2 * zone + 1) / 8, 14).rgb(), QColor::fromRgbF(c[0], c[1], c[2]).rgb());
            }
            // The Gamut Warning's row is the last: its cyan stripes at the line's start.
            const std::array<float, 3> cyan = FalseColor::kGamutColour;
            int left = 0, right = 0;
            for (int x = 0; x < image.width(); ++x)
                if (image.pixelColor(x, image.height() - 14).rgb() == QColor::fromRgbF(cyan[0], cyan[1], cyan[2]).rgb())
                    ++(x < image.width() / 2 ? left : right);
            QVERIFY(rtl ? right > 8 && left == 0 : left > 8 && right == 0);
        }
    }

    void waveformCountsEveryPixel()
    {
        // Against a plain count, in one band and in many at once.
        constexpr int width = 96, height = 40;
        const std::vector<Rgba> pixels = scene(width, height);
        std::vector<int> columns(std::size_t(width) * Waveform::kLevels), rows(std::size_t(height) * Waveform::kLevels);
        for (int y = 0; y < height; ++y)
            for (int x = 0; x < width; ++x) {
                const double nits = double(pixels[std::size_t(y) * width + std::size_t(x)][1]) * color::kSdrReferenceWhiteNits;
                const auto level = std::size_t(std::lround(color::nitsToPqDouble(nits) * (Waveform::kLevels - 1)));
                ++columns[std::size_t(x) * Waveform::kLevels + level];
                ++rows[std::size_t(y) * Waveform::kLevels + level];
            }
        const Waveform w = counted(pixels, width, height);
        QCOMPARE(w.across, width);
        QCOMPARE(w.down, height);
        // The level of a float is its table's: at most one beside the exact one, at an edge between two.
        const auto follows = [](const std::vector<quint8> &densities, const std::vector<int> &counts) {
            int moved = 0;
            for (std::size_t i = 0; i < counts.size(); ++i)
                moved += (densities[i] > 0) != (counts[i] > 0);
            return moved;
        };
        QVERIFY(follows(w.columns, columns) <= width * height / 100);
        QVERIFY(follows(w.rows, rows) <= width * height / 100);
        const Waveform banded = counted(pixels, width, height, 217); // bands that end inside a row
        QVERIFY(banded.columns == w.columns && banded.rows == w.rows);
        // More pixels at one level, denser: a column of one luminance beside one of as many levels as rows.
        std::vector<Rgba> flat = pixels;
        for (int y = 0; y < height; ++y)
            flat[std::size_t(y) * width] = {1.0f, 1.0f, 1.0f, 1.0f};
        const Waveform f = counted(flat, width, height);
        const int white = Waveform::level(1.0f);
        QCOMPARE(int(f.columns[std::size_t(white)]), 255);
        QCOMPARE(std::count_if(f.columns.cbegin(), f.columns.cbegin() + Waveform::kLevels, [](quint8 d) { return d > 0; }), 1);
    }

    void waveformOfLargeImagesGathersColumns()
    {
        constexpr int width = 1536, height = 700; // three columns a position; 700 rows on 512
        std::vector<Rgba> pixels(std::size_t(width) * height, Rgba{0.0f, 0.0f, 0.0f, 1.0f});
        pixels[std::size_t(699) * width + 1535] = {19.7f, 19.7f, 19.7f, 1.0f}; // one pixel at 4000 cd/m²
        const Waveform w = counted(pixels, width, height);
        QCOMPARE(w.across, Waveform::kPositions);
        QCOMPARE(w.down, Waveform::kPositions);
        const std::size_t last = std::size_t(511) * Waveform::kLevels + std::size_t(Waveform::level(19.7f));
        QVERIFY(w.columns[last] > 0 && w.rows[last] > 0); // seen, whatever the image's size
        QCOMPARE(w.bytes(), std::size_t(2 * 512 * 256));
    }

    void waveformLevels()
    {
        QCOMPARE(Waveform::level(0.0f), 0);
        QCOMPARE(Waveform::level(-1.0f), 0); // a colour of no luminance
        QCOMPARE(Waveform::level(std::numeric_limits<float>::quiet_NaN()), 0);
        QCOMPARE(Waveform::level(std::numeric_limits<float>::infinity()), 255);
        QCOMPARE(Waveform::level(1e30f), 255);
        QCOMPARE(Waveform::level(1.0f), int(std::lround(0.5807 * 255))); // 203 cd/m² (ITU-R BT.2408's 58 % PQ)
        QVERIFY(std::abs(Waveform::position(1000.0) - 0.7518) < 1e-4); // ST 2084
        QCOMPARE(Waveform::position(1e6), 1.0);
        // The table of levels, over the whole range, against the curve itself: half a float's step apart.
        for (double luminance = 1e-8; luminance < 100.0; luminance *= 1.01) {
            const auto at = [](double l) { return Waveform::position(l * 203.0) * 255.0; };
            const int level = Waveform::level(float(luminance));
            QVERIFY2(level >= std::lround(at(luminance * 0.999)) && level <= std::lround(at(luminance * 1.001)),
                     qPrintable(QStringLiteral("%1: level %2").arg(luminance).arg(level)));
        }
        // Transparent pixels hold no colour; translucent ones their own, not the premultiplied one.
        const std::vector<Rgba> pixels = {{0.0f, 0.0f, 0.0f, 0.0f}, {0.5f, 0.5f, 0.5f, 0.5f}};
        const Waveform w = counted(pixels, 2, 1);
        QCOMPARE(std::count_if(w.columns.cbegin(), w.columns.cend(), [](quint8 d) { return d > 0; }), 1);
        QVERIFY(w.columns[std::size_t(Waveform::kLevels + Waveform::level(1.0f))] > 0);
        QVERIFY(!counted({{0.0f, 0.0f, 0.0f, 0.0f}}, 1, 1).isEmpty()); // an image of none: nothing drawn
    }

    void waveformTurnsWithTheImage()
    {
        constexpr int width = 96, height = 40;
        const std::vector<Rgba> pixels = scene(width, height);
        const Waveform stored = counted(pixels, width, height);
        const auto same = [](const Waveform &a, const Waveform &b) {
            return a.across == b.across && a.down == b.down && a.columns == b.columns && a.rows == b.rows;
        };
        for (int exif = 1; exif <= 8; ++exif) {
            QSize size;
            const std::vector<Rgba> upright = shown(pixels, width, height, exif, &size);
            QVERIFY2(same(stored.oriented(exif), counted(upright, size.width(), size.height())), qPrintable(QString::number(exif)));
        }
        // The view: mirrored first, then turned clockwise, as the renderer draws it.
        for (const bool mirrored : {false, true})
            for (int turns = -1; turns < 5; ++turns) {
                QSize size(width, height), next;
                std::vector<Rgba> view = mirrored ? shown(pixels, width, height, 2, &size) : pixels;
                for (int t = 0; t < ((turns % 4) + 4) % 4; ++t) {
                    view = shown(view, size.width(), size.height(), 6, &next);
                    size = next;
                }
                QVERIFY(same(stored.turned(turns, mirrored), counted(view, size.width(), size.height())));
            }
    }

    void waveformIsDrawnOnItsAxis()
    {
        const std::vector<Rgba> pixels(64 * 64, Rgba{4.926f, 4.926f, 4.926f, 1.0f}); // 1000 cd/m² everywhere
        QImage image(300, 200, QImage::Format_ARGB32_Premultiplied);
        image.fill(Qt::black);
        QPainter painter(&image);
        drawWaveform(painter, QRectF(10, 4, 280, 192), counted(pixels, 64, 64), Qt::white);
        painter.end();
        const int at = 4 + int(std::lround((1.0 - Waveform::position(1000.0)) * 192));
        int brightest = 0;
        for (int y = 0; y < image.height(); ++y)
            if (qGray(image.pixel(100, y)) > qGray(image.pixel(100, brightest)))
                brightest = y;
        QVERIFY2(std::abs(brightest - at) <= 1, qPrintable(QStringLiteral("%1, not %2").arg(brightest).arg(at)));
        QCOMPARE(qGray(image.pixel(100, 150)), 0);
        QCOMPARE(qGray(image.pixel(5, at)), 0); // nothing beside the plot
    }

    // A highlight one column wide keeps its brightness in a plot narrower and lower than the counts, at
    // whatever level it is.
    void waveformKeepsAThinHighlight()
    {
        for (const float light : {0.3f, 0.7f, 2.0f, 3.0f, 9.0f, 15.0f, 40.0f}) {
            std::vector<Rgba> pixels(512 * 64, Rgba{0.0f, 0.0f, 0.0f, 1.0f});
            for (std::size_t y = 0; y < 64; ++y)
                pixels[y * 512 + 301] = Rgba{light, light, light, 1.0f};
            QImage image(283, 192, QImage::Format_ARGB32_Premultiplied);
            image.fill(Qt::black);
            QPainter painter(&image);
            drawWaveform(painter, QRectF(image.rect()), counted(pixels, 512, 64), Qt::white);
            painter.end();
            const int at = int(std::lround((1.0 - Waveform::position(double(light) * 203.0)) * 192));
            int brightest = 0;
            for (int x = 301 * 283 / 512 - 1; x <= 301 * 283 / 512 + 1; ++x)
                for (int y = std::max(0, at - 2); y <= std::min(191, at + 2); ++y)
                    brightest = std::max(brightest, qGray(image.pixel(x, y)));
            QVERIFY2(brightest > 250, qPrintable(QStringLiteral("%1 at %2").arg(brightest).arg(double(light))));
        }
    }
};

#ifdef IMAGEVIEWER_COMPARISON
// The A/B comparison (D-138, D-140), a module of its own: how B follows A by name, where B lands in A's
// view in each mode, and the difference's measure and bands (image.frag's reference).
class ComparisonTest : public QObject {
    Q_OBJECT

private Q_SLOTS:
    // The same base name, or one with an affix set off by a character that is neither a letter nor a
    // digit, at either end, follows A; any other pair stays (D-140 (1)).
    void bFollowsAByItsName()
    {
        // A path as the system makes it absolute: "/b" is "D:/b" on Windows.
        const auto at = [](const char *path) { return QFileInfo(QString::fromLatin1(path)).absoluteFilePath(); };
        QCOMPARE(Comparison::learn("/a/foo.png", "/b/foo.jpg").follows, true);
        const Comparison::Pairing upscaled = Comparison::learn("/a/foo.png", "/b/foo_4x.png");
        QVERIFY(upscaled.follows);
        QCOMPARE(upscaled.addSuffix, QStringLiteral("_4x"));
        QCOMPARE(upscaled.folder, at("/b"));
        QCOMPARE(Comparison::learn("/a/foo.png", "/b/4x-foo.png").addPrefix, QStringLiteral("4x-"));
        QCOMPARE(Comparison::learn("/a/foo@2x.png", "/b/foo.png").dropSuffix, QStringLiteral("@2x"));
        QCOMPARE(Comparison::learn("/a/x4 foo.png", "/b/foo.png").dropPrefix, QStringLiteral("x4 "));
        QVERIFY(!Comparison::learn("/a/photo1.png", "/b/photo2.png").follows); // two photos
        QVERIFY(!Comparison::learn("/a/photo.png", "/b/photo2.png").follows);  // "2" is no affix
        QVERIFY(!Comparison::learn("/a/foo_2x.png", "/b/foo_4x.png").follows);
        QVERIFY(!Comparison::learn("/a/cat.png", "/b/dog.png").follows);

        Comparison c;
        QVERIFY(c.counterpart("/a/foo.png", {"foo.png"}).isEmpty()); // nothing chosen
        c.choose("/a/foo.png", "/b/foo_4x.png");
        const QStringList names = {"bar_4x.jpg", "bar_4x.png", "baz.png", "QUX_4X.png", "qux_4x.webp"};
        QCOMPARE(c.counterpart("/a/bar.png", names), at("/b/bar_4x.png")); // B's extension first
        QCOMPARE(c.counterpart("/a/bar.tif", {"bar_4x.jpg"}), at("/b/bar_4x.jpg"));
        QVERIFY(c.counterpart("/a/baz.png", names).isEmpty()); // "no B"
        QCOMPARE(c.counterpart("/a/qux.png", names), at("/b/qux_4x.webp")); // the case as written first
        QCOMPARE(c.counterpart("/a/QUX.png", {"qux_4x.png"}), at("/b/qux_4x.png")); // then any case

        c.choose("/a/foo@2x.png", "/b/foo.png"); // A carries the affix
        QCOMPARE(c.counterpart("/a/bar@2x.png", {"bar.png"}), at("/b/bar.png"));
        QVERIFY(c.counterpart("/a/bar.png", {"bar.png"}).isEmpty()); // not a name of the batch

        c.choose("/a/foo.png", "/b/foo_4x.png"); // B's folder's files by path, as the window lists them
        QCOMPARE(c.counterpart("/a/bar.png", {at("/b/bar_4x.jpg"), at("/b/bar_4x.png")}), at("/b/bar_4x.png"));
        c.choose("/a/foo.png", "/a/foo.jpg"); // A's own folder: never A itself (a batch's is another folder)
        QVERIFY(c.counterpart("/a/foo.png", {"foo.png"}) == at("/a/foo.jpg"));

        // In A's own folder B stays, even of A's name or an affix of it: the arrows move it (the owner, D-142).
        QVERIFY(!Comparison::learn("/a/foo.jpg", "/a/foo.png").follows);
        QVERIFY(!Comparison::learn("/a/foo.png", "/a/foo_4x.png").follows);
        c.choose("/a/foo.jpg", "/a/foo.png");
        QCOMPARE(c.counterpart("/a/bar.jpg", {"bar.jpg", "bar.png"}), at("/a/foo.png"));

        c.choose("/a/photo1.png", "/r/reference.png"); // a reference stays
        QCOMPARE(c.counterpart("/a/photo7.png", {}), at("/r/reference.png"));
        QCOMPARE(c.chosen(), at("/r/reference.png"));
    }

    // A reference's B moved by the arrows through its folder's images, A's file passed over, round the
    // ends only when navigation loops; First and Last likewise (D-142).
    void bStepsThroughItsFolder()
    {
        const QString a = QStringLiteral("/r/A.png");
        const QStringList files = {"/r/1.png", "/r/2.png", a, "/r/3.png"};
        const auto step = [&](const QStringList &list, qsizetype at, int delta, bool loop) {
            return int(Comparison::stepB(list, at, delta, loop, a));
        };
        QCOMPARE(step(files, 0, +1, false), 1);
        QCOMPARE(step(files, 1, +1, false), 3); // A passed over
        QCOMPARE(step(files, 3, +1, false), -1); // the last, not looping
        QCOMPARE(step(files, 3, +1, true), 0);
        QCOMPARE(step(files, 0, -1, false), -1);
        QCOMPARE(step(files, 0, -1, true), 3);
        QCOMPARE(step(files, 3, -1, false), 1);
        QCOMPARE(step(files, -1, +1, false), 0); // B not listed: from the first...
        QCOMPARE(step(files, -1, -1, true), 3);  // ...or the last
        QCOMPARE(step(files, 9, +1, false), 0);  // an index past the list: as not listed
        QCOMPARE(step({"/r/1.png", a}, 0, +1, true), -1); // no other image
        QCOMPARE(step({}, -1, +1, true), -1);
        QCOMPARE(int(Comparison::endB(files, false, a)), 0);
        QCOMPARE(int(Comparison::endB(files, true, a)), 3);
        QCOMPARE(int(Comparison::endB({"/r/1.png", a}, true, a)), 0);
        QCOMPARE(int(Comparison::endB({a}, true, a)), -1);
        // Paths compare as the file system does (kFileNameCase): A opened as "/r/a.png" is the folder's
        // "/r/A.png" on Windows and macOS, and passed over; elsewhere another file (the review before 1.5).
        const bool foldsCase = kFileNameCase == Qt::CaseInsensitive;
        QCOMPARE(int(Comparison::stepB(files, 1, +1, false, "/r/a.png")), foldsCase ? 3 : 2);
        QCOMPARE(int(Comparison::endB({a, "/r/1.png"}, false, "/r/a.png")), foldsCase ? 1 : 0);
        QCOMPARE(Comparison::learn("/R/foo.png", "/r/foo_4x.png").follows, !foldsCase); // A's folder: B stays

        Comparison c;
        c.choose(a, "/r/1.png");
        c.moveTo("/r/2.png");
        QCOMPARE(c.chosen(), QFileInfo(QStringLiteral("/r/2.png")).absoluteFilePath());
        QVERIFY(!c.pairing().follows); // the pairing kept
        QCOMPARE(c.counterpart("/r/3.png", {}), c.chosen());
    }

    // B lands in A's rectangle by its extent, its aspect kept, centred; the comparison's 100 % is one
    // pixel of the image with more pixels per device pixel (D-138).
    void bLandsInAsRectangle()
    {
        QCOMPARE(Comparison::placeInside(QRectF(10, 20, 400, 300), QSizeF(800, 600)), QRectF(10, 20, 400, 300));
        QCOMPARE(Comparison::placeInside(QRectF(0, 0, 400, 300), QSizeF(100, 100)), QRectF(50, 0, 300, 300));
        QCOMPARE(Comparison::placeInside(QRectF(0, 0, 400, 300), QSizeF(800, 200)), QRectF(0, 100, 400, 100));
        QVERIFY(Comparison::placeInside(QRectF(0, 0, 400, 300), QSizeF()).isEmpty());
        QCOMPARE(Comparison::unitFactor(QSizeF(1000, 500), QSizeF(1000, 500)), 1.0); // equal sizes: pixel for pixel
        QCOMPARE(Comparison::unitFactor(QSizeF(1000, 500), QSizeF(4000, 2000)), 4.0); // an upscaling by 4
        QCOMPARE(Comparison::unitFactor(QSizeF(1000, 500), QSizeF(500, 250)), 1.0);   // B smaller: A's own
        QCOMPARE(Comparison::unitFactor(QSizeF(1000, 500), QSizeF(1000, 1000)), 2.0); // B taller: by its height
        QCOMPARE(Comparison::unitFactor(QSizeF(), QSizeF(10, 10)), 1.0);
    }

    // Side by side's line (the owner, D-165, D-167): as tall as the images, following them as they grow
    // (zoom in) and shrink again, never shorter than as first drawn, for one pair in one window; anew for another, or when side by
    // side or the comparison starts again.
    void sideBySidesLineNeverShrinks()
    {
        Comparison c;
        c.setOn(true);
        c.setMode(Comparison::Mode::SideBySide);
        const QRectF drawn(50, 100, 900, 400), smaller(150, 150, 700, 300), larger(0, 50, 1000, 500);
        QCOMPARE(c.holdLine(drawn, "a|b|1000x600"), drawn);
        QCOMPARE(c.holdLine(smaller, "a|b|1000x600"), drawn); // zoomed out: the line stays
        QCOMPARE(c.holdLine(larger, "a|b|1000x600"), larger); // zoomed in: it grows
        QCOMPARE(c.holdLine(drawn.united(smaller.adjusted(-60, -60, 60, 60)), "a|b|1000x600"),
                 drawn.united(smaller.adjusted(-60, -60, 60, 60))); // zoomed out again: it follows
        QCOMPARE(c.holdLine(smaller, "a|b|1000x600"), drawn); // down to the line as first drawn
        QCOMPARE(c.holdLine(smaller, "a|c|1000x600"), smaller); // another pair
        QCOMPARE(c.holdLine(drawn, "a|c|1000x600"), drawn);
        QCOMPARE(c.holdLine(smaller, "a|c|1200x600"), smaller); // another window
        QCOMPARE(c.holdLine(drawn, "a|c|1200x600"), drawn);
        c.setMode(Comparison::Mode::Wipe);
        c.setMode(Comparison::Mode::SideBySide);
        QCOMPARE(c.holdLine(smaller, "a|c|1200x600"), smaller); // side by side again
        QCOMPARE(c.holdLine(drawn, "a|c|1200x600"), drawn);
        c.setOn(false);
        c.setOn(true);
        QCOMPARE(c.holdLine(smaller, "a|c|1200x600"), smaller); // the comparison again
    }

    // Each mode's places for A and B: the wipe cuts the window at the divider, A at its left until
    // Shift+A, the divider across the images and as tall as they are, as far as the window shows them
    // (D-165); the toggle shows one; side by side lays A out in one half and B in the other at the
    // same place, the line between them as tall as they are (D-165); the difference covers A's rectangle.
    void eachModeHasItsPlaces()
    {
        const QSizeF window(1000, 600);
        Comparison c;
        c.setOn(true);
        QCOMPARE(c.viewSize(window), window);
        const QRectF a(100, 50, 800, 500);
        Comparison::Layout l = c.layout(a, QSizeF(1600, 1000), window);
        QCOMPARE(l.b, a);
        QCOMPARE(l.dividerX, 500.0);
        QCOMPARE(l.dividerSpan, a);
        QCOMPARE(l.clipA, QRectF(0, 0, 500, 600));
        QCOMPARE(l.clipB, QRectF(500, 0, 500, 600));
        QCOMPARE(Comparison::imageAt(l, QPointF(499.5, 300)), 'A');
        QCOMPARE(Comparison::imageAt(l, QPointF(500.5, 300)), 'B');
        QCOMPARE(Comparison::imageAt(l, QPointF(50, 300)), char(0)); // beside the image
        QCOMPARE(Comparison::sideAt(l, QPointF(50, 300)), 'A');      // ...on A's side
        QCOMPARE(Comparison::sideAt(l, QPointF(950, 300)), 'B');
        c.setDivider(0.25);
        c.swap();
        l = c.layout(a, QSizeF(1600, 1000), window);
        QCOMPARE(l.dividerX, 300.0); // a quarter of the images' width, from their left edge
        QCOMPARE(l.clipB, QRectF(0, 0, 300, 600));
        QCOMPARE(Comparison::imageAt(l, QPointF(200, 300)), 'B');
        QCOMPARE(Comparison::sideAt(l, QPointF(50, 300)), 'B'); // beside the images, the side's background
        // B narrower than A, inside it: the divider spans A, the taller and the wider.
        l = c.layout(a, QSizeF(400, 500), window);
        QCOMPARE(l.b, QRectF(300, 50, 400, 500));
        QCOMPARE(l.dividerSpan, a);
        // Larger than the window: the window's part of them.
        const QRectF zoomed(-500, -300, 2000, 1200);
        l = c.layout(zoomed, QSizeF(1600, 1000), window);
        QCOMPARE(l.dividerSpan, QRectF(QPointF(), window));
        QCOMPARE(l.dividerX, 250.0);
        // Half of them in it: across that half alone.
        l = c.layout(zoomed.translated(1000, 0), QSizeF(1600, 1000), window);
        QCOMPARE(l.dividerSpan, QRectF(500, 0, 500, 600));
        QCOMPARE(l.dividerX, 625.0);
        c.setDivider(7.0);
        QCOMPARE(c.divider(), 1.0);
        c.setDivider(std::numeric_limits<double>::quiet_NaN());
        QCOMPARE(c.divider(), 0.5);

        c.setMode(Comparison::Mode::Toggle); // A first, whatever the sides (D-145)
        l = c.layout(a, QSizeF(1600, 1000), window);
        QVERIFY(l.clipB.isEmpty());
        QCOMPARE(Comparison::imageAt(l, QPointF(500, 300)), 'A');
        c.swap(); // Shift+A or a click: B shows
        QVERIFY(c.showsSecond());
        QVERIFY(c.swapped()); // the sides as the wipe left them
        l = c.layout(a, QSizeF(1600, 1000), window);
        QVERIFY(l.clipA.isEmpty());
        QCOMPARE(Comparison::imageAt(l, QPointF(500, 300)), 'B');
        QCOMPARE(Comparison::sideAt(l, QPointF(50, 300)), 'B');   // beside it, B's side: A hidden there
        QCOMPARE(Comparison::imageAt(l, QPointF(50, 300)), char(0));
        c.swap();
        QCOMPARE(Comparison::imageAt(c.layout(a, QSizeF(1600, 1000), window), QPointF(500, 300)), 'A');
        c.swap(); // B again: the next mode starts from the sides, never from it

        c.setMode(Comparison::Mode::SideBySide);
        QVERIFY(!c.showsSecond());
        c.swap(); // the wipe's swap undone: A at the left
        QCOMPARE(c.viewSize(QSizeF(1001, 600)), QSizeF(500, 600));
        QCOMPARE(c.viewOrigin(window), QPointF());
        const QRectF half(50, 100, 400, 400); // A in the left half
        l = c.layout(half, QSizeF(800, 800), window);
        QCOMPARE(l.b, QRectF(550, 100, 400, 400));
        QCOMPARE(l.clipA, QRectF(0, 0, 500, 600));
        QCOMPARE(l.clipB, QRectF(500, 0, 500, 600));
        QCOMPARE(l.border, 500.0);
        QCOMPARE(l.dividerSpan, QRectF(50, 100, 900, 400)); // the line between the halves as tall as the images
        c.swap(); // A in the right half, laid out there by the window (viewOrigin())
        QCOMPARE(c.viewOrigin(QSizeF(1001, 600)), QPointF(501, 0));
        l = c.layout(half.translated(500, 0), QSizeF(800, 800), window);
        QCOMPARE(l.b, half);
        QCOMPARE(Comparison::imageAt(l, QPointF(100, 300)), 'B');
        QCOMPARE(Comparison::imageAt(l, QPointF(600, 300)), 'A');

        c.setMode(Comparison::Mode::Difference);
        QCOMPARE(c.viewSize(window), window);
        l = c.layout(a, QSizeF(800, 500), window);
        QVERIFY(l.difference);
        QCOMPARE(Comparison::imageAt(l, QPointF(500, 300)), 'A');
        c.setOn(false);
        c.setMode(Comparison::Mode::SideBySide);
        QCOMPARE(c.viewSize(window), window); // off: the window's
    }

    // The toggle's flips are its own (the owner, D-145): B shown, another mode keeps A at the left (A/B);
    // the toggle starts with A, chosen again or turned on again; a swap made outside it stays.
    void toggleKeepsTheSides()
    {
        const QSizeF window(1000, 600);
        const QRectF a(100, 50, 800, 500);
        Comparison c;
        c.setOn(true);
        c.setMode(Comparison::Mode::Toggle);
        c.swap();
        QVERIFY(c.showsSecond());
        QVERIFY(!c.swapped());
        for (const Comparison::Mode mode : {Comparison::Mode::Wipe, Comparison::Mode::SideBySide}) {
            c.setMode(mode);
            const Comparison::Layout l = c.layout(a, QSizeF(800, 500), window);
            QCOMPARE(l.clipA.left(), 0.0); // A at the left, B at the right
            QVERIFY(l.clipB.left() > 0.0);
            QCOMPARE(c.viewOrigin(window), QPointF());
            c.setMode(Comparison::Mode::Toggle);
            QVERIFY(!c.showsSecond()); // A first again
            c.swap();
        }
        c.setOn(false);
        c.setOn(true);
        QVERIFY(!c.showsSecond()); // turned on again: A first
        c.swap();
        c.setOn(true); // already on: as it was
        QVERIFY(c.showsSecond());
        c.setMode(Comparison::Mode::Wipe);
        c.swap(); // the user's own swap, outside the toggle...
        c.setMode(Comparison::Mode::Toggle);
        c.swap();
        c.setMode(Comparison::Mode::Wipe);
        QVERIFY(c.swapped()); // ...stays
        QCOMPARE(c.layout(a, QSizeF(800, 500), window).clipB.left(), 0.0);
    }

    // ΔE_ITP (ITU-R BT.2124) on the content, 1.0 = 203 cd/m²: 0 for the same colour, symmetric, about
    // 0.76 for 1 % less SDR white; values from an independent numpy computation of BT.2100's ICtCp.
    // Its bands: exactly 0, below 1, then 1, 2, 4, 8 and 16 or more.
    void theDifferenceIsDeltaEItp()
    {
        const float white[3] = {1, 1, 1}, black[3] = {0, 0, 0}, dimmer[3] = {0.99f, 0.99f, 0.99f};
        QCOMPARE(Comparison::deltaEItp(white, white), 0.0);
        QVERIFY(qAbs(Comparison::deltaEItp(white, black) - 418.09546806171) < 1e-3);
        QVERIFY(qAbs(Comparison::deltaEItp(white, dimmer) - 0.756165156548434) < 1e-4);
        QCOMPARE(Comparison::deltaEItp(white, dimmer), Comparison::deltaEItp(dimmer, white));
        const float a[3] = {0.5f, 0.2f, 0.1f}, b[3] = {0.5f, 0.21f, 0.1f};
        QVERIFY(qAbs(Comparison::deltaEItp(a, b) - 3.2899624226653637) < 1e-3);
        const float hdr[3] = {4, 4, 4}, hdr2[3] = {3.8f, 4, 4};
        QVERIFY(qAbs(Comparison::deltaEItp(hdr, hdr2) - 2.638736561979395) < 1e-3);
        const float outside[3] = {-0.1f, 1, 1}, clipped[3] = {0, 1, 1}; // negative scRGB inside BT.2020
        QVERIFY(Comparison::deltaEItp(outside, clipped) > 0.0);

        QCOMPARE(Comparison::band(0.0), 0);
        QCOMPARE(Comparison::band(0.3), 1);
        QCOMPARE(Comparison::band(1.0), 2);
        QCOMPARE(Comparison::band(3.9), 3);
        QCOMPARE(Comparison::band(4.0), 4);
        QCOMPARE(Comparison::band(15.9), 5);
        QCOMPARE(Comparison::band(400.0), 6);
        QCOMPARE(Comparison::band(std::numeric_limits<double>::quiet_NaN()), 6);
        QCOMPARE(Comparison::bandColour(0), (std::array<float, 3>{0, 0, 0}));
        QCOMPARE(Comparison::bandColour(99), Comparison::bandColour(6));
    }

    // The map's difference with alpha (D-163): the larger of ΔE_ITP over black and over SDR white. Two
    // opaque colours: ΔE_ITP itself; a transparent pixel against an opaque black one, as white against
    // black (they were identical over black alone); one premultiplied colour at two opacities, by its
    // difference over white; where the colours differ most over black, that.
    void theDifferenceWeighsAlpha()
    {
        const float a[4] = {0.5f, 0.2f, 0.1f, 1}, b[4] = {0.5f, 0.21f, 0.1f, 1};
        QCOMPARE(Comparison::difference(a, b), Comparison::deltaEItp(a, b));
        const float clear[4] = {0, 0, 0, 0}, opaqueBlack[4] = {0, 0, 0, 1};
        const float white[3] = {1, 1, 1}, black[3] = {0, 0, 0};
        QCOMPARE(Comparison::deltaEItp(clear, opaqueBlack), 0.0);
        QCOMPARE(Comparison::difference(clear, opaqueBlack), Comparison::deltaEItp(white, black));
        QCOMPARE(Comparison::difference(opaqueBlack, clear), Comparison::difference(clear, opaqueBlack));
        const float half[4] = {0.1f, 0.1f, 0.1f, 0.5f}, full[4] = {0.1f, 0.1f, 0.1f, 1};
        const float halfOverWhite[3] = {0.6f, 0.6f, 0.6f};
        QCOMPARE(Comparison::deltaEItp(half, full), 0.0);
        QCOMPARE(Comparison::difference(half, full), Comparison::deltaEItp(halfOverWhite, full));
        const float bright[4] = {2, 2, 2, 0.5f}, bright2[4] = {1.8f, 2, 2, 0.5f};
        QVERIFY(Comparison::deltaEItp(bright, bright2) > 0.0);
        QCOMPARE(Comparison::difference(bright, bright2), Comparison::deltaEItp(bright, bright2));
    }
};
#endif

// The application's theme (the owner, D-164), run last: it sets the application's palette and style. The
// offscreen platform names no scheme and gives a light palette whatever is asked, as a Linux desktop Qt
// knows no theme of: the light theme takes it as it is ("soft"), the dark one imposes Qt's own dark palette
// in Fusion ("hardcoded"), and choosing the light one again gives the system's palette back. Nothing is
// imposed on macOS, whose own platform gives every scheme asked for: there the palette stays as given, and
// the menus take the theme's own panel.
class ThemeTest : public QObject {
    Q_OBJECT

#ifdef Q_OS_MACOS
    static constexpr bool kImposes = false;
#else
    static constexpr bool kImposes = true;
#endif

    // The dark theme in a palette the system gave light: Qt's own dark one imposed, or on macOS as given.
    static void inTheDarkTheme()
    {
        QCOMPARE(&activeTheme(), &kDarkTheme);
        const QPalette palette = QApplication::palette();
        if (kImposes) {
            QCOMPARE(palette.color(QPalette::Window), QColor(50, 50, 50)); // Qt's own, imposed
            QVERIFY(QCoreApplication::testAttribute(Qt::AA_SetPalette));
            QCOMPARE(palette.color(QPalette::Disabled, QPalette::PlaceholderText),
                     palette.color(QPalette::Disabled, QPalette::Text)); // D-131
            QCOMPARE(MenuStyle::panelFor(palette, activeTheme()), QColor(0x32, 0x32, 0x32));
        } else {
            QCOMPARE(palette.color(QPalette::Window), QColor(239, 239, 239));
            QVERIFY(!QCoreApplication::testAttribute(Qt::AA_SetPalette));
            QCOMPARE(MenuStyle::panelFor(palette, activeTheme()), QColor(kDarkTheme.menuPanel));
        }
    }

private Q_SLOTS:
    void theThemeChosenAndGivenBack()
    {
        int redrawn = 0;
        setThemeListener([&redrawn] { ++redrawn; });
        applyAppearance(FontSize::Small, ThemeMode::Light);
        QCOMPARE(&activeTheme(), &kLightTheme);
        QCOMPARE(QApplication::palette().color(QPalette::Window), QColor(239, 239, 239));
        QVERIFY(!QCoreApplication::testAttribute(Qt::AA_SetPalette)); // the system's own
        QCOMPARE(MenuStyle::panelFor(QApplication::palette(), activeTheme()), QColor(0xef, 0xef, 0xef));
        QCOMPARE(redrawn, 1);

        applyTheme(ThemeMode::Dark);
        inTheDarkTheme();
        QCOMPARE(redrawn, 2);

        // Follow system, no scheme named: the dark theme, as above.
        applyTheme(ThemeMode::System);
        inTheDarkTheme();
        QCOMPARE(redrawn, 3);

        applyTheme(ThemeMode::Light);
        QCOMPARE(&activeTheme(), &kLightTheme);
        QCOMPARE(QApplication::palette().color(QPalette::Window), QColor(239, 239, 239));
        QVERIFY(!QCoreApplication::testAttribute(Qt::AA_SetPalette)); // given back, nothing of ours left
        QCOMPARE(redrawn, 4);
        applyTheme(ThemeMode::Light); // the same theme: nothing to do
        QCOMPARE(redrawn, 4);
        setThemeListener(nullptr);
    }
};

class GainMapTest : public QObject {
    Q_OBJECT

    static QByteArray number(quint32 v, int bytes)
    {
        QByteArray out;
        for (int i = bytes - 1; i >= 0; --i)
            out += char(v >> (8 * i));
        return out;
    }
    // ISO 21496-1's metadata of one channel, in thousandths.
    static QByteArray iso(int gamma = 1000, int max = 2300, int denominator = 1000, int version = 0, int headroom = 2300)
    {
        QByteArray out = number(quint32(version), 2) + number(quint32(version), 2) + number(0x40, 1);
        for (const int n : {0, headroom, 0, max, gamma, 16, -16})
            out += number(quint32(n), 4) + number(quint32(denominator), 4);
        return out;
    }
    static QByteArray adobe(const QByteArray &attributes, const QByteArray &elements = {}, const QByteArray &after = {})
    {
        return "<x:xmpmeta xmlns:x='adobe:ns:meta/'><rdf:RDF xmlns:rdf='http://www.w3.org/1999/02/22-rdf-syntax-ns#'>"
               "<rdf:Description xmlns:hdrgm='http://ns.adobe.com/hdr-gain-map/1.0/' " + attributes + ">" + elements
               + "</rdf:Description></rdf:RDF></x:xmpmeta>" + after;
    }
    static QByteArray testFile(const char *name)
    {
        QFile file(QStringLiteral(IMAGEVIEWER_TEST_DATA "/") + QLatin1String(name));
        return file.open(QIODevice::ReadOnly) ? file.readAll() : QByteArray();
    }
    static std::shared_ptr<const GainMap> readJpeg(const QByteArray &bytes, GainMap::Problem *problem)
    {
        QByteArray copy = bytes;
        QBuffer buffer(&copy);
        return buffer.open(QIODevice::ReadOnly) ? GainMap::readJpeg(buffer, problem) : nullptr;
    }

private Q_SLOTS:
    void theWeightOfADisplay()
    {
        GainMapMix mix;
        mix.baseHeadroom = 1.0f;
        mix.alternateHeadroom = 3.0f;
        QCOMPARE(mix.weight(1.0f), 0.0f); // an SDR display
        QCOMPARE(mix.weight(2.0f), 0.0f);
        QCOMPARE(mix.weight(4.0f), 0.5f);
        QCOMPARE(mix.weight(8.0f), 1.0f);
        QCOMPARE(mix.weight(1000.0f), 1.0f);
        QCOMPARE(mix.weight(0.0f), 0.0f); // no display is darker than SDR white
        std::swap(mix.baseHeadroom, mix.alternateHeadroom); // the base is the HDR version
        QCOMPARE(mix.weight(1.0f), 1.0f);
        QCOMPARE(mix.weight(4.0f), 0.5f);
        QCOMPARE(mix.weight(8.0f), 0.0f);
        mix.baseHeadroom = mix.alternateHeadroom; // the same display for both: the base
        QCOMPARE(mix.weight(8.0f), 0.0f);
    }

    void theMixOfTwoVersions()
    {
        GainMapMix mix;
        mix.alternateHeadroom = 2.0f;
        const float base[4] = {0.25f, 0.1f, 0.0f, 0.5f}, other[4] = {1.0f, 0.4f, 0.0f, 0.5f}; // premultiplied
        float out[4];
        mix.mix(0.0f, base, other, out);
        QVERIFY(std::equal(out, out + 4, base));
        mix.mix(1.0f, base, other, out);
        QVERIFY(std::equal(out, out + 4, other));
        mix.mix(0.5f, base, other, out); // halfway in stops: two of them apart
        QVERIFY(std::abs(out[0] - 0.5f) < 1e-5f && std::abs(out[1] - 0.2f) < 1e-5f && std::abs(out[2]) < 1e-4f);
        QCOMPARE(out[3], 0.5f);
        const float clear[4] = {0, 0, 0, 0};
        mix.mix(0.5f, clear, clear, out);
        QVERIFY(std::equal(out, out + 4, clear));
    }

    // Tone mapping counts on it: no mix is brighter than peak() says.
    void nothingIsBrighterThanThePeak()
    {
        GainMapMix mix;
        mix.alternateHeadroom = 3.0f;
        mix.baseOffset = {1 / 64.0f, 0.01f, 0.0f};
        mix.alternateOffset = {0.0f, 1 / 64.0f, 0.01f};
        for (const float weight : {0.0f, 0.1f, 0.5f, 0.9f, 1.0f})
            for (const float base : {0.0f, 0.01f, 0.3f, 1.0f})
                for (const float other : {0.0f, 0.01f, 0.9f, 8.0f}) {
                    const float b[4] = {base, base, base, 1}, o[4] = {other, other, other, 1};
                    float out[4];
                    mix.mix(weight, b, o, out);
                    QVERIFY(std::max({out[0], out[1], out[2]}) <= mix.peak(weight, 1.0f, 8.0f) * 1.0001f);
                }
        // What an SDR version has above SDR white is not counted: its displays cut it.
        QCOMPARE(mix.peak(0.5f, 1.4f, 8.0f), mix.peak(0.5f, 1.0f, 8.0f));
        QCOMPARE(mix.peak(0.0f, 1.4f, 8.0f), 1.4f); // ...but on the base alone, as without a map
    }

    void metadataOfIso21496()
    {
        GainMap map;
        bool unsupported = true;
        QVERIFY(GainMap::parseIso(iso(), &map, &unsupported) && !unsupported);
        QCOMPARE(map.max[2], 2.3f);
        QCOMPARE(map.alternateOffset[1], -0.016f);
        QVERIFY(map.inBasePrimaries);
        for (qsizetype size = 0; size < iso().size(); ++size) { // cut anywhere
            QVERIFY(!GainMap::parseIso(iso().first(size), &map, &unsupported));
            QVERIFY(!unsupported);
        }
        QVERIFY(!GainMap::parseIso(iso(1000, 2300, 1000, 1), &map, &unsupported) && unsupported);
        for (const QByteArray &wrong : {iso(0), iso(-1000), iso(1000, 2300, 0), iso(1000, 65000), iso(1000, -65000),
                                        iso(1000, 2300, 1000, 0, 65000)})
            QVERIFY(!GainMap::parseIso(wrong, &map, &unsupported) && !unsupported);
        // Random bytes: whatever is accepted is within bounds.
        quint32 seed = 1;
        for (int i = 0; i < 20000; ++i) {
            QByteArray bytes = iso();
            for (int n = 0; n < 3; ++n) {
                seed = seed * 1664525 + 1013904223;
                bytes[qsizetype(seed >> 8) % bytes.size()] = char(seed >> 24);
            }
            GainMap read;
            if (!GainMap::parseIso(bytes, &read, &unsupported))
                continue;
            for (std::size_t c = 0; c < 3; ++c)
                QVERIFY(std::abs(read.min[c]) <= 64 && std::abs(read.max[c]) <= 64 && read.gamma[c] > 0 && read.gamma[c] <= 64
                        && std::abs(read.baseOffset[c]) <= 64 && std::abs(read.alternateOffset[c]) <= 64);
        }
    }

    void metadataOfXmp()
    {
        const QByteArray usual = "hdrgm:Version='1.0' hdrgm:GainMapMax='2' hdrgm:HDRCapacityMax='3'";
        const auto read = [](const QByteArray &xmp, GainMap *map, bool *isGainMap) {
            *isGainMap = false;
            return GainMap::parseXmp(xmp, map, isGainMap);
        };
        GainMap map;
        bool isGainMap = false;
        QVERIFY(read(adobe(usual), &map, &isGainMap) && isGainMap);
        QCOMPARE(map.type, GainMap::Type::Adobe);
        QCOMPARE(map.max[1], 2.0f);
        QCOMPARE(map.gamma[1], 1.0f); // the defaults of the specification
        QCOMPARE(map.baseOffset[1], 1 / 64.0f);
        QCOMPARE(map.alternateHeadroom, 3.0f);
        QVERIFY(read(adobe(usual, {}, QByteArray("\0\0", 2)), &map, &isGainMap)); // as some writers end it
        QVERIFY(read(adobe(usual, {}, "<?xpacket end='w'?> trailing < bytes"), &map, &isGainMap));
        // The base the HDR version: the gain from it to the other is the file's, turned round.
        GainMap down;
        QVERIFY(read(adobe(usual + " hdrgm:BaseRenditionIsHDR='True' hdrgm:OffsetHDR='0.5'"), &down, &isGainMap));
        QCOMPARE(down.max[0], -2.0f);
        QCOMPARE(down.baseHeadroom, 3.0f);
        QCOMPARE(down.alternateHeadroom, 0.0f);
        QCOMPARE(down.baseOffset[0], 0.5f);

        const QByteArray two = "<hdrgm:Gamma><rdf:Seq><rdf:li>1</rdf:li><rdf:li>1</rdf:li></rdf:Seq></hdrgm:Gamma>";
        for (const QByteArray &wrong : {adobe("hdrgm:Version='1.0' hdrgm:HDRCapacityMax='3'"), adobe("hdrgm:Version='1.0' hdrgm:GainMapMax='2'"),
                                        adobe(usual + " hdrgm:Gamma='0'"), adobe(usual + " hdrgm:Gamma='inf'"),
                                        adobe(usual + " hdrgm:OffsetSDR='x'"), adobe(usual + " hdrgm:GainMapMin='1e9'"),
                                        adobe(usual + " hdrgm:HDRCapacityMin='-1'"), adobe(usual, two)})
            QVERIFY(!read(wrong, &map, &isGainMap) && isGainMap);
        read(adobe("hdrgm:Gamma='1'"), &map, &isGainMap); // no gain map: another image's packet
        QVERIFY(!isGainMap);
        const QByteArray whole = adobe(usual);
        for (qsizetype size = 0; size < whole.size() - 1; ++size)
            QVERIFY(!read(whole.first(size), &map, &isGainMap) || !isGainMap);
    }

    void headroomOfApplesMakerNotes()
    {
        const auto exif = [](double m33, double m48) {
            const auto rational = [](double v) { return number(quint32(qint32(std::lround(v * 100000))), 4) + number(100000, 4); };
            const QByteArray note = QByteArray("Apple iOS\0\0\1MM", 14) + number(2, 2) + number(33, 2) + number(10, 2) + number(1, 4)
                                    + number(44, 4) + number(48, 2) + number(10, 2) + number(1, 4) + number(52, 4) + number(0, 4)
                                    + rational(m33) + rational(m48);
            return QByteArray("MM\0*", 4) + number(8, 4) + number(1, 2) + number(0x8769, 2) + number(4, 2) + number(1, 4) + number(26, 4)
                   + number(0, 4) + number(1, 2) + number(0x927C, 2) + number(7, 2) + number(quint32(note.size()), 4) + number(44, 4)
                   + number(0, 4) + note;
        };
        // Apple's four cases, in stops.
        struct Case { double m33, m48, stops; };
        for (const Case &c : {Case{0.5, 0.0, 1.8}, Case{0.5, 0.01, 1.6}, Case{0.5, 1.0, 1.5}, Case{1.0, 0.0, 3.0}, Case{1.2, 0.01, 2.3},
                              Case{1.2, 1.0, 2.0}, Case{1.2, 20.0, 0.0}}) {
            const std::optional<float> stops = GainMap::appleHeadroom(exif(c.m33, c.m48));
            QVERIFY(stops && std::abs(*stops - c.stops) < 1e-4);
        }
        const QByteArray whole = exif(1.2, 0.45);
        for (qsizetype size = 0; size < whole.size() - 8; ++size) // the second value's 8 bytes may be missing
            QVERIFY(!GainMap::appleHeadroom(whole.first(size)));
    }

    // Files cut short at every length, and with every byte changed: read or refused, never more.
    void damagedFiles()
    {
        GainMap::Problem problem = GainMap::Problem::None;
        for (const char *name : {"gainmap-iso.jpg", "gainmap-adobe.jpg", "gainmap-apple.jpg"}) {
            const QByteArray whole = testFile(name);
            QVERIFY(!whole.isEmpty());
            const std::shared_ptr<const GainMap> map = readJpeg(whole, &problem);
            QVERIFY(map && problem == GainMap::Problem::None);
            QCOMPARE(map->width, 16);
            QCOMPARE(map->height, 12);
            for (qsizetype size = 0; size < whole.size(); size += 3)
                QVERIFY(!readJpeg(whole.first(size), &problem) || size > whole.size() / 2);
            for (qsizetype at = 0; at < whole.size(); ++at) {
                QByteArray changed = whole;
                changed[at] = char(~changed[at]);
                const std::shared_ptr<const GainMap> read = readJpeg(changed, &problem);
                QVERIFY(!read || (read->samples && read->width > 0 && read->height > 0 && (read->channels == 1 || read->channels == 3)));
                QVERIFY(!read || problem == GainMap::Problem::None);
            }
        }
        const QByteArray avif = testFile("gainmap-iso.avif");
        const std::optional<color::Descriptor> colour = GainMap::itemColour(avif, 3);
        QVERIFY(colour && colour->primaries.g[1] == color::kBt2020.g[1]);
        QVERIFY(!GainMap::itemColour(avif, 4)); // no such item
        // A large profile named by the item a hundred thousand times: copied once, not for each.
        const auto box = [](const char *type, const QByteArray &content) {
            QByteArray size(4, '\0');
            qToBigEndian(quint32(content.size() + 8), size.data());
            return size + type + content;
        };
        const QByteArray zeros(4, '\0'), properties = box("ipco", box("colr", "prof" + QByteArray(8 << 20, 'p')));
        QByteArray associations = zeros + QByteArray::fromHex("00000200");
        for (int i = 0; i < 512; ++i)
            associations += QByteArray::fromHex("0003ff") + QByteArray(255, '\1');
        const QByteArray repeated = box("meta", zeros + box("iprp", properties + box("ipma", associations)));
        QElapsedTimer timer;
        timer.start();
        const std::optional<color::Descriptor> profile = GainMap::itemColour(repeated, 3);
        QVERIFY(profile && profile->icc.size() == 8 << 20);
        QVERIFY(timer.elapsed() < 5000);
        for (qsizetype size = 0; size < 1000; ++size)
            GainMap::itemColour(avif.first(size), 3);
        for (qsizetype at = 0; at < 1000; ++at)
            for (const char value : {'\0', '\1', '\x7F', '\xFF'}) {
                QByteArray changed = avif;
                changed[at] = value;
                GainMap::itemColour(changed, 3);
            }
    }

    // A few bytes of a file ask for no more memory than the image may take.
    void theMapsSize()
    {
        const auto budget = qScopeGuard([] { s_memoryBudget = 0; });
        GainMap map;
        map.width = 1024;
        map.height = 1024;
        QCOMPARE(map.oversize(100), GainMap::Problem::None); // a small map, whatever the image
        map.width = 1025;
        QCOMPARE(map.oversize(100), GainMap::Problem::Unsupported);
        map.width = 65535;
        map.height = 65535;
        QCOMPARE(map.oversize(50'000'000), GainMap::Problem::Unsupported);
        map.width = 4000;
        map.height = 3000;
        QCOMPARE(map.oversize(12'000'000), GainMap::Problem::None);
        s_memoryBudget = 200'000'000;
        QCOMPARE(map.oversize(12'000'000), GainMap::Problem::Memory);
    }

    // The strips an image is converted in do not show, and 16-bit samples say what 8-bit ones do.
    void theMapAppliedInStrips()
    {
        constexpr int kWidth = 37, kHeight = 23;
        color::Descriptor p3;
        p3.primaries = color::kDisplayP3;
        p3.transfer = color::Transfer::Linear;
        const color::Converter converter(p3, 0);
        std::vector<float> base(kWidth * kHeight * 4);
        for (std::size_t i = 0; i < base.size(); ++i)
            base[i] = i % 4 == 3 ? 1.0f : float(i * 7919 % 1000) / 1000.0f;
        for (const int channels : {1, 3}) {
            std::vector<float> results[2];
            for (const int bytes : {1, 2}) {
                GainMap map;
                map.width = 9;
                map.height = 5;
                map.channels = channels;
                map.sampleBytes = bytes;
                map.max = {1.5f, channels == 3 ? 2.0f : 1.5f, 1.5f};
                map.gamma.fill(1.2f);
                map.baseOffset.fill(1 / 64.0f);
                map.samples = std::make_unique<unsigned char[]>(std::size_t(map.bytes()));
                for (int i = 0; i < map.width * map.height * channels; ++i) {
                    const quint16 v = quint16(i * 53 % 256);
                    if (bytes == 1)
                        map.samples[std::size_t(i)] = uchar(v);
                    else
                        reinterpret_cast<quint16 *>(map.samples.get())[i] = quint16(v * 257);
                }
                const GainMapApplier applier(map, converter, kWidth, kHeight);
                QVERIFY(applier.valid());
                QCOMPARE(applier.mix().maxStops, channels == 3 ? 2.0f : 1.5f);
                std::vector<float> &whole = results[bytes - 1];
                whole.resize(base.size());
                applier.apply(0, kWidth * kHeight, base.data(), whole.data());
                std::vector<float> strips(base.size());
                for (std::size_t first = 0; first < kWidth * kHeight; first += 50)
                    applier.apply(first, std::min<std::size_t>(50, kWidth * kHeight - first), base.data() + 4 * first,
                                  strips.data() + 4 * first);
                QVERIFY(whole == strips);
            }
            for (std::size_t i = 0; i < base.size(); ++i)
                QVERIFY(std::abs(results[0][i] - results[1][i]) < 1e-3f * std::max(1.0f, std::abs(results[1][i])));
        }
    }
};

int main(int argc, char **argv)
{
    if (!qEnvironmentVariableIsSet("QT_QPA_PLATFORM"))
        qputenv("QT_QPA_PLATFORM", "offscreen");
    QApplication app(argc, argv); // the menus are widgets (MenuStyleTest)
    qRegisterMetaType<VectorDetail>();
    qRegisterMetaType<Image>();
    int status = 0;
    {
        SlideshowTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        GalleryTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        DetailTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        DecodeMemoryTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        ReductionTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        ToolbarTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        MenuStyleTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        ColorTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        GainMapTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        MagnifierTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
    {
        QualityCheckTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
#ifdef IMAGEVIEWER_COMPARISON
    {
        ComparisonTest test;
        status |= QTest::qExec(&test, argc, argv);
    }
#endif
    {
        ThemeTest test; // last: it sets the application's palette and style
        status |= QTest::qExec(&test, argc, argv);
    }
    return status;
}

#include "unit_tests.moc"
