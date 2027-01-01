<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="id" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>profil ICC tidak valid</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>ruang warna ICC tidak didukung untuk data RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>tidak dapat membuat transformasi warna dari profil ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Berkas</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (dipangkas ke sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (titik mengambang)</translation>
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
        <translation>Piksel</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Klik gambar untuk mengambil warna.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>gambar terlalu besar untuk memori yang tersedia (membutuhkan %1 GB, batas %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(tanpa deskripsi)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>linear, kromatisitas dari file</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>BT.709 linear (diasumsikan: kromatisitas file tidak valid)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (ditetapkan oleh dekoder)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, dikonversi tanpa manajemen warna</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>BT.709 linear (diasumsikan)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (diasumsikan)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>file terlalu besar untuk dibaca (%1 GB; paling banyak %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>berkas rusak, terpotong, atau tidak didukung</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>dimensi tidak valid (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadata file, melalui Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>berkas %1 rusak, terpotong, atau tidak didukung</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>primer khusus</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Tidak dapat mendekode &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (diasumsikan: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Memori tidak cukup untuk mendekode gambar.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Kesalahan dekode: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>Gambar HEIC memerlukan “HEIF Image Extensions” dan “HEVC Video Extensions” dari Microsoft, di Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>Gambar HEIC memerlukan dekoder HEVC, yang tidak disertakan ImageViewer pada sistem ini (paten); konversikan dulu ke format lain.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>dekoder berjalan lebih dari %1 dtk dan dihentikan</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Nama file</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensi</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Ukuran file</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Ruang warna</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Tanggal diubah</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Posisi dalam folder</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Keluaran layar</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Pilih Aplikasi</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplikasi (*.app)</translation>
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
        <translation>sRGB linear dikelola oleh ColorSync · tanpa headroom HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · putih SDR %1 nits · puncak %2 nits</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · putih SDR %1 nits · puncak %2 nits</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Tidak dapat menginisialisasi GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU tidak mendukung tekstur RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Tidak dapat membuat sumber daya GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Tidak dapat membuat swapchain.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(bawaan Qt, tidak diukur)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Pengaturan</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Bawaan sistem</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Bahasa:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Bahasa selain bahasa Inggris merupakan terjemahan mesin yang menunggu ditinjau oleh penutur asli.</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Mulai</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Buka kembali gambar terakhir saat memulai</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Tampilkan cara beralih antara A dan B saat Bergantian A/B dimulai</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Umum</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Ikuti sistem</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Tema terang</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tema gelap</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Hitam</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Abu-abu tua</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Abu-abu</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Abu-abu muda</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Putih</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Sembunyikan elemen antarmuka otomatis setelah:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Warna</translation>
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
        <translation>Tidak ada</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Bilah judul</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Teks bilah judul:</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Ke atas</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Di tengah</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Posisi:</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Bilah alat</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Layar</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Pemeriksaan kualitas</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Warna piksel yang diubah:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Warna Piksel yang Diubah</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Kiri</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Kanan</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Posisi bentuk gelombang dan legenda:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Tentang</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Kustom…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Latar belakang:</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Ingat ukuran dan posisi jendela</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Konfirmasi sebelum memindahkan gambar ke Tong Sampah</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Jendela</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Waktu per gambar:</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Perbesar gambar mini di bawah penunjuk</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Pembesaran:</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Tampilkan panel informasi (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Selalu</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Saat penunjuk berada di atas</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Bidang</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Pindah ke Atas</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Pindah ke Bawah</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Bidang:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Opasitas latar belakang:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> detik</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Kecil</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Sedang</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Besar</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Ukuran huruf:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Tampilkan layar sambutan saat mulai</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Sesuaikan dengan jendela</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Warna</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Sesuaikan dengan lebar</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Sesuaikan dengan tinggi</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Isi jendela</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Ukuran Sebenarnya (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom gambar baru:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Perbesar gambar yang lebih kecil dari jendela</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Pertahankan ukurannya</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Sesuaikan dengan gambar pertama</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Sesuaikan dengan setiap gambar</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Ukuran jendela:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % dari layar</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>Maksimum:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>Nama file</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nama, posisi, dan dimensi</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nama, posisi, dimensi, ukuran file, dan zoom</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Zoom kaca pembesar:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Atur zoom kaca pembesar dengan roda mouse, dan jari-jarinya dengan %1 + roda mouse.</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Opasitas teks dan ikon:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Sembunyikan penunjuk tetikus otomatis saat diam</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Panel informasi</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histogram:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Sembunyikan panel informasi otomatis</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informasi</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Setelah gambar terakhir, lanjutkan ke gambar pertama</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Gambar</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Klik sisi kiri atau kanan jendela untuk gambar sebelumnya atau berikutnya</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Tampilkan bilah alat</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Tampilkan nama di bawah tombol</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Sembunyikan bilah alat otomatis</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Tombol</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Tambah Pemisah</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Hapus Pemisah</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Tombol Bawaan</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Pengaturan dan Keluar selalu berada di akhir, dalam kelompoknya sendiri.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Pemisah (selalu)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Pemisah</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Kecil</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Sedang</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Besar</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Ukuran gambar mini:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubi</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Zamrud</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safir</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Emas</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Berlian</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Warna sorotan:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Warna Sorotan</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Cari ekstensi, format, dan dekoder</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cari</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galeri (%1)</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Lebar setiap sisi:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nama</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Bahasa dan teks</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Antarmuka aplikasi</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Sama seperti bilah informasi</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Tidak ada</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Perdua</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Pertiga</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Perempat</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Perlima</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Perenam</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Perdelapan</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Perenam belas</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Pertiga puluh dua</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Kecil</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Sedang</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>Besar</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>Ukuran:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Jari-jari kaca pembesar:</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Lapisan overlay</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Panel, bilah informasi, galeri, bilah alat, dan tombol samping</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Untuk semua yang disetel untuk disembunyikan otomatis: bilah alat, bilah informasi, galeri, panel, dan penunjuk tetikus.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Bilah informasi</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Tampilkan bilah:</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Sembunyikan bilah informasi otomatis</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Semua format yang didukung</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Hanya file RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Hanya file non-RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Hanya file JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Hanya file PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Hanya file GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Hanya file SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Tentukan ekstensi</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filter gambar:</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Tanggal diubah</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Ukuran</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Menurun</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Urutkan gambar menurut:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Muat gambar berikutnya dan sebelumnya lebih awal</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Mulai tayangan slide dalam layar penuh</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Sembunyikan bilah alat tayangan slide otomatis</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Tampilkan informasi gambar dalam tooltip</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Sembunyikan galeri otomatis</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Cari:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Ekstensi</translation>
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
        <translation>Format gambar</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigasi</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Tampilkan galeri</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Otomatis (HDR jika layar mendukungnya)</translation>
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
        <translation>Keluaran layar:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Warna &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Perintah</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Pintasan</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Pintasan:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternatif:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Bawaan untuk Perintah Ini</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Bawaan untuk Semua Perintah</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Total format gambar yang didukung: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Versi dekoder</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Batal</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Terapkan</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Pulihkan Bawaan</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Tampilkan bilah informasi di bagian atas (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Tayangan slide (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Bilah alat (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Garis kisi (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Tampilkan pola papan catur di belakang area transparan (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Terapkan pemetaan nada pada gambar HDR yang melebihi layar, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Tampilkan versi HDR dari foto yang memiliki gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Sorot piksel yang diubah oleh pemotongan atau pemetaan nada (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>Peringatan gamut membandingkan dengan (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Tampilkan bentuk gelombang (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Tampilkan peringatan gamut (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Pertahankan zoom untuk gambar berikutnya (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Diambil dari: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Warna Latar Belakang</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>File not found: %1</source>
        <translation>File tidak ditemukan: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>Folder tidak berisi gambar dengan format yang dipilih di Pengaturan.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>Folder tidak berisi gambar yang didukung.</translation>
    </message>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>Memperkecil gambar agar muat di GPU (maksimal %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU tidak menerima gambar.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Tayangan slide dihentikan</translation>
    </message>
    <message>
        <source>File</source>
        <translation>File</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Folder</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Ukuran</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Diubah</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Posisi</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>diperkecil menjadi %1 × %2 untuk GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensi</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>titik mengambang</translation>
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
        <translation>bingkai %1 dari %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>bingkai %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>dijeda</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animasi</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientasi</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>tidak digunakan (metadata rusak)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>tidak digunakan (gambarnya tidak ada atau rusak)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>tidak digunakan (jenis tidak didukung)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>tidak digunakan (memori tidak cukup)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>hingga %1 stop</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>%1 % diterapkan pada layar ini</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>nonaktif</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, diterapkan</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Warna</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Puncak</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× putih SDR (≈%2 nits)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Didekode dalam</translation>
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
        <translation>Lensa</translation>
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
        <translation>Eksposur</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Diambil</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>diputar %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>dicerminkan</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Keluaran</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>Pemetaan nada BT.2390 dari %1 ke %2 nits, tidak berubah hingga %3 nits</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>terpotong di atas %1 nits</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Area terang</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>terpotong di atas %1 nits (warna di luar gamut keluaran)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>terpotong di atas %1 nits (pemetaan nada nonaktif)</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Warna</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminans</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Tidak ada</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histogram</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>eksposur %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>piksel yang berubah disorot</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1-bit</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Masukkan nama.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Nama ini tidak diizinkan.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Nama tidak boleh mengandung “/” atau “\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>Nama terlalu panjang.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows tidak mengizinkan nama ini.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>File dengan nama ini sudah ada.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Buka…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Tampilkan di File Explorer</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Pindahkan ke Recycle Bin…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Pindahkan ke Recycle Bin</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Urungkan Pemindahan ke Recycle Bin</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Tampilkan di Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Pindahkan ke Tong Sampah…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Pindahkan ke Tong Sampah</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Urungkan Pemindahan ke Tong Sampah</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Tampilkan di Pengelola File</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Aplikasi Lain…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Ganti Nama…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Hapus Permanen…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Salin Gambar</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Salin Jalur File</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Pengaturan…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Keluar</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Gambar Sebelumnya</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Gambar Berikutnya</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Gambar Pertama</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Gambar Terakhir</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Perbesar</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Perkecil</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Sesuaikan dengan Jendela</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Sesuaikan dengan Lebar</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Sesuaikan dengan Tinggi</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Isi Jendela</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Kunci Zoom</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Ukuran Sebenarnya (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Layar Penuh</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimalkan</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Isi</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Tengahkan</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Panel Informasi</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Bilah Informasi</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Garis Kisi</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Tampilkan Garis Kisi</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Lebih Banyak Garis Kisi</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Lebih Sedikit Garis Kisi</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Latar Belakang Papan Catur</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galeri</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Bilah alat</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Putar ke Kanan</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Putar ke Kiri</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Cerminkan Horizontal</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Cerminkan Vertikal</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Pemilih Warna</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Kaca Pembesar</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Tambah Eksposur (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Kurangi Eksposur (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Atur Ulang Eksposur</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Pemetaan Nada (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain Map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Sorot Piksel yang Berubah</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Warna Semu</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Peringatan Gamut</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Bentuk Gelombang</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Jeda</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Bingkai sebelumnya</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Bingkai berikutnya</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Tayangan slide</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Tentang ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Tentang Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Buka Terbaru</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Bersihkan Daftar</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Buka Dengan</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Hentikan</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Putar</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Lainnya</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Tidak dapat memulai “%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Aplikasi tidak ditemukan</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Lompat ke</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Garis kisi: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoom dikunci: gambar berikutnya mempertahankannya</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Kunci zoom dibuka</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versi %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Periksa pembaruan</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Penampil gambar yang bisa Anda percayai. Lihat setiap gambar persis seperti yang ditetapkan berkasnya, piksel demi piksel dan bit demi bit, dalam SDR dan HDR, di Windows, macOS, dan Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Aplikasi ini membuka semuanya, dari JPEG sehari-hari hingga JPEG XL, AVIF, TIFF, OpenEXR, DPX, dan RAW kamera, dengan animasi yang diputar sesuai temponya sendiri, dan bahkan format yang paling langka pun ditangani dengan aman secara terisolasi, sehingga berkas yang rusak tidak dapat menjatuhkan penampil.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Saat sorotan lebih terang daripada yang dapat ditampilkan layar Anda, ImageViewer memberi tahu bagaimana sorotan itu ditangani, alih-alih diam-diam memutuskan untuk Anda. Setiap build diperiksa terhadap apa yang benar-benar diterima layar, sehingga yang Anda lihat persis seperti yang dikatakan berkas.</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Hapus “%1” secara permanen?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>File tidak dipindahkan ke Tong Sampah dan tidak dapat dipulihkan.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Hapus</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Tidak dapat menghapus “%1”.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>“%1” dihapus</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>“%1” tidak lagi ada di Tong Sampah.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Tidak dapat memulihkan “%1”: sudah ada file dengan nama tersebut.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Tidak dapat memulihkan “%1”.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>“%1” dipulihkan</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Ganti Nama</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Nama baru</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Nama baru:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Tidak dapat mengganti nama “%1”.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Nama diganti menjadi “%1”</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Tampilan</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Gambar</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Warna &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Bantuan</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Arsip</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Edit</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Tampilan</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Jendela</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Bantuan</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Urungkan</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Gambar (%1);;Semua file (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Buka Gambar</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>Menyalin gambar…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Tidak dapat menyalin gambar.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Gambar disalin ke papan klip</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Jalur file disalin ke papan klip</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Pindahkan “%1” ke Recycle Bin?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Pindahkan “%1” ke Tong Sampah?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Batal</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Jangan tanya lagi</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Tidak dapat memindahkan “%1” ke Recycle Bin.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Tidak dapat memindahkan “%1” ke Tong Sampah.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>“%1” dipindahkan ke Recycle Bin</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>“%1” dipindahkan ke Tong Sampah</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Tidak ada gambar tersisa di folder ini.</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Dilisensikan di bawah Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>Lisensi komponen pihak ketiga ada di folder &lt;i&gt;third-party&lt;/i&gt; yang diinstal bersama aplikasi.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animasi dijeda</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animasi diputar</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Tayangan slide: gambar baru setiap %1 dtk</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Tayangan slide dijeda</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Salin</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Zoom kaca pembesar: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Jari-jari kaca pembesar: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Disalin: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Perbandingan A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Tampilkan Perbandingan</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Pembatas</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Bergantian A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Berdampingan</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Perbedaan</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Muat Gambar A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Muat Gambar B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Tukar A dan B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Muat Gambar B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Muat Gambar A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>tidak ada gambar dengan nama ini</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Klik mouse untuk beralih antara gambar A dan B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Klik mouse atau %1 untuk beralih antara gambar A dan B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Jangan tampilkan lagi</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gamut Peringatan</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>tidak diukur</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Di atas puncak layar ini</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Di luar gamut</translation>
    </message>
</context>
</TS>
