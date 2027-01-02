<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ro" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>profil ICC nevalid</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>spațiu de culoare ICC neacceptat pentru datele RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>nu se poate crea o transformare de culoare din profilul ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Fișier</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (tăiat la sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (virgulă mobilă)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 biți)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminanță</translation>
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
        <translation>Faceți clic pe imagine pentru a prelua o culoare.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>imagine prea mare pentru memoria disponibilă (necesită %1 GB, limita este de %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(fără descriere)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>liniar, cromaticități din fișier</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>BT.709 liniar (presupus: cromaticitățile fișierului sunt nevalide)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (atribuit de decodor)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, convertit fără gestionarea culorilor</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>BT.709 liniar (presupus)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (presupus)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>fișier prea mare pentru a fi citit (%1 GB; cel mult %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>fișier deteriorat, trunchiat sau neacceptat</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>dimensiuni nevalide (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadatele fișierului, prin Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>fișier %1 deteriorat, trunchiat sau neacceptat</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>primare personalizate</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Nu se poate decoda &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (presupus: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Memorie insuficientă pentru decodarea imaginii.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Eroare de decodare: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Imaginile HEIC necesită extensiile Microsoft „HEIF Image Extensions” și „HEVC Video Extensions” din Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Imaginile HEIC necesită un decodor HEVC, pe care ImageViewer nu îl include pe acest sistem (brevete); convertiți-le mai întâi în alt format.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>decodorul a durat mai mult de %1 s și a fost oprit</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Nume fișier</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensiuni</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Dimensiune fișier</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Spațiu de culoare</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data modificării</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Poziția în folder</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Ieșire afișaj</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Alegere aplicație</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplicații (*.app)</translation>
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
        <translation>EDR · marjă %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>sRGB liniar gestionat de ColorSync · fără marjă HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · alb SDR %1 nit · vârf %2 nit</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · alb SDR %1 nit · vârf %2 nit</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Nu se poate inițializa GPU-ul (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU-ul nu acceptă texturile RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Nu se pot crea resursele GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Nu se poate crea swapchain-ul.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(valorile implicite Qt, nemăsurate)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Setări</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Setarea implicită a sistemului</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Limbă:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Limbile altele decât engleza sunt traduceri automate care așteaptă revizuirea de către vorbitori nativi.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Solicită confirmare înainte de a muta o imagine în Coșul de gunoi</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Redeschide ultima imagine la pornire</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Pornire</translation>
    </message>
    <message>
        <source>General</source>
        <translation>General</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Negru</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Gri închis</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Gri</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Gri deschis</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Alb</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Ascunde automat elementele interfeței după:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Culori</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminanță</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Niciuna</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Bară de instrumente</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Căutare:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Personalizat…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Fundal:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Limbă și text</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Mică</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Medie</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Mare</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Mărimea fontului:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Afișează ecranul de bun venit la pornire</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Interfața aplicației</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Reține dimensiunea și poziția ferestrei</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>La fel ca bara de informații</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Culori</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Potrivire în fereastră</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Potrivire pe lățime</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Potrivire pe înălțime</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Umplerea ferestrei</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Dimensiune reală (100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom pentru o imagine nouă:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Mărește imaginile mai mici decât fereastra</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Păstrarea dimensiunii</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Potrivire la prima imagine</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Potrivire la fiecare imagine</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Dimensiunea ferestrei:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% din ecran</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Cel mult:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Numele fișierului</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nume, poziție și dimensiuni</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nume, poziție, dimensiuni, dimensiunea fișierului și zoom</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Opacitatea textului și a pictogramelor:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Ascunde automat indicatorul mouse-ului cât timp stă nemișcat</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Fereastră</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Panou de informații</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogramă:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Timp pe imagine:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Afișează bara de instrumente</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Afișează numele sub butoane</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Ascunde automat bara de instrumente</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Butoane</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Adaugă separator</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Elimină separatorul</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Butoane implicite</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Setări și Ieșire sunt mereu ultimele, într-un grup propriu.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Separator (mereu)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Separator</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Mici</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Medii</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Mari</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Dimensiunea miniaturilor:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Niciuna</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Jumătăți</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Treimi</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Sferturi</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Cincimi</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Șesimi</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Optimi</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Șaisprezecimi</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Treizeci și doimi</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Mică</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Medie</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Mare</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Dimensiune:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smarald</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Auriu</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamant</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Culoarea evidențierii:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Culoarea evidențierii</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Zoomul lupei:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Raza lupei:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Controlați zoomul lupei cu rotița mouse-ului, iar raza ei cu %1 + rotița mouse-ului.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Straturi suprapuse</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panourile, bara de informații, galeria, barele de instrumente și butoanele laterale</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Pentru tot ce se ascunde automat: barele de instrumente, bara de informații, galeria, panoul și indicatorul mouse-ului.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Bară de informații</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Afișează bara:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Bara de titlu</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Textul barei de titlu:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Ascunde automat panoul de informații</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Arată cum se comută între A și B la pornirea modului Alternare A/B</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Urmează sistemul</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Temă luminoasă</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Temă întunecată</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Temă:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Toate formatele acceptate</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Doar fișiere RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Doar fișiere non-RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Doar fișiere JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Doar fișiere PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Doar fișiere GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Doar fișiere SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Specificați extensiile</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrează imaginile:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Ascunde automat bara prezentării</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>În sus</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>La centru</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Poziție:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Afișează informațiile imaginii în sfatul ecranului</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Ascunde automat galeria</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Afișaj</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Verificări de calitate</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Culoarea pixelilor modificați:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Culoarea pixelilor modificați</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Stânga</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Dreapta</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Poziția formei de undă și a legendei:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Despre</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Căutați extensii, formate și decodoare</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Căutare</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galerie (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Mărește miniatura de sub cursor</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Mărire:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Extensie</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Format</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Decodor</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Formate de imagine</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Afișează panoul de informații (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Întotdeauna</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Când cursorul se află în partea de sus</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Câmpuri</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Mutare în sus</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Mutare în jos</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Câmpuri:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Opacitatea fundalului:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informații</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>După ultima imagine, continuă cu prima</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Faceți clic pe partea stângă sau dreaptă a ferestrei pentru a trece la imaginea anterioară sau următoare</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Imagini</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Lățimea fiecărei laturi:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nume</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Ascunde automat bara de informații</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data modificării</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensiune</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Descrescător</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Sortează imaginile după:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Încarcă din timp imaginea următoare și pe cea anterioară</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigare</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Pornește prezentarea pe ecran complet</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Afișează galeria</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automat (HDR când afișajul îl acceptă)</translation>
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
        <translation>Ieșire afișaj:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Culoare &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Comandă</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Scurtături</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Scurtătură:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativă:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Valori implicite pentru această comandă</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Valori implicite pentru toate comenzile</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Total formate de imagine acceptate: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Versiunea decodorului</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Anulare</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Aplică</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Restabilire valori implicite</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Afișează bara de informații în partea de sus (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Prezentare (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Bară de instrumente (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Linii de grilă (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Afișează un model în carouri în spatele zonelor transparente (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Aplică maparea tonală imaginilor HDR care depășesc capacitatea afișajului, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Afișează versiunea HDR a fotografiilor cu gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Evidențiere a pixelilor modificați prin tăiere sau mapare tonală (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Avertismentul de gamă compară cu (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Afișează forma de undă (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Afișează avertismentul de gamă (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Păstrează zoomul pentru imaginile următoare (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Preluată de la: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Culoare de fundal</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Se reduce imaginea pentru a se potrivi cu GPU-ul (cel mult %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU-ul nu a acceptat imaginea.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Prezentare oprită</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Fișierul nu a fost găsit: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Folderul nu conține imagini în formatele alese în Setări.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Folderul nu conține imagini acceptate.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Nu a mai rămas nicio imagine în acest folder.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fișier</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Folder</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensiune</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Modificat</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Poziție</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>redusă la %1 × %2 pentru GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensiuni</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 biți</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>virgulă mobilă</translation>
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
        <translation>cadrul %1 din %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>cadrul %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>în pauză</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animație</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientare</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>nefolosit (metadate deteriorate)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>nefolosit (imaginea sa lipsește sau este deteriorată)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nefolosit (tip neacceptat)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nefolosit (memorie insuficientă)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>până la %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>aplicat %1% pe acest ecran</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>dezactivat</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Culori</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminanță</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Niciuna</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogramă</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, aplicată</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Culoare</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Vârf</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× alb SDR (≈%2 nit)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Decodat în</translation>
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
        <translation>Aparat foto</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Obiectiv</translation>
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
        <translation>Expunere</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Data fotografierii</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>rotită cu %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>oglindită</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>expunere %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>pixeli modificați evidențiați</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Vizualizare</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Ieșire</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>mapare tonală BT.2390 de la %1 la %2 nit, neschimbat până la %3 nit</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>tăiat peste %1 nit</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Zone luminoase</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>tăiat peste %1 nit (culori în afara gamei de ieșire)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>tăiat peste %1 nit (mapare tonală dezactivată)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Introduceți un nume.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Acest nume nu este permis.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Un nume nu poate conține „/” sau „\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Numele este prea lung.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows nu permite acest nume.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Există deja un fișier cu acest nume.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Deschidere…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Afișare în Explorator de fișiere</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Mutare în Coșul de reciclare…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Mutare în Coșul de reciclare</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Anulare mutare în Coșul de reciclare</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Afișare în Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Mutare în Coșul de gunoi…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Mutare în Coșul de gunoi</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Anulare mutare în Coșul de gunoi</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Afișare în managerul de fișiere</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Altă aplicație…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Redenumire…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Ștergere definitivă…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Copiere imagine</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Copiere cale fișier</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Setări…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Ieșire</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Imaginea anterioară</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Imaginea următoare</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Prima imagine</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Ultima imagine</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Mărire</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Micșorare</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Potrivire în fereastră</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Potrivire pe lățime</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Potrivire pe înălțime</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Umplerea ferestrei</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Blocarea zoomului</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Dimensiune reală (100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Ecran complet</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimizare</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Umplere</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Centrare</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Panou de informații</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Bară de informații</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Linii de grilă</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Afișează liniile de grilă</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Mai multe linii de grilă</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Mai puține linii de grilă</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Fundal în carouri</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galerie</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Bară de instrumente</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Rotire la dreapta</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Rotire la stânga</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Oglindire orizontală</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Oglindire verticală</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Selector de culoare</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lupă</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Mărire expunere (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Reducere expunere (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Resetare expunere</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Mapare tonală (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Evidențiere pixeli modificați</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Culori false</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Avertisment de gamă</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Formă de undă</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pauză</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Cadrul anterior</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Cadrul următor</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Prezentare</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Despre ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Despre Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Deschidere recentă</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Golire listă</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Deschidere cu</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Oprește</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Redă</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Mai multe</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Nu se poate porni „%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nu s-a găsit nicio aplicație</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Imagine</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Culoare &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Fișier</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Editare</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Vizualizare</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Fereastră</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Ajutor</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Anulare</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Salt la</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Ajutor</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Imagini (%1);;Toate fișierele (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Deschidere imagine</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Linii de grilă: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoom blocat: imaginile următoare îl păstrează</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoom deblocat</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versiunea %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Caută actualizări</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Un vizualizator de imagini în care puteți avea încredere. Vedeți fiecare imagine exact așa cum o definește fișierul ei, pixel cu pixel și bit cu bit, în SDR și HDR, pe Windows, macOS și Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Deschide orice, de la JPEG-urile de zi cu zi la JPEG XL, AVIF, TIFF, OpenEXR, DPX și RAW de aparat foto, cu animațiile redate în ritmul lor, iar chiar și cele mai rare formate sunt tratate în siguranță, izolat, astfel încât un fișier deteriorat nu poate bloca vizualizatorul.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Când o zonă luminoasă este mai strălucitoare decât poate afișa ecranul dumneavoastră, ImageViewer vă spune cum a tratat-o, în loc să decidă discret în locul dumneavoastră. Fiecare versiune este verificată față de ceea ce primește efectiv ecranul, astfel încât ceea ce vedeți este exact ceea ce spune fișierul.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Se copiază imaginea…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Imaginea nu poate fi copiată.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Imaginea a fost copiată în clipboard</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Calea fișierului a fost copiată în clipboard</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Mutați „%1” în Coșul de reciclare?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Mutați „%1” în Coșul de gunoi?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Anulare</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Nu mai întrebați</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>„%1” nu poate fi mutat în Coșul de reciclare.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>„%1” nu poate fi mutat în Coșul de gunoi.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>„%1” a fost mutat în Coșul de reciclare</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>„%1” a fost mutat în Coșul de gunoi</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Ștergeți definitiv „%1”?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Fișierul nu este mutat în Coșul de gunoi și nu poate fi restaurat.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Ștergere</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>„%1” nu poate fi șters.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>„%1” a fost șters</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1” nu se mai află în Coșul de gunoi.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>„%1” nu poate fi restaurat: există deja un fișier cu acest nume.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>„%1” nu poate fi restaurat.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>„%1” a fost restaurat</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Redenumire</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nume nou</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nume nou:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>„%1” nu poate fi redenumit.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Redenumit în „%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licențiat sub Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licențele componentelor terțe se află în folderul &lt;i&gt;third-party&lt;/i&gt; instalat odată cu aplicația.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animație în pauză</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animație în redare</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Prezentare: o imagine nouă la fiecare %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Prezentare întreruptă</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Copiere</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Zoomul lupei: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Raza lupei: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Copiat: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Comparație A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Afișare comparație</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Separator</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Alternare A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Alăturate</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Diferență</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Încărcare imagine A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Încărcare imagine B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Inversare A și B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Încărcare imagine B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Încărcare imagine A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>nicio imagine cu acest nume</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Clic de mouse pentru a comuta între imaginile A și B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Clic de mouse sau %1 pentru a comuta între imaginile A și B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Nu mai afișa</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gama avertismentului</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>nemăsurat</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Peste vârful acestui ecran</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>În afara gamei</translation>
    </message>
</context>
</TS>
