<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ru" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>недопустимый профиль ICC</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>неподдерживаемое цветовое пространство ICC для данных RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>не удаётся построить цветовое преобразование из профиля ICC</translation>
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
        <translation>%1 (обрезано до sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (с плавающей точкой)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 бит)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Яркость</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Пиксель</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Щёлкните по изображению, чтобы взять цвет.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>изображение слишком велико для доступной памяти (требуется %1 ГБ, ограничение %2 ГБ)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(без описания)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>линейное, координаты цветности из файла</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>линейное BT.709 (предполагается: координаты цветности в файле недопустимы)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (назначено декодером)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, преобразовано без управления цветом</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>линейное BT.709 (предполагается)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (предполагается)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>файл слишком велик для чтения (%1 ГБ; не более %2 ГБ)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>повреждённый, усечённый или неподдерживаемый файл</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>недопустимые размеры (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (метаданные файла, через Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>повреждённый, усечённый или неподдерживаемый файл %1</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>пользовательские основные цвета</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Не удаётся декодировать &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (предполагается: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Недостаточно памяти для декодирования изображения.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Ошибка декодирования: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Для изображений HEIC нужны расширения Microsoft «HEIF Image Extensions» и «HEVC Video Extensions» из Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Для изображений HEIC нужен декодер HEVC, которого ImageViewer в этой системе не содержит (патенты); сначала преобразуйте их в другой формат.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>декодер работал дольше %1 с и был остановлен</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Имя файла</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Размеры</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Размер файла</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Цветовое пространство</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Дата изменения</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Позиция в папке</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Режим вывода</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Выбор приложения</translation>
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
        <translation>EDR · запас яркости %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>Линейный sRGB под управлением ColorSync · без запаса яркости HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · белый SDR %1 nits · пик %2 nits</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · белый SDR %1 nits · пик %2 nits</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Не удаётся инициализировать GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU не поддерживает текстуры RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Не удаётся создать ресурсы GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Не удаётся создать цепочку буферов (swapchain).</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(значения Qt по умолчанию, не измерены)</translation>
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
        <translation>Как в системе</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Язык:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Все языки, кроме английского, переведены машинным способом и ожидают проверки носителями языка.</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Запуск</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Открывать последнее изображение при запуске</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Показывать, как переключаться между A и B, при запуске режима «Поочерёдно A/B»</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Общие</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Как в системе</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Светлая тема</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Тёмная тема</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Тема:</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Чёрный</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Тёмно-серый</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Серый</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Светло-серый</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Белый</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Автоматически скрывать элементы интерфейса через:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Цвета</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Яркость</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Нет</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Заголовок окна</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Текст заголовка окна:</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Вверх</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>По центру</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Положение:</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Панель инструментов</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Дисплей</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Проверки качества</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Цвет изменённых пикселей:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Цвет изменённых пикселей</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Слева</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Справа</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Положение формы сигнала и легенды:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>О программе</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Другой…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Фон:</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Запоминать размер и положение окна</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Запрашивать подтверждение перед перемещением изображения в Корзину</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Окно</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Время на изображение:</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Увеличивать миниатюру под указателем</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Увеличение:</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Показывать информационную панель (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Всегда</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Когда указатель находится вверху</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Поля</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Вверх</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Вниз</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Поля:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Непрозрачность фона:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> с</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Маленький</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Средний</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Большой</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Размер шрифта:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Показывать приветственный экран при запуске</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>По размеру окна</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Цвета</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>По ширине окна</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>По высоте окна</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Заполнить окно</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Фактический размер (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Масштаб нового изображения:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Увеличивать изображения, которые меньше окна</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Сохранять размер</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>По первому изображению</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>По каждому изображению</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Размер окна:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % от экрана</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Не более:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Имя файла</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Имя, позиция и размеры</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Имя, позиция, размеры, размер файла и масштаб</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Масштаб лупы:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Масштаб лупы меняется колесом мыши, её радиус — %1 + колесом мыши.</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Непрозрачность текста и значков:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Автоматически скрывать указатель мыши, пока он неподвижен</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Информационная панель</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Гистограмма:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Автоматически скрывать информационную панель</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Информация</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>После последнего изображения переходить к первому</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Изображения</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Переход к предыдущему или следующему изображению щелчком по левой или правой части окна</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Показывать панель инструментов</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Показывать названия под кнопками</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Автоматически скрывать панель инструментов</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Кнопки</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Добавить разделитель</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Удалить разделитель</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Кнопки по умолчанию</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Настройки и Выход всегда стоят последними, отдельной группой.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Разделитель (всегда)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Разделитель</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Маленькие</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Средние</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Большие</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Размер миниатюр:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Рубин</translation>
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
        <translation>Золото</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Бриллиант</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Цвет выделения:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Цвет выделения</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Поиск по расширениям, форматам и декодерам</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Поиск</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Галерея (%1)</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Ширина зоны с каждой стороны:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Язык и текст</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Интерфейс приложения</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Как информационная строка</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Нет</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Половины</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Трети</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Четверти</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Пятые доли</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Шестые доли</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Восьмые доли</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Шестнадцатые доли</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Тридцать вторые доли</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Маленький</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Средний</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Большой</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Размер:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Радиус лупы:</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Слои оверлея</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Панели, информационная строка, галерея, панели инструментов и боковые кнопки</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Для всего, что скрывается автоматически: панелей инструментов, информационной строки, галереи, информационной панели и указателя мыши.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Информационная строка</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Показывать строку:</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Автоматически скрывать информационную строку</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Все поддерживаемые форматы</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Только файлы RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Только файлы, кроме RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Только файлы JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Только файлы PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Только файлы GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Только файлы SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Указать расширения</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Фильтр изображений:</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Дата изменения</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>По убыванию</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Сортировать изображения по:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Заранее загружать следующее и предыдущее изображения</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Запускать слайд-шоу в полноэкранном режиме</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Автоматически скрывать панель слайд-шоу</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Показывать сведения об изображении во всплывающей подсказке</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Автоматически скрывать галерею</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Поиск:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Расширение</translation>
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
        <translation>Форматы изображений</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Навигация</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Показывать галерею</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Автоматически (HDR, если дисплей поддерживает)</translation>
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
        <translation>Режим вывода:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Цвет &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Команда</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Горячие клавиши</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Сочетание клавиш:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Альтернативное:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>По умолчанию для этой команды</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>По умолчанию для всех команд</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Всего поддерживаемых форматов изображений: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Версия декодера</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>ОК</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Отмена</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Применить</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Восстановить значения по умолчанию</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Показывать информационную строку вверху (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Слайд-шоу (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Панель инструментов (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Линии сетки (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Показывать шахматный фон в прозрачных областях (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Применять тональную компрессию к HDR-изображениям, превышающим возможности дисплея, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Показывать HDR-версию фотографий с картой усиления (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Выделять пиксели, изменённые отсечением или тональной компрессией (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Предупреждение об охвате сравнивает с (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Показывать форму сигнала (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Показывать предупреждение об охвате (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Сохранять масштаб для следующих изображений (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Взято у: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Цвет фона</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>File not found: %1</source>
        <translation>Файл не найден: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>В папке нет изображений в форматах, выбранных в настройках.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>В папке нет поддерживаемых изображений.</translation>
    </message>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Уменьшение изображения под ограничения GPU (не более %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU не принял изображение.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Слайд-шоу остановлено</translation>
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
        <translation>Изменён</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Позиция</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 Мп</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>уменьшено до %1 × %2 для GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Размеры</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>с плавающей точкой</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>альфа-канал</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Формат</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>кадр %1 из %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>кадр %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>на паузе</translation>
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
        <translation>не используется (повреждённые метаданные)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>не используется (её изображение отсутствует или повреждено)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>не используется (неподдерживаемый вид)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>не используется (недостаточно памяти)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>до %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>применена на %1 % на этом экране</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>отключена</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, применена</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Цвет</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Пик</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× белого SDR (≈%2 nits)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Декодировано за</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1 мс</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>Карта усиления</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Камера</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Объектив</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1 с</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1 мм</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>Экспозиция</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Дата съёмки</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>повёрнуто на %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>отражено</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Вывод</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>тональная компрессия BT.2390 с %1 до %2 nits, без изменений до %3 nits</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>обрезка выше %1 nits</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Света</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>обрезка выше %1 nits (цвета за пределами выходного цветового охвата)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>обрезка выше %1 nits (тональная компрессия отключена)</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Цвета</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Яркость</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Нет</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Гистограмма</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>экспозиция %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>изменённые пиксели выделены</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 бит</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Введите имя.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Это имя недопустимо.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Имя не может содержать «/» или «\».</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Слишком длинное имя.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows не допускает такое имя.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Файл с таким именем уже существует.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Открыть…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Показать в Проводнике</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Переместить в Корзину…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Переместить в Корзину</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Отменить перемещение в Корзину</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Показать в Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Переместить в Корзину…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Переместить в Корзину</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Отменить перемещение в Корзину</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Показать в файловом менеджере</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Другое приложение…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Переименовать…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Удалить навсегда…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Копировать изображение</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Копировать путь к файлу</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Настройки…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Выход</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Предыдущее изображение</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Следующее изображение</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Первое изображение</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Последнее изображение</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Увеличить</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Уменьшить</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>По размеру окна</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>По ширине окна</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>По высоте окна</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Заполнить окно</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Зафиксировать масштаб</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Фактический размер (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Полноэкранный режим</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Свернуть</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Заполнить</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>По центру</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Информационная панель</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Информационная строка</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Линии сетки</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Показать линии сетки</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Больше линий сетки</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Меньше линий сетки</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Шахматный фон</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Галерея</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Панель инструментов</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Повернуть вправо</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Повернуть влево</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Отразить по горизонтали</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Отразить по вертикали</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Пипетка</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Лупа</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Увеличить экспозицию (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Уменьшить экспозицию (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Сбросить экспозицию</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Тональная компрессия (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Карта усиления HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Выделять изменённые пиксели</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Ложные цвета</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Предупреждение об охвате</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Форма сигнала</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Пауза</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Предыдущий кадр</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Следующий кадр</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Слайд-шоу</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>О программе ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>О Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Открыть недавние</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Очистить список</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Открыть с помощью</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Остановить</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Продолжить</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Ещё</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Не удалось запустить «%1».</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Приложения не найдены</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Перейти к</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Линии сетки: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Масштаб зафиксирован: следующие изображения сохранят его</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Фиксация масштаба снята</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Версия %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Проверить обновления</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Программа просмотра изображений, которой можно доверять. Каждое изображение именно таким, каким его задаёт файл, пиксель за пикселем и бит за битом, в SDR и HDR, в Windows, macOS и Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Она открывает всё — от повседневных JPEG до JPEG XL, AVIF, TIFF, OpenEXR, DPX и RAW с фотокамер, воспроизводит анимацию в её собственном темпе, а даже самые редкие форматы обрабатываются безопасно и изолированно, так что повреждённый файл не сможет обрушить программу.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Когда яркий участок светлее, чем может показать ваш дисплей, ImageViewer сообщает, как он с ним поступил, а не решает за вас втихую. Каждая сборка проверяется по тому, что экран получает на самом деле, поэтому вы видите ровно то, что говорит файл.</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Удалить файл «%1» навсегда?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Файл не будет перемещён в Корзину, и его нельзя будет восстановить.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Не удаётся удалить файл «%1».</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>Файл «%1» удалён</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>Файла «%1» больше нет в Корзине.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Не удаётся восстановить файл «%1»: файл с таким именем уже существует.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Не удаётся восстановить файл «%1».</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>Файл «%1» восстановлен</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Новое имя</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Не удаётся переименовать файл «%1».</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Файл переименован в «%1»</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Вид</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Изображение</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Цвет &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Справка</translation>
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
        <translation>Правка</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Вид</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Окно</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Справка</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Отменить</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Изображения (%1);;Все файлы (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Открыть изображение</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Копирование изображения…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Не удаётся скопировать изображение.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Изображение скопировано в буфер обмена</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Путь к файлу скопирован в буфер обмена</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Переместить файл «%1» в Корзину?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Переместить файл «%1» в Корзину?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Отмена</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Больше не спрашивать</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Не удаётся переместить файл «%1» в Корзину.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Не удаётся переместить файл «%1» в Корзину.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>Файл «%1» перемещён в Корзину</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>Файл «%1» перемещён в Корзину</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>В этой папке не осталось изображений.</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Распространяется по лицензии Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Лицензии сторонних компонентов находятся в папке &lt;i&gt;third-party&lt;/i&gt;, установленной вместе с приложением.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>ОК</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Анимация приостановлена</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Анимация воспроизводится</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Слайд-шоу: новое изображение каждые %1 с</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Слайд-шоу приостановлено</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Копировать</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Масштаб лупы: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Радиус лупы: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Скопировано: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Сравнение A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Показать сравнение</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Разделитель</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Поочерёдно A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Рядом</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Разница</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Загрузить изображение A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Загрузить изображение B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Поменять A и B местами</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Загрузить изображение B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Загрузить изображение A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>нет изображения с таким именем</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Щёлкните мышью, чтобы переключаться между изображениями A и B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Щёлкните мышью или нажмите %1, чтобы переключаться между изображениями A и B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Больше не показывать</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Охват для предупреждения</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>не измерено</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Выше пика этого экрана</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Вне охвата</translation>
    </message>
</context>
</TS>
