<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sk" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>neplatný profil ICC</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>nepodporovaný farebný priestor ICC pre údaje RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>z profilu ICC sa nepodarilo vytvoriť farebnú transformáciu</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Súbor</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (orezané na sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (s pohyblivou čiarkou)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2-bitové)</translation>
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
        <translation>Kliknutím na obrázok vyberte farbu.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>obrázok je príliš veľký pre dostupnú pamäť (potrebuje %1&#xa0;GB, limit %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(bez popisu)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineárny, súradnice chromatickosti zo súboru</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>lineárny BT.709 (predpokladá sa: súradnice chromatickosti v súbore sú neplatné)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (priradené dekodérom)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, prevedené bez správy farieb</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>lineárny BT.709 (predpokladá sa)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (predpokladá sa)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>súbor je príliš veľký na čítanie (%1&#xa0;GB; najviac %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>poškodený, skrátený alebo nepodporovaný súbor</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>neplatné rozmery (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadáta súboru, cez Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>poškodený, skrátený alebo nepodporovaný súbor %1</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>vlastné primárne farby</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Nepodarilo sa dekódovať &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (predpokladá sa: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Nie je dostatok pamäte na dekódovanie obrázka.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Chyba dekódovania: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Obrázky HEIC vyžadujú rozšírenia Microsoftu „HEIF Image Extensions“ a „HEVC Video Extensions“ z Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Obrázky HEIC vyžadujú dekodér HEVC, ktorý ImageViewer v tomto systéme neobsahuje (patenty); najprv ich skonvertujte do iného formátu.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekodér bežal dlhšie ako %1 s a bol zastavený</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Názov súboru</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Rozmery</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Veľkosť súboru</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Farebný priestor</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Dátum úpravy</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Poloha v priečinku</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Výstup displeja</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Vybrať aplikáciu</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplikácie (*.app)</translation>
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
        <translation>Lineárny sRGB spravovaný systémom ColorSync · bez rezervy jasu HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · biela SDR %1&#xa0;cd/m² · špička %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · biela SDR %1&#xa0;cd/m² · špička %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Nepodarilo sa inicializovať GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU nepodporuje textúry RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Nepodarilo sa vytvoriť prostriedky GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Nepodarilo sa vytvoriť swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(predvolené hodnoty Qt, nemerané)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Nastavenia</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Predvolený systémový</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Jazyk:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Iné jazyky ako angličtina sú strojové preklady čakajúce na kontrolu rodenými hovorcami.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Pred presunutím obrázka do koša vyžadovať potvrdenie</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Pri spustení znovu otvoriť posledný obrázok</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Spustenie</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Všeobecné</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Čierna</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Tmavosivá</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Sivá</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Svetlosivá</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Biela</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Automaticky skryť prvky rozhrania po:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Farby</translation>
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
        <translation>Žiadny</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Panel nástrojov</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Hľadať:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Vlastná…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Pozadie:</translation>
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
        <translation>Stredná</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Veľká</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Veľkosť písma:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Pri spustení zobraziť uvítaciu obrazovku</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Rozhranie aplikácie</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Pamätať si veľkosť a polohu okna</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Rovnaké ako informačná lišta</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Farby</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Prispôsobiť oknu</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Prispôsobiť šírke</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Prispôsobiť výške</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Vyplniť okno</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Skutočná veľkosť (100&#xa0;%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Priblíženie nového obrázka:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Zväčšiť obrázky menšie než okno</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Ponechať veľkosť</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Prispôsobiť prvému obrázku</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Prispôsobiť každému obrázku</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Veľkosť okna:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>&#xa0;% obrazovky</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Najviac:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Názov súboru</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Názov, poloha a rozmery</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Názov, poloha, rozmery, veľkosť súboru a priblíženie</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Krytie textu a ikon:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Automaticky skryť ukazovateľ myši, kým sa nehýbe</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Okno</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Informačný panel</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Čas na obrázok:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Zobraziť panel nástrojov</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Zobraziť názvy pod tlačidlami</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Automaticky skryť panel nástrojov</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Tlačidlá</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Pridať oddeľovač</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Odstrániť oddeľovač</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Predvolené tlačidlá</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Nastavenia a Ukončiť sú vždy posledné, vo vlastnej skupine.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Oddeľovač (vždy)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Oddeľovač</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Malé</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Stredné</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Veľké</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Veľkosť miniatúr:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubín</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Žiadne</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Polovice</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Tretiny</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Štvrtiny</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Pätiny</translation>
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
        <translation>Šestnástiny</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Tridsaťdvojiny</translation>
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
        <translation>Stredná</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Veľká</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Veľkosť:</translation>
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
        <translation>Zlatá</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamant</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Farba zvýraznenia:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Farba zvýraznenia</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Priblíženie lupy:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Polomer lupy:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Priblíženie lupy ovládate kolieskom myši, jej polomer pomocou %1 + koliesko myši.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Prekryvné vrstvy</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panely, informačná lišta, galéria, panely nástrojov a bočné tlačidlá</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Pre všetko, čo sa automaticky skrýva: panely nástrojov, informačnú lištu, galériu, informačný panel a ukazovateľ myši.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Informačná lišta</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Zobraziť lištu:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Záhlavie okna</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Text záhlavia okna:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Automaticky skryť informačný panel</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Pri spustení režimu Striedanie A/B ukázať, ako prepínať medzi A a B</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Podľa systému</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Svetlý motív</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tmavý motív</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Motív:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Všetky podporované formáty</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Iba súbory RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Iba súbory iné ako RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Iba súbory JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Iba súbory PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Iba súbory GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Iba súbory SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Zadať prípony</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrovať obrázky:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Automaticky skryť panel prezentácie</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Nahor</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Na stred</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Poloha:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Zobraziť informácie o obrázku v popise</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Automaticky skryť galériu</translation>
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
        <translation>Farba zmenených pixelov:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Farba zmenených pixelov</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Vľavo</translation>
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
        <translation>Poloha priebehu jasu a legendy:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>O aplikácii</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Hľadať prípony, formáty a dekodéry</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Hľadať</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galéria (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Zväčšiť miniatúru pod ukazovateľom</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Zväčšenie:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Prípona</translation>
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
        <translation>Formáty obrázkov</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Zobraziť informačný panel (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Vždy</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Keď je ukazovateľ myši hore</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Polia</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Posunúť nahor</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Posunúť nadol</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Polia:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Nepriehľadnosť pozadia:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informácie</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Po poslednom obrázku pokračovať prvým</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Kliknutím na ľavú alebo pravú stranu okna prejdete na predchádzajúci alebo nasledujúci obrázok</translation>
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
        <translation>Šírka každej strany:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Názov</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Automaticky skryť informačnú lištu</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Dátum úpravy</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Veľkosť</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Zostupne</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Zoradiť obrázky podľa:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Načítavať vopred nasledujúci a predchádzajúci obrázok</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigácia</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Spustiť prezentáciu na celej obrazovke</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Zobraziť galériu</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automaticky (HDR, ak ho displej podporuje)</translation>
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
        <translation>Výstup displeja:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Farby &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Príkaz</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Skratky</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Skratka:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatívna:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Predvolené pre tento príkaz</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Predvolené pre všetky príkazy</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Celkovo podporovaných formátov obrázkov: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Verzia dekodéra</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Zrušiť</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Použiť</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Obnoviť predvolené</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Zobraziť informačnú lištu hore (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Prezentácia (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Panel nástrojov (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Čiary mriežky (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Zobraziť šachovnicu za priehľadnými oblasťami (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Mapovať tóny obrázkov HDR presahujúcich možnosti displeja, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Zobraziť verziu HDR fotografií s gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Zvýrazniť pixely zmenené orezaním alebo mapovaním tónov (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Upozornenie na gamut porovnáva s (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Zobraziť priebeh jasu (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Zobraziť upozornenie na gamut (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Ponechať priblíženie pre ďalšie obrázky (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Prevzaté z: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Farba pozadia</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Zmenšovanie obrázka, aby sa zmestil do GPU (najviac %1&#xa0;px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU obrázok neprijalo.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Prezentácia zastavená</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Súbor sa nenašiel: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Priečinok neobsahuje žiadne obrázky vo formátoch zvolených v Nastaveniach.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Priečinok neobsahuje žiadne podporované obrázky.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>V tomto priečinku už nezostal žiadny obrázok.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Súbor</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Priečinok</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Veľkosť</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Upravené</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Poloha</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1&#xa0;MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>zmenšené na %1 × %2 pre GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Rozmery</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bitový</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>s pohyblivou rádovou čiarkou</translation>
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
        <translation>snímka %1 z %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>snímka %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>pozastavené</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animácia</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientácia</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>nepoužitá (poškodené metadáta)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>nepoužitá (jej obrázok chýba alebo je poškodený)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nepoužitá (nepodporovaný druh)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nepoužitá (nedostatok pamäte)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>až %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>na tejto obrazovke použitá na %1&#xa0;%</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>vypnutá</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Farby</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Jas</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Žiadny</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, použité</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Farba</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Špičková jasnosť</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× biela SDR (≈%2&#xa0;cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Čas dekódovania</translation>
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
        <translation>Objektív</translation>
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
        <translation>Expozícia</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Dátum nasnímania</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1&#xa0;%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>otočené o %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>zrkadlené</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>expozícia %1&#xa0;EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>zmenené pixely zvýraznené</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Zobrazenie</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Výstup</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>mapovanie tónov BT.2390 z %1 na %2&#xa0;cd/m², bez zmeny do %3&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>orezané nad %1&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Svetlá</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>orezané nad %1&#xa0;cd/m² (farby mimo výstupného gamutu)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>orezané nad %1&#xa0;cd/m² (mapovanie tónov vypnuté)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Zadajte názov.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Tento názov nie je povolený.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Názov nesmie obsahovať „/“ ani „\“.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Názov je príliš dlhý.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows tento názov nepovoľuje.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Súbor s týmto názvom už existuje.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Otvoriť…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Zobraziť v Prieskumníkovi</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Presunúť do Koša…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Presunúť do Koša</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Vrátiť späť presunutie do Koša</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Zobraziť vo Finderi</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Presunúť do koša…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Presunúť do koša</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Vrátiť späť presunutie do koša</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Zobraziť v správcovi súborov</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Iná aplikácia…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Premenovať…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Odstrániť natrvalo…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopírovať obrázok</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopírovať cestu k súboru</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Nastavenia…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Ukončiť</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Predchádzajúci obrázok</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Nasledujúci obrázok</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Prvý obrázok</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Posledný obrázok</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Priblížiť</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Oddialiť</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Prispôsobiť oknu</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Prispôsobiť šírke</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Prispôsobiť výške</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Vyplniť okno</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Zamknúť priblíženie</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Skutočná veľkosť (100&#xa0;%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Celá obrazovka</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimalizovať</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Vyplniť</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Vycentrovať</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Informačný panel</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Informačná lišta</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Čiary mriežky</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Zobraziť čiary mriežky</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Viac čiar mriežky</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Menej čiar mriežky</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Šachovnicové pozadie</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galéria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Panel nástrojov</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Otočiť doprava</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Otočiť doľava</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Preklopiť vodorovne</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Preklopiť zvisle</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Výber farby</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lupa</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Zvýšiť expozíciu (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Znížiť expozíciu (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Obnoviť expozíciu</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Mapovanie tónov (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Zvýrazniť zmenené pixely</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Falošné farby</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Upozornenie na gamut</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Priebeh jasu</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pozastaviť</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Predchádzajúca snímka</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Nasledujúca snímka</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Prezentácia</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>O aplikácii ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>O Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Otvoriť nedávne</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Vymazať zoznam</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Otvoriť pomocou</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Zastaviť</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Prehrať</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Ďalšie</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>„%1“ sa nepodarilo spustiť.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nenašli sa žiadne aplikácie</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Obrázok</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Farby &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Súbor</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Upraviť</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Zobrazenie</translation>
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
        <translation>Pomocník</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Vrátiť späť</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Prejsť na</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Pomocník</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Obrázky (%1);;Všetky súbory (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Otvoriť obrázok</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Čiary mriežky: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Priblíženie zamknuté: ďalšie obrázky si ho ponechajú</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Priblíženie odomknuté</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Verzia %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Skontrolovať aktualizácie</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Prehliadač obrázkov, ktorému môžete dôverovať. Uvidíte každý obrázok presne tak, ako ho definuje jeho súbor, pixel po pixeli a bit po bite, v SDR aj HDR, vo Windows, macOS a Linuxe.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Otvorí čokoľvek od bežných súborov JPEG po JPEG XL, AVIF, TIFF, OpenEXR, DPX a RAW z fotoaparátov, animácie prehráva ich vlastným tempom a aj tie najvzácnejšie formáty spracúva bezpečne a izolovane, takže poškodený súbor prehliadač nezhodí.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Keď je svetlé miesto jasnejšie, než dokáže váš displej zobraziť, ImageViewer vám povie, ako s ním naložil, namiesto toho, aby za vás potichu rozhodol. Každé zostavenie sa overuje podľa toho, čo obrazovka skutočne dostáva, takže vidíte presne to, čo hovorí súbor.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopírovanie obrázka…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Obrázok sa nepodarilo skopírovať.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Obrázok skopírovaný do schránky</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Cesta k súboru skopírovaná do schránky</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Presunúť „%1“ do Koša?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Presunúť „%1“ do koša?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Zrušiť</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Znova sa nepýtať</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>„%1“ sa nepodarilo presunúť do Koša.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>„%1“ sa nepodarilo presunúť do koša.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>„%1“ presunuté do Koša</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>„%1“ presunuté do koša</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Odstrániť „%1“ natrvalo?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Súbor sa nepresunie do koša a nebude ho možné obnoviť.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Odstrániť</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>„%1“ sa nepodarilo odstrániť.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>„%1“ odstránené</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1“ už nie je v koši.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>„%1“ sa nepodarilo obnoviť: súbor s týmto názvom už existuje.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>„%1“ sa nepodarilo obnoviť.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>„%1“ obnovené</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Premenovať</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nový názov</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nový názov:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>„%1“ sa nepodarilo premenovať.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Premenované na „%1“</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licencované podľa Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licencie komponentov tretích strán sa nachádzajú v priečinku &lt;i&gt;third-party&lt;/i&gt;, ktorý sa inštaluje spolu s aplikáciou.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animácia pozastavená</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animácia sa prehráva</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Prezentácia: nový obrázok každých %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Prezentácia pozastavená</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopírovať</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Priblíženie lupy: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Polomer lupy: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Skopírované: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Porovnanie A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Zobraziť porovnanie</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Deliaca čiara</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Striedanie A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Vedľa seba</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Rozdiel</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Načítať obrázok A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Načítať obrázok B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Vymeniť A a B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Načítať obrázok B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Načítať obrázok A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>žiadny obrázok s týmto názvom</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Kliknutím myšou prepnete medzi obrázkami A a B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Kliknutím myšou alebo klávesom %1 prepnete medzi obrázkami A a B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Znova nezobrazovať</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gamut pre upozornenie</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>nezmerané</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Nad špičkovým jasom tejto obrazovky</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Mimo gamutu</translation>
    </message>
</context>
</TS>
