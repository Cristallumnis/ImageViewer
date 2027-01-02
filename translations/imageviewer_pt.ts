<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="pt" sourcelanguage="en">
<context>
    <name>Color</name>
    <message>
        <source>invalid ICC profile</source>
        <translation>perfil ICC inválido</translation>
    </message>
    <message>
        <source>unsupported ICC color space for RGBA data</source>
        <translation>espaço de cor ICC não suportado para dados RGBA</translation>
    </message>
    <message>
        <source>cannot build a color transform from the ICC profile</source>
        <translation>não é possível criar uma transformação de cor a partir do perfil ICC</translation>
    </message>
</context>
<context>
    <name>ColorPicker</name>
    <message>
        <source>File</source>
        <extracomment>The color picker: the value as the file stores it.</extracomment>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>%1 (clipped to sRGB)</source>
        <extracomment>The color picker: the sRGB values of a color sRGB cannot hold (wide gamut, or brighter than SDR white).</extracomment>
        <translation>%1 (cortado ao sRGB)</translation>
    </message>
    <message>
        <source>%1 (float)</source>
        <extracomment>The color picker: a file&apos;s value as floating-point numbers, e.g. &quot;1.25, 0.5, 0 (float)&quot;.</extracomment>
        <translation>%1 (vírgula flutuante)</translation>
    </message>
    <message>
        <source>%1 (%2-bit)</source>
        <extracomment>The color picker: a file&apos;s value as integer codes of %2 bits, e.g. &quot;1023, 512, 0 (10-bit)&quot;.</extracomment>
        <translation>%1 (%2 bits)</translation>
    </message>
    <message>
        <source>Luminance</source>
        <extracomment>The color picker: the label of the luminance of an HDR colour.</extracomment>
        <translation>Luminância</translation>
    </message>
    <message>
        <source>%1 cd/m²</source>
        <extracomment>The color picker: luminance in candelas per square metre (nits); keep &quot;cd/m²&quot;.</extracomment>
        <translation>%1 cd/m²</translation>
    </message>
    <message>
        <source>Pixel</source>
        <extracomment>The color picker: the picked pixel&apos;s column and row in the image.</extracomment>
        <translation>Píxel</translation>
    </message>
    <message>
        <source>Click the image to pick a color.</source>
        <extracomment>The color picker, before a color is picked.</extracomment>
        <translation>Clique na imagem para recolher uma cor.</translation>
    </message>
</context>
<context>
    <name>Image</name>
    <message>
        <source>image too large for the available memory (needs %1 GB, limit %2 GB)</source>
        <extracomment>GB: gigabytes.</extracomment>
        <translation>imagem demasiado grande para a memória disponível (necessita de %1 GB, limite de %2 GB)</translation>
    </message>
    <message>
        <source>(no description)</source>
        <translation>(sem descrição)</translation>
    </message>
    <message>
        <source>linear, chromaticities from the file</source>
        <translation>linear, cromaticidades do ficheiro</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed: the file&apos;s chromaticities are invalid)</source>
        <translation>BT.709 linear (assumido: as cromaticidades do ficheiro são inválidas)</translation>
    </message>
    <message>
        <source>%1 (assigned by the decoder)</source>
        <translation>%1 (atribuído pelo descodificador)</translation>
    </message>
    <message>
        <source>CMYK, converted without color management</source>
        <translation>CMYK, convertido sem gestão de cor</translation>
    </message>
    <message>
        <source>linear BT.709 (assumed)</source>
        <translation>BT.709 linear (assumido)</translation>
    </message>
    <message>
        <source>sRGB (assumed)</source>
        <translation>sRGB (assumido)</translation>
    </message>
    <message>
        <source>file too large to read (%1 GB; at most %2 GB)</source>
        <extracomment>GB: gigabytes. %1: the file&apos;s size; %2: the largest file this format is read from.</extracomment>
        <translation>ficheiro demasiado grande para ler (%1 GB; no máximo %2 GB)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported file</source>
        <translation>ficheiro danificado, truncado ou não suportado</translation>
    </message>
    <message>
        <source>invalid dimensions (%1×%2×%3)</source>
        <translation>dimensões inválidas (%1×%2×%3)</translation>
    </message>
    <message>
        <source>%1 (file metadata, via Qt)</source>
        <translation>%1 (metadados do ficheiro, via Qt)</translation>
    </message>
    <message>
        <source>damaged, truncated or unsupported %1 file</source>
        <translation>ficheiro %1 danificado, truncado ou não suportado</translation>
    </message>
    <message>
        <source>custom primaries</source>
        <translation>primárias personalizadas</translation>
    </message>
    <message>
        <source>Cannot decode &quot;%1&quot;: %2</source>
        <extracomment>%1: the file&apos;s path; %2: why, e.g. &quot;damaged, truncated or unsupported XCF file&quot;.</extracomment>
        <translation>Não é possível descodificar &quot;%1&quot;: %2</translation>
    </message>
    <message>
        <source>%1 (assumed: %2)</source>
        <translation>%1 (assumido: %2)</translation>
    </message>
    <message>
        <source>Not enough memory to decode the image.</source>
        <translation>Memória insuficiente para descodificar a imagem.</translation>
    </message>
    <message>
        <source>Decoding error: %1</source>
        <translation>Erro de descodificação: %1</translation>
    </message>
    <message>
        <source>HEIC images need Microsoft&apos;s “HEIF Image Extensions” and “HEVC Video Extensions”, from the Microsoft Store.</source>
        <translation>As imagens HEIC precisam das extensões da Microsoft «HEIF Image Extensions» e «HEVC Video Extensions», disponíveis na Microsoft Store.</translation>
    </message>
    <message>
        <source>HEIC images need an HEVC decoder, which ImageViewer does not include on this system (patents); convert them to another format first.</source>
        <translation>As imagens HEIC precisam de um descodificador HEVC, que o ImageViewer não inclui neste sistema (patentes); converta-as primeiro para outro formato.</translation>
    </message>
    <message>
        <source>the decoder took longer than %1 s and was stopped</source>
        <extracomment>%1: seconds, e.g. &quot;30&quot;.</extracomment>
        <translation>o descodificador demorou mais de %1 s e foi interrompido</translation>
    </message>
</context>
<context>
    <name>InfoBar</name>
    <message>
        <source>File name</source>
        <translation>Nome do ficheiro</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensões</translation>
    </message>
    <message>
        <source>File size</source>
        <translation>Tamanho do ficheiro</translation>
    </message>
    <message>
        <source>Color space</source>
        <translation>Espaço de cor</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data de modificação</translation>
    </message>
    <message>
        <source>Position in the folder</source>
        <translation>Posição na pasta</translation>
    </message>
    <message>
        <source>Display output</source>
        <translation>Saída para o ecrã</translation>
    </message>
</context>
<context>
    <name>OpenWith</name>
    <message>
        <source>Choose an Application</source>
        <translation>Escolher uma aplicação</translation>
    </message>
    <message>
        <source>Applications (*.app)</source>
        <translation>Aplicações (*.app)</translation>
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
        <translation>EDR · margem %1×</translation>
    </message>
    <message>
        <source>Linear sRGB managed by ColorSync · no HDR headroom</source>
        <translation>sRGB linear gerido pelo ColorSync · sem margem HDR</translation>
    </message>
    <message>
        <source>scRGB · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>scRGB · branco SDR %1 nits · pico %2 nits</translation>
    </message>
    <message>
        <source>HDR10 (PQ) · SDR white %1 nits · peak %2 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>HDR10 (PQ) · branco SDR %1 nits · pico %2 nits</translation>
    </message>
    <message>
        <source>Cannot initialize the GPU (QRhi).</source>
        <translation>Não é possível inicializar a GPU (QRhi).</translation>
    </message>
    <message>
        <source>The GPU does not support RGBA16F textures.</source>
        <translation>A GPU não suporta texturas RGBA16F.</translation>
    </message>
    <message>
        <source>Cannot create GPU resources.</source>
        <translation>Não é possível criar os recursos da GPU.</translation>
    </message>
    <message>
        <source>Cannot create the swapchain.</source>
        <translation>Não é possível criar a cadeia de troca.</translation>
    </message>
    <message>
        <source>(Qt defaults, not measured)</source>
        <translation>(predefinições do Qt, não medidas)</translation>
    </message>
