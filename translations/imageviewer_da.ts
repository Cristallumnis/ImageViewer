<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="da" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>ugyldig ICC-profil</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>ICC-farverummet understøttes ikke for RGBA-data</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>kan ikke opbygge en farvetransformation ud fra ICC-profilen</translation>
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
        <translation>%1 (beskåret til sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (flydende komma)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2-bit)</translation>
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
        <translation>Klik på billedet for at vælge en farve.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>billedet er for stort til den tilgængelige hukommelse (kræver %1 GB, grænse %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(ingen beskrivelse)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineær, kromaticiteter fra filen</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineær BT.709 (antaget: filens kromaticiteter er ugyldige)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (tildelt af dekoderen)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, konverteret uden farvestyring</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineær BT.709 (antaget)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (antaget)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>filen er for stor til at blive læst (%1 GB; højst %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>beskadiget, afkortet eller ikke-understøttet fil</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>ugyldige dimensioner (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (filmetadata, via Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>beskadiget, afkortet eller ikke-understøttet %1-fil</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>brugerdefinerede primærfarver</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Kan ikke afkode &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (antaget: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Der er ikke nok hukommelse til at afkode billedet.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Afkodningsfejl: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC-billeder kræver Microsofts »HEIF Image Extensions« og »HEVC Video Extensions« fra Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC-billeder kræver en HEVC-dekoder, som ImageViewer ikke indeholder på dette system (patenter); konvertér dem først til et andet format.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekoderen brugte mere end %1 s og blev stoppet</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Filnavn</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioner</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Filstørrelse</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Farverum</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Ændringsdato</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Placering i mappen</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Skærmoutput</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Vælg et program</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Programmer (*.app)</translation>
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
        <translation>Lineær sRGB styret af ColorSync · ingen HDR-headroom</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR-hvid %1 nit · spidsværdi %2 nit</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR-hvid %1 nit · spidsværdi %2 nit</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Kan ikke initialisere GPU&apos;en (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU&apos;en understøtter ikke RGBA16F-teksturer.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Kan ikke oprette GPU-ressourcer.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Kan ikke oprette swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt-standardværdier, ikke målt)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Indstillinger</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Systemstandard</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Sprog:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Andre sprog end engelsk er maskinoversættelser, der afventer gennemgang af modersmålstalende.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Bekræft, før et billede flyttes til papirkurven</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Åbn det sidste billede igen ved start</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Start</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Generelt</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Sort</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Mørkegrå</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Grå</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Lysegrå</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Hvid</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Skjul brugerfladeelementer automatisk efter:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Farver</translation>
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
        <translation>Ingen</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Værktøjslinje</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Søg:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Brugerdefineret…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Baggrund:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Sprog og tekst</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Lille</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Mellem</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Stor</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Skriftstørrelse:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Vis velkomstskærmen ved start</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Programmets brugerflade</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Husk vinduets størrelse og placering</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Det samme som informationslinjen</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Farver</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Tilpas til vinduet</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Tilpas til bredden</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Tilpas til højden</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Udfyld vinduet</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Faktisk størrelse (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom for nyt billede:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Forstør billeder, der er mindre end vinduet</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Behold størrelsen</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Tilpas til det første billede</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Tilpas til hvert billede</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Vinduets størrelse:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % af skærmen</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Højst:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Filnavnet</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Navn, placering og dimensioner</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Navn, placering, dimensioner, filstørrelse og zoom</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Uigennemsigtighed for tekst og ikoner:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Skjul musemarkøren automatisk, mens den står stille</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Vindue</translation>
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
        <translation>Tid pr. billede:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Vis værktøjslinjen</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Vis navnene under knapperne</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Skjul værktøjslinjen automatisk</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Knapper</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Tilføj separator</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Fjern separator</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Standardknapper</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Indstillinger og Afslut kommer altid sidst i deres egen gruppe.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Separator (altid)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Separator</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Lille</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Mellem</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Stor</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Miniaturestørrelse:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Ingen</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Halvdele</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Tredjedele</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Fjerdedele</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Femtedele</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Sjettedele</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Ottendedele</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Sekstendedele</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Toogtredivtedele</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Lille</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Mellem</translation>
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
        <translation>Størrelse:</translation>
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
        <translation>Fremhævningsfarve:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Fremhævningsfarve</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Lupens zoom:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Lupens radius:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Styr lupens zoom med musehjulet og dens radius med %1 + musehjulet.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Overlaylag</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panelerne, informationslinjen, galleriet, værktøjslinjerne og sideknapperne</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>For alt, der er sat til at skjules automatisk: værktøjslinjerne, informationslinjen, galleriet, panelet og musemarkøren.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Informationslinje</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Vis linjen:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Titellinje</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Titellinjens tekst:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Skjul informationspanelet automatisk</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Vis, hvordan der skiftes mellem A og B, når Skift A/B starter</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Følg systemet</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Lyst tema</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Mørkt tema</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Alle understøttede formater</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Kun RAW-filer</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Kun ikke-RAW-filer</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Kun JPEG-filer</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Kun PNG-filer</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Kun GIF-filer</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Kun SVG-filer</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Angiv filtyper</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrér billeder:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Skjul diasshowets værktøjslinje automatisk</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Opad</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Centreret</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Placering:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Vis billedets oplysninger i værktøjstip</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Skjul galleriet automatisk</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Skærm</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kvalitetskontrol</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Farve på de ændrede pixels:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Farve på de ændrede pixels</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Venstre</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Højre</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Placering af bølgeformen og forklaringen:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Om</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Søg i filtyper, formater og dekodere</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Søg</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galleri (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Forstør miniaturen under markøren</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Forstørrelse:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Filtype</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Format</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Dekoder</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Billedformater</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Vis informationspanelet (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Altid</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Når markøren er øverst</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Felter</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Flyt op</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Flyt ned</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Felter:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Baggrundens opacitet:</translation>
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
        <translation>Fortsæt med det første billede efter det sidste</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Klik på venstre eller højre side af vinduet for forrige eller næste billede</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Billeder</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Bredde på hver side:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Navn</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Skjul informationslinjen automatisk</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Ændringsdato</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Størrelse</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Faldende</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Sortér billeder efter:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Indlæs næste og forrige billede på forhånd</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigation</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Start diasshowet i fuldskærm</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Vis galleriet</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automatisk (HDR, når skærmen understøtter det)</translation>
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
        <translation>Skærmoutput:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Farve &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Kommando</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Genvejstaster</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Genvej:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativ:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Standard for denne kommando</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Standarder for alle kommandoer</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Understøttede billedformater i alt: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Dekoderversion</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Annuller</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Anvend</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Gendan standarder</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Vis informationslinjen øverst (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Diasshow (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Værktøjslinje (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Gitterlinjer (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Vis et skakternet mønster bag gennemsigtige områder (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Anvend tonemapping på HDR-billeder, der overstiger skærmens evner, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Vis HDR-versionen af fotos med et gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Fremhæv pixels ændret af klipning eller tonemapping (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Advarslen om farveomfang sammenligner med (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Vis bølgeformen (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Vis advarslen om farveomfang (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Behold zoom for de næste billeder (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Taget fra: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Baggrundsfarve</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Reducerer billedet, så det passer til GPU&apos;en (højst %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU&apos;en accepterede ikke billedet.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Diasshow stoppet</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Filen blev ikke fundet: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Mappen indeholder ingen billeder i de formater, der er valgt i Indstillinger.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Mappen indeholder ingen understøttede billeder.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Der er ikke flere billeder i denne mappe.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fil</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Mappe</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Størrelse</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Ændret</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Placering</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>reduceret til %1 × %2 til GPU&apos;en</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioner</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bit</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>flydende komma</translation>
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
        <translation>ramme %1 af %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>ramme %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>sat på pause</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animation</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientering</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>ikke brugt (beskadigede metadata)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>ikke brugt (dets billede mangler eller er beskadiget)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ikke brugt (ikke-understøttet type)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>ikke brugt (ikke nok hukommelse)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>op til %1 stop</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>%1 % anvendt på denne skærm</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>slået fra</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Farver</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminans</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Ingen</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, anvendt</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Farve</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Spidsværdi</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR-hvid (≈%2 nit)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Afkodet på</translation>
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
        <translation>Eksponering</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Optaget</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>roteret %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>spejlvendt</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>eksponering %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>ændrede pixels fremhævet</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Visning</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Output</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390-tonemapping fra %1 til %2 nit, uændret op til %3 nit</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippet over %1 nit</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Højlys</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippet over %1 nit (farver uden for outputtets farveomfang)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>klippet over %1 nit (tonemapping slået fra)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Angiv et navn.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Dette navn er ikke tilladt.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Et navn må ikke indeholde »/« eller »\«.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Navnet er for langt.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows tillader ikke dette navn.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Der findes allerede en fil med dette navn.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Åbn…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Vis i Stifinder</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Flyt til Papirkurven…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Flyt til Papirkurven</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Fortryd flytning til Papirkurven</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Vis i Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Flyt til papirkurven…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Flyt til papirkurven</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Fortryd flytning til papirkurven</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Vis i filhåndtering</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Andet program…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Omdøb…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Slet permanent…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopiér billede</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopiér filsti</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Indstillinger…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Afslut</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Forrige billede</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Næste billede</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Første billede</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Sidste billede</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Zoom ind</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Zoom ud</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Tilpas til vindue</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Tilpas til bredde</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Tilpas til højde</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Udfyld vindue</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Lås zoom</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Faktisk størrelse (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Fuldskærm</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimer</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Udfyld</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Centrer</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Informationspanel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Informationslinje</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Gitterlinjer</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Vis gitterlinjer</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Flere gitterlinjer</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Færre gitterlinjer</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Skakternet baggrund</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galleri</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Værktøjslinje</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Roter til højre</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Roter til venstre</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Spejlvend vandret</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Spejlvend lodret</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Farvevælger</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lup</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Øg eksponering (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Reducér eksponering (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Nulstil eksponering</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Tonemapping (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR-gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Fremhæv ændrede pixels</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Falske farver</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Advarsel om farveomfang</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Bølgeform</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pause</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Forrige ramme</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Næste ramme</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Diasshow</translation>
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
        <translation>Åbn seneste</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Ryd liste</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Åbn med</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Stop</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Afspil</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Mere</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Kan ikke starte »%1«.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Ingen programmer fundet</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Billede</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Farve &amp;&amp; HDR</translation>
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
        <translation>Rediger</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Vis</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Vindue</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Hjælp</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Fortryd</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Gå til</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Hjælp</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Billeder (%1);;Alle filer (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Åbn billede</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Gitterlinjer: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoom låst: de næste billeder beholder den</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoom låst op</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Version %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Søg efter opdateringer</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>En billedfremviser, du kan stole på. Se hvert billede præcis, som filen definerer det, pixel for pixel og bit for bit, i SDR og HDR, på Windows, macOS og Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Den åbner alt fra almindelige JPEG&apos;er til JPEG XL, AVIF, TIFF, OpenEXR, DPX og kamera-RAW, afspiller animationer i deres eget tempo, og selv de sjældneste formater håndteres sikkert og isoleret, så en beskadiget fil ikke kan vælte fremviseren.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Når et højlys er lysere, end din skærm kan vise, fortæller ImageViewer dig, hvordan det blev håndteret, i stedet for i al stilhed at bestemme for dig. Hver version kontrolleres mod det, skærmen faktisk modtager, så det, du ser, er præcis det, filen siger.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopierer billedet…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Kan ikke kopiere billedet.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Billedet er kopieret til udklipsholderen</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Filstien er kopieret til udklipsholderen</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Vil du flytte »%1« til Papirkurven?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Vil du flytte »%1« til papirkurven?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Annuller</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Spørg ikke igen</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Kan ikke flytte »%1« til Papirkurven.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Kan ikke flytte »%1« til papirkurven.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>»%1« er flyttet til Papirkurven</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>»%1« er flyttet til papirkurven</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Vil du slette »%1« permanent?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Filen flyttes ikke til papirkurven og kan ikke gendannes.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Slet</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Kan ikke slette »%1«.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>»%1« er slettet</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>»%1« er ikke længere i papirkurven.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Kan ikke gendanne »%1«: der findes allerede en fil med det navn.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Kan ikke gendanne »%1«.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>»%1« er gendannet</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Omdøb</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nyt navn</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nyt navn:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Kan ikke omdøbe »%1«.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Omdøbt til »%1«</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licenseret under Apache License, version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licenserne for tredjepartskomponenterne findes i mappen &lt;i&gt;third-party&lt;/i&gt;, som installeres sammen med programmet.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animation sat på pause</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animation afspilles</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Diasshow: et nyt billede hvert %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Diasshow sat på pause</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopiér</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Lupens zoom: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Lupens radius: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Kopieret: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B-sammenligning</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Vis sammenligning</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Skillelinje</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Skift A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Side om side</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Forskel</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Indlæs billede A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Indlæs billede B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Byt om på A og B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Indlæs billede B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Indlæs billede A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>intet billede med dette navn</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Klik med musen for at skifte mellem billederne A og B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Klik med musen eller tryk på %1 for at skifte mellem billederne A og B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Vis ikke igen</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Advarslens farveomfang</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>ikke målt</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Over denne skærms spidsværdi</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Uden for farveomfanget</translation>
    </message>
</context>
</TS>
