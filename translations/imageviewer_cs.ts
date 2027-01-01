<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="cs" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>neplatný profil ICC</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>nepodporovaný barevný prostor ICC pro data RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>z profilu ICC nelze vytvořit barevnou transformaci</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Soubor</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (oříznuto do sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (s plovoucí čárkou)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bitů)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Jas</translation>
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
        <translation>Klepnutím na obrázek vyberte barvu.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>obrázek je příliš velký pro dostupnou paměť (potřebuje %1&#xa0;GB, limit %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(bez popisu)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineární, souřadnice chromatičnosti ze souboru</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineární BT.709 (předpokládáno: souřadnice chromatičnosti v souboru jsou neplatné)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (přiřazeno dekodérem)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, převedeno bez správy barev</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineární BT.709 (předpokládáno)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (předpokládáno)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>soubor je příliš velký ke čtení (%1&#xa0;GB; nejvýše %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>poškozený, zkrácený nebo nepodporovaný soubor</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>neplatné rozměry (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadata souboru, přes Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>poškozený, zkrácený nebo nepodporovaný soubor %1</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>vlastní primární barvy</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Nelze dekódovat &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (předpokládáno: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Není dost paměti pro dekódování obrázku.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Chyba dekódování: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Obrázky HEIC vyžadují rozšíření Microsoftu „HEIF Image Extensions“ a „HEVC Video Extensions“ z Microsoft Storu.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Obrázky HEIC vyžadují dekodér HEVC, který ImageViewer v tomto systému neobsahuje (patenty); nejprve je převeďte do jiného formátu.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekodér běžel déle než %1 s a byl zastaven</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Název souboru</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Rozměry</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Velikost souboru</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Barevný prostor</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Datum změny</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Pozice ve složce</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Výstup displeje</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Vybrat aplikaci</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplikace (*.app)</translation>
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
        <translation>EDR · rezerva jasu %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Lineární sRGB spravovaný systémem ColorSync · bez rezervy jasu HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · bílá SDR %1&#xa0;cd/m² · špička %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · bílá SDR %1&#xa0;cd/m² · špička %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Nelze inicializovat GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU nepodporuje textury RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Nelze vytvořit prostředky GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Nelze vytvořit swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(výchozí hodnoty Qt, neměřeno)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Nastavení</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Výchozí systémový</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Jazyk:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Jiné jazyky než angličtina jsou strojové překlady čekající na kontrolu rodilými mluvčími.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Před přesunutím obrázku do koše vyžadovat potvrzení</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Při spuštění znovu otevřít poslední obrázek</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Spuštění</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Obecné</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Černá</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Tmavě šedá</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Šedá</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Světle šedá</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Bílá</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Automaticky skrýt prvky rozhraní po:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Barvy</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Jas</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Žádný</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Panel nástrojů</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Hledat:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Vlastní…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Pozadí:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Jazyk a text</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Malá</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Střední</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Velká</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Velikost písma:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Při spuštění zobrazit uvítací obrazovku</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Rozhraní aplikace</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Pamatovat si velikost a polohu okna</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Stejné jako informační lišta</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Barvy</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Přizpůsobit oknu</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Přizpůsobit šířce</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Přizpůsobit výšce</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Vyplnit okno</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Skutečná velikost (100&#xa0;%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Přiblížení nového obrázku:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Zvětšit obrázky menší než okno</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Ponechat velikost</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Přizpůsobit prvnímu obrázku</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Přizpůsobit každému obrázku</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Velikost okna:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>&#xa0;% obrazovky</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Nejvýše:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Název souboru</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Název, pozice a rozměry</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Název, pozice, rozměry, velikost souboru a přiblížení</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Krytí textu a ikon:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Automaticky skrýt ukazatel myši, když se nehýbe</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Okno</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Informační panel</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Doba na obrázek:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Zobrazit panel nástrojů</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Zobrazit názvy pod tlačítky</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Automaticky skrýt panel nástrojů</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Tlačítka</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Přidat oddělovač</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Odebrat oddělovač</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Výchozí tlačítka</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Nastavení a Ukončit jsou vždy poslední, ve vlastní skupině.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Oddělovač (vždy)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Oddělovač</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Malé</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Střední</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Velké</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Velikost náhledů:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubín</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Žádné</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Poloviny</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Třetiny</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Čtvrtiny</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Pětiny</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Šestiny</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Osminy</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Šestnáctiny</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Dvaatřicetiny</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Malá</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Střední</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Velká</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Velikost:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smaragd</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safír</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Zlatá</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamant</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Barva zvýraznění:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Barva zvýraznění</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Přiblížení lupy:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Poloměr lupy:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Přiblížení lupy ovládáte kolečkem myši, její poloměr pomocí %1 + kolečko myši.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Překryvné vrstvy</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panely, informační lišta, galerie, panely nástrojů a postranní tlačítka</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Pro vše, co se má automaticky skrývat: panely nástrojů, informační lištu, galerii, informační panel a ukazatel myši.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Informační lišta</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Zobrazit lištu:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Záhlaví okna</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Text záhlaví okna:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Automaticky skrýt informační panel</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Při spuštění režimu Střídání A/B ukázat, jak přepínat mezi A a B</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Podle systému</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Světlý motiv</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tmavý motiv</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Motiv:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Všechny podporované formáty</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Pouze soubory RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Pouze soubory jiné než RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Pouze soubory JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Pouze soubory PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Pouze soubory GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Pouze soubory SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Zadat přípony</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrovat obrázky:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Automaticky skrýt panel prezentace</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Nahoru</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Na střed</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Pozice:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Zobrazit informace o obrázku v popisku</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Automaticky skrýt galerii</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Displej</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kontroly kvality</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Barva změněných pixelů:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Barva změněných pixelů</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vlevo</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vpravo</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Pozice průběhu jasu a legendy:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>O aplikaci</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Hledat přípony, formáty a dekodéry</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Hledat</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galerie (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Zvětšit náhled pod ukazatelem</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Zvětšení:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Přípona</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formát</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Dekodér</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Formáty obrázků</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Zobrazit informační panel (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Vždy</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Když je ukazatel myši nahoře</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Pole</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Posunout nahoru</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Posunout dolů</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Pole:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Neprůhlednost pozadí:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informace</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Po posledním obrázku pokračovat prvním</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Kliknutím na levou nebo pravou stranu okna přejdete na předchozí nebo další obrázek</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Obrázky</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Šířka každé strany:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Název</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Automaticky skrýt informační lištu</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Datum změny</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Velikost</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Sestupně</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Řadit obrázky podle:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Načítat předem následující a předchozí obrázky</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigace</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Spustit prezentaci na celé obrazovce</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Zobrazit galerii</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automaticky (HDR, pokud ho displej podporuje)</translation>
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
        <translation>Výstup displeje:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Barvy &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Příkaz</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Zkratky</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Zkratka:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativní:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Výchozí pro tento příkaz</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Výchozí pro všechny příkazy</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Celkem podporovaných formátů obrázků: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Verze dekodéru</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Zrušit</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Použít</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Obnovit výchozí</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Zobrazit informační lištu nahoře (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Prezentace (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Panel nástrojů (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Čáry mřížky (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Zobrazit šachovnici za průhlednými oblastmi (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Mapovat tóny obrázků HDR přesahujících možnosti displeje, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Zobrazit verzi HDR fotografií s gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Zvýraznit pixely změněné ořezem nebo mapováním tónů (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Upozornění na gamut porovnává s (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Zobrazit průběh jasu (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Zobrazit upozornění na gamut (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Ponechat přiblížení pro další obrázky (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Převzato z: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Barva pozadí</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Zmenšování obrázku, aby se vešel do GPU (nejvýše %1&#xa0;px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU obrázek nepřijalo.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Prezentace zastavena</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Soubor nebyl nalezen: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Složka neobsahuje žádné obrázky ve formátech zvolených v Nastavení.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Složka neobsahuje žádné podporované obrázky.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>V této složce už nezbývají žádné obrázky.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Soubor</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Složka</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Velikost</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Změněno</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Pozice</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1&#xa0;MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>zmenšeno na %1 × %2 pro GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Rozměry</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1bitový</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>s plovoucí řádovou čárkou</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formát</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>snímek %1 z %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>snímek %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>pozastaveno</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animace</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientace</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>nepoužita (poškozená metadata)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>nepoužita (její obrázek chybí nebo je poškozený)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nepoužita (nepodporovaný druh)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nepoužita (není dost paměti)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>až %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>na této obrazovce použita z %1&#xa0;%</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>vypnuta</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Barvy</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Jas</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Žádný</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, použito</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Barva</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Špičková jasnost</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× bílá SDR (≈%2&#xa0;cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Čas dekódování</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1&#xa0;ms</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>Gain map</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Fotoaparát</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Objektiv</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1&#xa0;s</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1&#xa0;mm</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>Expozice</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Datum pořízení</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1&#xa0;%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>otočeno o %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>zrcadleno</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>expozice %1&#xa0;EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>změněné pixely zvýrazněny</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Zobrazení</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Výstup</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>mapování tónů BT.2390 z %1 na %2&#xa0;cd/m², beze změny do %3&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>oříznuto nad %1&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Světla</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>oříznuto nad %1&#xa0;cd/m² (barvy mimo výstupní gamut)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>oříznuto nad %1&#xa0;cd/m² (mapování tónů vypnuto)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Zadejte název.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Tento název není povolen.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Název nesmí obsahovat „/“ ani „\“.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Název je příliš dlouhý.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows tento název nepovoluje.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Soubor s tímto názvem již existuje.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Otevřít…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Zobrazit v Průzkumníku souborů</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Přesunout do Koše…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Přesunout do Koše</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Zpět přesunutí do Koše</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Zobrazit ve Finderu</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Přesunout do koše…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Přesunout do koše</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Zpět přesunutí do koše</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Zobrazit ve správci souborů</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Jiná aplikace…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Přejmenovat…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Trvale odstranit…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopírovat obrázek</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopírovat cestu k souboru</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Nastavení…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Ukončit</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Předchozí obrázek</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Další obrázek</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>První obrázek</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Poslední obrázek</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Přiblížit</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Oddálit</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Přizpůsobit oknu</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Přizpůsobit šířce</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Přizpůsobit výšce</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Vyplnit okno</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Zamknout přiblížení</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Skutečná velikost (100&#xa0;%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Celá obrazovka</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimalizovat</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Vyplnit</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Vycentrovat</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Informační panel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Informační lišta</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Čáry mřížky</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Zobrazit čáry mřížky</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Více čar mřížky</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Méně čar mřížky</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Šachovnicové pozadí</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galerie</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Panel nástrojů</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Otočit doprava</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Otočit doleva</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Překlopit vodorovně</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Překlopit svisle</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Výběr barvy</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lupa</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Zvýšit expozici (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Snížit expozici (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Obnovit expozici</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Mapování tónů (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Zvýraznit změněné pixely</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Falešné barvy</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Upozornění na gamut</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Průběh jasu</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pozastavit</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Předchozí snímek</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Další snímek</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Prezentace</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>O aplikaci ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>O Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Otevřít nedávné</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Vymazat seznam</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Otevřít pomocí</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Zastavit</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Přehrát</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Další</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>„%1“ nelze spustit.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nebyly nalezeny žádné aplikace</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Obrázek</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Barvy &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Soubor</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Úpravy</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Zobrazení</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Okno</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Nápověda</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Zpět</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Přejít na</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Nápověda</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Obrázky (%1);;Všechny soubory (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Otevřít obrázek</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Čáry mřížky: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Přiblížení zamknuto: další obrázky si ho ponechají</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Přiblížení odemknuto</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Verze %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Zkontrolovat aktualizace</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Prohlížeč obrázků, kterému můžete věřit. Uvidíte každý obrázek přesně tak, jak ho definuje jeho soubor, pixel po pixelu a bit po bitu, v SDR i HDR, ve Windows, macOS a Linuxu.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Otevře cokoli od běžných JPEGů po JPEG XL, AVIF, TIFF, OpenEXR, DPX a RAW z fotoaparátů, animace přehrává jejich vlastním tempem a i ty nejvzácnější formáty zpracovává bezpečně a odděleně, takže poškozený soubor prohlížeč neshodí.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Když je jasné místo světlejší, než dokáže váš displej zobrazit, ImageViewer vám řekne, jak s ním naložil, místo aby za vás potichu rozhodl. Každé sestavení se ověřuje podle toho, co obrazovka skutečně dostává, takže vidíte přesně to, co říká soubor.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopírování obrázku…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Obrázek nelze zkopírovat.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Obrázek zkopírován do schránky</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Cesta k souboru zkopírována do schránky</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Přesunout „%1“ do Koše?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Přesunout „%1“ do koše?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Zrušit</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Znovu se neptat</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>„%1“ nelze přesunout do Koše.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>„%1“ nelze přesunout do koše.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>„%1“ přesunuto do Koše</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>„%1“ přesunuto do koše</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Trvale odstranit „%1“?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Soubor nebude přesunut do koše a nelze jej obnovit.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Odstranit</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>„%1“ nelze odstranit.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>„%1“ odstraněno</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1“ už není v koši.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>„%1“ nelze obnovit: soubor s tímto názvem již existuje.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>„%1“ nelze obnovit.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>„%1“ obnoveno</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Přejmenovat</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nový název</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nový název:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>„%1“ nelze přejmenovat.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Přejmenováno na „%1“</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licencováno podle Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licence komponent třetích stran se nacházejí ve složce &lt;i&gt;third-party&lt;/i&gt;, která se instaluje spolu s aplikací.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animace pozastavena</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animace se přehrává</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Prezentace: nový obrázek každých %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Prezentace pozastavena</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopírovat</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Přiblížení lupy: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Poloměr lupy: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Zkopírováno: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Porovnání A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Zobrazit porovnání</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Dělicí čára</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Střídání A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Vedle sebe</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Rozdíl</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Načíst obrázek A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Načíst obrázek B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Prohodit A a B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Načíst obrázek B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Načíst obrázek A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>žádný obrázek s tímto názvem</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Kliknutím myší přepnete mezi obrázky A a B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Kliknutím myší nebo klávesou %1 přepnete mezi obrázky A a B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Znovu nezobrazovat</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gamut pro upozornění</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>nezměřeno</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Nad špičkovým jasem této obrazovky</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Mimo gamut</translation>
    </message>
</context>
</TS>
