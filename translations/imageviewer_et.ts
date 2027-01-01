<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="et" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>kehtetu ICC-profiil</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>ICC värviruumi ei toetata RGBA-andmete jaoks</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>ICC-profiilist ei saa värvimuundust koostada</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Fail</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (kärbitud sRGB-ks)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (ujukoma)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2-bitine)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Heledus</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Piksel</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Värvi võtmiseks klõpsake pildil.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>pilt on saadaoleva mälu jaoks liiga suur (vaja %1 GB, piir %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(kirjeldus puudub)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineaarne, värvikoordinaadid failist</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineaarne BT.709 (eeldatud: faili värvikoordinaadid on kehtetud)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (määranud dekooder)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, teisendatud ilma värvihalduseta</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineaarne BT.709 (eeldatud)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (eeldatud)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>fail on lugemiseks liiga suur (%1 GB; kuni %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>kahjustatud, kärbitud või toetamata fail</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>kehtetud mõõtmed (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (faili metaandmed, Qt kaudu)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>kahjustatud, kärbitud või toetamata %1-fail</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>kohandatud põhivärvid</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Dekodeerimine ebaõnnestus &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (eeldatud: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Pildi dekodeerimiseks ei ole piisavalt mälu.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Dekodeerimisviga: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC-pildid vajavad Microsofti laiendusi „HEIF Image Extensions” ja „HEVC Video Extensions” Microsoft Store’ist.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC-pildid vajavad HEVC-dekoodrit, mida ImageViewer selles süsteemis ei sisalda (patendid); teisendage need esmalt teise vormingusse.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekooder töötas kauem kui %1 s ja peatati</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Faili nimi</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Mõõtmed</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Faili suurus</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Värviruum</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Muutmise kuupäev</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Asukoht kaustas</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Ekraaniväljund</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Vali rakendus</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Rakendused (*.app)</translation>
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
        <translation>EDR · heleduse varu %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Lineaarne sRGB, mida haldab ColorSync · HDR-i heleduse varu puudub</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR-valge %1 cd/m² · tipp %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR-valge %1 cd/m² · tipp %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Graafikaprotsessori (GPU, QRhi) lähtestamine ebaõnnestus.</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>Graafikaprotsessor ei toeta RGBA16F-tekstuure.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>GPU ressursside loomine ebaõnnestus.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Swapchaini loomine ebaõnnestus.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt vaikeväärtused, mõõtmata)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Seaded</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Süsteemi vaikeväärtus</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Keel:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Muud keeled peale inglise keele on masintõlked, mis ootavad emakeelekõnelejate ülevaatust.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Küsi kinnitust enne pildi prügikasti teisaldamist</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Ava viimane pilt käivitamisel uuesti</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Käivitus</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Üldine</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Must</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Tumehall</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Hall</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Helehall</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Valge</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Peida liidese elemendid automaatselt pärast:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Värvid</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Heledus</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Puudub</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Tööriistariba</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Otsi:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Kohandatud…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Taust:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Keel ja tekst</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Väike</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Keskmine</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Suur</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Fondi suurus:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Kuva käivitamisel tervituskuva</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Rakenduse liides</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Jäta meelde akna suurus ja asukoht</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Sama mis teaberiba</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Värvid</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Mahuta aknasse</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Mahuta laiusele</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Mahuta kõrgusele</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Täida aken</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Tegelik suurus (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Uue pildi suum:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Suurenda aknast väiksemaid pilte</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Säilita suurus</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Sobita esimese pildiga</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Sobita iga pildiga</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Akna suurus:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % ekraanist</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Kuni:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Faili nimi</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nimi, asukoht ja mõõtmed</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nimi, asukoht, mõõtmed, faili suurus ja suum</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Teksti ja ikoonide läbipaistmatus:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Peida hiirekursor automaatselt, kui see ei liigu</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Aken</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Teabepaneel</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogramm:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Aeg pildi kohta:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Kuva tööriistariba</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Kuva nimed nuppude all</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Peida tööriistariba automaatselt</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Nupud</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Lisa eraldaja</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Eemalda eraldaja</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Vaikimisi nupud</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Seaded ja Välju on alati viimased, omaette rühmas.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Eraldaja (alati)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Eraldaja</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Väike</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Keskmine</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Suur</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Pisipiltide suurus:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubiin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Puudub</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Pooled</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Kolmandikud</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Veerandid</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Viiendikud</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Kuuendikud</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Kaheksandikud</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Kuueteistkümnendikud</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Kolmekümne kahendikud</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Väike</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Keskmine</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Suur</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Suurus:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smaragd</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safiir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Kuld</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Teemant</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Esiletõstu värv:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Esiletõstu värv</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Luubi suum:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Luubi raadius:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Luubi suumi juhib hiireratas, selle raadiust %1 + hiireratas.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Ülekattekihid</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Paneelid, teaberiba, galerii, tööriistaribad ja külgnupud</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Kõige jaoks, mis peitub automaatselt: tööriistaribad, teaberiba, galerii, paneel ja hiirekursor.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Teaberiba</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Kuva riba:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Tiitliriba</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Tiitliriba tekst:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Peida teabepaneel automaatselt</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Näita A/B vaheldumisi alustamisel, kuidas A ja B vahel vahetada</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Järgi süsteemi</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Hele teema</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tume teema</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Teema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Kõik toetatud vormingud</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Ainult RAW-failid</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Ainult mitte-RAW-failid</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Ainult JPEG-failid</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Ainult PNG-failid</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Ainult GIF-failid</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Ainult SVG-failid</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Määra laiendid</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Piltide filter:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Peida slaidiesitluse tööriistariba automaatselt</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Üles</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Keskele</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Asukoht:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Näita pildi teavet kohtspikris</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Peida galerii automaatselt</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Ekraan</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kvaliteedikontroll</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Muudetud pikslite värv:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Muudetud pikslite värv</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vasakul</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Paremal</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Lainekuju ja legendi asukoht:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Teave</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Otsi laiendeid, vorminguid ja dekoodereid</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Otsi</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galerii (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Suurenda kursori all olevat pisipilti</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Suurendus:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Laiend</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Vorming</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Dekooder</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Pildivormingud</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Kuva teabepaneel (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Alati</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Kui kursor on üleval</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Väljad</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Liiguta üles</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Liiguta alla</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Väljad:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Tausta läbipaistmatus:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Teave</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Pärast viimast pilti jätka esimesest</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Eelmise või järgmise pildi jaoks klõpsa akna vasakul või paremal küljel</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Pildid</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Iga külje laius:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nimi</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Peida teaberiba automaatselt</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Muutmise kuupäev</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Suurus</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Kahanevalt</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Piltide järjestus:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Laadi järgmine ja eelmine pilt ette</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigeerimine</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Alusta slaidiseanssi täisekraanil</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Kuva galerii</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automaatne (HDR, kui ekraan seda toetab)</translation>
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
        <translation>Ekraaniväljund:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Värv &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Käsk</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Kiirklahvid</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Kiirklahv:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatiiv:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Selle käsu vaikeväärtused</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Kõigi käskude vaikeväärtused</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Toetatud pildivorminguid kokku: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Dekoodri versioon</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Tühista</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Rakenda</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Taasta vaikeväärtused</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Kuva teaberiba üleval (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Slaidiseanss (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Tööriistariba (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Ruudustiku jooned (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Kuva läbipaistvate alade taga malelauamuster (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Rakenda toonivastendust ekraani võimalusi ületavatele HDR-piltidele, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Kuva gain map’iga fotode HDR-versioon (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Tõsta esile pikslid, mida on muutnud kärpimine või toonivastendus (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Värviulatuse hoiatus võrdleb (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Kuva lainekuju (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Kuva värviulatuse hoiatus (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Säilita suum järgmiste piltide jaoks (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Võetud käskudelt: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Taustavärv</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Pildi vähendamine GPU-le sobivaks (kuni %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>Graafikaprotsessor ei võtnud pilti vastu.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Slaidiseanss peatatud</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Faili ei leitud: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Kaustas ei ole seadetes valitud vormingutes pilte.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Kaustas ei ole toetatud pilte.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Selles kaustas ei ole enam pilte.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fail</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Kaust</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Suurus</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Muudetud</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Asukoht</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>vähendatud suuruseni %1 × %2 GPU jaoks</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Mõõtmed</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bitine</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>ujukoma</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Vorming</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>kaader %1/%2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>kaader %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>peatatud</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animatsioon</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Suund</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>ei kasutata (kahjustatud metaandmed)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>ei kasutata (selle pilt puudub või on kahjustatud)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ei kasutata (toetamata liik)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ei kasutata (mälu ei ole piisavalt)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>kuni %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>sellel ekraanil rakendatud %1 %</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>välja lülitatud</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Värvid</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Heledus</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Puudub</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogramm</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, rakendatud</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Värv</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Tipp</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR-valge (≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Dekodeerimise aeg</translation>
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
        <translation>Kaamera</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Objektiiv</translation>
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
        <translation>Säritus</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Pildistamise aeg</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>pööratud %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>peegeldatud</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>säritus %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>muutunud pikslid esile tõstetud</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Vaade</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Väljund</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390 toonivastendus (%1 → %2 cd/m²), muutmata kuni %3 cd/m²</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>kärbitud üle %1 cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Heledad alad</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>kärbitud üle %1 cd/m² (värvid väljaspool väljundi värviulatust)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>kärbitud üle %1 cd/m² (toonivastendus välja lülitatud)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Sisesta nimi.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>See nimi ei ole lubatud.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Nimi ei tohi sisaldada märke „/“ ega „\“.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Nimi on liiga pikk.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows ei luba seda nime.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Selle nimega fail on juba olemas.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Ava…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Kuva Failiuurijas</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Teisalda prügikasti…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Teisalda prügikasti</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Võta prügikasti teisaldamine tagasi</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Kuva Finderis</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Teisalda prügikasti…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Teisalda prügikasti</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Võta prügikasti teisaldamine tagasi</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Kuva failihalduris</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Muu rakendus…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Nimeta ümber…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Kustuta jäädavalt…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopeeri pilt</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopeeri failitee</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Seaded…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Välju</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Eelmine pilt</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Järgmine pilt</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Esimene pilt</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Viimane pilt</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Suumi sisse</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Suumi välja</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Mahuta aknasse</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Mahuta laiusele</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Mahuta kõrgusele</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Täida aken</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Lukusta suum</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Tegelik suurus (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Täisekraan</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimeeri</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Täida</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Keskele</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Teabepaneel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Teaberiba</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Ruudustiku jooned</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Kuva ruudustiku jooni</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Rohkem ruudustiku jooni</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Vähem ruudustiku jooni</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Malelaua taust</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galerii</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Tööriistariba</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Pööra paremale</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Pööra vasakule</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Peegelda horisontaalselt</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Peegelda vertikaalselt</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Värvivalija</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Luup</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Suurenda säritust (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Vähenda säritust (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Lähtesta säritus</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Toonivastendus (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Tõsta esile muutunud pikslid</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Valevärvid</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Värviulatuse hoiatus</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Lainekuju</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Paus</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Eelmine kaader</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Järgmine kaader</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Slaidiseanss</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Teave rakenduse ImageViewer kohta</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Teave Qt kohta</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Ava hiljutised</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Tühjenda loend</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Ava rakendusega</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Peata</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Esita</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Veel</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Rakendust „%1“ ei saa käivitada.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Rakendusi ei leitud</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Pilt</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Värv &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Fail</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Redigeeri</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Vaade</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Aken</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Spikker</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Võta tagasi</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Hüppa</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Spikker</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Pildid (%1);;Kõik failid (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Ava pilt</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Ruudustiku jooned: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Suum lukustatud: järgmised pildid säilitavad selle</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Suumi lukustus eemaldatud</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versioon %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Otsi uuendusi</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Pildivaatur, mida võite usaldada. Näete iga pilti täpselt nii, nagu selle fail seda määratleb, piksel piksli ja bitt biti haaval, SDR- ja HDR-režiimis, Windowsis, macOS-is ja Linuxis.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>See avab kõike igapäevastest JPEG-failidest kuni JPEG XL-i, AVIF-i, TIFF-i, OpenEXR-i, DPX-i ja kaamera RAW-failideni, esitab animatsioone nende oma tempos ning isegi kõige haruldasemaid vorminguid käsitletakse turvaliselt ja isoleeritult, nii et kahjustatud fail ei saa vaaturit kokku jooksutada.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Kui hele ala on heledam, kui teie ekraan suudab näidata, ütleb ImageViewer teile, kuidas ta sellega toime tuli, selle asemel et vaikselt teie eest otsustada. Iga järku kontrollitakse selle põhjal, mida ekraan tegelikult saab, nii et näete täpselt seda, mida fail ütleb.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Pildi kopeerimine…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Pilti ei saa kopeerida.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Pilt kopeeriti lõikelauale</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Failitee kopeeriti lõikelauale</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Kas teisaldada „%1“ prügikasti?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Kas teisaldada „%1“ prügikasti?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Tühista</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Ära küsi uuesti</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Faili „%1“ ei saa prügikasti teisaldada.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Faili „%1“ ei saa prügikasti teisaldada.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>„%1“ teisaldati prügikasti</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>„%1“ teisaldati prügikasti</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Kas kustutada „%1“ jäädavalt?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Faili ei teisaldata prügikasti ja seda ei saa taastada.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Kustuta</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Faili „%1“ ei saa kustutada.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>„%1“ kustutati</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1“ ei ole enam prügikastis.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Faili „%1“ ei saa taastada: selle nimega fail on olemas.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Faili „%1“ ei saa taastada.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>„%1“ taastati</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Nimeta ümber</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Uus nimi</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Uus nimi:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Faili „%1“ ei saa ümber nimetada.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Ümber nimetatud: „%1“</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Litsents: Apache License, versioon 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Kolmandate osapoolte komponentide litsentsid asuvad rakendusega paigaldatud kaustas &lt;i&gt;third-party&lt;/i&gt;.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animatsioon peatatud</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animatsioon mängib</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Slaidiseanss: uus pilt iga %1 s järel</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Slaidiseanss on pausil</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopeeri</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Luubi suum: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Luubi raadius: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Kopeeritud: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B-võrdlus</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Näita võrdlust</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Eraldaja</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B vaheldumisi</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Kõrvuti</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Erinevus</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Laadi pilt A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Laadi pilt B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Vaheta A ja B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Laadi pilt B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Laadi pilt A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>selle nimega pilti pole</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Klõpsa hiirega, et vahetada piltide A ja B vahel.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Klõpsa hiirega või vajuta %1, et vahetada piltide A ja B vahel.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Ära enam näita</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Hoiatuse värviulatus</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>mõõtmata</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Üle selle ekraani tippheleduse</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Väljaspool värviulatust</translation>
    </message>
</context>
</TS>
