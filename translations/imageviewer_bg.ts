<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="bg" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>невалиден ICC профил</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>неподдържано ICC цветово пространство за RGBA данни</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>не може да се изгради цветова трансформация от ICC профила</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Файл</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (отрязано до sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (с плаваща запетая)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 бита)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Яркост</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Пиксел</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Щракнете върху изображението, за да вземете цвят.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>изображението е твърде голямо за наличната памет (необходими %1 GB, лимит %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(без описание)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>линейно, хроматичност от файла</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>линеен BT.709 (предполагаемо: хроматичността на файла е невалидна)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (зададено от декодера)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, преобразувано без управление на цветовете</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>линеен BT.709 (предполагаемо)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (предполагаемо)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>файлът е твърде голям за четене (%1 GB; най-много %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>повреден, непълен или неподдържан файл</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>невалидни размери (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (метаданни на файла, чрез Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>повреден, непълен или неподдържан файл %1</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>персонализирани основни цветове</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Не може да се декодира &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (предполагаемо: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Няма достатъчно памет за декодиране на изображението.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Грешка при декодиране: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC изображенията изискват разширенията на Microsoft „HEIF Image Extensions“ и „HEVC Video Extensions“ от Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC изображенията изискват HEVC декодер, който ImageViewer не включва в тази система (патенти); първо ги преобразувайте в друг формат.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>декодерът работи повече от %1 s и беше спрян</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Име на файла</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Размери</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Размер на файла</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Цветово пространство</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Дата на промяна</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Позиция в папката</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Изход на дисплея</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Избор на приложение</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Приложения (*.app)</translation>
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
        <translation>EDR · резерв на яркостта %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Линеен sRGB, управляван от ColorSync · без HDR резерв</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR бяло %1 cd/m² · пик %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR бяло %1 cd/m² · пик %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Не може да се инициализира GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU не поддържа RGBA16F текстури.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Не могат да се създадат GPU ресурси.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Не може да се създаде веригата за размяна (swapchain).</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(стойности по подразбиране на Qt, не са измерени)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Настройки</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>По подразбиране на системата</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Език:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Езиците, различни от английски, са машинни преводи, които очакват проверка от носители на езика.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Потвърждаване преди преместване на изображение в кошчето</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Повторно отваряне на последното изображение при стартиране</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Стартиране</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Общи</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Черно</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Тъмносиво</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Сиво</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Светлосиво</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Бяло</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Автоматично скриване на елементите на интерфейса след:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Цветове</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Яркост</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Без</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Лента с инструменти</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Търсене:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>По избор…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Фон:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Език и текст</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Малък</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Среден</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Голям</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Размер на шрифта:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Показване на приветствения екран при стартиране</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Интерфейс на приложението</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Запомняне на размера и позицията на прозореца</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Същото като информационната лента</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Цветове</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Побиране в прозореца</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Побиране по ширина</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Побиране по височина</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Запълване на прозореца</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Действителен размер (100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Мащаб на новото изображение:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Увеличаване на изображенията, по-малки от прозореца</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Запазване на размера</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Напасване към първото изображение</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Напасване към всяко изображение</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Размер на прозореца:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% от екрана</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Най-много:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Името на файла</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Име, позиция и размери</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Име, позиция, размери, размер на файла и мащаб</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Плътност на текста и иконите:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Автоматично скриване на показалеца на мишката, докато е неподвижен</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Прозорец</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Информационен панел</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Хистограма:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Време за изображение:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Показване на лентата с инструменти</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Показване на имената под бутоните</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Автоматично скриване на лентата с инструменти</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Бутони</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Добавяне на разделител</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Премахване на разделител</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Бутони по подразбиране</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Настройки и Изход винаги са последни, в отделна група.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Разделител (винаги)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Разделител</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Малък</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Среден</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Голям</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Размер на миниатюрите:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Рубин</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Без</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Половини</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Третини</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Четвъртини</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Петини</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Шестини</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Осмини</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16 части</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32 части</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Малък</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Среден</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Голям</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Размер:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Изумруд</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Сапфир</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Злато</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Диамант</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Цвят на открояването:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Цвят на открояването</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Мащаб на лупата:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Радиус на лупата:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Управлявайте мащаба на лупата с колелцето на мишката, а радиуса ѝ – с %1 + колелцето на мишката.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Наслагващи слоеве</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Панелите, информационната лента, галерията, лентите с инструменти и страничните бутони</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>За всичко, настроено за автоматично скриване: лентите с инструменти, информационната лента, галерията, панела и показалеца на мишката.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Информационна лента</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Показване на лентата:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Заглавна лента</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Текст на заглавната лента:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Автоматично скриване на информационния панел</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Показване как да се превключва между A и B при стартиране на режима „Редуване A/B“</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Според системата</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Светла тема</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Тъмна тема</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Тема:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Всички поддържани формати</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Само RAW файлове</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Само файлове, различни от RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Само JPEG файлове</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Само PNG файлове</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Само GIF файлове</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Само SVG файлове</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Задаване на разширения</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Филтриране на изображенията:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Автоматично скриване на лентата на слайдшоуто</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Нагоре</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>В центъра</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Позиция:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Показване на сведенията за изображението в подсказка</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Автоматично скриване на галерията</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Дисплей</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Проверки на качеството</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Цвят на променените пиксели:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Цвят на променените пиксели</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Вляво</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Вдясно</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Позиция на формата на сигнала и легендата:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Относно</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Търсене на разширения, формати и декодери</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Търсене</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Галерия (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Увеличаване на миниатюрата под показалеца</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Увеличение:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Разширение</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Формат</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Декодер</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Формати на изображения</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Показване на информационния панел (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Винаги</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Когато показалецът е в горната част</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Полета</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Преместване нагоре</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Преместване надолу</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Полета:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Непрозрачност на фона:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Информация</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>След последното изображение да се продължава с първото</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Щракване върху лявата или дясната страна на прозореца за предишно или следващо изображение</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Изображения</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Ширина на всяка страна:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Име</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Автоматично скриване на информационната лента</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Дата на промяна</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Низходящо</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Сортиране на изображенията по:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Предварително зареждане на следващото и предишното изображение</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Навигация</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Стартиране на слайдшоуто на цял екран</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Показване на галерията</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Автоматично (HDR, когато дисплеят го поддържа)</translation>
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
        <translation>Изход на дисплея:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Цвят &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Команда</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Клавишни комбинации</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Клавишна комбинация:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Алтернативна:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Стандартни за тази команда</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Стандартни за всички команди</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Общо поддържани формати на изображения: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Версия на декодера</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Отказ</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Приложи</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Възстановяване на стандартните</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Показване на информационната лента отгоре (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Слайдшоу (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Лента с инструменти (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Линии на мрежата (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Показване на шахматна дъска зад прозрачните области (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Тоново картографиране на HDR изображения, надвишаващи възможностите на дисплея, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Показване на HDR версията на снимки с gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Открояване на пикселите, променени при отсичане или тоново картографиране (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Предупреждението за гамата сравнява с (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Показване на формата на сигнала (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Показване на предупреждението за гамата (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Запазване на мащаба за следващите изображения (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Взето от: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Цвят на фона</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Намаляване на изображението, за да се побере в GPU (най-много %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU не прие изображението.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Слайдшоуто е спряно</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Файлът не е намерен: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Папката не съдържа изображения във форматите, избрани в Настройки.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Папката не съдържа поддържани изображения.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>В тази папка не са останали изображения.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Папка</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Променен</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Позиция</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>намалено до %1 × %2 за GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Размери</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-битово</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>плаваща запетая</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>алфа</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Формат</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>кадър %1 от %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>кадър %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>на пауза</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Анимация</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Ориентация</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>не се използва (повредени метаданни)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>не се използва (изображението ѝ липсва или е повредено)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>не се използва (неподдържан вид)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>не се използва (няма достатъчно памет)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>до %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>приложена на %1% на този екран</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>изключена</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Цветове</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Яркост</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Без</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Хистограма</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, приложено</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Цвят</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Пик</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR бяло (≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Декодирано за</translation>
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
        <translation>Фотоапарат</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Обектив</translation>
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
        <translation>Експозиция</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Заснето</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>завъртяно на %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>огледално</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>експозиция %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>променените пиксели са подчертани</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Изглед</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Изход</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>тоново картографиране BT.2390 от %1 до %2 cd/m², непроменено до %3 cd/m²</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>отрязано над %1 cd/m²</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Светлини</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>отрязано над %1 cd/m² (цветове извън гамата на изхода)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>отрязано над %1 cd/m² (тоновото картографиране е изключено)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Въведете име.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Това име не е разрешено.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Името не може да съдържа „/“ или „\“.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Името е твърде дълго.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows не позволява това име.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Файл с това име вече съществува.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Отваряне…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Показване в Explorer</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Преместване в кошчето за рециклиране…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Преместване в кошчето за рециклиране</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Отмяна на преместването в кошчето за рециклиране</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Показване във Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Преместване в кошчето…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Преместване в кошчето</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Отмяна на преместването в кошчето</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Показване във файловия мениджър</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Друго приложение…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Преименуване…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Изтриване завинаги…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Копиране на изображението</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Копиране на пътя до файла</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Настройки…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Изход</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Предишно изображение</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Следващо изображение</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Първо изображение</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Последно изображение</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Увеличаване</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Намаляване</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Побиране в прозореца</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Побиране по ширина</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Побиране по височина</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Запълване на прозореца</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Заключване на мащаба</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Действителен размер (100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>На цял екран</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Минимизиране</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Запълване</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Центриране</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Информационен панел</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Информационна лента</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Линии на мрежата</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Показване на линиите на мрежата</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Повече линии на мрежата</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>По-малко линии на мрежата</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Шахматен фон</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Галерия</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Лента с инструменти</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Завъртане надясно</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Завъртане наляво</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Хоризонтално обръщане</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Вертикално обръщане</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Пипета за цвят</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Лупа</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Увеличаване на експозицията (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Намаляване на експозицията (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Нулиране на експозицията</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Тоново картографиране (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Открояване на променените пиксели</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Фалшиви цветове</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Предупреждение за гамата</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Форма на сигнала</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Пауза</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Предишен кадър</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Следващ кадър</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Слайдшоу</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Относно ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Относно Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Отваряне на скорошни</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Изчистване на списъка</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Отваряне с</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Спиране</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Пускане</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Още</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>„%1“ не може да се стартира.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Не са намерени приложения</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Изображение</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Цвят &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Редакция</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Изглед</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Прозорец</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Помощ</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Отмяна</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Преход към</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Помощ</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Изображения (%1);;Всички файлове (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Отваряне на изображение</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Линии на мрежата: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Мащабът е заключен: следващите изображения го запазват</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Мащабът е отключен</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Версия %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Проверка за актуализации</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Програма за преглед на изображения, на която можете да се доверите. Вижте всяко изображение точно такова, каквото го определя файлът му, пиксел по пиксел и бит по бит, в SDR и HDR, под Windows, macOS и Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Тя отваря всичко – от ежедневните JPEG файлове до JPEG XL, AVIF, TIFF, OpenEXR, DPX и RAW от фотоапарати, с анимации, възпроизвеждани в собственото им темпо, а дори най-редките формати се обработват сигурно и изолирано, така че повреден файл не може да срине програмата.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Когато светла част е по-ярка, отколкото дисплеят ви може да покаже, ImageViewer ви казва как я е обработил, вместо тихомълком да решава вместо вас. Всяка версия се проверява спрямо това, което екранът действително получава, така че виждате точно това, което казва файлът.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Копиране на изображението…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Изображението не може да се копира.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Изображението е копирано в клипборда</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Пътят до файла е копиран в клипборда</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Да се премести ли „%1“ в кошчето за рециклиране?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Да се премести ли „%1“ в кошчето?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Отказ</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Не питай отново</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>„%1“ не може да се премести в кошчето за рециклиране.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>„%1“ не може да се премести в кошчето.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>Преместено в кошчето за рециклиране: „%1“</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>Преместено в кошчето: „%1“</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Да се изтрие ли „%1“ завинаги?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Файлът не се премества в кошчето и не може да бъде възстановен.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Изтриване</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>„%1“ не може да се изтрие.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>Изтрито: „%1“</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>„%1“ вече не е в кошчето.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>„%1“ не може да се възстанови: вече съществува файл с това име.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>„%1“ не може да се възстанови.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>Възстановено: „%1“</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Преименуване</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Ново име</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Ново име:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>„%1“ не може да се преименува.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Преименувано на „%1“</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Лицензирано под Apache License, версия 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Лицензите на компонентите на трети страни са в папката &lt;i&gt;third-party&lt;/i&gt;, инсталирана с приложението.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Анимацията е на пауза</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Анимацията се възпроизвежда</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Слайдшоу: ново изображение на всеки %1 с</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Слайдшоуто е на пауза</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Копиране</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Мащаб на лупата: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Радиус на лупата: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Копирано: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Сравнение A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Показване на сравнението</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Разделител</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Редуване A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Едно до друго</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Разлика</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Зареждане на изображение A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Зареждане на изображение B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Размяна на A и B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Зареждане на изображение B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Зареждане на изображение A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>няма изображение с това име</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Щракнете с мишката, за да превключвате между изображенията A и B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Щракнете с мишката или натиснете %1, за да превключвате между изображенията A и B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Да не се показва отново</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Гама за предупреждението</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>не е измерено</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Над пика на този екран</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Извън гамата</translation>
    </message>
</context>
</TS>
