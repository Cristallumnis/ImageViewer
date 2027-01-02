<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sv" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>ogiltig ICC-profil</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>ICC-färgrymden stöds inte för RGBA-data</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>det går inte att skapa en färgtransformation från ICC-profilen</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Fil</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (beskuret till sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (flyttal)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bitar)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminans</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Pixel</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Klicka i bilden för att plocka en färg.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>bilden är för stor för det tillgängliga minnet (kräver %1 GB, gräns %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(ingen beskrivning)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>linjär, kromaticiteter från filen</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>linjär BT.709 (antagen: filens kromaticiteter är ogiltiga)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (tilldelad av avkodaren)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, konverterad utan färghantering</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>linjär BT.709 (antagen)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (antagen)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>filen är för stor för att läsas (%1 GB; högst %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>skadad, avkortad eller ej stödd fil</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>ogiltiga dimensioner (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (filmetadata, via Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>skadad, avkortad eller ej stödd %1-fil</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>anpassade primärfärger</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Det går inte att avkoda &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (antagen: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Det finns inte tillräckligt med minne för att avkoda bilden.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Avkodningsfel: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC-bilder kräver Microsofts ”HEIF Image Extensions” och ”HEVC Video Extensions” från Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC-bilder kräver en HEVC-avkodare, som ImageViewer inte innehåller på det här systemet (patent); konvertera dem först till ett annat format.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>avkodaren tog längre tid än %1 s och stoppades</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Filnamn</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioner</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Filstorlek</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Färgrymd</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Ändringsdatum</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Position i mappen</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Skärmutdata</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Välj ett program</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Program (*.app)</translation>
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
        <translation>EDR · headroom %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Linjär sRGB hanterad av ColorSync · ingen HDR-headroom</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR-vitt %1 nit · toppvärde %2 nit</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR-vitt %1 nit · toppvärde %2 nit</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Det går inte att initiera GPU:n (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU:n stöder inte RGBA16F-texturer.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Det går inte att skapa GPU-resurser.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Det går inte att skapa swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt-standardvärden, inte uppmätta)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Inställningar</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Systemstandard</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Språk:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Andra språk än engelska är maskinöversättningar som väntar på granskning av personer med språket som modersmål.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Bekräfta innan en bild flyttas till papperskorgen</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Öppna den senaste bilden igen vid start</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Start</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Allmänt</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Svart</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Mörkgrå</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Grå</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Ljusgrå</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Vit</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Dölj gränssnittselement automatiskt efter:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Färger</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminans</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Inget</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Verktygsfält</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Sök:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Anpassad…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Bakgrund:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Språk och text</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Liten</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Medel</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Stor</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Teckenstorlek:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Visa välkomstskärmen vid start</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Programmets gränssnitt</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Kom ihåg fönstrets storlek och position</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Samma som informationsfältet</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Färger</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Anpassa till fönstret</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Anpassa till bredden</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Anpassa till höjden</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Fyll fönstret</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Verklig storlek (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom för en ny bild:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Förstora bilder som är mindre än fönstret</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Behåll storleken</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Anpassa till den första bilden</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Anpassa till varje bild</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Fönsterstorlek:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % av skärmen</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Högst:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Filnamnet</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Namn, position och dimensioner</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Namn, position, dimensioner, filstorlek och zoom</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Opacitet för text och ikoner:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Dölj muspekaren automatiskt medan den står still</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Fönster</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Informationspanel</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Tid per bild:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Visa verktygsfältet</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Visa namnen under knapparna</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Dölj verktygsfältet automatiskt</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Knappar</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Lägg till avgränsare</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Ta bort avgränsare</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Standardknappar</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Inställningar och Avsluta kommer alltid sist, i en egen grupp.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Avgränsare (alltid)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Avgränsare</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Små</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Medelstora</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Stora</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Miniatyrstorlek:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Inga</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Halvor</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Tredjedelar</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Fjärdedelar</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Femtedelar</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Sjättedelar</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Åttondelar</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Sextondelar</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Trettiotvåondelar</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Liten</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Medel</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Stor</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Storlek:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smaragd</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Guld</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamant</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Markeringsfärg:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Markeringsfärg</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Förstoringsglasets zoom:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Förstoringsglasets radie:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Styr förstoringsglasets zoom med mushjulet och dess radie med %1 + mushjulet.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Överlagringslager</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panelerna, informationsfältet, galleriet, verktygsfälten och sidoknapparna</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>För allt som döljs automatiskt: verktygsfälten, informationsfältet, galleriet, panelen och muspekaren.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Informationsfält</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Visa fältet:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Namnlist</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Text i namnlisten:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Dölj informationspanelen automatiskt</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Visa hur du växlar mellan A och B när Växla A/B startar</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Följ systemet</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Ljust tema</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Mörkt tema</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Alla format som stöds</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Endast RAW-filer</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Endast icke-RAW-filer</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Endast JPEG-filer</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Endast PNG-filer</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Endast GIF-filer</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Endast SVG-filer</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Ange filändelser</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrera bilder:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Dölj bildspelets verktygsfält automatiskt</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Uppåt</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Centrerad</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Placering:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Visa bildens information i knappbeskrivning</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Dölj galleriet automatiskt</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Skärm</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kvalitetskontroller</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Färg på de ändrade pixlarna:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Färg på de ändrade pixlarna</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vänster</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Höger</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Placering av vågformen och förklaringen:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Om</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Sök filändelser, format och avkodare</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Sök</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galleri (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Förstora miniatyren under pekaren</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Förstoring:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Filändelse</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Format</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Avkodare</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Bildformat</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Visa informationspanelen (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Alltid</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>När pekaren är högst upp</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Fält</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Flytta upp</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Flytta ned</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Fält:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Bakgrundens opacitet:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Information</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Fortsätt med den första bilden efter den sista</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Klicka på vänster eller höger sida av fönstret för föregående eller nästa bild</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Bilder</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Bredd på varje sida:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Namn</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Dölj informationsfältet automatiskt</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Ändringsdatum</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Storlek</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Fallande</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Sortera bilder efter:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Läs in nästa och föregående bild i förväg</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigering</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Starta bildspelet i helskärm</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Visa galleriet</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automatiskt (HDR när skärmen stöder det)</translation>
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
        <translation>Skärmutdata:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Färg &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Kommando</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Kortkommandon</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Kortkommando:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativ:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Standardvärden för detta kommando</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Standardvärden för alla kommandon</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Antal bildformat som stöds: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Avkodarversion</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Avbryt</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Verkställ</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Återställ standardvärden</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Visa informationsfältet högst upp (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Bildspel (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Verktygsfält (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Rutnätslinjer (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Visa ett rutmönster bakom genomskinliga områden (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Använd tonmappning på HDR-bilder som överstiger skärmens förmåga, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Visa HDR-versionen av foton med en gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Markera pixlar som ändrats genom klippning eller tonmappning (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Färgomfångsvarningen jämför med (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Visa vågformen (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Visa färgomfångsvarningen (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Behåll zoomen för nästa bilder (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Hämtat från: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Bakgrundsfärg</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Minskar bilden så att den passar GPU:n (högst %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU:n godtog inte bilden.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Bildspelet stoppat</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Filen hittades inte: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Mappen innehåller inga bilder i de format som valts i Inställningar.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Mappen innehåller inga bilder som stöds.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Det finns inga fler bilder i den här mappen.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fil</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Mapp</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Storlek</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Ändrad</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Position</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>nedskalad till %1 × %2 för GPU:n</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioner</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 bitar</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>flyttal</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Format</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>bildruta %1 av %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>bildruta %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>pausad</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animering</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientering</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>används inte (skadade metadata)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>används inte (dess bild saknas eller är skadad)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>används inte (typen stöds inte)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>används inte (inte tillräckligt med minne)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>upp till %1 steg</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>tillämpad till %1 % på den här skärmen</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>avstängd</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Färger</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminans</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Inget</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, tillämpad</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Färg</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Toppvärde</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR-vitt (≈%2 nit)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Avkodad på</translation>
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
        <translation>Objektiv</translation>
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
        <translation>Exponering</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Fotograferad</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>roterad %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>speglad</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>exponering %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>ändrade pixlar markerade</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Vy</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Utdata</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390-tonmappning från %1 till %2 nit, oförändrad upp till %3 nit</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippt över %1 nit</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Högdagrar</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippt över %1 nit (färger utanför utdatas färgomfång)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippt över %1 nit (tonmappning av)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Ange ett namn.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Det här namnet är inte tillåtet.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Ett namn får inte innehålla ”/” eller ”\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Namnet är för långt.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows tillåter inte det här namnet.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Det finns redan en fil med det här namnet.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Öppna…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Visa i Utforskaren</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Flytta till Papperskorgen…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Flytta till Papperskorgen</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Ångra flytt till Papperskorgen</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Visa i Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Flytta till papperskorgen…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Flytta till papperskorgen</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Ångra flytt till papperskorgen</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Visa i filhanteraren</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Annat program…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Byt namn…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Ta bort permanent…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopiera bild</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopiera sökväg</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Inställningar…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Avsluta</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Föregående bild</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Nästa bild</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Första bilden</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Sista bilden</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Zooma in</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Zooma ut</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Anpassa till fönstret</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Anpassa till bredden</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Anpassa till höjden</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Fyll fönstret</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Lås zoomen</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Verklig storlek (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Helskärm</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimera</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Fyll</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Centrera</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Informationspanel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Informationsfält</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Rutnätslinjer</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Visa rutnätslinjer</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Fler rutnätslinjer</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Färre rutnätslinjer</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Rutmönstrad bakgrund</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galleri</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Verktygsfält</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Rotera åt höger</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Rotera åt vänster</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Spegelvänd horisontellt</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Spegelvänd vertikalt</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Färgväljare</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Förstoringsglas</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Öka exponeringen (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Minska exponeringen (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Återställ exponeringen</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Tonmappning (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR-gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Markera ändrade pixlar</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Falska färger</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Färgomfångsvarning</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Vågform</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Paus</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Föregående bildruta</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Nästa bildruta</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Bildspel</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Om ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Om Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Öppna senaste</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Töm listan</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Öppna med</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Stoppa</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Spela</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Mer</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Det går inte att starta ”%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Inga program hittades</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Bild</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Färg &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Arkiv</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Redigera</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Innehåll</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Fönster</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Hjälp</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Ångra</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Hoppa till</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Hjälp</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Bilder (%1);;Alla filer (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Öppna bild</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Rutnätslinjer: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoomen är låst: nästa bilder behåller den</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoomen är upplåst</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Version %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Sök efter uppdateringar</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>En bildvisare du kan lita på. Se varje bild exakt som filen definierar den, pixel för pixel och bit för bit, i SDR och HDR, på Windows, macOS och Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Den öppnar allt från vardagliga JPEG-bilder till JPEG XL, AVIF, TIFF, OpenEXR, DPX och kamera-RAW, spelar upp animationer i deras egen takt, och även de ovanligaste formaten hanteras säkert och isolerat, så att en skadad fil inte kan fälla bildvisaren.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>När en högdager är ljusare än vad din skärm kan visa berättar ImageViewer hur den hanterades i stället för att i tysthet bestämma åt dig. Varje version kontrolleras mot det som skärmen faktiskt tar emot, så att det du ser är exakt det som filen säger.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopierar bilden…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Det går inte att kopiera bilden.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Bilden har kopierats till Urklipp</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Filsökvägen har kopierats till Urklipp</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Vill du flytta ”%1” till Papperskorgen?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Vill du flytta ”%1” till papperskorgen?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Avbryt</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Fråga inte igen</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Det går inte att flytta ”%1” till Papperskorgen.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Det går inte att flytta ”%1” till papperskorgen.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>”%1” har flyttats till Papperskorgen</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>”%1” har flyttats till papperskorgen</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Vill du ta bort ”%1” permanent?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Filen hamnar inte i papperskorgen och kan inte återställas.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Ta bort</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Det går inte att ta bort ”%1”.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>”%1” har tagits bort</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>”%1” finns inte längre i papperskorgen.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Det går inte att återställa ”%1”: det finns redan en fil med det namnet.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Det går inte att återställa ”%1”.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>”%1” har återställts</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Byt namn</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nytt namn</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nytt namn:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Det går inte att byta namn på ”%1”.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Namnet ändrades till ”%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licensierad under Apache License, version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licenserna för tredjepartskomponenterna finns i mappen &lt;i&gt;third-party&lt;/i&gt; som installeras tillsammans med programmet.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animeringen pausad</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animeringen spelas</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Bildspel: en ny bild var %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Bildspelet pausat</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopiera</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Förstoringsglasets zoom: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Förstoringsglasets radie: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Kopierat: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B-jämförelse</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Visa jämförelse</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Delningslinje</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Växla A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Sida vid sida</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Skillnad</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Läs in bild A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Läs in bild B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Byt plats på A och B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Läs in bild B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Läs in bild A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>ingen bild med det här namnet</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Musklick för att växla mellan bilderna A och B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Musklick eller %1 för att växla mellan bilderna A och B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Visa inte igen</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Varningens färgomfång</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>inte uppmätt</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Över den här skärmens toppvärde</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Utanför färgomfånget</translation>
    </message>
</context>
</TS>