</context>
<context>
    <name>SettingsDialog</name>
    <message>
        <source>Settings</source>
        <translation>Definições</translation>
    </message>
    <message>
        <source>System default</source>
        <translation>Predefinição do sistema</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>Idioma:</translation>
    </message>
    <message>
        <source>Languages other than English are machine translations awaiting review by native speakers.</source>
        <translation>Os idiomas que não o inglês são traduções automáticas a aguardar revisão por falantes nativos.</translation>
    </message>
    <message>
        <source>Startup</source>
        <translation>Arranque</translation>
    </message>
    <message>
        <source>Reopen the last image at startup</source>
        <translation>Reabrir a última imagem ao iniciar</translation>
    </message>
    <message>
        <source>Show how to switch between A and B when Toggle A/B starts</source>
        <extracomment>&quot;Toggle A/B&quot; is the A/B comparison&apos;s mode, named as in its menu.</extracomment>
        <translation>Mostrar como alternar entre A e B ao iniciar o modo Alternar A/B</translation>
    </message>
    <message>
        <source>General</source>
        <translation>Geral</translation>
    </message>
    <message>
        <source>Follow system</source>
        <extracomment>The application&apos;s theme: light or dark as the operating system is, following its changes.</extracomment>
        <translation>Seguir o sistema</translation>
    </message>
    <message>
        <source>Light theme</source>
        <translation>Tema claro</translation>
    </message>
    <message>
        <source>Dark theme</source>
        <translation>Tema escuro</translation>
    </message>
    <message>
        <source>Theme:</source>
        <translation>Tema:</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Preto</translation>
    </message>
    <message>
        <source>Dark gray</source>
        <translation>Cinzento-escuro</translation>
    </message>
    <message>
        <source>Gray</source>
        <translation>Cinzento</translation>
    </message>
    <message>
        <source>Light gray</source>
        <translation>Cinzento-claro</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Branco</translation>
    </message>
    <message>
        <source>Auto-hide UI elements after:</source>
        <translation>Ocultar os elementos da interface automaticamente após:</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the red, green and blue channels.</extracomment>
        <translation>Cores</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: the luminance alone.</extracomment>
        <translation>Luminância</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <extracomment>The information panel&apos;s histogram: not shown.</extracomment>
        <translation>Nenhum</translation>
    </message>
    <message>
        <source>Title bar</source>
        <translation>Barra de título</translation>
    </message>
    <message>
        <source>Title bar text:</source>
        <translation>Texto da barra de título:</translation>
    </message>
    <message>
        <source>Above</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: upward, its bottom staying where it was.</extracomment>
        <translation>Acima</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>gallery enlargement</comment>
        <extracomment>Where the gallery&apos;s enlarged thumbnail grows: evenly about the gallery&apos;s middle line.</extracomment>
        <translation>Ao centro</translation>
    </message>
    <message>
        <source>Position:</source>
        <comment>gallery enlargement</comment>
        <extracomment>Beside &quot;Enlargement:&quot;: where the gallery&apos;s enlarged thumbnail grows.</extracomment>
        <translation>Posição:</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Barra de ferramentas</translation>
    </message>
    <message>
        <source>Display</source>
        <extracomment>Settings → Color &amp; HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.</extracomment>
        <translation>Ecrã</translation>
    </message>
    <message>
        <source>Quality checks</source>
        <extracomment>Settings → Color &amp; HDR: the group of the checks of an image&apos;s technical quality (altered pixels, Gamut Warning, waveform).</extracomment>
        <translation>Verificações de qualidade</translation>
    </message>
    <message>
        <source>Color of the altered pixels:</source>
        <extracomment>Settings → Color &amp; HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.</extracomment>
        <translation>Cor dos píxeis alterados:</translation>
    </message>
    <message>
        <source>Color of the Altered Pixels</source>
        <extracomment>The title of the window that chooses a color of the user&apos;s own.</extracomment>
        <translation>Cor dos píxeis alterados</translation>
    </message>
    <message>
        <source>Left</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Esquerda</translation>
    </message>
    <message>
        <source>Right</source>
        <comment>window side</comment>
        <extracomment>A side of the window: where the waveform and the legend show.</extracomment>
        <translation>Direita</translation>
    </message>
    <message>
        <source>Position of the waveform and the legend:</source>
        <extracomment>Settings → Color &amp; HDR: the window&apos;s side (Left, Right) where the waveform&apos;s panel and the legend of False Color and the Gamut Warning show.</extracomment>
        <translation>Posição da forma de onda e da legenda:</translation>
    </message>
    <message>
        <source>About</source>
        <extracomment>The Settings&apos; last tab: about the application.</extracomment>
        <translation>Acerca de</translation>
    </message>
    <message>
        <source>Custom…</source>
        <translation>Personalizado…</translation>
    </message>
    <message>
        <source>Background:</source>
        <translation>Fundo:</translation>
    </message>
    <message>
        <source>Remember the window size and position</source>
        <translation>Memorizar o tamanho e a posição da janela</translation>
    </message>
    <message>
        <source>Confirm before moving an image to the trash</source>
        <translation>Confirmar antes de mover uma imagem para o Lixo ou a Reciclagem</translation>
    </message>
    <message>
        <source>Window</source>
        <translation>Janela</translation>
    </message>
    <message>
        <source>Time per image:</source>
        <translation>Tempo por imagem:</translation>
    </message>
    <message>
        <source>Enlarge the thumbnail under the pointer</source>
        <translation>Ampliar a miniatura sob o ponteiro</translation>
    </message>
    <message>
        <source>Enlargement:</source>
        <translation>Ampliação:</translation>
    </message>
    <message>
        <source>Show the information panel (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;P&quot;.</extracomment>
        <translation>Mostrar o painel de informações (%1)</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>Sempre</translation>
    </message>
    <message>
        <source>When the pointer is at the top</source>
        <translation>Quando o ponteiro está no topo</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>Campos</translation>
    </message>
    <message>
        <source>Move Up</source>
        <translation>Mover para cima</translation>
    </message>
    <message>
        <source>Move Down</source>
        <translation>Mover para baixo</translation>
    </message>
    <message>
        <source>Fields:</source>
        <translation>Campos:</translation>
    </message>
    <message>
        <source> %</source>
        <extracomment>Unit after a percentage; keep the leading space if your language separates it.</extracomment>
        <translation> %</translation>
    </message>
    <message>
        <source>Background opacity:</source>
        <translation>Opacidade do fundo:</translation>
    </message>
    <message>
        <source> s</source>
        <extracomment>Unit after a number of seconds; keep the leading space if your language separates units.</extracomment>
        <translation> s</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>font size</comment>
        <translation>Pequeno</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>font size</comment>
        <translation>Médio</translation>
    </message>
    <message>
        <source>Large</source>
        <comment>font size</comment>
        <translation>Grande</translation>
    </message>
    <message>
        <source>Font size:</source>
        <translation>Tamanho de letra:</translation>
    </message>
    <message>
        <source>Show the welcome screen at startup</source>
        <translation>Mostrar o ecrã de boas-vindas ao arrancar</translation>
    </message>
    <message>
        <source>Fit to the window</source>
        <translation>Ajustar à janela</translation>
    </message>
    <message>
        <source>Colors</source>
        <translation>Cores</translation>
    </message>
    <message>
        <source>Fit to the width</source>
        <translation>Ajustar à largura</translation>
    </message>
    <message>
        <source>Fit to the height</source>
        <translation>Ajustar à altura</translation>
    </message>
    <message>
        <source>Fill the window</source>
        <translation>Preencher a janela</translation>
    </message>
    <message>
        <source>Actual size (100 %)</source>
        <translation>Tamanho real (100 %)</translation>
    </message>
    <message>
        <source>Zoom of a new image:</source>
        <translation>Zoom de uma nova imagem:</translation>
    </message>
    <message>
        <source>Enlarge images smaller than the window</source>
        <translation>Ampliar as imagens mais pequenas do que a janela</translation>
    </message>
    <message>
        <source>Keep its size</source>
        <translation>Manter o tamanho</translation>
    </message>
    <message>
        <source>Fit it to the first image</source>
        <translation>Ajustá-la à primeira imagem</translation>
    </message>
    <message>
        <source>Fit it to every image</source>
        <translation>Ajustá-la a cada imagem</translation>
    </message>
    <message>
        <source>Window size:</source>
        <translation>Tamanho da janela:</translation>
    </message>
    <message>
        <source> % of the screen</source>
        <extracomment>Unit after a percentage of the screen&apos;s size; keep the leading space if your language separates it.</extracomment>
        <translation> % do ecrã</translation>
    </message>
    <message>
        <source>At most:</source>
        <translation>No máximo:</translation>
    </message>
    <message>
        <source>The file name</source>
        <translation>O nome do ficheiro</translation>
    </message>
    <message>
        <source>Name, position and dimensions</source>
        <translation>Nome, posição e dimensões</translation>
    </message>
    <message>
        <source>Name, position, dimensions, file size and zoom</source>
        <translation>Nome, posição, dimensões, tamanho do ficheiro e zoom</translation>
    </message>
    <message>
        <source>Magnifier zoom:</source>
        <extracomment>The magnifier&apos;s own zoom, 2:1 to 32:1; say &quot;zoom&quot; as your language does in &quot;Zoom of a new image:&quot;.</extracomment>
        <translation>Zoom da lupa:</translation>
    </message>
    <message>
        <source>Control the magnifier&apos;s zoom with the mouse wheel, and its radius with %1 + mouse wheel.</source>
        <extracomment>The tooltip of the magnifier&apos;s settings. %1 is the modifier key as the system names it, &quot;Ctrl&quot; or &quot;⌘&quot;.</extracomment>
        <translation>Controlar o zoom da lupa com a roda do rato e o seu raio com %1 + roda do rato.</translation>
    </message>
    <message>
        <source>Text and icon opacity:</source>
        <translation>Opacidade do texto e dos ícones:</translation>
    </message>
    <message>
        <source>Auto-hide the mouse pointer while it is still</source>
        <translation>Ocultar automaticamente o ponteiro do rato enquanto estiver parado</translation>
    </message>
    <message>
        <source>Information panel</source>
        <translation>Painel de informações</translation>
    </message>
    <message>
        <source>Histogram:</source>
        <translation>Histograma:</translation>
    </message>
    <message>
        <source>Auto-hide the information panel</source>
        <translation>Ocultar automaticamente o painel de informações</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informações</translation>
    </message>
    <message>
        <source>After the last image, continue with the first</source>
        <translation>Após a última imagem, continuar na primeira</translation>
    </message>
    <message>
        <source>Images</source>
        <translation>Imagens</translation>
    </message>
    <message>
        <source>Click the left or right side of the window for the previous or next image</source>
        <translation>Clicar no lado esquerdo ou direito da janela para a imagem anterior ou seguinte</translation>
    </message>
    <message>
        <source>Show the toolbar</source>
        <translation>Mostrar a barra de ferramentas</translation>
    </message>
    <message>
        <source>Show the names under the buttons</source>
        <translation>Mostrar os nomes por baixo dos botões</translation>
    </message>
    <message>
        <source>Auto-hide the toolbar</source>
        <translation>Ocultar automaticamente a barra de ferramentas</translation>
    </message>
    <message>
        <source>Buttons</source>
        <translation>Botões</translation>
    </message>
    <message>
        <source>Add Separator</source>
        <translation>Adicionar separador</translation>
    </message>
    <message>
        <source>Remove Separator</source>
        <translation>Remover separador</translation>
    </message>
    <message>
        <source>Default Buttons</source>
        <translation>Botões predefinidos</translation>
    </message>
    <message>
        <source>Settings and Quit always come last, in a group of their own.</source>
        <translation>Definições e Sair ficam sempre no fim, num grupo próprio.</translation>
    </message>
    <message>
        <source>Separator (always)</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line above Settings and Quit, the group that always comes last.</extracomment>
        <translation>Separador (sempre)</translation>
    </message>
    <message>
        <source>Separator</source>
        <extracomment>In the list of the toolbar&apos;s buttons: the line between two groups of buttons.</extracomment>
        <translation>Separador</translation>
    </message>
    <message>
        <source>Small</source>
        <translation>Pequenas</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Médias</translation>
    </message>
    <message>
        <source>Large</source>
        <translation>Grandes</translation>
    </message>
    <message>
        <source>Thumbnail size:</source>
        <translation>Tamanho das miniaturas:</translation>
    </message>
    <message>
        <source>Ruby</source>
        <translation>Rubi</translation>
    </message>
    <message>
        <source>Emerald</source>
        <translation>Esmeralda</translation>
    </message>
    <message>
        <source>Sapphire</source>
        <translation>Safira</translation>
    </message>
    <message>
        <source>Gold</source>
        <translation>Ouro</translation>
    </message>
    <message>
        <source>Diamond</source>
        <translation>Diamante</translation>
    </message>
    <message>
        <source>Highlight color:</source>
        <translation>Cor de destaque:</translation>
    </message>
    <message>
        <source>Highlight Color</source>
        <translation>Cor de destaque</translation>
    </message>
    <message>
        <source>Search extensions, formats and decoders</source>
        <extracomment>Placeholder of the field that filters the table of image formats.</extracomment>
        <translation>Pesquisar extensões, formatos e descodificadores</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Pesquisar</translation>
    </message>
    <message>
        <source>Gallery (%1)</source>
        <extracomment>%1: the key that shows and hides the gallery, e.g. &quot;G&quot;.</extracomment>
        <translation>Galeria (%1)</translation>
    </message>
    <message>
        <source> px</source>
        <extracomment>Unit after a number of pixels; keep the leading space if your language separates units.</extracomment>
        <translation> px</translation>
    </message>
    <message>
        <source>Width of each side:</source>
        <translation>Largura de cada lado:</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Language and text</source>
        <translation>Idioma e texto</translation>
    </message>
    <message>
        <source>Application interface</source>
        <extracomment>The Settings group of the window&apos;s own options: its size, its position, the theme, the grid lines over the image.</extracomment>
        <translation>Interface da aplicação</translation>
    </message>
    <message>
        <source>The same as the information bar</source>
        <translation>Igual à barra de informações</translation>
    </message>
    <message>
        <source>None</source>
        <comment>grid lines</comment>
        <extracomment>Grid lines over the image: none.</extracomment>
        <translation>Nenhuma</translation>
    </message>
    <message>
        <source>Halves</source>
        <extracomment>Grid lines over the image: the image cut into two equal parts across and down.</extracomment>
        <translation>Metades</translation>
    </message>
    <message>
        <source>Thirds</source>
        <translation>Terços</translation>
    </message>
    <message>
        <source>Quarters</source>
        <translation>Quartos</translation>
    </message>
    <message>
        <source>Fifths</source>
        <translation>Quintos</translation>
    </message>
    <message>
        <source>Sixths</source>
        <translation>Sextos</translation>
    </message>
    <message>
        <source>Eighths</source>
        <translation>Oitavos</translation>
    </message>
    <message>
        <source>Sixteenths</source>
        <translation>Dezasseis avos</translation>
    </message>
    <message>
        <source>Thirty-seconds</source>
        <extracomment>Grid lines over the image: the image cut into 32 equal parts across and down.</extracomment>
        <translation>Trinta e dois avos</translation>
    </message>
    <message>
        <source>Small</source>
        <comment>grid line size</comment>
        <extracomment>The grid lines&apos; size: thin lines in short dashes.</extracomment>
        <translation>Pequeno</translation>
    </message>
    <message>
        <source>Medium</source>
        <comment>grid line size</comment>
        <translation>Médio</translation>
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
        <translation>Tamanho:</translation>
    </message>
    <message>
        <source>Magnifier radius:</source>
        <translation>Raio da lupa:</translation>
    </message>
    <message>
        <source>Overlay layers</source>
        <extracomment>The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.</extracomment>
        <translation>Camadas sobrepostas</translation>
    </message>
    <message>
        <source>The panels, the information bar, the gallery, the toolbars and the side buttons</source>
        <translation>Os painéis, a barra de informações, a galeria, as barras de ferramentas e os botões laterais</translation>
    </message>
    <message>
        <source>For everything set to auto-hide: the toolbars, the information bar, the gallery, the panel and the mouse pointer.</source>
        <translation>Para tudo o que se oculta automaticamente: as barras de ferramentas, a barra de informações, a galeria, o painel e o ponteiro do rato.</translation>
    </message>
    <message>
        <source>Information bar</source>
        <translation>Barra de informações</translation>
    </message>
    <message>
        <source>Display the bar:</source>
        <translation>Mostrar a barra:</translation>
    </message>
    <message>
        <source>Auto-hide the information bar</source>
        <translation>Ocultar automaticamente a barra de informações</translation>
    </message>
    <message>
        <source>All supported formats</source>
        <translation>Todos os formatos suportados</translation>
    </message>
    <message>
        <source>RAW files only</source>
        <extracomment>Camera RAW files; RAW is a format&apos;s name: keep it as written (D-59).</extracomment>
        <translation>Apenas ficheiros RAW</translation>
    </message>
    <message>
        <source>Non-RAW files only</source>
        <extracomment>Every supported image but camera RAW files; keep &quot;RAW&quot; as written.</extracomment>
        <translation>Apenas ficheiros não RAW</translation>
    </message>
    <message>
        <source>JPEG files only</source>
        <extracomment>JPEG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Apenas ficheiros JPEG</translation>
    </message>
    <message>
        <source>PNG files only</source>
        <extracomment>PNG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Apenas ficheiros PNG</translation>
    </message>
    <message>
        <source>GIF files only</source>
        <extracomment>GIF is a format&apos;s name: keep it as written.</extracomment>
        <translation>Apenas ficheiros GIF</translation>
    </message>
    <message>
        <source>SVG files only</source>
        <extracomment>SVG is a format&apos;s name: keep it as written.</extracomment>
        <translation>Apenas ficheiros SVG</translation>
    </message>
    <message>
        <source>Specify extensions</source>
        <extracomment>Chooses the file name extensions written in the field beside it.</extracomment>
        <translation>Especificar extensões</translation>
    </message>
    <message>
        <source>Filter images:</source>
        <extracomment>Settings → Navigation → Images: which images the folder shows, as &quot;Sort images by:&quot; orders them.</extracomment>
        <translation>Filtrar imagens:</translation>
    </message>
    <message>
        <source>Date modified</source>
        <translation>Data de modificação</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamanho</translation>
    </message>
    <message>
        <source>Descending</source>
        <translation>Decrescente</translation>
    </message>
    <message>
        <source>Sort images by:</source>
        <translation>Ordenar imagens por:</translation>
    </message>
    <message>
        <source>Load the next and previous images in advance</source>
        <translation>Carregar antecipadamente a imagem seguinte e a anterior</translation>
    </message>
    <message>
        <source>Start the slideshow in full screen</source>
        <translation>Iniciar a apresentação de diapositivos em ecrã inteiro</translation>
    </message>
    <message>
        <source>Auto-hide the slideshow toolbar</source>
        <translation>Ocultar automaticamente a barra de ferramentas da apresentação</translation>
    </message>
    <message>
        <source>Show the image&apos;s tooltip information</source>
        <translation>Mostrar a informação da imagem na dica</translation>
    </message>
    <message>
        <source>Auto-hide the gallery</source>
        <translation>Ocultar automaticamente a galeria</translation>
    </message>
    <message>
        <source>Search:</source>
        <translation>Pesquisar:</translation>
    </message>
    <message>
        <source>Extension</source>
        <translation>Extensão</translation>
    </message>
    <message>
        <source>Format</source>
        <translation>Formato</translation>
    </message>
    <message>
        <source>Decoder</source>
        <translation>Descodificador</translation>
    </message>
    <message>
        <source>Image Formats</source>
        <translation>Formatos de imagem</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navegação</translation>
    </message>
    <message>
        <source>Show the gallery</source>
        <translation>Mostrar a galeria</translation>
    </message>
    <message>
        <source>Automatic (HDR when the display supports it)</source>
        <translation>Automático (HDR quando o ecrã o suporta)</translation>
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
        <translation>Saída para o ecrã:</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Cor &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Comando</translation>
    </message>
    <message>
        <source>Shortcuts</source>
        <translation>Atalhos</translation>
    </message>
    <message>
        <source>Shortcut:</source>
        <translation>Atalho:</translation>
    </message>
    <message>
        <source>Alternative:</source>
        <translation>Alternativo:</translation>
    </message>
    <message>
        <source>Default for This Command</source>
        <translation>Predefinição deste comando</translation>
    </message>
    <message>
        <source>Defaults for All Commands</source>
        <translation>Predefinições de todos os comandos</translation>
    </message>
    <message>
        <source>Total supported image formats: %1</source>
        <extracomment>%1: how many file name extensions the viewer opens, e.g. &quot;134&quot;.</extracomment>
        <translation>Total de formatos de imagem suportados: %1</translation>
    </message>
    <message>
        <source>Decoder version</source>
        <translation>Versão do descodificador</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Aplicar</translation>
    </message>
    <message>
        <source>Restore Defaults</source>
        <translation>Restaurar predefinições</translation>
    </message>
    <message>
        <source>Show the information bar at the top (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;I&quot;.</extracomment>
        <translation>Mostrar a barra de informações no topo (%1)</translation>
    </message>
    <message>
        <source>Slideshow (%1)</source>
        <extracomment>%1: the key that starts and stops the slideshow, e.g. &quot;S&quot;.</extracomment>
        <translation>Apresentação de diapositivos (%1)</translation>
    </message>
    <message>
        <source>Toolbar (%1)</source>
        <extracomment>%1: the key that shows and hides the toolbar, e.g. &quot;T&quot;.</extracomment>
        <translation>Barra de ferramentas (%1)</translation>
    </message>
    <message>
        <source>Grid lines (%1):</source>
        <extracomment>Settings → Window: the grid lines over the image. %1: the key that shows and hides them, e.g. &quot;L&quot;.</extracomment>
        <translation>Linhas de grelha (%1):</translation>
    </message>
    <message>
        <source>Show a checkerboard behind transparent areas (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;B&quot;.</extracomment>
        <translation>Mostrar um padrão de xadrez atrás das áreas transparentes (%1)</translation>
    </message>
    <message>
        <source>Tone map HDR images that exceed the display, ITU-R BT.2390 (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Ctrl+T&quot;.</extracomment>
        <translation>Aplicar mapeamento de tons às imagens HDR que excedem o ecrã, ITU-R BT.2390 (%1)</translation>
    </message>
    <message>
        <source>Show the HDR version of photographs with a gain map (%1)</source>
        <extracomment>A gain map is a part of some photographs&apos; files that holds their HDR version; the term is usually kept in English. %1: the keyboard shortcut, e.g. &quot;D&quot;.</extracomment>
        <translation>Mostrar a versão HDR das fotografias com gain map (%1)</translation>
    </message>
    <message>
        <source>Highlight pixels altered by clipping or tone mapping (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;C&quot;.</extracomment>
        <translation>Realçar os píxeis alterados por corte ou mapeamento de tons (%1)</translation>
    </message>
    <message>
        <source>Gamut Warning compares with (%1):</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Shift+K&quot;. A list of gamuts follows: sRGB, Display P3, BT.2020.</extracomment>
        <translation>O aviso de gama compara com (%1):</translation>
    </message>
    <message>
        <source>Show the waveform (%1)</source>
        <extracomment>The video waveform monitor. %1: the keyboard shortcut, e.g. &quot;Shift+P&quot;.</extracomment>
        <translation>Mostrar a forma de onda (%1)</translation>
    </message>
    <message>
        <source>Show the Gamut Warning (%1)</source>
        <extracomment>The stripes over the colors outside a gamut. %1: the keyboard shortcut, e.g. &quot;Shift+K&quot;.</extracomment>
        <translation>Mostrar o aviso de gama (%1)</translation>
    </message>
    <message>
        <source>Keep the zoom for the next images (%1)</source>
        <extracomment>%1: the keyboard shortcut, e.g. &quot;Z&quot;. The zoom of the image shown stays for the next ones.</extracomment>
        <translation>Manter o zoom nas imagens seguintes (%1)</translation>
    </message>
    <message>
        <source>Taken from: %1</source>
        <extracomment>%1: names of commands, e.g. &quot;Zoom In&quot;; their shortcut now belongs to the selected command.</extracomment>
        <translation>Retirado de: %1</translation>
    </message>
    <message>
        <source>Background Color</source>
        <translation>Cor de fundo</translation>
    </message>
</context>
<context>
    <name>ViewerWindow</name>
    <message>
        <source>File not found: %1</source>
        <translation>Ficheiro não encontrado: %1</translation>
    </message>
    <message>
        <source>The folder contains no images of the formats chosen in Settings.</source>
        <extracomment>The folder has images, but none that Settings&apos; &quot;Filter images&quot; lets through.</extracomment>
        <translation>A pasta não contém imagens dos formatos escolhidos nas Definições.</translation>
    </message>
    <message>
        <source>The folder contains no supported images.</source>
        <translation>A pasta não contém imagens suportadas.</translation>
    </message>
    <message>
        <source>Reducing the image to fit the GPU (at most %1 px)…</source>
        <extracomment>%1: a size in pixels.</extracomment>
        <translation>A reduzir a imagem para caber na GPU (no máximo %1 px)…</translation>
    </message>
    <message>
        <source>The GPU did not accept the image.</source>
        <translation>A GPU não aceitou a imagem.</translation>
    </message>
    <message>
        <source>Slideshow stopped</source>
        <translation>Apresentação de diapositivos parada</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>Folder</source>
        <translation>Pasta</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamanho</translation>
    </message>
    <message>
        <source>Modified</source>
        <translation>Modificado</translation>
    </message>
    <message>
        <source>Position</source>
        <translation>Posição</translation>
    </message>
    <message>
        <source>%1 MP</source>
        <extracomment>Megapixels, e.g. &quot;24.0 MP&quot;.</extracomment>
        <translation>%1 MP</translation>
    </message>
    <message>
        <source>reduced to %1 × %2 for the GPU</source>
        <translation>reduzida a %1 × %2 para a GPU</translation>
    </message>
    <message>
        <source>Dimensions</source>
        <translation>Dimensões</translation>
    </message>
    <message>
        <source>floating point</source>
        <translation>vírgula flutuante</translation>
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
        <translation>fotograma %1 de %2</translation>
    </message>
    <message>
        <source>frame %1</source>
        <translation>fotograma %1</translation>
    </message>
    <message>
        <source>paused</source>
        <translation>em pausa</translation>
    </message>
    <message>
        <source>Animation</source>
        <translation>Animação</translation>
    </message>
    <message>
        <source>Orientation</source>
        <translation>Orientação</translation>
    </message>
    <message>
        <source>not used (damaged metadata)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; the photograph shows without it.</extracomment>
        <translation>não usado (metadados danificados)</translation>
    </message>
    <message>
        <source>not used (its image is missing or damaged)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used; &quot;its image&quot; is the map itself, a small image.</extracomment>
        <translation>não usado (a sua imagem falta ou está danificada)</translation>
    </message>
    <message>
        <source>not used (unsupported kind)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>não usado (tipo não suportado)</translation>
    </message>
    <message>
        <source>not used (not enough memory)</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: why the file&apos;s gain map is not used.</extracomment>
        <translation>não usado (memória insuficiente)</translation>
    </message>
    <message>
        <source>up to %1 stops</source>
        <extracomment>The largest change of brightness a gain map makes, in photographic stops, e.g. &quot;up to 2.3 stops&quot;.</extracomment>
        <translation>até %1 stops</translation>
    </message>
    <message>
        <source>%1 % applied on this display</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: how much of it the display&apos;s brightness range uses, e.g. &quot;80 % applied on this display&quot;.</extracomment>
        <translation>%1 % aplicado neste ecrã</translation>
    </message>
    <message>
        <source>turned off</source>
        <extracomment>The information panel, after &quot;Gain map&quot;: turned off by the user (the HDR Gain Map command).</extracomment>
        <translation>desativado</translation>
    </message>
    <message>
        <source>EXIF %1, applied</source>
        <extracomment>The EXIF orientation tag (2 to 8) of the file, already applied to the image.</extracomment>
        <translation>EXIF %1, aplicada</translation>
    </message>
    <message>
        <source>Color</source>
        <translation>Cor</translation>
    </message>
    <message>
        <source>Peak</source>
        <translation>Pico</translation>
    </message>
    <message>
        <source>%1× SDR white (≈%2 nits)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>%1× o branco SDR (≈%2 nits)</translation>
    </message>
    <message>
        <source>Decoded in</source>
        <translation>Descodificado em</translation>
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
        <translation>Câmara</translation>
    </message>
    <message>
        <source>Lens</source>
        <translation>Objetiva</translation>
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
        <translation>Exposição</translation>
    </message>
    <message>
        <source>Taken</source>
        <extracomment>Label of the date the photograph was taken.</extracomment>
        <translation>Captada em</translation>
    </message>
    <message>
        <source>%1 %</source>
        <extracomment>A zoom percentage, e.g. &quot;100 %&quot;; write the percent sign as your language does.</extracomment>
        <translation>%1 %</translation>
    </message>
    <message>
        <source>rotated %1°</source>
        <extracomment>The view is rotated clockwise by this many degrees.</extracomment>
        <translation>rodada %1°</translation>
    </message>
    <message>
        <source>mirrored</source>
        <translation>espelhada</translation>
    </message>
    <message>
        <source>Output</source>
        <translation>Saída</translation>
    </message>
    <message>
        <source>BT.2390 tone mapping from %1 to %2 nits, unchanged up to %3 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>mapeamento de tons BT.2390 de %1 para %2 nits, inalterado até %3 nits</translation>
    </message>
    <message>
        <source>clipped above %1 nits</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>recorte acima de %1 nits</translation>
    </message>
    <message>
        <source>Highlights</source>
        <translation>Realces</translation>
    </message>
    <message>
        <source>clipped above %1 nits (colors outside the output gamut)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>recorte acima de %1 nits (cores fora da gama de saída)</translation>
    </message>
    <message>
        <source>clipped above %1 nits (tone mapping off)</source>
        <extracomment>nits: candela per square metre, the unit of luminance.</extracomment>
        <translation>recorte acima de %1 nits (mapeamento de tons desativado)</translation>
    </message>
    <message>
        <source>Colors</source>
        <comment>histogram</comment>
        <translation>Cores</translation>
    </message>
    <message>
        <source>Luminance</source>
        <comment>histogram</comment>
        <translation>Luminância</translation>
    </message>
    <message>
        <source>None</source>
        <comment>histogram</comment>
        <translation>Nenhum</translation>
    </message>
    <message>
        <source>Histogram</source>
        <extracomment>The information panel&apos;s row that chooses what its histogram shows.</extracomment>
        <translation>Histograma</translation>
    </message>
    <message>
        <source>exposure %1 EV</source>
        <extracomment>The viewer&apos;s exposure adjustment in EV (photographic stops), e.g. &quot;exposure +1.5 EV&quot;.</extracomment>
        <translation>exposição %1 EV</translation>
    </message>
    <message>
        <source>altered pixels highlighted</source>
        <translation>píxeis alterados realçados</translation>
    </message>
    <message>
        <source>%1-bit</source>
        <extracomment>Bits per channel of the image file, e.g. &quot;16-bit&quot;.</extracomment>
        <translation>%1 bits</translation>
    </message>
    <message>
        <source>Enter a name.</source>
        <translation>Introduza um nome.</translation>
    </message>
    <message>
        <source>This name is not allowed.</source>
        <translation>Este nome não é permitido.</translation>
    </message>
    <message>
        <source>A name cannot contain “/” or “\”.</source>
        <translation>Um nome não pode conter “/” nem “\”.</translation>
    </message>
    <message>
        <source>The name is too long.</source>
        <translation>O nome é demasiado longo.</translation>
    </message>
    <message>
        <source>Windows does not allow this name.</source>
        <extracomment>Windows forbids &lt; &gt; : &quot; | ? *, control characters, device names such as CON, and a final dot or space.</extracomment>
        <translation>O Windows não permite este nome.</translation>
    </message>
    <message>
        <source>A file with this name already exists.</source>
        <translation>Já existe um ficheiro com este nome.</translation>
    </message>
    <message>
        <source>Open…</source>
        <translation>Abrir…</translation>
    </message>
    <message>
        <source>Show in Explorer</source>
        <translation>Mostrar no Explorador de Ficheiros</translation>
    </message>
    <message>
        <source>Move to Recycle Bin…</source>
        <translation>Mover para a Reciclagem…</translation>
    </message>
    <message>
        <source>Move to Recycle Bin</source>
        <translation>Mover para a Reciclagem</translation>
    </message>
    <message>
        <source>Undo Move to Recycle Bin</source>
        <translation>Anular mover para a Reciclagem</translation>
    </message>
    <message>
        <source>Show in Finder</source>
        <translation>Mostrar no Finder</translation>
    </message>
    <message>
        <source>Move to Trash…</source>
        <translation>Mover para o Lixo…</translation>
    </message>
    <message>
        <source>Move to Trash</source>
        <translation>Mover para o Lixo</translation>
    </message>
    <message>
        <source>Undo Move to Trash</source>
        <translation>Anular mover para o Lixo</translation>
    </message>
    <message>
        <source>Show in File Manager</source>
        <translation>Mostrar no gestor de ficheiros</translation>
    </message>
    <message>
        <source>Other Application…</source>
        <translation>Outra aplicação…</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Mudar o nome…</translation>
    </message>
    <message>
        <source>Delete Permanently…</source>
        <translation>Eliminar permanentemente…</translation>
    </message>
    <message>
        <source>Copy Image</source>
        <translation>Copiar imagem</translation>
    </message>
    <message>
        <source>Copy File Path</source>
        <translation>Copiar caminho do ficheiro</translation>
    </message>
    <message>
        <source>Settings…</source>
        <translation>Definições…</translation>
    </message>
    <message>
        <source>Quit</source>
        <translation>Sair</translation>
    </message>
    <message>
        <source>Previous Image</source>
        <translation>Imagem anterior</translation>
    </message>
    <message>
        <source>Next Image</source>
        <translation>Imagem seguinte</translation>
    </message>
    <message>
        <source>First Image</source>
        <translation>Primeira imagem</translation>
    </message>
    <message>
        <source>Last Image</source>
        <translation>Última imagem</translation>
    </message>
    <message>
        <source>Zoom In</source>
        <translation>Ampliar</translation>
    </message>
    <message>
        <source>Zoom Out</source>
        <translation>Reduzir</translation>
    </message>
    <message>
        <source>Fit to Window</source>
        <translation>Ajustar à janela</translation>
    </message>
    <message>
        <source>Fit to Width</source>
        <translation>Ajustar à largura</translation>
    </message>
    <message>
        <source>Fit to Height</source>
        <translation>Ajustar à altura</translation>
    </message>
    <message>
        <source>Fill Window</source>
        <translation>Preencher a janela</translation>
    </message>
    <message>
        <source>Lock Zoom</source>
        <translation>Bloquear o zoom</translation>
    </message>
    <message>
        <source>Actual Size (100 %)</source>
        <extracomment>&quot;100 %&quot; is a zoom percentage; write the percent sign as your language does.</extracomment>
        <translation>Tamanho real (100 %)</translation>
    </message>
    <message>
        <source>Full Screen</source>
        <translation>Ecrã inteiro</translation>
    </message>
    <message>
        <source>Minimize</source>
        <translation>Minimizar</translation>
    </message>
    <message>
        <source>Fill</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that makes the window fill the screen (maximized, not full screen), as macOS&apos;s own &quot;Fill&quot;; not the zoom&apos;s &quot;Fill Window&quot;.</extracomment>
        <translation>Preencher</translation>
    </message>
    <message>
        <source>Center</source>
        <comment>window</comment>
        <extracomment>The macOS Window menu&apos;s item that puts the window in the middle of the screen, as macOS&apos;s own &quot;Center&quot;.</extracomment>
        <translation>Centrar</translation>
    </message>
    <message>
        <source>Information Panel</source>
        <translation>Painel de informações</translation>
    </message>
    <message>
        <source>Information Bar</source>
        <translation>Barra de informações</translation>
    </message>
    <message>
        <source>Grid Lines</source>
        <extracomment>Lines over the image that cut it into equal parts (Settings → Window: &quot;Grid lines&quot;).</extracomment>
        <translation>Linhas de grelha</translation>
    </message>
    <message>
        <source>Show Grid Lines</source>
        <extracomment>Turns the grid lines over the image on and off.</extracomment>
        <translation>Mostrar linhas de grelha</translation>
    </message>
    <message>
        <source>More Grid Lines</source>
        <extracomment>The grid lines: the image cut into more parts (thirds after halves, and so on).</extracomment>
        <translation>Mais linhas de grelha</translation>
    </message>
    <message>
        <source>Fewer Grid Lines</source>
        <extracomment>The grid lines: the image cut into fewer parts, down to none.</extracomment>
        <translation>Menos linhas de grelha</translation>
    </message>
    <message>
        <source>Checkerboard Background</source>
        <translation>Fundo em xadrez</translation>
    </message>
    <message>
        <source>Gallery</source>
        <translation>Galeria</translation>
    </message>
    <message>
        <source>Toolbar</source>
        <translation>Barra de ferramentas</translation>
    </message>
    <message>
        <source>Rotate Right</source>
        <translation>Rodar para a direita</translation>
    </message>
    <message>
        <source>Rotate Left</source>
        <translation>Rodar para a esquerda</translation>
    </message>
    <message>
        <source>Flip Horizontally</source>
        <translation>Espelhar horizontalmente</translation>
    </message>
    <message>
        <source>Flip Vertically</source>
        <translation>Espelhar verticalmente</translation>
    </message>
    <message>
        <source>Color Picker</source>
        <translation>Conta-gotas</translation>
    </message>
    <message>
        <source>Magnifier</source>
        <extracomment>The round lens that enlarges the image&apos;s pixels under the pointer.</extracomment>
        <translation>Lupa</translation>
    </message>
    <message>
        <source>Increase Exposure (+½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Aumentar exposição (+½ EV)</translation>
    </message>
    <message>
        <source>Decrease Exposure (−½ EV)</source>
        <extracomment>EV: exposure value, photographic stops; ½ EV is half a stop.</extracomment>
        <translation>Diminuir exposição (−½ EV)</translation>
    </message>
    <message>
        <source>Reset Exposure</source>
        <translation>Repor exposição</translation>
    </message>
    <message>
        <source>Tone Mapping (BT.2390)</source>
        <translation>Mapeamento de tons (BT.2390)</translation>
    </message>
    <message>
        <source>HDR Gain Map</source>
        <extracomment>Shows the HDR version that a photograph&apos;s gain map holds; &quot;gain map&quot; is usually kept in English.</extracomment>
        <translation>Gain map HDR</translation>
    </message>
    <message>
        <source>Highlight Altered Pixels</source>
        <translation>Realçar píxeis alterados</translation>
    </message>
    <message>
        <source>False Color</source>
        <extracomment>The image&apos;s luminance in zones of colour, as a camera&apos;s or a monitor&apos;s false colour (exposure, HDR).</extracomment>
        <translation>Cores falsas</translation>
    </message>
    <message>
        <source>Gamut Warning</source>
        <extracomment>Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).</extracomment>
        <translation>Aviso de gama</translation>
    </message>
    <message>
        <source>Waveform</source>
        <extracomment>The video waveform monitor: a graph of the image&apos;s luminance, column by column.</extracomment>
        <translation>Forma de onda</translation>
    </message>
    <message>
        <source>Pause</source>
        <extracomment>Space: pauses the running slideshow, otherwise the animation.</extracomment>
        <translation>Pausar</translation>
    </message>
    <message>
        <source>Previous Frame</source>
        <translation>Fotograma anterior</translation>
    </message>
    <message>
        <source>Next Frame</source>
        <translation>Fotograma seguinte</translation>
    </message>
    <message>
        <source>Slideshow</source>
        <translation>Apresentação de diapositivos</translation>
    </message>
    <message>
        <source>About ImageViewer</source>
        <translation>Acerca do ImageViewer</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Acerca do Qt</translation>
    </message>
    <message>
        <source>Open Recent</source>
        <translation>Abrir recentes</translation>
    </message>
    <message>
        <source>Clear List</source>
        <extracomment>Empties the Open Recent list, in the context menu and on the toolbar.</extracomment>
        <translation>Limpar lista</translation>
    </message>
    <message>
        <source>Open With</source>
        <translation>Abrir com</translation>
    </message>
    <message>
        <source>Stop</source>
        <extracomment>The toolbar&apos;s button that ends the running slideshow.</extracomment>
        <translation>Parar</translation>
    </message>
    <message>
        <source>Play</source>
        <extracomment>The toolbar&apos;s button that resumes the paused slideshow.</extracomment>
        <translation>Retomar</translation>
    </message>
    <message>
        <source>More</source>
        <extracomment>The toolbar&apos;s &quot;…&quot; button, which holds the buttons a narrow window cannot show.</extracomment>
        <translation>Mais</translation>
    </message>
    <message>
        <source>%1 (%2)</source>
        <extracomment>A toolbar button&apos;s tooltip: %1 its name, %2 its keyboard shortcut, e.g. &quot;Gallery (G)&quot;.</extracomment>
        <translation>%1 (%2)</translation>
    </message>
    <message>
        <source>Cannot start “%1”.</source>
        <translation>Não é possível iniciar “%1”.</translation>
    </message>
    <message>
        <source>No applications found</source>
        <translation>Nenhuma aplicação encontrada</translation>
    </message>
    <message>
        <source>Jump to</source>
        <translation>Saltar para</translation>
    </message>
    <message>
        <source>Grid lines: %1</source>
        <extracomment>A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. &quot;Thirds&quot; or &quot;None&quot;.</extracomment>
        <translation>Linhas de grelha: %1</translation>
    </message>
    <message>
        <source>Zoom locked: the next images keep it</source>
        <translation>Zoom bloqueado: as imagens seguintes mantêm-no</translation>
    </message>
    <message>
        <source>Zoom unlocked</source>
        <translation>Zoom desbloqueado</translation>
    </message>
    <message>
        <source>Version %1</source>
        <extracomment>About ImageViewer: under the application&apos;s name. %1 is the version, e.g. &quot;1.3&quot;.</extracomment>
        <translation>Versão %1</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>Procurar atualizações</translation>
    </message>
    <message>
        <source>An image viewer you can trust. See every image exactly as its file defines it, pixel by pixel, and bit by bit, in SDR and HDR, on Windows, macOS and Linux.</source>
        <translation>Um visualizador de imagens em que pode confiar. Veja cada imagem exatamente como o seu ficheiro a define, píxel a píxel e bit a bit, em SDR e HDR, no Windows, macOS e Linux.</translation>
    </message>
    <message>
        <source>It opens everything from everyday JPEGs to JPEG XL, AVIF, TIFF, OpenEXR, DPX and camera RAW, with animations played at their own pace, and even the rarest formats are securely handled in isolation, so a damaged file can’t take the viewer down.</source>
        <translation>Abre tudo, dos JPEG do dia a dia a JPEG XL, AVIF, TIFF, OpenEXR, DPX e RAW de câmara, com as animações reproduzidas ao seu próprio ritmo, e até os formatos mais raros são tratados com segurança, em isolamento, para que um ficheiro danificado não possa derrubar o visualizador.</translation>
    </message>
    <message>
        <source>When a highlight is brighter than your display can show, ImageViewer tells you how it handled it instead of quietly deciding for you. Every build is checked against what the screen actually receives, so what you see is exactly what the file says.</source>
        <translation>Quando um realce é mais brilhante do que o seu ecrã consegue mostrar, o ImageViewer diz-lhe como o tratou, em vez de decidir por si em silêncio. Cada compilação é verificada contra o que o ecrã realmente recebe, para que o que vê seja exatamente o que o ficheiro diz.</translation>
    </message>
    <message>
        <source>Delete “%1” permanently?</source>
        <translation>Eliminar “%1” permanentemente?</translation>
    </message>
    <message>
        <source>The file does not go to the trash and cannot be restored.</source>
        <translation>O ficheiro não é movido para o Lixo ou a Reciclagem e não pode ser restaurado.</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Eliminar</translation>
    </message>
    <message>
        <source>Cannot delete “%1”.</source>
        <translation>Não é possível eliminar “%1”.</translation>
    </message>
    <message>
        <source>Deleted “%1”</source>
        <translation>“%1” eliminado</translation>
    </message>
    <message>
        <source>“%1” is no longer in the trash.</source>
        <translation>“%1” já não está no Lixo ou na Reciclagem.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”: a file with that name exists.</source>
        <translation>Não é possível restaurar “%1”: já existe um ficheiro com esse nome.</translation>
    </message>
    <message>
        <source>Cannot restore “%1”.</source>
        <translation>Não é possível restaurar “%1”.</translation>
    </message>
    <message>
        <source>Restored “%1”</source>
        <translation>“%1” restaurado</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>Mudar o nome</translation>
    </message>
    <message>
        <source>New name</source>
        <translation>Novo nome</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Novo nome:</translation>
    </message>
    <message>
        <source>Cannot rename “%1”.</source>
        <translation>Não é possível mudar o nome de “%1”.</translation>
    </message>
    <message>
        <source>Renamed to “%1”</source>
        <translation>Nome alterado para “%1”</translation>
    </message>
    <message>
        <source>View</source>
        <translation>Ver</translation>
    </message>
    <message>
        <source>Image</source>
        <translation>Imagem</translation>
    </message>
    <message>
        <source>Color &amp;&amp; HDR</source>
        <extracomment>&quot;&amp;&amp;&quot; is shown as a single &quot;&amp;&quot;.</extracomment>
        <translation>Cor &amp;&amp; HDR</translation>
    </message>
    <message>
        <source>Help</source>
        <translation>Ajuda</translation>
    </message>
    <message>
        <source>File</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard File menu: as macOS names it in your language (German: Ablage).</extracomment>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>Edit</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Edit menu: as macOS names it in your language (German: Bearbeiten).</extracomment>
        <translation>Edição</translation>
    </message>
    <message>
        <source>View</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard View menu: as macOS names it in your language (German: Darstellung).</extracomment>
        <translation>Visualização</translation>
    </message>
    <message>
        <source>Window</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Window menu: as macOS names it in your language (German: Fenster).</extracomment>
        <translation>Janela</translation>
    </message>
    <message>
        <source>Help</source>
        <comment>macOS menu bar</comment>
        <extracomment>The title of macOS&apos;s standard Help menu: as macOS names it in your language (German: Hilfe).</extracomment>
        <translation>Ajuda</translation>
    </message>
    <message>
        <source>Undo</source>
        <comment>macOS menu bar</comment>
        <extracomment>The macOS menu bar&apos;s Edit menu, its first item while nothing can be undone; once a file has been moved to the trash it reads &quot;Undo Move to Trash&quot;. As macOS names Undo in your language.</extracomment>
        <translation>Anular</translation>
    </message>
    <message>
        <source>Images (%1);;All files (*)</source>
        <extracomment>File dialog filters: keep &quot;%1&quot;, &quot;;;&quot; and &quot;(*)&quot; exactly.</extracomment>
        <translation>Imagens (%1);;Todos os ficheiros (*)</translation>
    </message>
    <message>
        <source>Open Image</source>
        <translation>Abrir imagem</translation>
    </message>
    <message>
        <source>Copying the image…</source>
        <translation>A copiar a imagem…</translation>
    </message>
    <message>
        <source>Cannot copy the image.</source>
        <translation>Não é possível copiar a imagem.</translation>
    </message>
    <message>
        <source>Image copied to the clipboard</source>
        <translation>Imagem copiada para a área de transferência</translation>
    </message>
    <message>
        <source>File path copied to the clipboard</source>
        <translation>Caminho do ficheiro copiado para a área de transferência</translation>
    </message>
    <message>
        <source>Move “%1” to the Recycle Bin?</source>
        <translation>Mover “%1” para a Reciclagem?</translation>
    </message>
    <message>
        <source>Move “%1” to the trash?</source>
        <translation>Mover “%1” para o Lixo?</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Cancelar</translation>
    </message>
    <message>
        <source>Do not ask again</source>
        <translation>Não voltar a perguntar</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the Recycle Bin.</source>
        <translation>Não é possível mover “%1” para a Reciclagem.</translation>
    </message>
    <message>
        <source>Cannot move “%1” to the trash.</source>
        <translation>Não é possível mover “%1” para o Lixo.</translation>
    </message>
    <message>
        <source>Moved “%1” to the Recycle Bin</source>
        <translation>“%1” movido para a Reciclagem</translation>
    </message>
    <message>
        <source>Moved “%1” to the trash</source>
        <translation>“%1” movido para o Lixo</translation>
    </message>
    <message>
        <source>No images left in this folder.</source>
        <translation>Não restam imagens nesta pasta.</translation>
    </message>
    <message>
        <source>Licensed under the Apache License, Version 2.0.</source>
        <translation>Licenciado ao abrigo da Apache License, Version 2.0.</translation>
    </message>
    <message>
        <source>The licenses of the third-party components are in the &lt;i&gt;third-party&lt;/i&gt; folder installed with the application.</source>
        <translation>As licenças dos componentes de terceiros estão na pasta &lt;i&gt;third-party&lt;/i&gt; instalada com a aplicação.</translation>
    </message>
    <message>
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <source>Animation paused</source>
        <translation>Animação em pausa</translation>
    </message>
    <message>
        <source>Animation playing</source>
        <translation>Animação em reprodução</translation>
    </message>
    <message>
        <source>Slideshow: a new image every %1 s</source>
        <extracomment>%1: seconds between images, e.g. &quot;5&quot;.</extracomment>
        <translation>Apresentação de diapositivos: uma imagem nova a cada %1 s</translation>
    </message>
    <message>
        <source>Slideshow paused</source>
        <translation>Apresentação de diapositivos em pausa</translation>
    </message>
    <message>
        <source>Copy</source>
        <extracomment>The color picker: the tooltip of a value, which a click copies.</extracomment>
        <translation>Copiar</translation>
    </message>
    <message>
        <source>Magnifier zoom: %1</source>
        <extracomment>The magnifier&apos;s zoom, as its radius&apos;s notice says &quot;Magnifier radius: 125 px&quot;; %1 is e.g. &quot;4:1&quot;.</extracomment>
        <translation>Zoom da lupa: %1</translation>
    </message>
    <message>
        <source>Magnifier radius: %1 px</source>
        <extracomment>The magnifier&apos;s radius, changed with Ctrl and the wheel: %1 a number of pixels.</extracomment>
        <translation>Raio da lupa: %1 px</translation>
    </message>
    <message>
        <source>Copied: %1</source>
        <extracomment>A notice: a color picker&apos;s value was copied, e.g. &quot;Copied: #F79134&quot;.</extracomment>
        <translation>Copiado: %1</translation>
    </message>
    <message>
        <source>A/B Comparison</source>
        <extracomment>The A/B comparison&apos;s menu and toolbar button: the image open (A) beside another (B).</extracomment>
        <translation>Comparação A/B</translation>
    </message>
    <message>
        <source>Show Comparison</source>
        <extracomment>Turns the A/B comparison on and off.</extracomment>
        <translation>Mostrar comparação</translation>
    </message>
    <message>
        <source>Wipe</source>
        <extracomment>The A/B comparison&apos;s mode: a divider dragged across the image, A on one side, B on the other.</extracomment>
        <translation>Divisória</translation>
    </message>
    <message>
        <source>Toggle A/B</source>
        <extracomment>The A/B comparison&apos;s mode: A and B in the same place, one at a time, a click or a key showing the other.</extracomment>
        <translation>Alternar A/B</translation>
    </message>
    <message>
        <source>Side by Side</source>
        <extracomment>The A/B comparison&apos;s mode: A and B each in one half of the window.</extracomment>
        <translation>Lado a lado</translation>
    </message>
    <message>
        <source>Difference</source>
        <extracomment>The A/B comparison&apos;s mode: a map of the colour difference between A and B.</extracomment>
        <translation>Diferença</translation>
    </message>
    <message>
        <source>Load Image A…</source>
        <translation>Carregar imagem A…</translation>
    </message>
    <message>
        <source>Load Image B…</source>
        <translation>Carregar imagem B…</translation>
    </message>
    <message>
        <source>Swap A and B</source>
        <translation>Trocar A e B</translation>
    </message>
    <message>
        <source>Load Image B</source>
        <translation>Carregar imagem B</translation>
    </message>
    <message>
        <source>Load Image A</source>
        <translation>Carregar imagem A</translation>
    </message>
    <message>
        <source>no image with this name</source>
        <extracomment>The A/B comparison&apos;s label when the image open (A) has no image B of its name.</extracomment>
        <translation>nenhuma imagem com este nome</translation>
    </message>
    <message>
        <source>Mouse click to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts, the command having no key.</extracomment>
        <translation>Clique do rato para alternar entre as imagens A e B.</translation>
    </message>
    <message>
        <source>Mouse click or %1 to toggle between images A and B.</source>
        <extracomment>The A/B comparison&apos;s hint when Toggle A/B starts. %1 is a key, as in &quot;Shift+A&quot;.</extracomment>
        <translation>Clique do rato ou %1 para alternar entre as imagens A e B.</translation>
    </message>
    <message>
        <source>Don&apos;t show again</source>
        <extracomment>Under the A/B comparison&apos;s hint: ticked, the hint is not shown again (Settings → General turns it on again).</extracomment>
        <translation>Não mostrar novamente</translation>
    </message>
    <message>
        <source>Warning Gamut</source>
        <extracomment>The Color &amp; HDR menu&apos;s submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image&apos;s colours with.</extracomment>
        <translation>Gama do aviso</translation>
    </message>
    <message>
        <source>not measured</source>
        <extracomment>After the display&apos;s peak luminance, where the system does not tell it and a usual value stands for it: &quot;1000 cd/m² · not measured&quot;.</extracomment>
        <translation>não medido</translation>
    </message>
    <message>
        <source>Above this display&apos;s peak</source>
        <extracomment>False Color&apos;s legend: what its stripes mark. Followed by a luminance, e.g. &quot;1000 cd/m²&quot;.</extracomment>
        <translation>Acima do pico deste ecrã</translation>
    </message>
    <message>
        <source>Outside gamut</source>
        <extracomment>The Gamut Warning&apos;s legend: what its stripes mark. Followed by a gamut&apos;s name, e.g. &quot;Display P3&quot;.</extracomment>
        <translation>Fora da gama</translation>
    </message>
</context>
</TS>
