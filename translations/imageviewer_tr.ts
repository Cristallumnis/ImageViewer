<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="tr" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>geçersiz ICC profili</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>RGBA verisi için desteklenmeyen ICC renk uzayı</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>ICC profilinden renk dönüşümü oluşturulamıyor</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Dosya</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (sRGB’ye kırpıldı)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (kayan nokta)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bit)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Parlaklık</translation>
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
        <translation>Bir renk almak için görüntüye tıklayın.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>görüntü, kullanılabilir bellek için çok büyük (%1 GB gerekli, sınır %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(açıklama yok)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>doğrusal, renklilik koordinatları dosyadan</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>doğrusal BT.709 (varsayıldı: dosyanın renklilik koordinatları geçersiz)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (kod çözücü tarafından atandı)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, renk yönetimi olmadan dönüştürüldü</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>doğrusal BT.709 (varsayıldı)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (varsayıldı)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>dosya okunamayacak kadar büyük (%1 GB; en fazla %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>hasarlı, eksik veya desteklenmeyen dosya</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>geçersiz boyutlar (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (dosya üst verisi, Qt aracılığıyla)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>hasarlı, eksik veya desteklenmeyen %1 dosyası</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>özel ana renkler</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>&quot;%1&quot; çözülemiyor: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (varsayıldı: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Görüntüyü çözmek için yeterli bellek yok.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Kod çözme hatası: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC görüntüleri için Microsoft Store&apos;dan Microsoft&apos;un “HEIF Image Extensions” ve “HEVC Video Extensions” uzantıları gerekir.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC görüntüleri için bir HEVC kod çözücü gerekir; ImageViewer bunu bu sistemde içermez (patentler). Önce bunları başka bir biçime dönüştürün.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>kod çözücü %1 sn&apos;den uzun sürdü ve durduruldu</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Dosya adı</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Boyutlar</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Dosya boyutu</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Renk uzayı</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Değiştirilme tarihi</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Klasördeki konum</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Ekran çıkışı</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Uygulama seç</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Uygulamalar (*.app)</translation>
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
        <translation>EDR · üst pay %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>ColorSync tarafından yönetilen doğrusal sRGB · HDR üst payı yok</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR beyazı %1 cd/m² · tepe %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR beyazı %1 cd/m² · tepe %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>GPU (QRhi) başlatılamıyor.</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU, RGBA16F dokularını desteklemiyor.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>GPU kaynakları oluşturulamıyor.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Takas zinciri oluşturulamıyor.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt varsayılanları, ölçülmedi)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Ayarlar</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Sistem varsayılanı</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Dil:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>İngilizce dışındaki diller, ana dili konuşanların incelemesini bekleyen makine çevirileridir.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Bir görüntüyü çöp kutusuna taşımadan önce onay iste</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Başlangıçta son görüntüyü yeniden aç</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Başlangıç</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Genel</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Siyah</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Koyu gri</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Gri</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Açık gri</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Beyaz</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Arayüz öğelerini şu süreden sonra otomatik gizle:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Renkler</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Parlaklık</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Yok</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Araç çubuğu</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Ara:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Özel…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Arka plan:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Dil ve metin</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Küçük</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Orta</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Büyük</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Yazı tipi boyutu:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Başlangıçta karşılama ekranını göster</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Uygulama arayüzü</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Pencere boyutunu ve konumunu hatırla</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Bilgi çubuğuyla aynı</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Renkler</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Pencereye sığdır</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Genişliğe sığdır</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Yüksekliğe sığdır</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Pencereyi doldur</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Gerçek boyut (%100)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Yeni görüntünün yakınlaştırması:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Pencereden küçük görüntüleri büyüt</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Boyutunu koru</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>İlk görüntüye sığdır</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Her görüntüye sığdır</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Pencere boyutu:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% ekran</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>En fazla:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Dosya adı</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Ad, konum ve boyutlar</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Ad, konum, boyutlar, dosya boyutu ve yakınlaştırma</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Metin ve simge opaklığı:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Fare işaretçisini hareketsizken otomatik gizle</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Pencere</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Bilgi paneli</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Görüntü başına süre:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Araç çubuğunu göster</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Adları düğmelerin altında göster</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Araç çubuğunu otomatik gizle</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Düğmeler</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Ayırıcı ekle</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Ayırıcıyı kaldır</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Varsayılan düğmeler</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Ayarlar ve Çık her zaman sonda, kendi gruplarında yer alır.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Ayırıcı (her zaman)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Ayırıcı</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Küçük</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Orta</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Büyük</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Küçük resim boyutu:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Yakut</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Yok</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>2 parça</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>3 parça</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>4 parça</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>5 parça</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>6 parça</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>8 parça</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16 parça</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32 parça</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Küçük</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Orta</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Büyük</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Boyut:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Zümrüt</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Altın</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Elmas</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Vurgu rengi:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Vurgu Rengi</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Büyüteç yakınlaştırması:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Büyüteç yarıçapı:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Büyüteç yakınlaştırmasını fare tekerleğiyle, yarıçapını %1 + fare tekerleğiyle denetleyin.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Bindirme katmanları</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Paneller, bilgi çubuğu, galeri, araç çubukları ve yan düğmeler</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Otomatik gizlenmek üzere ayarlanan her şey için: araç çubukları, bilgi çubuğu, galeri, panel ve fare işaretçisi.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Bilgi çubuğu</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Çubuğu göster:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Başlık çubuğu</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Başlık çubuğu metni:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Bilgi panelini otomatik gizle</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>A/B dönüşümlü başladığında A ile B arasında nasıl geçiş yapılacağını göster</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Sistemi izle</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Açık tema</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Koyu tema</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Desteklenen tüm biçimler</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Yalnızca RAW dosyaları</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Yalnızca RAW olmayan dosyalar</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Yalnızca JPEG dosyaları</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Yalnızca PNG dosyaları</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Yalnızca GIF dosyaları</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Yalnızca SVG dosyaları</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Uzantıları belirt</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Görüntüleri filtrele:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Slayt gösterisi araç çubuğunu otomatik gizle</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Yukarı</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Ortada</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Konum:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Görüntü bilgilerini araç ipucunda göster</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Galeriyi otomatik gizle</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Ekran</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Kalite denetimleri</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Değişen piksellerin rengi:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Değişen Piksellerin Rengi</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Sol</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Sağ</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Dalga formunun ve göstergenin konumu:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Hakkında</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Uzantı, biçim ve kod çözücülerde ara</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Ara</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galeri (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>İşaretçinin altındaki küçük resmi büyüt</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Büyütme:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Uzantı</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Biçim</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Kod çözücü</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Görüntü biçimleri</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Bilgi panelini göster (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Her zaman</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>İşaretçi üstteyken</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Alanlar</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Yukarı taşı</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Aşağı taşı</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Alanlar:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Arka plan opaklığı:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> sn</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Bilgi</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Son görüntüden sonra ilkiyle devam et</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Önceki veya sonraki görüntü için pencerenin sol ya da sağ tarafına tıklayın</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Görüntüler</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Her kenarın genişliği:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Ad</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Bilgi çubuğunu otomatik gizle</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Değiştirilme tarihi</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Boyut</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Azalan</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Görüntüleri sıralama ölçütü:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Sonraki ve önceki görüntüleri önceden yükle</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Gezinme</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Slayt gösterisini tam ekranda başlat</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Galeriyi göster</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Otomatik (ekran destekliyorsa HDR)</translation>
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
        <translation>Ekran çıkışı:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Renk &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Komut</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Kısayollar</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Kısayol:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatif:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Bu komutun varsayılanları</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Tüm komutların varsayılanları</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Desteklenen toplam görüntü biçimi: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Kod çözücü sürümü</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>Tamam</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>İptal</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Uygula</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Varsayılanları geri yükle</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Üstte bilgi çubuğunu göster (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Slayt gösterisi (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Araç çubuğu (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Izgara çizgileri (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Saydam alanların arkasında dama deseni göster (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Ekranı aşan HDR görüntülere ton eşleme uygula, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Gain map içeren fotoğrafların HDR sürümünü göster (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Kırpma veya ton eşleme nedeniyle değişen pikselleri vurgula (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Gam uyarısının karşılaştırdığı gam (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Dalga formunu göster (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Gam uyarısını göster (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Sonraki görüntüler için yakınlaştırmayı koru (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Şunlardan alındı: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Arka plan rengi</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Görüntü GPU&apos;ya sığacak şekilde küçültülüyor (en fazla %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU görüntüyü kabul etmedi.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Slayt gösterisi durduruldu</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>Dosya bulunamadı: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Klasörde, Ayarlar&apos;da seçilen biçimlerde görüntü yok.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Klasörde desteklenen görüntü yok.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Bu klasörde görüntü kalmadı.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Dosya</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Klasör</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Boyut</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Değiştirilme</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Konum</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>GPU için %1 × %2 boyutuna küçültüldü</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Boyutlar</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 bit</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>kayan noktalı</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>alfa</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Biçim</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>kare %1/%2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>kare %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>duraklatıldı</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animasyon</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Yönelim</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>kullanılmıyor (hasarlı meta veriler)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>kullanılmıyor (görüntüsü eksik veya hasarlı)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>kullanılmıyor (desteklenmeyen tür)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>kullanılmıyor (yeterli bellek yok)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>en fazla %1 EV</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>bu ekranda %%1 uygulanıyor</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>kapalı</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Renkler</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Parlaklık</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Yok</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, uygulandı</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Renk</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Tepe</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>SDR beyazının %1 katı (≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Çözme süresi</translation>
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
        <translation>Objektif</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1 sn</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1 mm</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>Pozlama</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Çekim tarihi</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%%1</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>saat yönünde %1° döndürüldü</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>yansıtıldı</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>pozlama %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>değiştirilen pikseller vurgulanıyor</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Görünüm</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Çıkış</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390 ton eşleme: %1 cd/m² → %2 cd/m², %3 cd/m² değerine kadar değişmez</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² üzeri kırpıldı</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Parlak alanlar</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² üzeri kırpıldı (çıkış gamı dışındaki renkler)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² üzeri kırpıldı (ton eşleme kapalı)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Bir ad girin.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Bu ada izin verilmiyor.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Ad “/” veya “\” içeremez.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Ad çok uzun.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows bu ada izin vermiyor.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Bu adla bir dosya zaten var.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Aç…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Dosya Gezgini&apos;nde göster</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşı…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşı</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşımayı geri al</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Finder&apos;da göster</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Çöp kutusuna taşı…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Çöp kutusuna taşı</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Çöp kutusuna taşımayı geri al</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Dosya yöneticisinde göster</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Başka uygulama…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Yeniden adlandır…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Kalıcı olarak sil…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Görüntüyü kopyala</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Dosya yolunu kopyala</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Ayarlar…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Çık</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Önceki görüntü</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Sonraki görüntü</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>İlk görüntü</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Son görüntü</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Yakınlaştır</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Uzaklaştır</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Pencereye sığdır</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Genişliğe sığdır</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Yüksekliğe sığdır</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Pencereyi doldur</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Yakınlaştırmayı kilitle</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Gerçek boyut (%100)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Tam ekran</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Simge durumuna küçült</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Doldur</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Ortala</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Bilgi paneli</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Bilgi çubuğu</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Izgara çizgileri</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Izgara çizgilerini göster</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Daha fazla ızgara çizgisi</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Daha az ızgara çizgisi</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Dama desenli arka plan</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galeri</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Araç çubuğu</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Sağa döndür</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Sola döndür</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Yatay çevir</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Dikey çevir</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Renk Seçici</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Büyüteç</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Pozlamayı artır (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Pozlamayı azalt (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Pozlamayı sıfırla</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Ton eşleme (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR gain map</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Değiştirilen pikselleri vurgula</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Yanlış renkler</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Gam uyarısı</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Dalga formu</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Duraklat</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Önceki kare</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Sonraki kare</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Slayt gösterisi</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>ImageViewer Hakkında</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Qt Hakkında</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Son kullanılanları aç</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Listeyi temizle</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Birlikte aç</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Durdur</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Oynat</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Diğer</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>“%1” başlatılamadı.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Uygulama bulunamadı</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Görüntü</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Renk &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Dosya</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Düzen</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Görüntü</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Pencere</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Yardım</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Geri al</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Atla</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Yardım</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Görüntüler (%1);;Tüm dosyalar (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Görüntü aç</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Izgara çizgileri: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Yakınlaştırma kilitlendi: sonraki görüntüler bunu korur</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Yakınlaştırmanın kilidi açıldı</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Sürüm %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Güncellemeleri denetle</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Güvenebileceğiniz bir görüntü görüntüleyici. Her görüntüyü, dosyasının tanımladığı gibi, piksel piksel ve bit bit, SDR ve HDR&apos;de, Windows, macOS ve Linux&apos;ta tam olarak görün.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Gündelik JPEG&apos;lerden JPEG XL, AVIF, TIFF, OpenEXR, DPX ve kamera RAW&apos;a kadar her şeyi açar, animasyonları kendi hızlarında oynatır ve en nadir biçimler bile güvenli biçimde, yalıtılmış olarak işlenir; böylece hasarlı bir dosya görüntüleyiciyi çökertemez.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Bir parlak bölge ekranınızın gösterebileceğinden daha parlak olduğunda ImageViewer, sizin yerinize sessizce karar vermek yerine onu nasıl işlediğini size söyler. Her derleme, ekranın gerçekte aldığıyla karşılaştırılarak denetlenir; böylece gördüğünüz, tam olarak dosyanın söylediğidir.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Görüntü kopyalanıyor…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Görüntü kopyalanamıyor.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Görüntü panoya kopyalandı</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Dosya yolu panoya kopyalandı</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşınsın mı: “%1”?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Çöp kutusuna taşınsın mı: “%1”?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>İptal</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Bir daha sorma</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşınamadı: “%1”</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Çöp kutusuna taşınamadı: “%1”</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>Geri Dönüşüm Kutusu&apos;na taşındı: “%1”</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>Çöp kutusuna taşındı: “%1”</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Kalıcı olarak silinsin mi: “%1”?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>Dosya çöp kutusuna gitmez ve geri yüklenemez.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Sil</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Silinemedi: “%1”</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>Silindi: “%1”</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>Artık çöp kutusunda değil: “%1”</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Geri yüklenemedi: “%1”. Aynı adda bir dosya var.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Geri yüklenemedi: “%1”</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>Geri yüklendi: “%1”</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Yeniden adlandır</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Yeni ad</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Yeni ad:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Yeniden adlandırılamadı: “%1”</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Yeni ad: “%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Apache License, Sürüm 2.0 kapsamında lisanslanmıştır.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Üçüncü taraf bileşenlerin lisansları, uygulamayla birlikte kurulan &lt;i&gt;third-party&lt;/i&gt; klasöründedir.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>Tamam</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animasyon duraklatıldı</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animasyon oynatılıyor</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Slayt gösterisi: her %1 sn&apos;de yeni bir görüntü</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Slayt gösterisi duraklatıldı</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Kopyala</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Büyüteç yakınlaştırması: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Büyüteç yarıçapı: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Kopyalandı: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B karşılaştırma</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Karşılaştırmayı göster</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Ayırıcı</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B dönüşümlü</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Yan yana</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Fark</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>A görüntüsünü yükle…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>B görüntüsünü yükle…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>A ile B’nin yerini değiştir</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>B görüntüsünü yükle</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>A görüntüsünü yükle</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>bu adda görüntü yok</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>A ve B görüntüleri arasında geçiş yapmak için fareyle tıklayın.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>A ve B görüntüleri arasında geçiş yapmak için fareyle tıklayın veya %1 tuşuna basın.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Bir daha gösterme</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Uyarının gamı</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>ölçülmedi</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Bu ekranın tepe değerinin üzerinde</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Gam dışı</translation>
    </message>
</context>
</TS>
