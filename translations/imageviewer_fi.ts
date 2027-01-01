<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="fi" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>virheellinen ICC-profiili</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>ICC-väriavaruutta ei tueta RGBA-datalle</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>värimuunnosta ei voi muodostaa ICC-profiilista</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Tiedosto</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (leikattu sRGB:hen)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (liukuluku)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2-bittinen)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminanssi</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Pikseli</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Valitse väri napsauttamalla kuvaa.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>kuva on liian suuri käytettävissä olevalle muistille (tarvitaan %1 Gt, raja %2 Gt)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(ei kuvausta)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineaarinen, värikoordinaatit tiedostosta</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineaarinen BT.709 (oletettu: tiedoston värikoordinaatit ovat virheelliset)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (dekooderin määrittämä)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, muunnettu ilman värinhallintaa</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineaarinen BT.709 (oletettu)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (oletettu)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>tiedosto on liian suuri luettavaksi (%1 Gt; enintään %2 Gt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>vioittunut, katkennut tai tukematon tiedosto</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>virheelliset mitat (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (tiedoston metatiedot, Qt:n kautta)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>vioittunut, katkennut tai tukematon %1-tiedosto</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>mukautetut päävärit</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Purku ei onnistu &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (oletettu: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Muisti ei riitä kuvan purkamiseen.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Purkuvirhe: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC-kuvat vaativat Microsoftin laajennukset ”HEIF Image Extensions” ja ”HEVC Video Extensions” Microsoft Storesta.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC-kuvat vaativat HEVC-dekooderin, jota ImageViewer ei sisällä tässä järjestelmässä (patentit); muunna ne ensin toiseen muotoon.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekooderi kesti yli %1 s ja pysäytettiin</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Tiedostonimi</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Mitat</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Tiedoston koko</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Väriavaruus</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Muokkauspäivämäärä</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Sijainti kansiossa</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Näyttöulostulo</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Valitse sovellus</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Sovellukset (*.app)</translation>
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
        <translation>EDR · kirkkausvara %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Lineaarinen sRGB, ColorSyncin hallitsema · ei HDR-kirkkausvaraa</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR-valkoinen %1 cd/m² · huippu %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR-valkoinen %1 cd/m² · huippu %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Grafiikkasuorittimen (GPU, QRhi) alustus epäonnistui.</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>Grafiikkasuoritin ei tue RGBA16F-tekstuureja.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>GPU-resurssien luonti epäonnistui.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Swapchainin luonti epäonnistui.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt:n oletusarvot, ei mitattu)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Asetukset</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Järjestelmän oletus</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Kieli:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Muut kielet kuin englanti ovat konekäännöksiä, jotka odottavat äidinkielisten puhujien tarkistusta.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Vahvista ennen kuvan siirtämistä roskakoriin</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Avaa viimeisin kuva uudelleen käynnistyksen yhteydessä</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Käynnistys</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Yleiset</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Musta</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Tummanharmaa</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Harmaa</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Vaaleanharmaa</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Valkoinen</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Piilota käyttöliittymän elementit automaattisesti, kun on kulunut:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Värit</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminanssi</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Ei mitään</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Työkalurivi</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Hae:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Mukautettu…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Tausta:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Kieli ja teksti</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Pieni</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Keskikokoinen</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Suuri</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Fonttikoko:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Näytä tervetulonäyttö käynnistettäessä</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Sovelluksen käyttöliittymä</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Muista ikkunan koko ja sijainti</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Sama kuin tietopalkki</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Värit</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Sovita ikkunaan</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Sovita leveyteen</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Sovita korkeuteen</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Täytä ikkuna</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Todellinen koko (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Uuden kuvan zoomaus:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Suurenna ikkunaa pienemmät kuvat</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Säilytä koko</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Sovita ensimmäiseen kuvaan</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Sovita jokaiseen kuvaan</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Ikkunan koko:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % näytöstä</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Enintään:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Tiedostonimi</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nimi, sijainti ja mitat</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nimi, sijainti, mitat, tiedostokoko ja zoomaus</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Tekstin ja kuvakkeiden peittävyys:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Piilota hiiren osoitin automaattisesti, kun se on paikallaan</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Ikkuna</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Tietopaneeli</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogrammi:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Aika kuvaa kohden:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Näytä työkalurivi</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Näytä nimet painikkeiden alla</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Piilota työkalurivi automaattisesti</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Painikkeet</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Lisää erotin</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Poista erotin</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Oletuspainikkeet</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Asetukset ja Lopeta ovat aina viimeisinä, omana ryhmänään.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Erotin (aina)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Erotin</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Pieni</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Keskikokoinen</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Suuri</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Pikkukuvien koko:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubiini</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Ei mitään</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Puolikkaat</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Kolmannekset</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Neljännekset</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Viidennekset</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Kuudennekset</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Kahdeksannekset</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16 osaa</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32 osaa</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Pieni</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Keskikokoinen</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Suuri</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Koko:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smaragdi</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safiiri</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Kulta</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Timantti</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Korostusväri:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Korostusväri</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Suurennuslasin zoomaus:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Suurennuslasin säde:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Säädä suurennuslasin zoomausta hiiren rullalla ja sen sädettä %1 + hiiren rullalla.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Peittokerrokset</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Paneelit, tietopalkki, galleria, työkalurivit ja sivupainikkeet</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Kaikelle, mikä piilotetaan automaattisesti: työkalurivit, tietopalkki, galleria, paneeli ja hiiren osoitin.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Tietopalkki</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Näytä palkki:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Otsikkopalkki</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Otsikkopalkin teksti:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Piilota tietopaneeli automaattisesti</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Näytä A/B-vuorottelun alkaessa, miten A:n ja B:n välillä vaihdetaan</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Seuraa järjestelmää</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Vaalea teema</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tumma teema</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Teema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Kaikki tuetut muodot</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Vain RAW-tiedostot</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Vain muut kuin RAW-tiedostot</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Vain JPEG-tiedostot</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Vain PNG-tiedostot</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Vain GIF-tiedostot</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Vain SVG-tiedostot</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Määritä tiedostopäätteet</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Kuvien suodatus:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Piilota diaesityksen työkalurivi automaattisesti</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Ylöspäin</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Keskitetty</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Sijainti:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Näytä kuvan tiedot työkaluvihjeessä</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Piilota galleria automaattisesti</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Näyttö</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Laaduntarkistukset</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Muuttuneiden pikselien väri:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Muuttuneiden pikselien väri</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vasemmalla</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Oikealla</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Aaltomuodon ja selitteen sijainti:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Tietoja</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Hae tiedostopäätteitä, muotoja ja dekoodereita</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Hae</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galleria (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Suurenna osoittimen alla oleva pikkukuva</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Suurennus:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Tiedostopääte</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Muoto</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Dekooderi</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Kuvamuodot</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Näytä tietopaneeli (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Aina</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Kun osoitin on ylhäällä</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Kentät</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Siirrä ylös</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Siirrä alas</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Kentät:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Taustan peittävyys:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Tiedot</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Viimeisen kuvan jälkeen jatka ensimmäisestä</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Napsauta ikkunan vasenta tai oikeaa reunaa siirtyäksesi edelliseen tai seuraavaan kuvaan</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Kuvat</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Kunkin reunan leveys:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nimi</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Piilota tietopalkki automaattisesti</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Muokkauspäivämäärä</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Koko</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Laskeva</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Kuvien lajitteluperuste:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Lataa seuraava ja edellinen kuva etukäteen</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Selaus</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Aloita diaesitys koko näytössä</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Näytä galleria</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automaattinen (HDR, kun näyttö tukee sitä)</translation>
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
        <translation>Näyttöulostulo:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Väri &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Komento</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Pikanäppäimet</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Pikanäppäin:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Vaihtoehtoinen:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Tämän komennon oletukset</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Kaikkien komentojen oletukset</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Tuettuja kuvamuotoja yhteensä: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Dekooderin versio</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Peruuta</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Käytä</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Palauta oletukset</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Näytä tietopalkki ylhäällä (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Diaesitys (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Työkalurivi (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Ruudukon viivat (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Näytä shakkiruudukko läpinäkyvien alueiden takana (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Sävykartoita näyttöä ylittävät HDR-kuvat, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Näytä HDR-versio valokuvista, joissa on gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Korosta pikselit, joita leikkaus tai sävykartoitus on muuttanut (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Värialueen varoituksen vertailukohta (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Näytä aaltomuoto (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Näytä värialueen varoitus (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Säilytä zoomaus seuraavissa kuvissa (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Otettu komennoilta: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Taustaväri</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Kuvaa pienennetään sopimaan GPU:lle (enintään %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>Grafiikkasuoritin ei hyväksynyt kuvaa.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Diaesitys pysäytetty</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Tiedostoa ei löytynyt: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Kansiossa ei ole Asetuksissa valittujen muotojen kuvia.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Kansiossa ei ole tuettuja kuvia.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Kansiossa ei ole enää kuvia.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Tiedosto</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Kansio</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Koko</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Muokattu</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Sijainti</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>pienennetty kokoon %1 × %2 GPU:ta varten</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Mitat</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bittinen</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>liukuluku</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Muoto</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>ruutu %1/%2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>ruutu %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>tauolla</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animaatio</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Suunta</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>ei käytössä (vioittuneet metatiedot)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>ei käytössä (sen kuva puuttuu tai on vioittunut)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ei käytössä (tukematon laji)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ei käytössä (muisti ei riitä)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>enintään %1 aukkoa</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>käytössä %1 % tällä näytöllä</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>pois käytöstä</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Värit</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminanssi</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Ei mitään</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogrammi</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, otettu huomioon</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Väri</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Huippu</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR-valkoinen (≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Purkuaika</translation>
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
        <translation>Kamera</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Objektiivi</translation>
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
        <translation>Valotus</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Kuvausaika</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>kierretty %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>peilattu</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>valotus %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>muuttuneet pikselit korostettu</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Näkymä</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Ulostulo</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390-sävykartoitus (%1 → %2 cd/m²), muuttumaton arvoon %3 cd/m² asti</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>leikattu yli %1 cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Kirkkaat alueet</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>leikattu yli %1 cd/m² (värit ulostulon värialueen ulkopuolella)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>leikattu yli %1 cd/m² (sävykartoitus pois käytöstä)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Anna nimi.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Tämä nimi ei ole sallittu.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Nimi ei voi sisältää merkkejä ”/” tai ”\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Nimi on liian pitkä.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows ei salli tätä nimeä.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Tämän niminen tiedosto on jo olemassa.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Avaa…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Näytä Resurssienhallinnassa</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Siirrä roskakoriin…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Siirrä roskakoriin</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Kumoa siirto roskakoriin</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Näytä Finderissa</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Siirrä roskakoriin…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Siirrä roskakoriin</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Kumoa siirto roskakoriin</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Näytä tiedostonhallinnassa</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Muu sovellus…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Nimeä uudelleen…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Poista pysyvästi…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopioi kuva</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopioi tiedostopolku</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Asetukset…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Lopeta</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Edellinen kuva</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Seuraava kuva</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Ensimmäinen kuva</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Viimeinen kuva</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Lähennä</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Loitonna</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Sovita ikkunaan</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Sovita leveyteen</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Sovita korkeuteen</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Täytä ikkuna</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Lukitse zoomaus</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Todellinen koko (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Koko näyttö</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Pienennä</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Täytä</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Keskitä</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Tietopaneeli</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Tietopalkki</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Ruudukon viivat</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Näytä ruudukon viivat</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Enemmän ruudukon viivoja</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Vähemmän ruudukon viivoja</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Shakkiruudukkotausta</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galleria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Työkalurivi</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Kierrä oikealle</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Kierrä vasemmalle</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Peilaa vaakasuunnassa</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Peilaa pystysuunnassa</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Värinvalitsin</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Suurennuslasi</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Lisää valotusta (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Vähennä valotusta (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Nollaa valotus</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Sävykartoitus (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Korosta muuttuneet pikselit</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Väärävärit</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Värialueen varoitus</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Aaltomuoto</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Tauko</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Edellinen ruutu</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Seuraava ruutu</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Diaesitys</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Tietoja ohjelmasta ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Tietoja Qt:stä</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Avaa viimeisimmät</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Tyhjennä luettelo</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Avaa sovelluksella</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Pysäytä</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Toista</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Lisää</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Sovellusta ”%1” ei voi käynnistää.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Sovelluksia ei löytynyt</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Kuva</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Väri &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Arkisto</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Muokkaa</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Näytä</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Ikkuna</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Ohjeet</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Kumoa</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Siirry</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Ohje</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Kuvat (%1);;Kaikki tiedostot (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Avaa kuva</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Ruudukon viivat: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoomaus lukittu: seuraavat kuvat säilyttävät sen</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoomauksen lukitus poistettu</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versio %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Tarkista päivitykset</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Kuvankatseluohjelma, johon voit luottaa. Näe jokainen kuva täsmälleen sellaisena kuin sen tiedosto sen määrittää, pikseli pikseliltä ja bitti bitiltä, SDR- ja HDR-muodossa, Windowsissa, macOSissa ja Linuxissa.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Se avaa kaiken arkisista JPEG-kuvista JPEG XL-, AVIF-, TIFF-, OpenEXR-, DPX- ja kameran RAW-tiedostoihin, toistaa animaatiot niiden omassa tahdissa, ja harvinaisimmatkin muodot käsitellään turvallisesti eristettyinä, joten vahingoittunut tiedosto ei voi kaataa ohjelmaa.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Kun kuvan kirkas kohta on kirkkaampi kuin näyttösi pystyy näyttämään, ImageViewer kertoo, miten se käsitteli sen, sen sijaan että päättäisi hiljaa puolestasi. Jokainen koontiversio tarkistetaan sitä vastaan, mitä näyttö todella vastaanottaa, joten näet täsmälleen sen, mitä tiedosto sanoo.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopioidaan kuvaa…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Kuvaa ei voi kopioida.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Kuva kopioitu leikepöydälle</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Tiedostopolku kopioitu leikepöydälle</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Siirretäänkö ”%1” roskakoriin?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Siirretäänkö ”%1” roskakoriin?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Peruuta</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Älä kysy uudelleen</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Tiedostoa ”%1” ei voi siirtää roskakoriin.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Tiedostoa ”%1” ei voi siirtää roskakoriin.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>”%1” siirretty roskakoriin</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>”%1” siirretty roskakoriin</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Poistetaanko ”%1” pysyvästi?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Tiedostoa ei siirretä roskakoriin, eikä sitä voi palauttaa.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Poista</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Tiedostoa ”%1” ei voi poistaa.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>”%1” poistettu</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>”%1” ei ole enää roskakorissa.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Tiedostoa ”%1” ei voi palauttaa: samanniminen tiedosto on jo olemassa.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Tiedostoa ”%1” ei voi palauttaa.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>”%1” palautettu</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Nimeä uudelleen</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Uusi nimi</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Uusi nimi:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Tiedostoa ”%1” ei voi nimetä uudelleen.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Nimetty uudelleen: ”%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Lisenssi: Apache License, versio 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Kolmannen osapuolen komponenttien lisenssit ovat sovelluksen mukana asennetussa &lt;i&gt;third-party&lt;/i&gt;-kansiossa.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animaatio tauolla</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animaatio toistuu</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Diaesitys: uusi kuva %1 s välein</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Diaesitys keskeytetty</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopioi</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Suurennuslasin zoomaus: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Suurennuslasin säde: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Kopioitu: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B-vertailu</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Näytä vertailu</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Jakaja</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B-vuorottelu</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Rinnakkain</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Ero</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Lataa kuva A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Lataa kuva B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Vaihda A ja B keskenään</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Lataa kuva B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Lataa kuva A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>ei tämännimistä kuvaa</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Napsauta hiirellä vaihtaaksesi kuvien A ja B välillä.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Napsauta hiirellä tai paina %1 vaihtaaksesi kuvien A ja B välillä.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Älä näytä uudelleen</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Varoituksen värialue</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>ei mitattu</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Yli tämän näytön huippukirkkauden</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Värialueen ulkopuolella</translation>
    </message>
</context>
</TS>
