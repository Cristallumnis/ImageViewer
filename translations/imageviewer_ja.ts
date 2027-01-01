<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ja" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>無効な ICC プロファイル</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>RGBA データでサポートされていない ICC カラースペース</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>ICC プロファイルからカラー変換を作成できません</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1（sRGB にクリップ）</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1（浮動小数点）</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1（%2 ビット）</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>輝度</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>ピクセル</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>画像をクリックして色を取得します。</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>画像が大きすぎて使用可能なメモリに収まりません（必要量 %1 GB、上限 %2 GB）</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>（説明なし）</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>リニア、色度座標はファイルから取得</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>リニア BT.709（仮定：ファイルの色度座標が無効）</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1（デコーダーによる割り当て）</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK、カラーマネジメントなしで変換</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>リニア BT.709（仮定）</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB（仮定）</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>ファイルが大きすぎて読み込めません（%1 GB、上限 %2 GB）</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>破損・不完全、または未対応のファイル</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>無効なサイズ（%1×%2×%3）</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1（ファイルのメタデータ、Qt 経由）</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>破損・不完全、または未対応の %1 ファイル</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>カスタム原色</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>デコードできません「%1」：%2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1（仮定：%2）</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>画像をデコードするためのメモリが不足しています。</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>デコードエラー：%1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC 画像には、Microsoft Store の Microsoft「HEIF Image Extensions」と「HEVC Video Extensions」が必要です。</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC 画像には HEVC デコーダーが必要ですが、このシステムでは ImageViewer に含まれていません（特許のため）。先に別の形式に変換してください。</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>デコーダーが %1 秒を超えたため停止しました</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>ファイル名</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>画像サイズ</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>ファイルサイズ</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>カラースペース</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>更新日時</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>フォルダー内の位置</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>ディスプレイ出力</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>アプリケーションを選択</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>アプリケーション (*.app)</translation>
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
        <translation>EDR · ヘッドルーム %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>ColorSync が管理するリニア sRGB · HDR ヘッドルームなし</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR 基準白 %1 nits · ピーク %2 nits</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR 基準白 %1 nits · ピーク %2 nits</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>GPU（QRhi）を初期化できません。</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU が RGBA16F テクスチャに対応していません。</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>GPU リソースを作成できません。</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>スワップチェーンを作成できません。</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>（Qt の既定値、未測定）</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>システムの既定</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>言語：</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>英語以外の言語は機械翻訳であり、ネイティブスピーカーによるレビューを待っています。</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>起動</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>起動時に前回の画像を開く</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>A/B 切り替えの開始時に A と B の切り替え方を表示する</translation>
    </message>
    <message>
        <source>General</source>
        <translation>一般</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>システムに従う</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>ライトテーマ</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>ダークテーマ</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>テーマ：</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>黒</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>ダークグレー</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>グレー</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>ライトグレー</translation>
    </message>
    <message>
        <source>White</source>
        <translation>白</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>UI 要素を自動で隠すまでの時間:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>カラー</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>輝度</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>なし</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>タイトルバー</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>タイトルバーのテキスト：</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>上へ</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>中央</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>位置：</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>ツールバー</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>ディスプレイ</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>品質チェック</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>変更されたピクセルの色：</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>変更されたピクセルの色</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>左</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>右</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>波形と凡例の位置：</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>情報</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>カスタム…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>背景：</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>ウィンドウのサイズと位置を記憶する</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>画像をゴミ箱に入れる前に確認する</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>ウィンドウ</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>1 枚あたりの時間:</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>ポインターの下のサムネイルを拡大</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>拡大:</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>情報パネルを表示（%1）</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>常に表示</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>ポインターが上部にあるとき</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>項目</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>上へ移動</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>下へ移動</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>項目：</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>背景の不透明度：</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation>秒</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>小</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>中</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>大</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>文字サイズ：</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>起動時にようこそ画面を表示</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>ウィンドウに合わせる</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>色</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>幅に合わせる</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>高さに合わせる</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>ウィンドウいっぱいに表示</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>実際のサイズ（100%）</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>新しい画像のズーム：</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>ウィンドウより小さい画像を拡大する</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>サイズを維持</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>最初の画像に合わせる</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>画像ごとに合わせる</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>ウィンドウサイズ：</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>%（画面比）</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>最大：</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>ファイル名</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>名前、位置、画像サイズ</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>名前、位置、画像サイズ、ファイルサイズ、ズーム</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>拡大鏡のズーム:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>拡大鏡のズームはマウスホイールで、半径は %1 + マウスホイールで調整します。</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>テキストとアイコンの不透明度:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>マウスポインターが止まっている間は自動で隠す</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>情報パネル</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>ヒストグラム:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>情報パネルを自動で隠す</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>情報</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>最後の画像の次は最初の画像に戻る</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>画像</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>ウィンドウの左側または右側をクリックして前または次の画像を表示する</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>ツールバーを表示</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>ボタンの下に名前を表示</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>ツールバーを自動で隠す</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>ボタン</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>区切りを追加</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>区切りを削除</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>既定のボタン</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>設定と終了は常に最後に、独立したグループとして並びます。</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>区切り（常時）</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>区切り</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>小</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>中</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>大</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>サムネイルのサイズ:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>ルビー</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>エメラルド</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>サファイア</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>ゴールド</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>ダイヤモンド</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>ハイライトの色：</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>ハイライトの色</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>拡張子、形式、デコーダーを検索</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>検索</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>ギャラリー（%1）</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>左右それぞれの幅：</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名前</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>言語とテキスト</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>アプリケーションのインターフェイス</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>情報バーと同じ</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>なし</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>2分割</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>3分割</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>4分割</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>5分割</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>6分割</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>8分割</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16分割</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32分割</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>小</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>中</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>大</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>サイズ：</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>拡大鏡の半径:</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>オーバーレイレイヤー</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>パネル、情報バー、ギャラリー、ツールバー、左右のボタン</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>自動で隠すように設定したすべてに適用：ツールバー、情報バー、ギャラリー、パネル、マウスポインター。</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>情報バー</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>バーの表示:</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>情報バーを自動で隠す</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>対応しているすべての形式</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>RAW ファイルのみ</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>RAW 以外のファイルのみ</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>JPEG ファイルのみ</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>PNG ファイルのみ</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>GIF ファイルのみ</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>SVG ファイルのみ</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>拡張子を指定</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>画像の絞り込み：</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>更新日時</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>サイズ</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>降順</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>画像の並べ替え：</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>前後の画像を先読みする</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>スライドショーを全画面表示で開始</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>スライドショーのツールバーを自動で隠す</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>画像の情報をツールチップで表示する</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>ギャラリーを自動で隠す</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>検索：</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>拡張子</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>形式</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>デコーダー</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>画像形式</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>ナビゲーション</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>ギャラリーを表示</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>自動（ディスプレイが対応している場合は HDR）</translation>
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
        <translation>ディスプレイ出力：</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>カラー &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>コマンド</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>ショートカット</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>ショートカット：</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>代替：</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>このコマンドの既定値</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>すべてのコマンドの既定値</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>対応画像形式の合計: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>デコーダーのバージョン</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>キャンセル</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>適用</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>既定値に戻す</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>上部に情報バーを表示（%1）</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>スライドショー（%1）</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>ツールバー（%1）</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>グリッド線（%1）：</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>透明な部分に市松模様を表示する（%1）</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>ディスプレイの表示範囲を超える HDR 画像をトーンマッピングする（ITU-R BT.2390、%1）</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>ゲインマップ付きの写真を HDR 版で表示する（%1）</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>クリッピングまたはトーンマッピングで変更されたピクセルを強調表示（%1）</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>色域警告の比較対象（%1）：</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>波形を表示（%1）</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>色域警告を表示（%1）</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>次の画像でもズームを維持する (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>割り当て元：%1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>背景色</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>File not found: %1</source>
        <translation>ファイルが見つかりません：%1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>このフォルダーには、設定で選んだ形式の画像がありません。</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>このフォルダーには対応している画像がありません。</translation>
    </message>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>GPU に収まるように画像を縮小しています（最大 %1 px）…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU が画像を受け付けませんでした。</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>スライドショーを停止しました</translation>
    </message>
    <message>
        <source>File</source>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>フォルダー</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>ファイルサイズ</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>更新日時</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>GPU 向けに %1 × %2 に縮小</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>画像サイズ</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>浮動小数点</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>アルファ</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>形式</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>フレーム %1 / %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>フレーム %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>一時停止中</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>アニメーション</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>向き</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>未使用（メタデータが破損）</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>未使用（マップの画像がないか破損）</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>未使用（未対応の種類）</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>未使用（メモリ不足）</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>最大 %1 段</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>このディスプレイで %1% 適用</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>オフ</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1、適用済み</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>カラー</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>ピーク</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× SDR 基準白（≈%2 nits）</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>デコード時間</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1 ms</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>ゲインマップ</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>カメラ</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>レンズ</translation>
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
        <translation>露出</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>撮影日時</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>%1° 回転</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>ミラー反転</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>出力</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>BT.2390 トーンマッピング：%1 nits から %2 nits へ、%3 nits までは変更なし</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 nits を超える部分をクリップ</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>ハイライト</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 nits を超える部分をクリップ（出力色域外の色）</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 nits を超える部分をクリップ（トーンマッピング無効）</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>カラー</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>輝度</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>なし</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>ヒストグラム</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>露出 %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>変更されたピクセルを強調表示中</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 ビット</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>名前を入力してください。</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>この名前は使用できません。</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>名前に「/」や「\」は使用できません。</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>名前が長すぎます。</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows ではこの名前は使用できません。</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>この名前のファイルは既に存在します。</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>開く…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>エクスプローラーで表示</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>ごみ箱に移動…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>ごみ箱に移動</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>ごみ箱への移動を取り消す</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Finder で表示</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>ゴミ箱に入れる…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>ゴミ箱に入れる</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>ゴミ箱への移動を取り消す</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>ファイルマネージャーで表示</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>他のアプリケーション…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>名前を変更…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>完全に削除…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>画像をコピー</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>ファイルパスをコピー</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>設定…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>終了</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>前の画像</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>次の画像</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>最初の画像</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>最後の画像</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>拡大</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>縮小</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>ウィンドウに合わせる</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>幅に合わせる</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>高さに合わせる</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>ウィンドウいっぱいに表示</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>ズームを固定</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>実際のサイズ（100%）</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>全画面表示</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>最小化</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>画面いっぱいに表示</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>中央に配置</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>情報パネル</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>情報バー</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>グリッド線</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>グリッド線を表示</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>グリッド線を増やす</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>グリッド線を減らす</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>市松模様の背景</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>ギャラリー</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>ツールバー</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>右に回転</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>左に回転</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>左右反転</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>上下反転</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>カラーピッカー</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>拡大鏡</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>露出を上げる（+½ EV）</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>露出を下げる（−½ EV）</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>露出をリセット</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>トーンマッピング（BT.2390）</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR ゲインマップ</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>変更されたピクセルを強調表示</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>フォルスカラー</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>色域警告</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>波形</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>一時停止</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>前のフレーム</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>次のフレーム</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>スライドショー</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>ImageViewer について</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Qt について</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>最近開いたファイル</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>リストを消去</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>アプリケーションで開く</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>停止</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>再生</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>その他</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1（%2）</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>「%1」を起動できません。</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>アプリケーションが見つかりません</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>移動</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>グリッド線：%1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>ズームを固定しました：次の画像にも適用されます</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>ズームの固定を解除しました</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>バージョン %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>アップデートを確認</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>信頼できる画像ビューアー。すべての画像を、そのファイルが定めるとおりに、ピクセル単位、ビット単位で正確に、SDR でも HDR でも、Windows、macOS、Linux で表示します。</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>日常的な JPEG から JPEG XL、AVIF、TIFF、OpenEXR、DPX、カメラの RAW まで何でも開き、アニメーションはそれぞれのペースで再生します。最も珍しい形式でさえ安全に隔離して処理するため、破損したファイルがビューアーを停止させることはありません。</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>ハイライトがディスプレイで表示できる明るさを超えるとき、ImageViewer は黙って代わりに決めるのではなく、どう処理したかを知らせます。すべてのビルドは画面が実際に受け取る内容と照合して検証されるので、目にするものはファイルが示すとおりです。</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>「%1」を完全に削除しますか？</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>ファイルはゴミ箱に移動されず、元に戻すことはできません。</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>削除</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>「%1」を削除できません。</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>「%1」を削除しました</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>「%1」はゴミ箱にありません。</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>「%1」を元に戻せません：同じ名前のファイルが存在します。</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>「%1」を元に戻せません。</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>「%1」を元に戻しました</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>名前を変更</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>新しい名前</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>新しい名前：</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>「%1」の名前を変更できません。</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>「%1」に名前を変更しました</translation>
    </message>
    <message>
        <source>View</source>
        <translation>表示</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>画像</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>カラー &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>ヘルプ</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>編集</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>表示</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>ウインドウ</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>ヘルプ</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>取り消す</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>画像 (%1);;すべてのファイル (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>画像を開く</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>画像をコピー中…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>画像をコピーできません。</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>画像をクリップボードにコピーしました</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>ファイルパスをクリップボードにコピーしました</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>「%1」をごみ箱に移動しますか？</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>「%1」をゴミ箱に入れますか？</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>キャンセル</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>今後は確認しない</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>「%1」をごみ箱に移動できません。</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>「%1」をゴミ箱に入れられません。</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>「%1」をごみ箱に移動しました</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>「%1」をゴミ箱に入れました</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>このフォルダーには画像が残っていません。</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Apache License, Version 2.0 に基づいてライセンスされています。</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>サードパーティ製コンポーネントのライセンスは、アプリケーションと一緒にインストールされる &lt;i&gt;third-party&lt;/i&gt; フォルダーにあります。</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>アニメーションを一時停止しました</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>アニメーションを再生中</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>スライドショー：%1 秒ごとに新しい画像</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>スライドショーを一時停止しました</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>コピー</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>拡大鏡のズーム: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>拡大鏡の半径: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>コピーしました: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B 比較</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>比較を表示</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>分割線</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B 切り替え</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>左右に並べる</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>差分</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>画像 A を読み込む…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>画像 B を読み込む…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>A と B を入れ替える</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>画像 B を読み込む</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>画像 A を読み込む</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>この名前の画像はありません</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>マウスのクリックで画像 A と B を切り替えます。</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>マウスのクリックまたは %1 で画像 A と B を切り替えます。</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>今後表示しない</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>警告の色域</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>未測定</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>このディスプレイのピークを超過</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>色域外</translation>
    </message>
</context>
</TS>
