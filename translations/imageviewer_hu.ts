<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="hu" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>érvénytelen ICC-profil</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>nem támogatott ICC-színtér RGBA-adatokhoz</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>az ICC-profilból nem hozható létre színtranszformáció</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Fájl</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (sRGB-re vágva)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (lebegőpontos)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bites)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Fénysűrűség</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Képpont</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Kattintson a képre egy szín felvételéhez.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>a kép túl nagy a rendelkezésre álló memóriához (%1 GB szükséges, a korlát %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(nincs leírás)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineáris, színkoordináták a fájlból</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineáris BT.709 (feltételezett: a fájl színkoordinátái érvénytelenek)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (a dekódoló rendelte hozzá)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, színkezelés nélkül átalakítva</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineáris BT.709 (feltételezett)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (feltételezett)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>a fájl túl nagy az olvasáshoz (%1 GB; legfeljebb %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>sérült, csonka vagy nem támogatott fájl</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>érvénytelen méretek (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (fájlmetaadatok, Qt-n keresztül)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>sérült, csonka vagy nem támogatott %1-fájl</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>egyéni alapszínek</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Nem dekódolható &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (feltételezett: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Nincs elég memória a kép dekódolásához.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Dekódolási hiba: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>A HEIC-képekhez a Microsoft „HEIF Image Extensions” és „HEVC Video Extensions” bővítménye szükséges a Microsoft Store-ból.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>A HEIC-képekhez HEVC-dekóder szükséges, amelyet az ImageViewer ezen a rendszeren nem tartalmaz (szabadalmak); előbb alakítsa át őket más formátumba.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>a dekóder %1 s-nál tovább futott, ezért leállt</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Fájlnév</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Méretek</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Fájlméret</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Színtér</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Módosítás dátuma</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Pozíció a mappában</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Megjelenítési kimenet</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Alkalmazás kiválasztása</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Alkalmazások (*.app)</translation>
    </message>
</context>
<context>
    <name>Renderer</name>
    <message>
        <source>SDR (sRGB)</source>
        <translation>SDR (sRGB)</translation>
    </message>
    <message>
        <source>EDR · headroom %1×</source>
        <extracomment>EDR: Extended Dynamic Range (macOS); %1: how many times SDR white the display can show, e.g. &quot;2.50&quot;.</extracomment>
        <translation>EDR · fényerő-tartalék %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Lineáris sRGB, a ColorSync kezeli · nincs HDR-tartalék</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR-fehér %1 cd/m² · csúcs %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR-fehér %1 cd/m² · csúcs %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>A GPU (QRhi) nem inicializálható.</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>A GPU nem támogatja az RGBA16F textúrákat.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>A GPU-erőforrások nem hozhatók létre.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>A swapchain nem hozható létre.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt-alapértékek, nem mért)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Beállítások</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Rendszer-alapértelmezés</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Nyelv:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Az angoltól eltérő nyelvek gépi fordítások, amelyek anyanyelvi beszélők ellenőrzésére várnak.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Megerősítés kérése a kép kukába helyezése előtt</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Az utolsó kép újbóli megnyitása indításkor</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Indítás</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Általános</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Fekete</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Sötétszürke</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Szürke</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Világosszürke</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Fehér</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>A felület elemeinek automatikus elrejtése ennyi idő után:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Színek</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Fénysűrűség</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Nincs</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Eszköztár</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Keresés:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Egyéni…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Háttér:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Nyelv és szöveg</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Kicsi</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Közepes</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Nagy</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Betűméret:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Üdvözlőképernyő megjelenítése indításkor</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Alkalmazásfelület</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Ablakméret és -pozíció megjegyzése</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Ugyanaz, mint az információs sáv</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Színek</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Ablakhoz igazítás</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Szélességhez igazítás</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Magassághoz igazítás</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Ablak kitöltése</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Valódi méret (100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Új kép nagyítása:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Az ablaknál kisebb képek felnagyítása</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Méret megtartása</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Igazítás az első képhez</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Igazítás minden képhez</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Ablakméret:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% a képernyőből</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Legfeljebb:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>A fájl neve</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Név, pozíció és méretek</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Név, pozíció, méretek, fájlméret és nagyítás</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>A szöveg és az ikonok átlátszatlansága:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Az egérmutató automatikus elrejtése, amíg nem mozog</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Ablak</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Információs panel</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Hisztogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Képenkénti idő:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Az eszköztár megjelenítése</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Nevek megjelenítése a gombok alatt</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Az eszköztár automatikus elrejtése</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Gombok</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Elválasztó hozzáadása</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Elválasztó eltávolítása</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Alapértelmezett gombok</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>A Beállítások és a Kilépés mindig a végén van, saját csoportban.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Elválasztó (mindig)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Elválasztó</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Kicsi</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Közepes</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Nagy</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Bélyegképek mérete:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Nincs</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Felek</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Harmadok</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Negyedek</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Ötödök</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Hatodok</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Nyolcadok</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Tizenhatodok</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Harminckettedek</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Kicsi</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Közepes</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Nagy</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Méret:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smaragd</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Zafír</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Arany</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Gyémánt</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Kiemelés színe:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Kiemelés színe</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>A nagyító nagyítása:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>A nagyító sugara:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>A nagyító nagyítását az egérgörgővel, a sugarát %1 + egérgörgővel állíthatja.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Fedőrétegek</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>A panelek, az információs sáv, a galéria, az eszköztárak és az oldalsó gombok</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Mindenre, ami automatikusan elrejtőzik: az eszköztárakra, az információs sávra, a galériára, a panelre és az egérmutatóra.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Információs sáv</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>A sáv megjelenítése:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Címsor</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Címsor szövege:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Az információs panel automatikus elrejtése</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Az A/B váltogatás indításakor mutassa, hogyan lehet váltani A és B között</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Rendszer szerint</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Világos téma</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Sötét téma</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Téma:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Minden támogatott formátum</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Csak RAW-fájlok</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Csak nem RAW-fájlok</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Csak JPEG-fájlok</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Csak PNG-fájlok</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Csak GIF-fájlok</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Csak SVG-fájlok</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Kiterjesztések megadása</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Képek szűrése:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>A diavetítés eszköztárának automatikus elrejtése</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Felfelé</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Középen</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Pozíció:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>A kép adatainak megjelenítése elemleírásban</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>A galéria automatikus elrejtése</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Kijelző</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Minőségellenőrzés</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Megváltoztatott képpontok színe:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Megváltoztatott képpontok színe</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Bal oldalt</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Jobb oldalt</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>A hullámforma és a jelmagyarázat pozíciója:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Névjegy</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Keresés a kiterjesztések, formátumok és dekóderek között</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Keresés</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galéria (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>A mutató alatti bélyegkép nagyítása</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Nagyítás:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Kiterjesztés</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formátum</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Dekóder</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Képformátumok</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Információs panel megjelenítése (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Mindig</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Ha a mutató felül van</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Mezők</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Mozgatás felfelé</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Mozgatás lefelé</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Mezők:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Háttér átlátszatlansága:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Információ</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Az utolsó kép után folytatás az elsővel</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Az ablak bal vagy jobb oldalára kattintva az előző vagy a következő képre lép</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Képek</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Az egyes oldalak szélessége:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Név</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Az információs sáv automatikus elrejtése</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Módosítás dátuma</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Méret</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Csökkenő</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Képek rendezése:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>A következő és az előző kép előzetes betöltése</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigáció</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>A diavetítés teljes képernyőn induljon</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Galéria megjelenítése</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automatikus (HDR, ha a kijelző támogatja)</translation>
    </message>
    <message>
        <source>SDR (sRGB)</source>
        <translation>SDR (sRGB)</translation>
    </message>
    <message>
        <source>HDR10 (PQ)</source>
        <translation>HDR10 (PQ)</translation>
    </message>
    <message>
        <source>Display output:</source>
        <translation>Megjelenítési kimenet:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Szín &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Parancs</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Gyorsbillentyűk</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Gyorsbillentyű:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatív:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Alapértelmezés ehhez a parancshoz</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Alapértelmezések minden parancshoz</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Támogatott képformátumok összesen: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Dekóder verziója</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Mégse</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Alkalmaz</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Alapértelmezések visszaállítása</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Információs sáv megjelenítése felül (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Diavetítés (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Eszköztár (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Rácsvonalak (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Sakktábla megjelenítése az átlátszó területek mögött (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>A kijelzőt meghaladó HDR-képek tónusleképezése, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>A gain mapet tartalmazó fényképek HDR-változatának megjelenítése (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>A vágás vagy a tónusleképezés által megváltoztatott képpontok kiemelése (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>A színtartomány-figyelmeztetés összehasonlítási alapja (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Hullámforma megjelenítése (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Színtartomány-figyelmeztetés megjelenítése (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Nagyítás megtartása a következő képeknél (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Átvéve innen: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Háttérszín</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>A kép lekicsinyítése a GPU-hoz (legfeljebb %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>A GPU nem fogadta el a képet.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Diavetítés leállítva</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>A fájl nem található: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>A mappa nem tartalmaz a Beállításokban választott formátumú képeket.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>A mappa nem tartalmaz támogatott képeket.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Nincs több kép ebben a mappában.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fájl</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Mappa</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Méret</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Módosítva</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Pozíció</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>lekicsinyítve %1 × %2 méretűre a GPU miatt</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Méretek</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 bites</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>lebegőpontos</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formátum</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>képkocka: %1 / %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>képkocka: %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>szüneteltetve</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animáció</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Tájolás</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>nincs használatban (sérült metaadatok)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>nincs használatban (a képe hiányzik vagy sérült)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nincs használatban (nem támogatott fajta)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nincs használatban (nincs elég memória)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>legfeljebb %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>%1% alkalmazva ezen a kijelzőn</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>kikapcsolva</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Színek</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Fénysűrűség</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Nincs</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Hisztogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, alkalmazva</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Szín</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Csúcs</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR-fehér (≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Dekódolási idő</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1 ms</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>Gain map</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Fényképezőgép</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Objektív</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1 mm</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>Expozíció</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Felvétel ideje</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>elforgatva %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>tükrözve</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>expozíció %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>a megváltozott képpontok kiemelve</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Nézet</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Kimenet</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390 tónusleképezés (%1 → %2 cd/m²), %3 cd/m² értékig változatlan</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² felett levágva</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Csúcsfények</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² felett levágva (a kimeneti színtartományon kívüli színek)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² felett levágva (a tónusleképezés ki van kapcsolva)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Adjon meg egy nevet.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Ez a név nem engedélyezett.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>A név nem tartalmazhat „/” vagy „\” karaktert.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>A név túl hosszú.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>A Windows nem engedélyezi ezt a nevet.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Már létezik ilyen nevű fájl.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Megnyitás…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Megjelenítés a Fájlkezelőben</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Áthelyezés a Lomtárba…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Áthelyezés a Lomtárba</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>A Lomtárba helyezés visszavonása</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Megjelenítés a Finderben</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Áthelyezés a Kukába…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Áthelyezés a Kukába</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>A Kukába helyezés visszavonása</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Megjelenítés a fájlkezelőben</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Másik alkalmazás…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Átnevezés…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Végleges törlés…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kép másolása</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Fájlútvonal másolása</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Beállítások…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Kilépés</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Előző kép</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Következő kép</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Első kép</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Utolsó kép</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Nagyítás</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Kicsinyítés</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Ablakhoz igazítás</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Szélességhez igazítás</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Magassághoz igazítás</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Ablak kitöltése</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Nagyítás zárolása</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Valódi méret (100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Teljes képernyő</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Kis méret</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Kitöltés</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Középre</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Információs panel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Információs sáv</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Rácsvonalak</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Rácsvonalak megjelenítése</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Több rácsvonal</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Kevesebb rácsvonal</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Sakktábla háttér</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galéria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Eszköztár</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Forgatás jobbra</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Forgatás balra</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Vízszintes tükrözés</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Függőleges tükrözés</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Színválasztó</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Nagyító</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Expozíció növelése (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Expozíció csökkentése (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Expozíció visszaállítása</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Tónusleképezés (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Megváltozott képpontok kiemelése</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Hamis színek</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Színtartomány-figyelmeztetés</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Hullámforma</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Szünet</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Előző képkocka</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Következő képkocka</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Diavetítés</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Névjegy: ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>A Qt névjegye</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Legutóbbi megnyitása</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Lista törlése</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Megnyitás ezzel</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Leállítás</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Lejátszás</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Továbbiak</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>A(z) „%1” nem indítható el.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nem található alkalmazás</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Kép</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Szín &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Fájl</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Szerkesztés</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Nézet</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Ablak</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Súgó</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Visszavonás</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Ugrás</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Súgó</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Képek (%1);;Minden fájl (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Kép megnyitása</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Rácsvonalak: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Nagyítás zárolva: a következő képek is megtartják</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Nagyítás feloldva</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Verzió: %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Frissítések keresése</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Képnézegető, amelyben megbízhat. Minden képet pontosan úgy lát, ahogy a fájlja meghatározza, képpontról képpontra és bitről bitre, SDR-ben és HDR-ben, Windowson, macOS-en és Linuxon.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Mindent megnyit a hétköznapi JPEG-ektől a JPEG XL, AVIF, TIFF, OpenEXR, DPX és fényképezőgépes RAW fájlokig, az animációkat a saját tempójukban játssza le, és még a legritkább formátumokat is biztonságosan, elszigetelten kezeli, így egy sérült fájl nem tudja leállítani a programot.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Ha egy csúcsfény világosabb, mint amit a kijelzője meg tud jeleníteni, az ImageViewer elmondja, hogyan kezelte, ahelyett hogy csendben ön helyett döntene. Minden kiadást ahhoz mérnek, amit a képernyő ténylegesen megkap, így pontosan azt látja, amit a fájl mond.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kép másolása…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>A kép nem másolható.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>A kép a vágólapra másolva</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>A fájlútvonal a vágólapra másolva</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Áthelyezi a(z) „%1” fájlt a Lomtárba?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Áthelyezi a(z) „%1” fájlt a Kukába?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Mégse</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Ne kérdezzen újra</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>A(z) „%1” fájl nem helyezhető át a Lomtárba.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>A(z) „%1” fájl nem helyezhető át a Kukába.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>A(z) „%1” fájl áthelyezve a Lomtárba</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>A(z) „%1” fájl áthelyezve a Kukába</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Véglegesen törli a(z) „%1” fájlt?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>A fájl nem kerül a kukába, és nem állítható vissza.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Törlés</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>A(z) „%1” fájl nem törölhető.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>A(z) „%1” fájl törölve</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>A(z) „%1” fájl már nincs a Kukában.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>A(z) „%1” fájl nem állítható vissza: már létezik ilyen nevű fájl.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>A(z) „%1” fájl nem állítható vissza.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>A(z) „%1” fájl visszaállítva</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Átnevezés</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Új név</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Új név:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>A(z) „%1” fájl nem nevezhető át.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Átnevezve: „%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licenc: Apache License, 2.0-s verzió.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>A harmadik felek komponenseinek licencei az alkalmazással telepített &lt;i&gt;third-party&lt;/i&gt; mappában találhatók.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animáció szüneteltetve</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animáció lejátszása</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Diavetítés: %1 másodpercenként új kép</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Diavetítés szüneteltetve</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Másolás</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>A nagyító nagyítása: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>A nagyító sugara: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Másolva: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B összehasonlítás</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Összehasonlítás megjelenítése</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Elválasztó</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B váltogatás</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Egymás mellett</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Különbség</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Az A kép betöltése…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>A B kép betöltése…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>A és B felcserélése</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>A B kép betöltése</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Az A kép betöltése</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>nincs ilyen nevű kép</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Egérkattintással válthat az A és a B kép között.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Egérkattintással vagy a(z) %1 billentyűvel válthat az A és a B kép között.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Ne jelenjen meg újra</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>A figyelmeztetés színtartománya</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>nem mért</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>A kijelző csúcsfényereje felett</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Színtartományon kívül</translation>
    </message>
</context>
</TS>
