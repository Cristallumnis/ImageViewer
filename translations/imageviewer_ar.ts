<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ar" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>ملف تعريف ICC غير صالح</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>مساحة ألوان ICC غير مدعومة لبيانات RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>تعذر إنشاء تحويل ألوان من ملف تعريف ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>الملف</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (مقصوص إلى sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (فاصلة عائمة)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 بت)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>الإضاءة</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>البكسل</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>انقر على الصورة لالتقاط لون.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>الصورة كبيرة جداً بالنسبة إلى الذاكرة المتاحة (تحتاج إلى %1 غيغابايت، والحد الأقصى %2 غيغابايت)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(لا يوجد وصف)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>خطي، الإحداثيات اللونية من الملف</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>BT.709 خطي (مفترض: الإحداثيات اللونية في الملف غير صالحة)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (حددته وحدة فك الترميز)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK، محوَّل دون إدارة الألوان</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>BT.709 خطي (مفترض)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (مفترض)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>الملف كبير جداً للقراءة (%1 غيغابايت؛ الحد الأقصى %2 غيغابايت)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>ملف تالف أو مقطوع أو غير مدعوم</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>أبعاد غير صالحة (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (بيانات تعريف الملف، عبر Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>ملف %1 تالف أو مقطوع أو غير مدعوم</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>ألوان أساسية مخصصة</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>تعذر فك الترميز &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (مفترض: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>لا تتوفر ذاكرة كافية لفك ترميز الصورة.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>خطأ في فك الترميز: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>تحتاج صور HEIC إلى إضافتي Microsoft ‏«HEIF Image Extensions» و«HEVC Video Extensions» من Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>تحتاج صور HEIC إلى مفكّك ترميز HEVC، لا يتضمّنه ImageViewer على هذا النظام (براءات اختراع)؛ حوّلها أولاً إلى تنسيق آخر.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>استغرق مفكّك الترميز أكثر من %1 ث فأُوقف</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>اسم الملف</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>الأبعاد</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>حجم الملف</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>مساحة الألوان</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>تاريخ التعديل</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>الموضع في المجلد</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>إخراج الشاشة</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>اختيار تطبيق</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>التطبيقات (*.app)</translation>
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
        <translation>EDR · هامش السطوع %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>sRGB خطي يديره ColorSync · بلا هامش سطوع HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · أبيض SDR %1 nits · الذروة %2 nits</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · أبيض SDR %1 nits · الذروة %2 nits</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>تعذرت تهيئة GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>لا يدعم GPU خامات RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>تعذر إنشاء موارد GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>تعذر إنشاء سلسلة التبديل (swapchain).</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(القيم الافتراضية لـ Qt، غير مقيسة)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>الإعدادات</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>الإعداد الافتراضي للنظام</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>اللغة:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>اللغات الأخرى غير الإنجليزية ترجمات آلية بانتظار مراجعة الناطقين الأصليين بها.</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>بدء التشغيل</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>إعادة فتح آخر صورة عند بدء التشغيل</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>إظهار طريقة التبديل بين A وB عند بدء وضع تناوب A/B</translation>
    </message>
    <message>
        <source>General</source>
        <translation>عام</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>اتباع النظام</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>سمة فاتحة</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>سمة داكنة</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>السمة:</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>أسود</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>رمادي داكن</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>رمادي</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>رمادي فاتح</translation>
    </message>
    <message>
        <source>White</source>
        <translation>أبيض</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>إخفاء عناصر الواجهة تلقائيًا بعد:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>الألوان</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>الإضاءة</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>بلا</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>شريط العنوان</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>نص شريط العنوان:</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>للأعلى</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>في المنتصف</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>الموضع:</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>شريط الأدوات</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>الشاشة</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>فحوصات الجودة</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>لون وحدات البكسل المعدلة:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>لون وحدات البكسل المعدلة</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>اليسار</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>اليمين</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>موضع الشكل الموجي ووسيلة الإيضاح:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>حول</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>مخصص…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>الخلفية:</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>تذكر حجم النافذة وموضعها</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>التأكيد قبل نقل صورة إلى سلة المهملات</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>النافذة</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>المدة لكل صورة:</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>تكبير الصورة المصغرة تحت المؤشر</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>التكبير:</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>إظهار لوحة المعلومات (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>دائماً</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>عندما يكون المؤشر في الأعلى</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>الحقول</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>نقل لأعلى</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>نقل لأسفل</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>الحقول:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>عتامة الخلفية:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> ث</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>صغير</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>متوسط</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>كبير</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>حجم الخط:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>إظهار شاشة الترحيب عند بدء التشغيل</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>ملاءمة النافذة</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>الألوان</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>ملاءمة العرض</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>ملاءمة الارتفاع</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>ملء النافذة</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>الحجم الفعلي (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>التكبير عند فتح صورة جديدة:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>تكبير الصور الأصغر من النافذة</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>الإبقاء على حجمها</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>ملاءمتها للصورة الأولى</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>ملاءمتها لكل صورة</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>حجم النافذة:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % من الشاشة</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>الحد الأقصى:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>اسم الملف</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>الاسم والموضع والأبعاد</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>الاسم والموضع والأبعاد وحجم الملف والتكبير</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>تكبير العدسة المكبرة:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>تحكّم في تكبير العدسة المكبرة بعجلة الفأرة، وفي نصف قطرها بـ %1 + عجلة الفأرة.</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>عتامة النص والأيقونات:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>إخفاء مؤشر الفأرة تلقائيًا ما دام ساكنًا</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>لوحة المعلومات</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>المدرج التكراري:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>إخفاء لوحة المعلومات تلقائيًا</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>المعلومات</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>بعد آخر صورة، المتابعة من الصورة الأولى</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>الصور</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>النقر على الجانب الأيسر أو الأيمن من النافذة لعرض الصورة السابقة أو التالية</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>إظهار شريط الأدوات</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>إظهار الأسماء تحت الأزرار</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>إخفاء شريط الأدوات تلقائيًا</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>الأزرار</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>إضافة فاصل</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>إزالة الفاصل</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>الأزرار الافتراضية</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>تأتي الإعدادات والإنهاء دائمًا في النهاية، في مجموعة خاصة بهما.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>فاصل (دائمًا)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>فاصل</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>صغير</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>متوسط</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>كبير</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>حجم الصور المصغرة:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>ياقوت أحمر</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>زمرد</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>ياقوت أزرق</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>ذهبي</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>ماسي</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>لون التمييز:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>لون التمييز</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>ابحث في الامتدادات والصيغ ومفككات الترميز</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>بحث</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>المعرض (%1)</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>عرض كل جانب:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>الاسم</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>اللغة والنص</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>واجهة التطبيق</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>مثل شريط المعلومات</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>بلا</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>أنصاف</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>أثلاث</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>أرباع</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>أخماس</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>أسداس</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>أثمان</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>أجزاء من ستة عشر</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>أجزاء من اثنين وثلاثين</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>صغير</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>متوسط</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>كبير</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>الحجم:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>نصف قطر العدسة المكبرة:</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>طبقات التراكب</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>اللوحات وشريط المعلومات والمعرض وأشرطة الأدوات والأزرار الجانبية</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>لكل ما ضُبط على الإخفاء التلقائي: أشرطة الأدوات وشريط المعلومات والمعرض واللوحة ومؤشر الفأرة.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>شريط المعلومات</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>عرض الشريط:</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>إخفاء شريط المعلومات تلقائيًا</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>كل التنسيقات المدعومة</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>ملفات RAW فقط</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>الملفات غير RAW فقط</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>ملفات JPEG فقط</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>ملفات PNG فقط</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>ملفات GIF فقط</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>ملفات SVG فقط</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>تحديد الامتدادات</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>تصفية الصور:</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>تاريخ التعديل</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>الحجم</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>تنازلي</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>ترتيب الصور حسب:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>تحميل الصورة التالية والسابقة مسبقاً</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>بدء عرض الشرائح في وضع ملء الشاشة</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>إخفاء شريط أدوات العرض التلقائي تلقائيًا</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>عرض معلومات الصورة في التلميح</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>إخفاء المعرض تلقائيًا</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>بحث:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>الامتداد</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>التنسيق</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>مفكك الترميز</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>تنسيقات الصور</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>التنقل</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>إظهار المعرض</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>تلقائي (HDR عندما تدعمه الشاشة)</translation>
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
        <translation>إخراج الشاشة:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>الألوان &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>الأمر</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>الاختصارات</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>الاختصار:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>اختصار بديل:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>الافتراضي لهذا الأمر</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>الافتراضي لجميع الأوامر</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>إجمالي تنسيقات الصور المدعومة: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>إصدار مفكك الترميز</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>موافق</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>إلغاء الأمر</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>تطبيق</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>استعادة الإعدادات الافتراضية</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>إظهار شريط المعلومات في الأعلى (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>عرض الشرائح (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>شريط الأدوات (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>خطوط الشبكة (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>إظهار نمط رقعة الشطرنج خلف المناطق الشفافة (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>تطبيق تعيين الدرجات اللونية على صور HDR التي تتجاوز قدرة الشاشة, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>إظهار نسخة HDR من الصور الفوتوغرافية التي تحتوي على gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>تمييز وحدات البكسل المعدلة بالقص أو تعيين الدرجات اللونية (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>تحذير نطاق الألوان يقارن مع (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>إظهار الشكل الموجي (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>إظهار تحذير نطاق الألوان (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>الاحتفاظ بالتكبير للصور التالية (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>أُخذ من: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>لون الخلفية</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>File not found: %1</source>
        <translation>لم يتم العثور على الملف: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>لا يحتوي المجلد على صور بالتنسيقات المختارة في الإعدادات.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>لا يحتوي المجلد على أي صور مدعومة.</translation>
    </message>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>جارٍ تصغير الصورة لتلائم GPU (%1 px كحد أقصى)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>لم يقبل GPU الصورة.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>توقف عرض الشرائح</translation>
    </message>
    <message>
        <source>File</source>
        <translation>الملف</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>المجلد</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>الحجم</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>آخر تعديل</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>الموضع</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 ميغابكسل</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>تم التصغير إلى %1 × %2 لأجل GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>الأبعاد</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>فاصلة عائمة</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>ألفا</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>الصيغة</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>الإطار %1 من %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>الإطار %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>متوقف مؤقتًا</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>الرسوم المتحركة</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>الاتجاه</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>غير مستخدمة (بيانات وصفية تالفة)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>غير مستخدمة (صورتها مفقودة أو تالفة)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>غير مستخدمة (نوع غير مدعوم)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>غير مستخدمة (لا تتوفر ذاكرة كافية)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>حتى %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>مطبَّقة بنسبة %1 % على هذه الشاشة</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>متوقفة</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1، مطبق</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>اللون</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>الذروة</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× أبيض SDR (≈%2 nits)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>تم فك الترميز خلال</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1 مللي ثانية</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>Gain map</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>الكاميرا</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>العدسة</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1 ث</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1 مم</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>التعريض</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>تاريخ الالتقاط</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>مدوَّرة %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>معكوسة</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>الإخراج</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>تعيين الدرجات اللونية BT.2390 من %1 إلى %2 nits، دون تغيير حتى %3 nits</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>مقصوص فوق %1 nits</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>الإضاءات العالية</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>مقصوص فوق %1 nits (ألوان خارج نطاق ألوان الإخراج)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>مقصوص فوق %1 nits (تعيين الدرجات اللونية متوقف)</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>الألوان</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>الإضاءة</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>بلا</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>المدرج التكراري</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>التعريض %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>وحدات البكسل المعدلة مميزة</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 بت</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>أدخل اسماً.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>هذا الاسم غير مسموح به.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>لا يمكن أن يحتوي الاسم على «/» أو «\».</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>الاسم طويل جداً.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>لا يسمح Windows بهذا الاسم.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>يوجد ملف بهذا الاسم بالفعل.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>فتح…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>إظهار في مستكشف الملفات</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>نقل إلى سلة المحذوفات…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>نقل إلى سلة المحذوفات</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>التراجع عن النقل إلى سلة المحذوفات</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>إظهار في Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>نقل إلى سلة المهملات…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>نقل إلى سلة المهملات</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>التراجع عن النقل إلى سلة المهملات</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>إظهار في مدير الملفات</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>تطبيق آخر…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>إعادة تسمية…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>حذف نهائي…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>نسخ الصورة</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>نسخ مسار الملف</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>الإعدادات…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>إنهاء</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>الصورة السابقة</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>الصورة التالية</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>الصورة الأولى</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>الصورة الأخيرة</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>تكبير</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>تصغير</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>ملاءمة النافذة</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>ملاءمة العرض</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>ملاءمة الارتفاع</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>ملء النافذة</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>قفل التكبير</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>الحجم الفعلي (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>ملء الشاشة</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>تصغير النافذة</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>ملء</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>توسيط</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>لوحة المعلومات</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>شريط المعلومات</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>خطوط الشبكة</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>إظهار خطوط الشبكة</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>خطوط شبكة أكثر</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>خطوط شبكة أقل</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>خلفية رقعة الشطرنج</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>المعرض</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>شريط الأدوات</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>تدوير لليمين</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>تدوير لليسار</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>قلب أفقياً</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>قلب عمودياً</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>منتقي الألوان</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>العدسة المكبرة</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>زيادة التعريض (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>تقليل التعريض (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>إعادة تعيين التعريض</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>تعيين الدرجات اللونية (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map لنسخة HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>تمييز وحدات البكسل المعدلة</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>ألوان زائفة</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>تحذير نطاق الألوان</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>الشكل الموجي</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>إيقاف مؤقت</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>الإطار السابق</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>الإطار التالي</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>عرض الشرائح</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>حول ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>حول Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>فتح الأخيرة</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>مسح القائمة</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>فتح باستخدام</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>إيقاف</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>تشغيل</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>المزيد</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>تعذر تشغيل «%1».</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>لم يتم العثور على تطبيقات</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>انتقال إلى</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>خطوط الشبكة: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>تم قفل التكبير: ستحتفظ به الصور التالية</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>تم إلغاء قفل التكبير</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>الإصدار %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>التحقق من وجود تحديثات</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>عارض صور يمكنك الوثوق به. شاهد كل صورة تمامًا كما يعرّفها ملفها، بكسلًا ببكسل وبتًا ببت، بنطاقي SDR وHDR، على Windows وmacOS وLinux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>يفتح كل شيء، من صور JPEG اليومية إلى JPEG XL وAVIF وTIFF وOpenEXR وDPX وصور RAW من الكاميرات، مع تشغيل الرسوم المتحركة بإيقاعها الخاص، وحتى أندر الصيغ تُعالَج بأمان وبمعزل عن العارض، فلا يستطيع ملف تالف أن يُسقطه.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>عندما تكون منطقة ساطعة أشد سطوعًا مما تستطيع شاشتك عرضه، يخبرك ImageViewer كيف تعامل معها بدلًا من أن يقرر عنك بصمت. يُتحقَّق من كل إصدار مقابل ما تتلقاه الشاشة فعلًا، لذا فإن ما تراه هو بالضبط ما يقوله الملف.</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>هل تريد حذف «%1» نهائياً؟</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>لن يُنقل الملف إلى سلة المهملات ولا يمكن استعادته.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>حذف</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>تعذر حذف «%1».</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>تم حذف «%1»</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>لم يعد «%1» في سلة المهملات.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>تعذرت استعادة «%1»: يوجد ملف بهذا الاسم.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>تعذرت استعادة «%1».</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>تمت استعادة «%1»</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>إعادة تسمية</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>الاسم الجديد</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>الاسم الجديد:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>تعذرت إعادة تسمية «%1».</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>تمت إعادة التسمية إلى «%1»</translation>
    </message>
    <message>
        <source>View</source>
        <translation>عرض</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>الصورة</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>الألوان &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>تعليمات</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>ملف</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>تحرير</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>عرض</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>نافذة</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>مساعدة</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>تراجع</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>الصور (%1);;كافة الملفات (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>فتح صورة</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>جارٍ نسخ الصورة…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>تعذر نسخ الصورة.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>تم نسخ الصورة إلى الحافظة</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>تم نسخ مسار الملف إلى الحافظة</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>هل تريد نقل «%1» إلى سلة المحذوفات؟</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>هل تريد نقل «%1» إلى سلة المهملات؟</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>إلغاء الأمر</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>عدم السؤال مرة أخرى</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>تعذر نقل «%1» إلى سلة المحذوفات.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>تعذر نقل «%1» إلى سلة المهملات.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>تم نقل «%1» إلى سلة المحذوفات</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>تم نقل «%1» إلى سلة المهملات</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>لم تعد هناك صور في هذا المجلد.</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>مرخص بموجب Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>توجد تراخيص مكونات الجهات الخارجية في المجلد &lt;i&gt;third-party&lt;/i&gt; المثبت مع التطبيق.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>موافق</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>الرسوم المتحركة متوقفة مؤقتًا</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>الرسوم المتحركة قيد التشغيل</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>عرض الشرائح: صورة جديدة كل %1 ث</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>عرض الشرائح متوقف مؤقتًا</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>نسخ</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>تكبير العدسة المكبرة: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>نصف قطر العدسة المكبرة: %1 بكسل</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>تم النسخ: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>مقارنة A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>إظهار المقارنة</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>فاصل</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>تناوب A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>جنبًا إلى جنب</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>الفرق</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>تحميل الصورة A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>تحميل الصورة B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>مبادلة A وB</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>تحميل الصورة B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>تحميل الصورة A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>لا توجد صورة بهذا الاسم</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>انقر بالفأرة للتبديل بين الصورتين A وB.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>انقر بالفأرة أو اضغط %1 للتبديل بين الصورتين A وB.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>عدم الإظهار مرة أخرى</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>نطاق ألوان التحذير</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>غير مقيسة</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>فوق ذروة هذه الشاشة</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>خارج نطاق الألوان</translation>
    </message>
</context>
</TS>
