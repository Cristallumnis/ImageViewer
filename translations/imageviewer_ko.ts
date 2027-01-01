<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ko" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>잘못된 ICC 프로파일</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>RGBA 데이터에 지원되지 않는 ICC 색 공간</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>ICC 프로파일에서 색 변환을 만들 수 없음</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>파일</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (sRGB로 잘림)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (부동 소수점)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2비트)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>휘도</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>픽셀</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>이미지를 클릭하여 색을 추출하세요.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>사용 가능한 메모리에 비해 이미지가 너무 큼(필요 %1 GB, 한도 %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(설명 없음)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>선형, 파일의 색도 좌표 사용</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>선형 BT.709(가정: 파일의 색도 좌표가 올바르지 않음)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1(디코더가 지정)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, 색상 관리 없이 변환됨</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>선형 BT.709(가정)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB(가정)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>파일이 너무 커서 읽을 수 없음(%1 GB, 최대 %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>손상되었거나 잘렸거나 지원되지 않는 파일</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>잘못된 크기(%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1(파일 메타데이터, Qt 경유)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>손상되었거나 잘렸거나 지원되지 않는 %1 파일</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>사용자 지정 원색</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>&quot;%1&quot;을(를) 디코딩할 수 없음: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1(가정: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>이미지를 디코딩하기에 메모리가 부족합니다.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>디코딩 오류: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>HEIC 이미지를 열려면 Microsoft Store의 Microsoft “HEIF Image Extensions”와 “HEVC Video Extensions”가 필요합니다.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>HEIC 이미지를 열려면 HEVC 디코더가 필요하지만 ImageViewer는 이 시스템에서 이를 포함하지 않습니다(특허). 먼저 다른 형식으로 변환하세요.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>디코더가 %1초를 넘겨 중지되었습니다</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>파일 이름</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>이미지 크기</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>파일 크기</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>색 공간</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>수정한 날짜</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>폴더 내 위치</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>디스플레이 출력</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>애플리케이션 선택</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>애플리케이션(*.app)</translation>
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
        <translation>EDR · 헤드룸 %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>ColorSync가 관리하는 선형 sRGB · HDR 헤드룸 없음</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · SDR 흰색 %1 cd/m² · 최대 %2 cd/m²</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · SDR 흰색 %1 cd/m² · 최대 %2 cd/m²</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>GPU(QRhi)를 초기화할 수 없습니다.</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>GPU가 RGBA16F 텍스처를 지원하지 않습니다.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>GPU 리소스를 만들 수 없습니다.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>스왑체인을 만들 수 없습니다.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(Qt 기본값, 측정되지 않음)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>시스템 기본값</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>언어:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>영어 이외의 언어는 기계 번역이며 원어민의 검토를 기다리고 있습니다.</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>이미지를 휴지통으로 이동하기 전에 확인</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>시작할 때 마지막 이미지 다시 열기</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>시작</translation>
    </message>
    <message>
        <source>General</source>
        <translation>일반</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>검정</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>어두운 회색</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>회색</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>밝은 회색</translation>
    </message>
    <message>
        <source>White</source>
        <translation>흰색</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>UI 요소 자동 숨기기 시간:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>색상</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>휘도</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>없음</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>도구 모음</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>검색:</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>사용자 지정…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>배경:</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>언어 및 텍스트</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>작게</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>보통</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>크게</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>글꼴 크기:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>시작할 때 시작 화면 표시</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>응용 프로그램 인터페이스</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>창 크기와 위치 기억</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>정보 표시줄과 동일</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>색상</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>창에 맞추기</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>너비에 맞추기</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>높이에 맞추기</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>창 채우기</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>실제 크기(100%)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>새 이미지 배율:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>창보다 작은 이미지 확대</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>크기 유지</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>첫 이미지에 맞추기</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>모든 이미지에 맞추기</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>창 크기:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation>% (화면 대비)</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>최대:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>파일 이름</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>이름, 위치, 이미지 크기</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>이름, 위치, 이미지 크기, 파일 크기, 배율</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>텍스트 및 아이콘 불투명도:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>마우스 포인터가 움직이지 않으면 자동으로 숨기기</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>창</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>정보 패널</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>히스토그램:</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>이미지당 시간:</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>도구 모음 표시</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>버튼 아래에 이름 표시</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>도구 모음 자동 숨기기</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>버튼</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>구분선 추가</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>구분선 제거</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>기본 버튼</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>설정과 종료는 항상 맨 끝에 별도 그룹으로 표시됩니다.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>구분선 (항상)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>구분선</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>작게</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>보통</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>크게</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>썸네일 크기:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>루비</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>없음</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>2등분</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>3등분</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>4등분</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>5등분</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>6등분</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>8등분</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>16등분</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>32등분</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>작게</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>보통</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>grid line size</comment>
        <translation>크게</translation>
    </message>
    <message>
        <source>Size:</source>
        <comment>grid lines</comment>
        <extracomment>The grid lines&apos; size, beside the list of &quot;Grid lines:&quot;.</extracomment>
        <translation>크기:</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>에메랄드</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>사파이어</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>골드</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>다이아몬드</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>강조 색:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>강조 색</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>돋보기 배율:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>돋보기 반지름:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>마우스 휠로 돋보기 배율을, %1 + 마우스 휠로 반지름을 조절합니다.</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>오버레이 레이어</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>패널, 정보 표시줄, 갤러리, 도구 모음, 측면 버튼</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>자동 숨기기로 설정한 모든 요소에 적용: 도구 모음, 정보 표시줄, 갤러리, 패널, 마우스 포인터.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>정보 표시줄</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>표시줄 표시:</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>제목 표시줄</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>제목 표시줄 텍스트:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>정보 패널 자동 숨기기</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>A/B 번갈아 보기를 시작할 때 A와 B를 전환하는 방법 표시</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>시스템 설정 따르기</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>밝은 테마</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>어두운 테마</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>테마:</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>지원되는 모든 형식</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>RAW 파일만</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>RAW가 아닌 파일만</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>JPEG 파일만</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>PNG 파일만</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>GIF 파일만</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>SVG 파일만</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>확장자 지정</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>이미지 필터:</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>슬라이드 쇼 도구 모음 자동 숨기기</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>위로</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>가운데</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>위치:</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>도구 설명에 이미지 정보 표시</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>갤러리 자동 숨기기</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>디스플레이</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>품질 검사</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>변경된 픽셀의 색:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>변경된 픽셀의 색</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>왼쪽</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>오른쪽</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>파형 및 범례 위치:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>정보</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>확장자, 형식, 디코더 검색</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>검색</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>갤러리 (%1)</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>포인터 아래의 썸네일 확대</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>확대:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>확장자</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>디코더</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>이미지 형식</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>정보 패널 표시(%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>항상</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>포인터가 상단에 있을 때</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>항목</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>위로 이동</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>아래로 이동</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>항목:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation>%</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>배경 불투명도:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation>초</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>정보</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>마지막 이미지 다음에는 첫 번째 이미지로 이동</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>창의 왼쪽 또는 오른쪽을 클릭하여 이전 또는 다음 이미지로 이동</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation>px</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>이미지</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>각 측면 영역의 너비:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>이름</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>정보 표시줄 자동 숨기기</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>수정한 날짜</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>크기</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>내림차순</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>이미지 정렬 기준:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>다음 및 이전 이미지를 미리 불러오기</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>탐색</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>전체 화면에서 슬라이드 쇼 시작</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>갤러리 표시</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>자동(디스플레이가 지원하면 HDR)</translation>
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
        <translation>디스플레이 출력:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>색상 &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>명령</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>단축키</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>단축키:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>대체:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>이 명령의 기본값</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>모든 명령의 기본값</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>지원되는 이미지 형식 합계: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>디코더 버전</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>확인</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>적용</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>기본값 복원</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>상단에 정보 표시줄 표시(%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>슬라이드 쇼 (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>도구 모음(%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>격자선 (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>투명 영역 뒤에 체크무늬 표시(%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>디스플레이 범위를 초과하는 HDR 이미지 톤 매핑(ITU-R BT.2390, %1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>게인 맵이 있는 사진의 HDR 버전 표시(%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>클리핑 또는 톤 매핑으로 변경된 픽셀 강조 표시(%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>색역 경고 비교 대상(%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>파형 표시(%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>색역 경고 표시(%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>다음 이미지에도 배율 유지 (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>가져온 위치: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>배경색</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>GPU에 맞게 이미지를 축소하는 중(최대 %1px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>GPU가 이미지를 받아들이지 않았습니다.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>슬라이드 쇼 중지됨</translation>
    </message>
    <message>
        <source>File not found: %1</source>
        <translation>파일을 찾을 수 없음: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>폴더에 설정에서 선택한 형식의 이미지가 없습니다.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>폴더에 지원되는 이미지가 없습니다.</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>이 폴더에 남은 이미지가 없습니다.</translation>
    </message>
    <message>
        <source>File</source>
        <translation>파일</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>폴더</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>파일 크기</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>수정한 날짜</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>위치</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>GPU용으로 %1 × %2로 축소됨</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>이미지 크기</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1비트</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>부동 소수점</translation>
    </message>
    <message>
        <source>alpha</source>
        <translation>알파</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <source>frame %1 of %2</source>
        <extracomment>The frame of an animation on screen, e.g. &quot;frame 3 of 24&quot;.</extracomment>
        <translation>프레임 %1/%2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>프레임 %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>일시 정지됨</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>애니메이션</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>방향</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>사용 안 함(손상된 메타데이터)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>사용 안 함(맵 이미지가 없거나 손상됨)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>사용 안 함(지원되지 않는 종류)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>사용 안 함(메모리 부족)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>최대 %1스톱</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>이 디스플레이에서 %1% 적용</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>꺼짐</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>색상</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>휘도</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>없음</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>히스토그램</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, 적용됨</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>색상</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>최대 밝기</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>SDR 흰색의 %1배(≈%2 cd/m²)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>디코딩 소요 시간</translation>
    </message>
    <message>
        <source>%1 ms</source>
        <extracomment>Unit after a duration in milliseconds.</extracomment>
        <translation>%1 ms</translation>
    </message>
    <message>
        <source>Gain map</source>
        <extracomment>The information panel&apos;s row about a photograph&apos;s gain map, which holds its HDR version; the term is usually kept in English.</extracomment>
        <translation>게인 맵</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>렌즈</translation>
    </message>
    <message>
        <source>%1 s</source>
        <extracomment>Exposure time of a photograph, e.g. &quot;1/250 s&quot;.</extracomment>
        <translation>%1초</translation>
    </message>
    <message>
        <source>%1 mm</source>
        <extracomment>Focal length of the lens, e.g. &quot;50 mm&quot;.</extracomment>
        <translation>%1 mm</translation>
    </message>
    <message>
        <source>Exposure</source>
        <extracomment>Label of the photograph&apos;s shooting settings: exposure time, aperture, ISO, focal length.</extracomment>
        <translation>노출</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>촬영한 날짜</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1%</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>시계 방향으로 %1° 회전됨</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>반전됨</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>노출 %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>변경된 픽셀 강조 표시</translation>
    </message>
    <message>
        <source>View</source>
        <translation>보기</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>출력</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m²에서 %2 cd/m²로 BT.2390 톤 매핑, %3 cd/m²까지는 변경 없음</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² 초과 클리핑</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>하이라이트</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² 초과 클리핑(출력 색역을 벗어난 색상)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1 cd/m² 초과 클리핑(톤 매핑 꺼짐)</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>이름을 입력하세요.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>이 이름은 사용할 수 없습니다.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>이름에는 “/” 또는 “\”를 사용할 수 없습니다.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>이름이 너무 깁니다.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>Windows에서 허용하지 않는 이름입니다.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>같은 이름의 파일이 이미 있습니다.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>열기…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>탐색기에서 보기</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>휴지통으로 이동…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>휴지통으로 이동</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>휴지통으로 이동 실행 취소</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Finder에서 보기</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>휴지통으로 이동…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>휴지통으로 이동</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>휴지통으로 이동 실행 취소</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>파일 관리자에서 보기</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>다른 애플리케이션…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>이름 바꾸기…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>영구 삭제…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>이미지 복사</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>파일 경로 복사</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>설정…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>종료</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>이전 이미지</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>다음 이미지</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>첫 번째 이미지</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>마지막 이미지</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>확대</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>축소</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>창에 맞추기</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>너비에 맞추기</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>높이에 맞추기</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>창 채우기</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>배율 고정</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>실제 크기(100%)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>전체 화면</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>최소화</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>채우기</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>가운데로</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>정보 패널</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>정보 표시줄</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>격자선</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>격자선 표시</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>격자선 늘리기</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>격자선 줄이기</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>체크무늬 배경</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>갤러리</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>도구 모음</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>오른쪽으로 회전</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>왼쪽으로 회전</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>좌우 반전</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>상하 반전</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>색상 선택기</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>돋보기</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>노출 증가(+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>노출 감소(−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>노출 초기화</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>톤 매핑(BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>HDR 게인 맵</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>변경된 픽셀 강조 표시</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>폴스 컬러</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>색역 경고</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>파형</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>일시 정지</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>이전 프레임</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>다음 프레임</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>슬라이드 쇼</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>ImageViewer 정보</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Qt 정보</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>최근 사용 항목 열기</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>목록 지우기</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>다음 애플리케이션으로 열기</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>중지</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>재생</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>더 보기</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1(%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>“%1” 애플리케이션을 시작할 수 없습니다.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>애플리케이션을 찾을 수 없습니다</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>이미지</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>색상 &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>파일</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>편집</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>보기</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>윈도우</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>도움말</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>실행 취소</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>이동</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>도움말</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>이미지(%1);;모든 파일(*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>이미지 열기</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>격자선: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>배율 고정됨: 다음 이미지에도 유지됩니다</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>배율 고정 해제됨</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>버전 %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>업데이트 확인</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>믿을 수 있는 이미지 뷰어. 모든 이미지를 파일이 정의한 그대로, 픽셀 하나하나, 비트 하나하나까지, SDR과 HDR로, Windows, macOS, Linux에서 보세요.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>일상적인 JPEG부터 JPEG XL, AVIF, TIFF, OpenEXR, DPX, 카메라 RAW까지 모두 열고, 애니메이션은 각자의 속도로 재생하며, 가장 드문 형식도 안전하게 격리해 처리하므로 손상된 파일이 뷰어를 멈추게 할 수 없습니다.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>하이라이트가 디스플레이가 표시할 수 있는 것보다 밝을 때, ImageViewer는 조용히 대신 결정하지 않고 어떻게 처리했는지 알려 줍니다. 모든 빌드는 화면이 실제로 받는 내용과 대조해 검증되므로, 보이는 것이 곧 파일이 말하는 그대로입니다.</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>이미지를 복사하는 중…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>이미지를 복사할 수 없습니다.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>이미지가 클립보드에 복사되었습니다</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>파일 경로가 클립보드에 복사되었습니다</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>“%1” 파일을 휴지통으로 이동하시겠습니까?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>“%1” 파일을 휴지통으로 이동하시겠습니까?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>다시 묻지 않음</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>“%1” 파일을 휴지통으로 이동할 수 없습니다.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>“%1” 파일을 휴지통으로 이동할 수 없습니다.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>“%1” 파일을 휴지통으로 이동했습니다</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>“%1” 파일을 휴지통으로 이동했습니다</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>“%1” 파일을 영구적으로 삭제하시겠습니까?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>이 파일은 휴지통으로 이동하지 않으며 복원할 수 없습니다.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>삭제</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>“%1” 파일을 삭제할 수 없습니다.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>“%1” 파일을 삭제했습니다</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>“%1” 파일이 더 이상 휴지통에 없습니다.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>“%1” 파일을 복원할 수 없습니다. 같은 이름의 파일이 있습니다.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>“%1” 파일을 복원할 수 없습니다.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>“%1” 파일을 복원했습니다</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>이름 바꾸기</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>새 이름</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>새 이름:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>“%1” 파일의 이름을 바꿀 수 없습니다.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>이름을 바꿨습니다: “%1”</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Apache License, Version 2.0에 따라 라이선스가 부여됩니다.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>서드파티 구성 요소의 라이선스는 애플리케이션과 함께 설치되는 &lt;i&gt;third-party&lt;/i&gt; 폴더에 있습니다.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>확인</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>애니메이션 일시 정지됨</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>애니메이션 재생 중</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>슬라이드 쇼: %1초마다 새 이미지</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>슬라이드 쇼 일시 정지됨</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>복사</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>돋보기 배율: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>돋보기 반지름: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>복사됨: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>A/B 비교</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>비교 표시</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>구분선</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>A/B 번갈아 보기</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>나란히</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>차이</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>이미지 A 불러오기…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>이미지 B 불러오기…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>A와 B 바꾸기</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>이미지 B 불러오기</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>이미지 A 불러오기</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>이 이름의 이미지 없음</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>마우스를 클릭하여 이미지 A와 B를 번갈아 봅니다.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>마우스를 클릭하거나 %1을(를) 눌러 이미지 A와 B를 번갈아 봅니다.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>다시 표시 안 함</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>경고 색역</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>측정되지 않음</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>이 디스플레이의 최대 밝기 초과</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>색역 벗어남</translation>
    </message>
</context>
</TS>
