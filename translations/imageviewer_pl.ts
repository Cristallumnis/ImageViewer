<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="pl" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>nieprawidłowy profil ICC</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>nieobsługiwana przestrzeń barw ICC dla danych RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>nie można utworzyć transformacji barw na podstawie profilu ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Plik</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (przycięte do sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (zmiennoprzecinkowo)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2-bitowo)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminancja</translation>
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
        <translation>Kliknij obraz, aby pobrać kolor.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>obraz jest zbyt duży dla dostępnej pamięci (potrzeba %1&#xa0;GB, limit %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(brak opisu)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>liniowa, współrzędne chromatyczności z pliku</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>liniowa BT.709 (przyjęto: współrzędne chromatyczności w pliku są nieprawidłowe)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (przypisane przez dekoder)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, przekonwertowano bez zarządzania barwą</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>liniowa BT.709 (przyjęto)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (przyjęto)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>plik jest zbyt duży do odczytu (%1&#xa0;GB; najwyżej %2&#xa0;GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>uszkodzony, niekompletny lub nieobsługiwany plik</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>nieprawidłowe wymiary (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadane pliku, przez Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>uszkodzony, niekompletny lub nieobsługiwany plik %1</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>niestandardowe barwy podstawowe</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Nie można zdekodować &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (przyjęto: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Za mało pamięci, aby zdekodować obraz.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Błąd dekodowania: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Obrazy HEIC wymagają rozszerzeń Microsoft „HEIF Image Extensions” i „HEVC Video Extensions” ze sklepu Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Obrazy HEIC wymagają dekodera HEVC, którego ImageViewer nie zawiera w tym systemie (patenty); najpierw przekonwertuj je do innego formatu.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekoder działał dłużej niż %1 s i został zatrzymany</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Nazwa pliku</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Wymiary</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Rozmiar pliku</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Przestrzeń barw</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data modyfikacji</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Pozycja w folderze</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Wyjście na ekran</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Wybierz aplikację</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplikacje (*.app)</translation>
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
        <translation>EDR · zapas jasności %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Liniowy sRGB zarządzany przez ColorSync · bez zapasu jasności HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · biel SDR %1&#xa0;cd/m² · szczyt %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · biel SDR %1&#xa0;cd/m² · szczyt %2&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Nie można zainicjalizować GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU nie obsługuje tekstur RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Nie można utworzyć zasobów GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Nie można utworzyć łańcucha wymiany (swapchain).</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(wartości domyślne Qt, niezmierzone)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Ustawienia</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Domyślny systemowy</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Język:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Języki inne niż angielski to tłumaczenia maszynowe oczekujące na weryfikację przez rodzimych użytkowników języka.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Potwierdzaj przed przeniesieniem obrazu do kosza</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Przy uruchomieniu otwórz ostatnio wyświetlany obraz</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Uruchamianie</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Ogólne</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Czarny</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Ciemnoszary</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Szary</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Jasnoszary</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Biały</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Automatycznie ukrywaj elementy interfejsu po:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Kolory</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminancja</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Brak</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Pasek narzędzi</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Szukaj:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Niestandardowy…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Tło:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Język i tekst</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Mały</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Średni</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Duży</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Rozmiar czcionki:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Pokazuj ekran powitalny przy uruchamianiu</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Interfejs aplikacji</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Zapamiętaj rozmiar i położenie okna</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Tak samo jak pasek informacji</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Kolory</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Dopasuj do okna</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Dopasuj do szerokości</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Dopasuj do wysokości</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Wypełnij okno</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Rozmiar rzeczywisty (100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Powiększenie nowego obrazu:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Powiększ obrazy mniejsze niż okno</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Zachowaj rozmiar</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Dopasuj do pierwszego obrazu</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Dopasuj do każdego obrazu</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Rozmiar okna:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% ekranu</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Maksymalnie:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Nazwa pliku</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nazwa, pozycja i wymiary</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nazwa, pozycja, wymiary, rozmiar pliku i powiększenie</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Krycie tekstu i ikon:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Automatycznie ukrywaj wskaźnik myszy, gdy się nie porusza</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Okno</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Panel informacji</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Czas na obraz:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Pokaż pasek narzędzi</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Pokaż nazwy pod przyciskami</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Automatycznie ukrywaj pasek narzędzi</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Przyciski</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Dodaj separator</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Usuń separator</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Domyślne przyciski</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Ustawienia i Zakończ są zawsze na końcu, we własnej grupie.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Separator (zawsze)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Separator</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Małe</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Średnie</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Duże</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Rozmiar miniatur:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubin</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Brak</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>2 części</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>3 części</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>4 części</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>5 części</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>6 części</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>8 części</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16 części</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32 części</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Mały</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Średni</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Duży</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Rozmiar:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Szmaragd</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Szafir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Złoty</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diament</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Kolor wyróżnienia:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Kolor wyróżnienia</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Powiększenie lupy:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Promień lupy:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Powiększenie lupy zmieniasz kółkiem myszy, a jej promień – %1 + kółkiem myszy.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Warstwy nakładki</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panele, pasek informacji, galeria, paski narzędzi i przyciski boczne</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Dla wszystkiego, co ukrywa się automatycznie: pasków narzędzi, paska informacji, galerii, panelu i wskaźnika myszy.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Pasek informacji</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Wyświetlaj pasek:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Pasek tytułu</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Tekst paska tytułu:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Automatycznie ukrywaj panel informacji</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Pokazuj, jak przełączać między A i B, gdy zaczyna się tryb Naprzemiennie A/B</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Zgodnie z systemem</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Jasny motyw</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Ciemny motyw</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Motyw:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Wszystkie obsługiwane formaty</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Tylko pliki RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Tylko pliki inne niż RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Tylko pliki JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Tylko pliki PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Tylko pliki GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Tylko pliki SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Określ rozszerzenia</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtruj obrazy:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Automatycznie ukrywaj pasek pokazu slajdów</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>W górę</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Na środku</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Położenie:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Pokazuj informacje o obrazie w podpowiedzi</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Automatycznie ukrywaj galerię</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Ekran</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kontrola jakości</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Kolor zmienionych pikseli:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Kolor zmienionych pikseli</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Po lewej</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Po prawej</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Położenie wykresu przebiegu i legendy:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>O programie</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Szukaj rozszerzeń, formatów i dekoderów</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Szukaj</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galeria (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Powiększ miniaturę pod wskaźnikiem</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Powiększenie:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Rozszerzenie</translation>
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
        <translation>Formaty obrazów</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Pokaż panel informacji (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Zawsze</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Gdy wskaźnik znajduje się u góry</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Pola</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Przenieś w górę</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Przenieś w dół</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Pola:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Nieprzezroczystość tła:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informacje</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Po ostatnim obrazie przejdź do pierwszego</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Kliknięcie lewej lub prawej strony okna otwiera poprzedni lub następny obraz</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Obrazy</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Szerokość każdej strony:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nazwa</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Automatycznie ukrywaj pasek informacji</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data modyfikacji</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Rozmiar</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Malejąco</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Sortuj obrazy według:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Wczytuj z wyprzedzeniem następny i poprzedni obraz</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Nawigacja</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Rozpoczynaj pokaz slajdów na pełnym ekranie</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Pokaż galerię</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automatycznie (HDR, gdy wyświetlacz go obsługuje)</translation>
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
        <translation>Wyjście na ekran:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Kolory &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Polecenie</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Skróty klawiszowe</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Skrót:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatywny:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Domyślne dla tego polecenia</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Domyślne dla wszystkich poleceń</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Łącznie obsługiwanych formatów obrazów: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Wersja dekodera</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Zastosuj</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Przywróć domyślne</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Pokaż pasek informacji u góry (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Pokaz slajdów (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Pasek narzędzi (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Linie siatki (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Pokaż szachownicę za przezroczystymi obszarami (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Mapuj tony obrazów HDR przekraczających możliwości wyświetlacza, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Pokaż wersję HDR zdjęć z mapą wzmocnienia (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Wyróżnij piksele zmienione przez obcinanie lub mapowanie tonów (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Ostrzeżenie o gamucie porównuje z (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Pokaż wykres przebiegu (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Pokaż ostrzeżenie o gamucie (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Zachowaj powiększenie dla kolejnych obrazów (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Przejęte od: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Kolor tła</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Zmniejszanie obrazu do rozmiaru obsługiwanego przez GPU (maks. %1&#xa0;px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU nie przyjęło obrazu.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Pokaz slajdów zatrzymany</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Nie znaleziono pliku: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Folder nie zawiera obrazów w formatach wybranych w Ustawieniach.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Folder nie zawiera obsługiwanych obrazów.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>W tym folderze nie ma już obrazów.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Plik</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Folder</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Rozmiar</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Zmodyfikowano</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Pozycja</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1&#xa0;MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>zmniejszono do %1 × %2 dla GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Wymiary</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bitowy</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>zmiennoprzecinkowy</translation>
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
        <translation>klatka %1 z %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>klatka %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>wstrzymano</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animacja</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientacja</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>nieużywana (uszkodzone metadane)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>nieużywana (brak jej obrazu lub jest uszkodzony)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nieużywana (nieobsługiwany rodzaj)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>nieużywana (za mało pamięci)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>do %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>zastosowana w %1% na tym ekranie</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>wyłączona</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Kolory</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminancja</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Brak</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, zastosowano</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Kolor</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Jasność szczytowa</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× biel SDR (≈%2&#xa0;cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Czas dekodowania</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1&#xa0;ms</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>Mapa wzmocnienia</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Aparat</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Obiektyw</translation>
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
        <translation>Ekspozycja</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Data wykonania</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>obrócono o %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>odbicie lustrzane</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>ekspozycja %1&#xa0;EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>zmienione piksele wyróżnione</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Widok</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Wyjście</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>mapowanie tonów BT.2390 z %1 do %2&#xa0;cd/m², bez zmian do %3&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>obcięte powyżej %1&#xa0;cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Światła</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>obcięte powyżej %1&#xa0;cd/m² (kolory poza gamutem wyjściowym)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>obcięte powyżej %1&#xa0;cd/m² (mapowanie tonów wyłączone)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Wprowadź nazwę.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Ta nazwa jest niedozwolona.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Nazwa nie może zawierać znaku „/” ani „\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Nazwa jest zbyt długa.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>System Windows nie zezwala na tę nazwę.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Plik o tej nazwie już istnieje.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Otwórz…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Pokaż w Eksploratorze plików</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Przenieś do Kosza…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Przenieś do Kosza</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Cofnij przeniesienie do Kosza</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Pokaż w Finderze</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Przenieś do kosza…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Przenieś do kosza</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Cofnij przeniesienie do kosza</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Pokaż w menedżerze plików</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Inna aplikacja…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Zmień nazwę…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Usuń trwale…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Kopiuj obraz</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Kopiuj ścieżkę pliku</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Ustawienia…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Zakończ</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Poprzedni obraz</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Następny obraz</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Pierwszy obraz</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Ostatni obraz</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Powiększ</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Pomniejsz</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Dopasuj do okna</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Dopasuj do szerokości</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Dopasuj do wysokości</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Wypełnij okno</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Zablokuj powiększenie</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Rozmiar rzeczywisty (100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Pełny ekran</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimalizuj</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Wypełnij</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Wyśrodkuj</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Panel informacji</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Pasek informacji</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Linie siatki</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Pokaż linie siatki</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Więcej linii siatki</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Mniej linii siatki</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Tło w szachownicę</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galeria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Pasek narzędzi</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Obróć w prawo</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Obróć w lewo</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Odbij w poziomie</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Odbij w pionie</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Próbnik kolorów</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lupa</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Zwiększ ekspozycję (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Zmniejsz ekspozycję (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Resetuj ekspozycję</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Mapowanie tonów (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Mapa wzmocnienia HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Wyróżnij zmienione piksele</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Fałszywe kolory</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Ostrzeżenie o gamucie</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Wykres przebiegu</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Wstrzymaj</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Poprzednia klatka</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Następna klatka</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Pokaz slajdów</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>O programie ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>O Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Otwórz ostatnie</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Wyczyść listę</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Otwórz za pomocą</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Zatrzymaj</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Odtwórz</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Więcej</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Nie można uruchomić „%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nie znaleziono aplikacji</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Obraz</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Kolory &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Plik</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Edycja</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Widok</translation>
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
        <translation>Pomoc</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Cofnij</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Przejdź do</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Pomoc</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Obrazy (%1);;Wszystkie pliki (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Otwórz obraz</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Linie siatki: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Powiększenie zablokowane: kolejne obrazy je zachowają</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Powiększenie odblokowane</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Wersja %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Sprawdź aktualizacje</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Przeglądarka obrazów, której można zaufać. Każdy obraz wygląda dokładnie tak, jak definiuje go jego plik, piksel po pikselu i bit po bicie, w SDR i HDR, w systemach Windows, macOS i Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Otwiera wszystko, od codziennych plików JPEG po JPEG XL, AVIF, TIFF, OpenEXR, DPX i RAW z aparatów, z animacjami odtwarzanymi we własnym tempie, a nawet najrzadsze formaty są obsługiwane bezpiecznie, w izolacji, więc uszkodzony plik nie może zawiesić przeglądarki.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Gdy jasny fragment jest jaśniejszy, niż może pokazać ekran, ImageViewer informuje, jak go potraktował, zamiast po cichu decydować za użytkownika. Każda kompilacja jest sprawdzana względem tego, co ekran faktycznie otrzymuje, więc widać dokładnie to, co mówi plik.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Kopiowanie obrazu…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Nie można skopiować obrazu.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Obraz skopiowano do schowka</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Ścieżkę pliku skopiowano do schowka</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Przenieść „%1” do Kosza?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Przenieść „%1” do kosza?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Nie pytaj ponownie</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Nie można przenieść „%1” do Kosza.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Nie można przenieść „%1” do kosza.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>Przeniesiono „%1” do Kosza</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>Przeniesiono „%1” do kosza</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Usunąć „%1” trwale?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Plik nie trafi do kosza i nie będzie można go przywrócić.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Usuń</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Nie można usunąć „%1”.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>Usunięto „%1”</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1” nie znajduje się już w koszu.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Nie można przywrócić „%1”: plik o tej nazwie już istnieje.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Nie można przywrócić „%1”.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>Przywrócono „%1”</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Zmień nazwę</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nowa nazwa</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nowa nazwa:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Nie można zmienić nazwy „%1”.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Zmieniono nazwę na „%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Udostępniane na licencji Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Licencje komponentów firm trzecich znajdują się w folderze &lt;i&gt;third-party&lt;/i&gt; instalowanym wraz z aplikacją.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animacja wstrzymana</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animacja odtwarzana</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Pokaz slajdów: nowy obraz co %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Pokaz slajdów wstrzymany</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopiuj</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Powiększenie lupy: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Promień lupy: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Skopiowano: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Porównanie A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Pokaż porównanie</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Linia podziału</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Naprzemiennie A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Obok siebie</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Różnica</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Wczytaj obraz A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Wczytaj obraz B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Zamień A i B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Wczytaj obraz B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Wczytaj obraz A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>brak obrazu o tej nazwie</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Kliknij myszą, aby przełączać między obrazami A i B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Kliknij myszą lub naciśnij %1, aby przełączać między obrazami A i B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Nie pokazuj ponownie</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gamut ostrzeżenia</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>nie zmierzono</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Powyżej jasności szczytowej tego ekranu</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Poza gamutem</translation>
    </message>
</context>
</TS>
