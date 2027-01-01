<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="it" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>profilo ICC non valido</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>spazio colore ICC non supportato per dati RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>impossibile creare una trasformazione del colore dal profilo ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>File</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (troncato a sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (virgola mobile)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bit)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminanza</translation>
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
        <translation>Fai clic sull’immagine per prelevare un colore.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>immagine troppo grande per la memoria disponibile (servono %1 GB, limite %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(nessuna descrizione)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>lineare, cromaticità dal file</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>BT.709 lineare (presunto: le cromaticità del file non sono valide)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (assegnato dal decodificatore)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, convertito senza gestione del colore</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>BT.709 lineare (presunto)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (presunto)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>file troppo grande da leggere (%1 GB; al massimo %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>file danneggiato, troncato o non supportato</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>dimensioni non valide (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadati del file, tramite Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>file %1 danneggiato, troncato o non supportato</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>primari personalizzati</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Impossibile decodificare &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (presunto: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Memoria insufficiente per decodificare l&apos;immagine.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Errore di decodifica: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Le immagini HEIC richiedono le estensioni Microsoft «HEIF Image Extensions» e «HEVC Video Extensions», dal Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Le immagini HEIC richiedono un decodificatore HEVC, che ImageViewer non include su questo sistema (brevetti); convertirle prima in un altro formato.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>il decodificatore ha impiegato più di %1 s ed è stato interrotto</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Nome file</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioni</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Dimensione file</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Spazio colore</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data di modifica</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Posizione nella cartella</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Uscita display</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Scegli un’applicazione</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Applicazioni (*.app)</translation>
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
        <translation>EDR · margine %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>sRGB lineare gestito da ColorSync · nessun margine HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · bianco SDR %1 nit · picco %2 nit</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · bianco SDR %1 nit · picco %2 nit</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Impossibile inizializzare la GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>La GPU non supporta le texture RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Impossibile creare le risorse della GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Impossibile creare la swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(valori predefiniti di Qt, non misurati)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Impostazioni</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Predefinito di sistema</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Lingua:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Le lingue diverse dall&apos;inglese sono traduzioni automatiche in attesa di revisione da parte di madrelingua.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Chiedi conferma prima di spostare un&apos;immagine nel Cestino</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Riapri l&apos;ultima immagine all&apos;avvio</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Avvio</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Generale</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Nero</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Grigio scuro</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Grigio</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Grigio chiaro</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Bianco</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Nascondi automaticamente gli elementi dell’interfaccia dopo:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Colori</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminanza</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Nessuno</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Barra degli strumenti</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Cerca:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Personalizzato…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Sfondo:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Lingua e testo</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Piccola</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Media</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Grande</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Dimensione del carattere:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Mostra la schermata di benvenuto all’avvio</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Interfaccia dell’applicazione</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Ricorda dimensioni e posizione della finestra</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Uguale alla barra delle informazioni</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Colori</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Adatta alla finestra</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Adatta alla larghezza</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Adatta all’altezza</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Riempi la finestra</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Dimensione reale (100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom di una nuova immagine:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Ingrandisci le immagini più piccole della finestra</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Mantieni le dimensioni</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Adattala alla prima immagine</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Adattala a ogni immagine</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Dimensioni della finestra:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% dello schermo</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Al massimo:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Il nome del file</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nome, posizione e dimensioni</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nome, posizione, dimensioni, dimensione del file e zoom</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Opacità di testo e icone:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Nascondi automaticamente il puntatore del mouse quando è fermo</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Finestra</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Pannello informazioni</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Istogramma:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Tempo per immagine:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Mostra la barra degli strumenti</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Mostra i nomi sotto i pulsanti</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Nascondi automaticamente la barra degli strumenti</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Pulsanti</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Aggiungi separatore</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Rimuovi separatore</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Pulsanti predefiniti</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Impostazioni ed Esci vengono sempre per ultimi, in un gruppo a sé.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Separatore (sempre)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Separatore</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Piccole</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Medie</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Grandi</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Dimensione delle miniature:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubino</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Nessuna</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Metà</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Terzi</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Quarti</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Quinti</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Sesti</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Ottavi</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Sedicesimi</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Trentaduesimi</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Piccola</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Media</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Grande</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Dimensione:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Smeraldo</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Zaffiro</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Oro</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamante</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Colore di evidenziazione:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Colore di evidenziazione</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Zoom della lente:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Raggio della lente:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Regola lo zoom della lente con la rotellina del mouse e il suo raggio con %1 + rotellina del mouse.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Livelli sovrapposti</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>I pannelli, la barra delle informazioni, la galleria, le barre degli strumenti e i pulsanti laterali</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Per tutto ciò che si nasconde automaticamente: le barre degli strumenti, la barra delle informazioni, la galleria, il pannello e il puntatore del mouse.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Barra delle informazioni</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Mostra la barra:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Barra del titolo</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Testo della barra del titolo:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Nascondi automaticamente il pannello informazioni</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Mostra come passare tra A e B all’avvio di Alterna A/B</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Segui il sistema</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Tema chiaro</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tema scuro</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Tutti i formati supportati</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Solo file RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Solo file non RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Solo file JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Solo file PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Solo file GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Solo file SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Specifica le estensioni</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtra le immagini:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Nascondi automaticamente la barra della presentazione</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>In alto</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Al centro</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Posizione:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Mostra le informazioni dell’immagine nel suggerimento</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Nascondi automaticamente la galleria</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Schermo</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Controlli di qualità</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Colore dei pixel alterati:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Colore dei pixel alterati</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Sinistra</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Destra</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Posizione della forma d&apos;onda e della legenda:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Informazioni</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Cerca estensioni, formati e decodificatori</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cerca</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galleria (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Ingrandisci la miniatura sotto il puntatore</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Ingrandimento:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Estensione</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formato</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Decodificatore</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Formati immagine</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Mostra il pannello informazioni (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Sempre</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Quando il puntatore è in alto</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Campi</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Sposta su</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Sposta giù</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Campi:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Opacità dello sfondo:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informazioni</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Dopo l&apos;ultima immagine, continua dalla prima</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Fai clic sul lato sinistro o destro della finestra per passare all&apos;immagine precedente o successiva</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Immagini</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Larghezza di ogni lato:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Nascondi automaticamente la barra delle informazioni</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data di modifica</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensione</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Decrescente</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Ordina le immagini per:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Carica in anticipo l&apos;immagine successiva e quella precedente</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigazione</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Avvia la presentazione a schermo intero</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Mostra la galleria</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automatico (HDR quando lo schermo lo supporta)</translation>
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
        <translation>Uscita display:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Colore &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Comando</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Scorciatoie</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Scorciatoia:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativa:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Predefinite per questo comando</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Predefinite per tutti i comandi</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Formati di immagine supportati in totale: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Versione del decodificatore</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Annulla</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Applica</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Ripristina predefiniti</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Mostra la barra delle informazioni in alto (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Presentazione (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Barra degli strumenti (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Linee della griglia (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Mostra una scacchiera dietro le aree trasparenti (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Applica il tone mapping alle immagini HDR che superano le capacità dello schermo, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Mostra la versione HDR delle fotografie con gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Evidenzia i pixel alterati da clipping o tone mapping (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>L&apos;avviso gamma confronta con (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Mostra la forma d&apos;onda (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Mostra l&apos;avviso gamma (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Mantieni lo zoom per le immagini successive (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Tolta a: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Colore di sfondo</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Riduzione dell&apos;immagine per adattarla alla GPU (al massimo %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>La GPU non ha accettato l&apos;immagine.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Presentazione interrotta</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>File non trovato: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>La cartella non contiene immagini dei formati scelti nelle Impostazioni.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>La cartella non contiene immagini supportate.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Nessuna immagine rimasta in questa cartella.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>File</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Cartella</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensione</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Modificato</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Posizione</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>ridotta a %1 × %2 per la GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensioni</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 bit</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>virgola mobile</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formato</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>fotogramma %1 di %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>fotogramma %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>in pausa</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animazione</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientamento</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>non usata (metadati danneggiati)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>non usata (la sua immagine manca o è danneggiata)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>non usata (tipo non supportato)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>non usata (memoria insufficiente)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>fino a %1 stop</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>applicata al %1% su questo schermo</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>disattivata</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Colori</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminanza</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Nessuno</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Istogramma</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, applicato</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Colore</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Picco</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× bianco SDR (≈%2 nit)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Decodificata in</translation>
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
        <translation>Fotocamera</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Obiettivo</translation>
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
        <translation>Esposizione</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Data di scatto</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>ruotata di %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>specchiata</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>esposizione %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>pixel modificati evidenziati</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Vista</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Uscita</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>tone mapping BT.2390 da %1 a %2 nit, invariato fino a %3 nit</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>clipping sopra %1 nit</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Alte luci</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>clipping sopra %1 nit (colori fuori dalla gamma di uscita)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>clipping sopra %1 nit (tone mapping disattivato)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Inserisci un nome.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Questo nome non è consentito.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Un nome non può contenere “/” o “\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Il nome è troppo lungo.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows non consente questo nome.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Esiste già un file con questo nome.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Apri…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Mostra in Esplora file</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Sposta nel Cestino…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Sposta nel Cestino</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Annulla spostamento nel Cestino</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Mostra nel Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Sposta nel Cestino…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Sposta nel Cestino</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Annulla spostamento nel Cestino</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Mostra nel gestore di file</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Altra applicazione…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Rinomina…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Elimina definitivamente…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Copia immagine</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Copia percorso del file</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Impostazioni…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Esci</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Immagine precedente</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Immagine successiva</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Prima immagine</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Ultima immagine</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Ingrandisci</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Riduci</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Adatta alla finestra</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Adatta alla larghezza</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Adatta all’altezza</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Riempi la finestra</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Blocca lo zoom</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Dimensione reale (100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Schermo intero</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Riduci a icona</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Riempi</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Centra</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Pannello informazioni</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Barra delle informazioni</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Linee della griglia</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Mostra linee della griglia</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Più linee della griglia</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Meno linee della griglia</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Sfondo a scacchiera</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galleria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Barra degli strumenti</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Ruota a destra</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Ruota a sinistra</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Rifletti orizzontalmente</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Rifletti verticalmente</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Selettore colore</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lente d’ingrandimento</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Aumenta esposizione (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Riduci esposizione (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Reimposta esposizione</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Tone mapping (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Evidenzia pixel modificati</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Falsi colori</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Avviso gamma</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Forma d&apos;onda</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pausa</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Fotogramma precedente</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Fotogramma successivo</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Presentazione</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Informazioni su ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Informazioni su Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Apri recenti</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Svuota elenco</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Apri con</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Interrompi</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Riproduci</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Altro</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Impossibile avviare “%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nessuna applicazione trovata</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Immagine</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Colore &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Archivio</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Composizione</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Vista</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Finestra</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Aiuto</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Annulla</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Vai a</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Aiuto</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Immagini (%1);;Tutti i file (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Apri immagine</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Linee della griglia: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoom bloccato: le immagini successive lo mantengono</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoom sbloccato</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versione %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Verifica aggiornamenti</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Un visualizzatore di immagini di cui fidarsi. Guarda ogni immagine esattamente come la definisce il suo file, pixel per pixel e bit per bit, in SDR e HDR, su Windows, macOS e Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Apre di tutto, dai JPEG di tutti i giorni a JPEG XL, AVIF, TIFF, OpenEXR, DPX e RAW della fotocamera, con le animazioni riprodotte al loro ritmo, e anche i formati più rari vengono gestiti in modo sicuro e isolato, così un file danneggiato non può bloccare il visualizzatore.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Quando un’alta luce è più luminosa di quanto il tuo schermo possa mostrare, ImageViewer ti dice come l’ha gestita invece di decidere in silenzio al posto tuo. Ogni build viene verificata rispetto a ciò che lo schermo riceve davvero, così ciò che vedi è esattamente ciò che dice il file.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Copia dell&apos;immagine in corso…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Impossibile copiare l&apos;immagine.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Immagine copiata negli Appunti</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Percorso del file copiato negli Appunti</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Spostare “%1” nel Cestino?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Spostare “%1” nel Cestino?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Annulla</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Non chiedere più</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Impossibile spostare “%1” nel Cestino.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Impossibile spostare “%1” nel Cestino.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>“%1” spostato nel Cestino</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>“%1” spostato nel Cestino</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Eliminare definitivamente “%1”?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Il file non viene spostato nel Cestino e non può essere ripristinato.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Elimina</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Impossibile eliminare “%1”.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>“%1” eliminato</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>“%1” non è più nel Cestino.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Impossibile ripristinare “%1”: esiste già un file con quel nome.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Impossibile ripristinare “%1”.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>“%1” ripristinato</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Rinomina</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nuovo nome</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nuovo nome:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Impossibile rinominare “%1”.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Rinominato in “%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Rilasciato con licenza Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Le licenze dei componenti di terze parti si trovano nella cartella &lt;i&gt;third-party&lt;/i&gt; installata con l&apos;applicazione.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animazione in pausa</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animazione in riproduzione</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Presentazione: una nuova immagine ogni %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Presentazione in pausa</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Copia</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Zoom della lente: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Raggio della lente: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Copiato: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Confronto A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Mostra confronto</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Divisore</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Alterna A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Affiancate</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Differenza</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Carica immagine A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Carica immagine B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Scambia A e B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Carica immagine B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Carica immagine A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>nessuna immagine con questo nome</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Clic del mouse per alternare tra le immagini A e B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Clic del mouse o %1 per alternare tra le immagini A e B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Non mostrare più</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gamma dell&apos;avviso</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>non misurato</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Sopra il picco di questo schermo</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Fuori gamma</translation>
    </message>
</context>
</TS>
