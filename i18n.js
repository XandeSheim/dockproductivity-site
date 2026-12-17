// Dockelo: textos em português (no HTML), inglês, espanhol e chinês.
// O idioma vem da escolha salva, de ?lang= no endereço ou do idioma do navegador.
(function () {
  var T = {
    en: {
      _title: 'Dockelo: dock, top bar and widgets for Windows 10 and 11',
      _desc: 'Dockelo replaces the taskbar with a glass dock, adds a menu bar to the top and brings productivity widgets to Windows 10 and 11. 7-day free trial on the Microsoft Store.',
      lang_label: 'Language', nav_label: 'Sections', rodape_label: 'Footer',
      cta_top: 'Try it free',
      nav_inicio: 'Home', nav_recursos: 'Features', nav_ilha: 'Island', nav_widgets: 'Widgets', nav_perguntas: 'FAQ',
      selo: 'For Windows 10 and 11 · 7-day free trial',
      h1: 'Everything at hand.<br><span class="cinza">Nothing in the way.</span>',
      lead: '<strong>Dockelo</strong> replaces the taskbar with a glass dock, adds a menu bar to the top of the screen and brings widgets that help with your day. Light, good-looking and your way.',
      cta_store: 'Try it free on the Microsoft Store',
      cta_ver: 'See what it does',
      miudo: '7 days to use it as much as you like. After that, you buy it through the Microsoft Store itself.',
      aviso_nome: 'DockProductivity is now called Dockelo. Same app, new name.',
      alt_hero: 'Windows desktop with Dockelo: menu bar at the top, dock at the bottom and calendar, stocks, music, clocks and weather widgets',
      rot_camadas: 'Four layers',
      h2_camadas: 'A calmer Windows. <span class="cinza">Everything in its place.</span>',
      c1_t: 'The dock',
      c1_p: 'Your apps in a glass dock, with icons that grow when you hover and smooth animations. Pin programs and shortcuts, add dividers, change any app’s icon and group everything into folders. Downloads and the Recycle Bin are always at hand.',
      c1_n: 'It can hide itself or work as a taskbar, on one monitor or on all of them.',
      alt_c1: 'Dockelo’s dock at the bottom of the screen, with the menu bar at the top',
      c2_t: 'The top bar',
      c2_p: 'Clock with calendar and notifications, processor and memory usage, weather and the tray icons. One click opens the Control Center, with Wi-Fi, Bluetooth, sound, brightness for each screen and night light.',
      c2_n: 'Arrange the modules on the left, in the center or on the right.',
      alt_c2: 'Control Center with Wi-Fi, Bluetooth, screen brightness, sound, keyboard and power, next to the notification center',
      c3_t: 'The island',
      c3_p: 'A black island at the top of the screen shows the music that is playing and the alerts that come in. It opens when needed and shrinks back when you get on with your work.',
      c3_n: 'It also reminds you to drink water and keeps track of focus mode.',
      alt_c3: 'Dynamic island open with the music player and the water reminder, 3 of 8 glasses',
      c4_t: 'The widgets',
      c4_p: 'Calendar, tasks, notes, board, weather and much more, on the desktop and in the dock itself. Drag them to move them around and pick only the ones that make sense to you.',
      c4_n: 'The Pomodoro shows the time left even on its dock icon.',
      alt_c4: 'Pomodoro widget with 24:54 of focus and settings for focus, break and long break',
      rot_ilha: 'Dynamic island',
      h2_ilha: 'Music and alerts <span class="cinza">at the top of the screen.</span>',
      i1_t: 'Lyrics follow the music',
      i1_p: 'With Spotify or YouTube Music playing, the lyrics appear next to the player, line by line. You can turn it off whenever you want.',
      alt_i1: 'Notch-style island coming down from the top of the screen, with the music player and the lyrics next to it',
      i2_t: 'Reply without switching windows',
      i2_p: 'Got a message? The alert shows up in the island and you reply right there.',
      alt_i2: 'Message alert in the island with a reply field and a Send button (name and message blurred)',
      i3_t: 'Formats at your fingertips',
      i3_p: 'When it is time to convert, the island shows the formats that fit the file: video, audio or archive.',
      alt_i3: 'Converter options in the island: HD video, video, M4A audio, MP3, WAV, ZIP and 7Z',
      rot_widgets: 'Widgets',
      h2_widgets: 'A desktop <span class="cinza">that works for you.</span>',
      w_lead: 'Put on the desktop only what you want to see. Adjust the size and the spacing between widgets, customize each one and drag them to move them around.',
      w_fichas: '<li>Calendar</li><li>Tasks</li><li>Notes</li><li>Board</li><li>Weather</li><li>Stocks</li><li>Screen Time</li><li>Music, Podcasts and TV</li><li>World clocks</li><li>Photos</li><li>Games</li><li>Batteries</li>',
      w_nota: 'The board has To do, Waiting and Done columns: create a task and drag it.',
      alt_w: 'Dockelo settings on the Widgets tab: widget size, spacing between them and the choice of widget to customize',
      rot_mais: 'And there is more',
      h2_mais: 'The little things <span class="cinza">you miss every day.</span>',
      m1_t: 'Converter wheel',
      m1_p: 'Hold the key while dragging files and drop them on a slice of the wheel: PNG, PDF, ICO, ZIP and more. It uses what Windows already has, with nothing to download.',
      alt_m1: 'Converter wheel with the formats PNG, BMP, GIF, TIFF, ICO, PDF, ZIP, 7Z, grayscale and shrink',
      m2_t: 'Folders in the dock',
      m2_p: 'Group similar apps into a folder and keep the dock tidy.',
      alt_m2: 'AI folder open in the dock with three apps',
      m3_t: 'Launcher',
      m3_p: 'Open apps, find files, do math and search the web without taking your hands off the keyboard.',
      m4_t: 'Clipboard',
      m4_p: 'A history of what you copied, with text, files and images. Turn it on or off in settings.',
      m5_t: 'Game mode',
      m5_p: 'With a game in full screen, Dockelo turns off the glass and the background readings until you close the game.',
      m6_t: 'Multiple monitors',
      m6_p: 'The dock on one screen or on all of them, and the brightness of each monitor in the Control Center.',
      m7_t: 'Backup',
      m7_p: 'Save and restore your settings, tasks and notes to a file or to Google Drive.',
      m8_t: 'Four languages',
      m8_p: 'Portuguese, English, Spanish and Chinese.',
      rot_jeito: 'Your way',
      h2_jeito: 'Glass, color, size. <span class="cinza">And a little charm.</span>',
      j_lead: 'Choose blurred glass or a solid color, separately for the dock, the bar and the panels. Adjust size, spacing, corners and distance from the edge.',
      j_lista: '<li><strong>Christmas mode:</strong> Santa rides his sleigh across the top bar, the dock gets a Santa hat and snow falls on the dock and the widgets.</li><li><strong>Kitten on the dock:</strong> a kitten that sits on top of the dock, if you would like some company.</li>',
      alt_natal: 'Christmas mode: snow falling on the desktop, Santa on the top bar and a hat on the dock',
      alt_gato: 'Kitten sitting on top of the dock',
      rot_google: 'Google account',
      h2_google: 'If you like, <span class="cinza">connect your Google account.</span>',
      g_lead: 'Signing in with Google is optional, and each part can be turned on or off separately:',
      g_lista: '<li><strong>Google Drive:</strong> save and restore Dockelo’s backup in your account. The app only accesses the files it creates itself, not the rest of your Drive.</li><li><strong>Google Calendar:</strong> view, create, edit and delete your events in the app’s calendar.</li><li><strong>Google Tasks:</strong> view, create, edit, complete and delete your tasks in the app.</li>',
      g_nota: 'Data goes directly between your PC and Google. See what the app uses and where it goes in the <a class="priv" href="privacy.html">Privacy Policy</a>.',
      alt_google: 'Dockelo settings in the Google Account section, with the buttons to sign in with Google',
      fim_h2: 'Try it for 7 days. <span class="cinza">Without paying anything.</span>',
      fim_lead: 'Install it from the Microsoft Store and use Dockelo for 7 days. If you like it, buy it through the Store itself and keep everything just as it is.',
      cta_abrir: 'Open in the Microsoft Store',
      rot_perg: 'Questions',
      h2_perg: 'Before you install.',
      q1: 'Is Dockelo free?',
      a1: 'No. It is sold on the Microsoft Store and has a 7-day free trial. During the trial you use the app as much as you like; after that, you buy it through the Store itself.',
      q2: 'Which version of Windows does it run on?',
      a2: 'Dockelo runs on Windows 10 and Windows 11 and is installed from the Microsoft Store.',
      q3: 'Does it slow down my PC?',
      a3: 'It was made to be light. With a game in full screen, game mode turns off the glass and the background readings until the game closes.',
      q4: 'Do I need an account to use it?',
      a4: 'No. The Google account is optional and is only for the Drive backup, Calendar and Tasks. Without it, everything stays on your computer.',
      q5: 'What happens to my data?',
      a5: 'Dockelo has no servers of its own, collects no usage statistics and shows no ads. Your data stays on your computer. The details are in the <a class="priv" href="privacy.html">Privacy Policy</a>.',
      q6: 'Did DockProductivity become Dockelo?',
      a6: 'Yes. It is the same app, now called Dockelo.',
      q7: 'I found a problem. How do I reach you?',
      a7: 'Send a direct message to <a href="https://www.threads.com/@alexandrebett" rel="noopener">@alexandrebett on Threads</a>. That is where I answer questions, problems and suggestions.',
      f_priv: 'Privacy',
      f_contato: 'Contact on Threads',
      assina: 'Dockelo, by Alexandre Bett Solutions.'
    },

    es: {
      _title: 'Dockelo: dock, barra superior y widgets para Windows 10 y 11',
      _desc: 'Dockelo cambia la barra de tareas por un dock de vidrio, añade una barra de menús arriba y trae widgets de productividad a Windows 10 y 11. Prueba gratis de 7 días en Microsoft Store.',
      lang_label: 'Idioma', nav_label: 'Secciones', rodape_label: 'Pie de página',
      cta_top: 'Probar gratis',
      nav_inicio: 'Inicio', nav_recursos: 'Funciones', nav_ilha: 'Isla', nav_widgets: 'Widgets', nav_perguntas: 'Preguntas',
      selo: 'Para Windows 10 y 11 · prueba gratis de 7 días',
      h1: 'Todo a mano.<br><span class="cinza">Nada en el camino.</span>',
      lead: '<strong>Dockelo</strong> cambia la barra de tareas por un dock de vidrio, pone una barra de menús en la parte superior de la pantalla y trae widgets que te ayudan en el día a día. Ligero, bonito y a tu manera.',
      cta_store: 'Probar gratis en Microsoft Store',
      cta_ver: 'Ver lo que hace',
      miudo: '7 días para usarlo como quieras. Después, la compra se hace en la propia Microsoft Store.',
      aviso_nome: 'DockProductivity ahora se llama Dockelo. La misma app, con nombre nuevo.',
      alt_hero: 'Escritorio de Windows con Dockelo: barra de menús arriba, dock abajo y widgets de calendario, bolsa, música, relojes y clima',
      rot_camadas: 'Cuatro capas',
      h2_camadas: 'Un Windows más tranquilo. <span class="cinza">Cada cosa en su lugar.</span>',
      c1_t: 'El dock',
      c1_p: 'Tus apps en un dock de vidrio, con iconos que crecen al pasar el ratón y animaciones suaves. Fija programas y accesos directos, crea separadores, cambia el icono de cualquier app y agrupa todo en carpetas. Descargas y la Papelera siempre a mano.',
      c1_n: 'Puede ocultarse solo o funcionar como barra de tareas, en uno o en todos los monitores.',
      alt_c1: 'Dock de Dockelo en la parte inferior de la pantalla, con la barra de menús arriba',
      c2_t: 'La barra superior',
      c2_p: 'Reloj con calendario y notificaciones, uso de procesador y memoria, clima y los iconos de la bandeja. Un clic abre el Centro de control, con Wi-Fi, Bluetooth, sonido, brillo de cada pantalla y luz nocturna.',
      c2_n: 'Organiza los módulos a la izquierda, en el centro o a la derecha.',
      alt_c2: 'Centro de control con Wi-Fi, Bluetooth, brillo de las pantallas, sonido, teclado y energía, junto al centro de notificaciones',
      c3_t: 'La isla',
      c3_p: 'Una isla negra en la parte superior de la pantalla muestra la música que está sonando y los avisos que llegan. Se abre cuando hace falta y vuelve a hacerse pequeña cuando sigues con tu trabajo.',
      c3_n: 'También te recuerda beber agua y acompaña el modo enfoque.',
      alt_c3: 'Isla dinámica abierta con el reproductor de música y el recordatorio de agua, 3 de 8 vasos',
      c4_t: 'Los widgets',
      c4_p: 'Calendario, tareas, notas, tablero, clima y mucho más, en el escritorio y en el propio dock. Arrástralos para cambiarlos de lugar y elige solo los que tengan sentido para ti.',
      c4_n: 'El Pomodoro muestra el tiempo restante incluso en el icono del dock.',
      alt_c4: 'Widget Pomodoro con 24:54 de enfoque y ajustes de enfoque, descanso y descanso largo',
      rot_ilha: 'Isla dinámica',
      h2_ilha: 'Música y avisos <span class="cinza">en lo alto de la pantalla.</span>',
      i1_t: 'La letra sigue a la música',
      i1_p: 'Con Spotify o YouTube Music sonando, la letra aparece junto al reproductor, línea por línea. Puedes desactivarla cuando quieras.',
      alt_i1: 'Isla con forma de notch, saliendo de la parte superior de la pantalla, con el reproductor de música y la letra al lado',
      i2_t: 'Responde sin cambiar de ventana',
      i2_p: '¿Te llegó un mensaje? El aviso aparece en la isla y respondes ahí mismo.',
      alt_i2: 'Aviso de mensaje en la isla con campo de respuesta y botón Enviar (nombre y mensaje desenfocados)',
      i3_t: 'Formatos al alcance del ratón',
      i3_p: 'A la hora de convertir, la isla muestra los formatos que sirven para el archivo: vídeo, audio o comprimido.',
      alt_i3: 'Opciones del conversor en la isla: vídeo HD, vídeo, audio M4A, MP3, WAV, ZIP y 7Z',
      rot_widgets: 'Widgets',
      h2_widgets: 'El escritorio <span class="cinza">trabajando para ti.</span>',
      w_lead: 'Pon en el escritorio solo lo que quieres ver. Ajusta el tamaño y el espacio entre los widgets, personaliza cada uno y arrástralos para cambiarlos de lugar.',
      w_fichas: '<li>Calendario</li><li>Tareas</li><li>Notas</li><li>Tablero</li><li>Clima</li><li>Bolsa</li><li>Tiempo de uso</li><li>Música, pódcasts y TV</li><li>Relojes mundiales</li><li>Fotos</li><li>Juegos</li><li>Baterías</li>',
      w_nota: 'El tablero tiene las columnas Por hacer, En espera y Hecho: crea una tarea y arrástrala.',
      alt_w: 'Configuración de Dockelo en la pestaña Widgets: tamaño de los widgets, espacio entre ellos y elección del widget para personalizar',
      rot_mais: 'Y hay más',
      h2_mais: 'Los detalles <span class="cinza">que se echan de menos cada día.</span>',
      m1_t: 'Conversor en rueda',
      m1_p: 'Mantén pulsada la tecla mientras arrastras archivos y suéltalos en una porción de la rueda: PNG, PDF, ICO, ZIP y otros. Usa lo que el propio Windows ya tiene, sin descargar nada.',
      alt_m1: 'Rueda del conversor con los formatos PNG, BMP, GIF, TIFF, ICO, PDF, ZIP, 7Z, escala de grises y reducir',
      m2_t: 'Carpetas en el dock',
      m2_p: 'Agrupa apps parecidas en una carpeta y deja el dock despejado.',
      alt_m2: 'Carpeta IA abierta en el dock con tres apps',
      m3_t: 'Lanzador',
      m3_p: 'Abre apps, encuentra archivos, haz cálculos y busca en la web sin quitar las manos del teclado.',
      m4_t: 'Portapapeles',
      m4_p: 'Historial de lo que copiaste, con textos, archivos e imágenes. Se activa y desactiva en la configuración.',
      m5_t: 'Modo juego',
      m5_p: 'Con un juego en pantalla completa, Dockelo desactiva el vidrio y las lecturas en segundo plano hasta que cierras el juego.',
      m6_t: 'Varios monitores',
      m6_p: 'Dock en una sola pantalla o en todas, y el brillo de cada monitor en el Centro de control.',
      m7_t: 'Copia de seguridad',
      m7_p: 'Guarda y restaura tu configuración, tareas y notas en un archivo o en Google Drive.',
      m8_t: 'Cuatro idiomas',
      m8_p: 'Portugués, inglés, español y chino.',
      rot_jeito: 'A tu manera',
      h2_jeito: 'Vidrio, color, tamaño. <span class="cinza">Y un toque de gracia.</span>',
      j_lead: 'Elige vidrio con desenfoque o un color sólido, por separado para el dock, la barra y los paneles. Ajusta tamaño, espaciado, esquinas y distancia del borde.',
      j_lista: '<li><strong>Modo Navidad:</strong> Papá Noel pasa en trineo por la barra superior, el dock se pone un gorro y cae nieve sobre el dock y los widgets.</li><li><strong>Gatito en el dock:</strong> un gatito que se queda encima del dock, si quieres compañía.</li>',
      alt_natal: 'Modo Navidad: nieve cayendo en el escritorio, Papá Noel en la barra superior y gorro en el dock',
      alt_gato: 'Gatito sentado encima del dock',
      rot_google: 'Cuenta de Google',
      h2_google: 'Si quieres, <span class="cinza">conecta tu cuenta de Google.</span>',
      g_lead: 'Iniciar sesión con Google es opcional, y cada parte se puede activar o desactivar por separado:',
      g_lista: '<li><strong>Google Drive:</strong> guardar y restaurar la copia de seguridad de Dockelo en tu cuenta. La app solo accede a los archivos que ella misma crea, no al resto de tu Drive.</li><li><strong>Google Calendar:</strong> ver, crear, editar y borrar tus eventos en el calendario de la app.</li><li><strong>Google Tasks:</strong> ver, crear, editar, completar y borrar tus tareas en la app.</li>',
      g_nota: 'Los datos van directamente entre tu PC y Google. Mira qué usa la app y adónde va en la <a class="priv" href="privacidad.html">Política de privacidad</a>.',
      alt_google: 'Configuración de Dockelo en la sección Cuenta de Google, con los botones para iniciar sesión con Google',
      fim_h2: 'Pruébalo 7 días. <span class="cinza">Sin pagar nada.</span>',
      fim_lead: 'Instálalo desde Microsoft Store y usa Dockelo durante 7 días. Si te gusta, cómpralo en la propia Store y sigue con todo tal como está.',
      cta_abrir: 'Abrir en Microsoft Store',
      rot_perg: 'Preguntas',
      h2_perg: 'Antes de instalar.',
      q1: '¿Dockelo es gratis?',
      a1: 'No. Se vende en Microsoft Store y tiene una prueba gratis de 7 días. Durante la prueba usas la app como quieras; después, la compra se hace en la propia Store.',
      q2: '¿En qué versión de Windows funciona?',
      a2: 'Dockelo funciona en Windows 10 y Windows 11 y se instala desde Microsoft Store.',
      q3: '¿Hace que el PC vaya más lento?',
      a3: 'Está hecho para ser ligero. Con un juego en pantalla completa, el modo juego desactiva el vidrio y las lecturas en segundo plano hasta que el juego se cierra.',
      q4: '¿Necesito una cuenta para usarlo?',
      a4: 'No. La cuenta de Google es opcional y sirve solo para la copia de seguridad en Drive, Calendar y Tasks. Sin ella, todo se queda en tu ordenador.',
      q5: '¿Qué pasa con mis datos?',
      a5: 'Dockelo no tiene servidores propios, no recoge estadísticas de uso y no muestra anuncios. Tus datos se quedan en tu ordenador. Los detalles están en la <a class="priv" href="privacidad.html">Política de privacidad</a>.',
      q6: '¿DockProductivity se convirtió en Dockelo?',
      a6: 'Sí. Es la misma app, ahora con el nombre Dockelo.',
      q7: 'Encontré un problema. ¿Cómo hablo contigo?',
      a7: 'Envía un mensaje directo a <a href="https://www.threads.com/@alexandrebett" rel="noopener">@alexandrebett en Threads</a>. Ahí respondo dudas, problemas y sugerencias.',
      f_priv: 'Privacidad',
      f_contato: 'Contacto en Threads',
      assina: 'Dockelo, de Alexandre Bett Solutions.'
    },

    zh: {
      _title: 'Dockelo：適用於 Windows 10 和 11 的 Dock、頂端列與小工具',
      _desc: 'Dockelo 以玻璃質感的 Dock 取代工作列，在螢幕頂端加上選單列，並為 Windows 10 和 11 帶來實用的小工具。Microsoft Store 提供 7 天免費試用。',
      lang_label: '語言', nav_label: '頁面導覽', rodape_label: '頁尾',
      cta_top: '免費試用',
      nav_inicio: '首頁', nav_recursos: '功能', nav_ilha: '動態島', nav_widgets: '小工具', nav_perguntas: '常見問題',
      selo: '適用於 Windows 10 和 11 · 7 天免費試用',
      h1: '一切隨手可得。<br><span class="cinza">從不礙事。</span>',
      lead: '<strong>Dockelo</strong> 以玻璃質感的 Dock 取代工作列，在螢幕頂端加上選單列，還帶來幫你處理日常大小事的小工具。輕巧、美觀，隨你設定。',
      cta_store: '在 Microsoft Store 免費試用',
      cta_ver: '看看它能做什麼',
      miudo: '7 天內盡情使用。之後可直接在 Microsoft Store 購買。',
      aviso_nome: 'DockProductivity 現已更名為 Dockelo。同一款應用程式，換了新名字。',
      alt_hero: '安裝了 Dockelo 的 Windows 桌面：頂端是選單列，底部是 Dock，還有行事曆、股市、音樂、時鐘和天氣小工具',
      rot_camadas: '四個層次',
      h2_camadas: '更安靜的 Windows。<span class="cinza">一切各就各位。</span>',
      c1_t: 'Dock',
      c1_p: '你的應用程式放在玻璃質感的 Dock 裡，滑鼠移過時圖示會放大，動畫流暢。可以釘選程式和捷徑、加入分隔線、更換任何應用程式的圖示，並把它們整理進資料夾。「下載項目」和「資源回收筒」隨時都在手邊。',
      c1_n: '可以自動隱藏，也可以當作工作列使用，顯示在一台或所有螢幕上。',
      alt_c1: '螢幕底部的 Dockelo Dock，頂端是選單列',
      c2_t: '頂端列',
      c2_p: '附行事曆和通知的時鐘、處理器與記憶體使用量、天氣以及系統匣圖示。按一下就能開啟控制中心，裡面有 Wi-Fi、藍牙、音量、每個螢幕的亮度和夜間光線。',
      c2_n: '可以把各個模組放在左側、中間或右側。',
      alt_c2: '控制中心，包含 Wi-Fi、藍牙、螢幕亮度、音量、鍵盤和電源，旁邊是通知中心',
      c3_t: '動態島',
      c3_p: '螢幕頂端的黑色動態島會顯示正在播放的音樂和收到的通知。需要時展開，你繼續工作時又縮回原樣。',
      c3_n: '它也會提醒你喝水，並配合專注模式。',
      alt_c3: '展開的動態島，顯示音樂播放器和喝水提醒，已喝 3 杯，共 8 杯',
      c4_t: '小工具',
      c4_p: '行事曆、工作、筆記、看板、天氣等等，可以放在桌面上，也可以放在 Dock 裡。拖曳就能調整位置，只挑你需要的就好。',
      c4_n: '番茄鐘甚至會在 Dock 圖示上顯示剩餘時間。',
      alt_c4: '番茄鐘小工具，專注剩餘 24:54，可設定專注、休息和長休息',
      rot_ilha: '動態島',
      h2_ilha: '音樂和通知，<span class="cinza">就在螢幕頂端。</span>',
      i1_t: '歌詞跟著音樂走',
      i1_p: '播放 Spotify 或 YouTube Music 時，歌詞會逐行顯示在播放器旁邊。隨時都能關閉。',
      alt_i1: '瀏海造型的動態島從螢幕頂端延伸而出，左邊是音樂播放器，右邊是歌詞',
      i2_t: '不必切換視窗就能回覆',
      i2_p: '收到訊息了？通知會出現在動態島裡，你可以直接在那裡回覆。',
      alt_i2: '動態島中的訊息通知，附有回覆欄位和傳送按鈕（姓名和訊息已模糊處理）',
      i3_t: '格式就在滑鼠旁',
      i3_p: '需要轉檔時，動態島會顯示適合這個檔案的格式：影片、音訊或壓縮檔。',
      alt_i3: '動態島中的轉檔選項：HD 影片、影片、M4A 音訊、MP3、WAV、ZIP 和 7Z',
      rot_widgets: '小工具',
      h2_widgets: '讓桌面<span class="cinza">為你工作。</span>',
      w_lead: '桌面上只放你想看的內容。調整小工具的大小和間距，逐一自訂，拖曳就能調整位置。',
      w_fichas: '<li>行事曆</li><li>工作</li><li>筆記</li><li>看板</li><li>天氣</li><li>股市</li><li>螢幕使用時間</li><li>音樂、Podcast 與 TV</li><li>世界時鐘</li><li>照片</li><li>遊戲</li><li>電池</li>',
      w_nota: '看板有「待辦」、「等待中」和「已完成」三欄：建立工作後拖過去就好。',
      alt_w: 'Dockelo 設定中的小工具分頁：小工具大小、間距以及要自訂的小工具',
      rot_mais: '還有更多',
      h2_mais: '那些細節，<span class="cinza">每天都用得上。</span>',
      m1_t: '轉檔轉盤',
      m1_p: '拖曳檔案時按住按鍵，再放到轉盤的其中一格：PNG、PDF、ICO、ZIP 等等。使用 Windows 內建的功能，什麼都不用下載。',
      alt_m1: '轉檔轉盤，包含 PNG、BMP、GIF、TIFF、ICO、PDF、ZIP、7Z、灰階和縮小',
      m2_t: 'Dock 資料夾',
      m2_p: '把同類的應用程式放進一個資料夾，讓 Dock 保持整潔。',
      alt_m2: 'Dock 中開啟的 AI 資料夾，裡面有三個應用程式',
      m3_t: '啟動器',
      m3_p: '開啟應用程式、尋找檔案、計算和網頁搜尋，雙手不必離開鍵盤。',
      m4_t: '剪貼簿',
      m4_p: '保留你複製過的文字、檔案和圖片。可以在設定中開啟或關閉。',
      m5_t: '遊戲模式',
      m5_p: '全螢幕玩遊戲時，Dockelo 會關閉玻璃效果和背景讀取，直到你關閉遊戲。',
      m6_t: '多螢幕',
      m6_p: 'Dock 可以只顯示在一個螢幕上，也可以顯示在所有螢幕上；在控制中心裡可以調整每台螢幕的亮度。',
      m7_t: '備份',
      m7_p: '把設定、工作和筆記儲存到檔案或 Google 雲端硬碟，並隨時還原。',
      m8_t: '四種語言',
      m8_p: '葡萄牙文、英文、西班牙文和中文。',
      rot_jeito: '隨你設定',
      h2_jeito: '玻璃、顏色、大小。<span class="cinza">再加一點趣味。</span>',
      j_lead: '為 Dock、頂端列和面板分別選擇帶模糊效果的玻璃或純色。調整大小、間距、圓角和與邊緣的距離。',
      j_lista: '<li><strong>聖誕模式：</strong>聖誕老人駕著雪橇從頂端列經過，Dock 戴上聖誕帽，雪花飄落在 Dock 和小工具上。</li><li><strong>Dock 上的小貓：</strong>一隻待在 Dock 上的小貓，想要有個伴時就打開它。</li>',
      alt_natal: '聖誕模式：桌面上飄著雪，頂端列有聖誕老人，Dock 戴著帽子',
      alt_gato: '坐在 Dock 上的小貓',
      rot_google: 'Google 帳戶',
      h2_google: '如果願意，<span class="cinza">可以連結你的 Google 帳戶。</span>',
      g_lead: '使用 Google 登入是選用的，每個部分都可以分別開啟或關閉：',
      g_lista: '<li><strong>Google 雲端硬碟：</strong>在你的帳戶中儲存和還原 Dockelo 的備份。應用程式只能存取它自己建立的檔案，無法存取雲端硬碟中的其他內容。</li><li><strong>Google 日曆：</strong>在應用程式的行事曆中檢視、建立、編輯和刪除你的活動。</li><li><strong>Google 工作：</strong>在應用程式中檢視、建立、編輯、完成和刪除你的工作。</li>',
      g_nota: '資料直接在你的電腦和 Google 之間傳輸。應用程式使用了哪些資料、傳送到哪裡，請參閱<a class="priv" href="privacy-zh.html">隱私權政策</a>。',
      alt_google: 'Dockelo 設定中的 Google 帳戶區段，附有使用 Google 登入的按鈕',
      fim_h2: '免費試用 7 天。<span class="cinza">完全不用付費。</span>',
      fim_lead: '從 Microsoft Store 安裝，免費使用 Dockelo 7 天。喜歡的話，直接在 Store 購買，一切照舊。',
      cta_abrir: '在 Microsoft Store 中開啟',
      rot_perg: '常見問題',
      h2_perg: '安裝之前。',
      q1: 'Dockelo 是免費的嗎？',
      a1: '不是。它在 Microsoft Store 販售，提供 7 天免費試用。試用期間可以盡情使用；之後可直接在 Store 購買。',
      q2: '支援哪些 Windows 版本？',
      a2: 'Dockelo 支援 Windows 10 和 Windows 11，透過 Microsoft Store 安裝。',
      q3: '會讓電腦變慢嗎？',
      a3: '它在設計上就很輕巧。全螢幕玩遊戲時，遊戲模式會關閉玻璃效果和背景讀取，直到遊戲關閉。',
      q4: '需要帳戶才能使用嗎？',
      a4: '不需要。Google 帳戶是選用的，只用於雲端硬碟備份、日曆和工作。不登入時，所有資料都保存在你的電腦上。',
      q5: '我的資料會怎麼處理？',
      a5: 'Dockelo 沒有自己的伺服器，不收集使用統計，也不顯示廣告。你的資料保存在你的電腦上。詳情請參閱<a class="priv" href="privacy-zh.html">隱私權政策</a>。',
      q6: 'DockProductivity 改名為 Dockelo 了嗎？',
      a6: '是的。還是同一款應用程式，現在叫 Dockelo。',
      q7: '發現問題了，要怎麼聯絡你？',
      a7: '請在 Threads 上私訊 <a href="https://www.threads.com/@alexandrebett" rel="noopener">@alexandrebett</a>。我會在那裡回覆疑問、問題回報和建議。',
      f_priv: '隱私權',
      f_contato: '在 Threads 上聯絡',
      assina: 'Dockelo，由 Alexandre Bett Solutions 製作。'
    }
  };

  var INFO = {
    pt: { html: 'pt-BR', priv: 'privacidade.html' },
    en: { html: 'en', priv: 'privacy.html' },
    es: { html: 'es', priv: 'privacidad.html' },
    zh: { html: 'zh-TW', priv: 'privacy-zh.html' }
  };
  var CHAVE = 'dockelo-idioma';
  var d = document;
  var meta = d.querySelector('meta[name="description"]');

  // Guarda o português que já está no HTML, para poder voltar a ele
  var PT = { _title: d.title, _desc: meta ? meta.content : '' };
  d.querySelectorAll('[data-t]').forEach(function (el) { PT[el.getAttribute('data-t')] = el.innerHTML; });
  d.querySelectorAll('[data-ta]').forEach(function (el) { PT[el.getAttribute('data-ta')] = el.alt; });
  d.querySelectorAll('[data-tl]').forEach(function (el) { PT[el.getAttribute('data-tl')] = el.getAttribute('aria-label'); });
  T.pt = PT;

  function normaliza(v) {
    v = String(v || '').toLowerCase();
    if (v.indexOf('pt') === 0) return 'pt';
    if (v.indexOf('es') === 0) return 'es';
    if (v.indexOf('zh') === 0) return 'zh';
    if (v.indexOf('en') === 0) return 'en';
    return null;
  }

  function escolhe() {
    var m = /[?&]lang=([a-zA-Z-]+)/.exec(location.search);
    var v = m && normaliza(m[1]);
    if (v) return v;
    try { v = normaliza(localStorage.getItem(CHAVE)); } catch (e) {}
    if (v) return v;
    var lista = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < lista.length; i++) {
      v = normaliza(lista[i]);
      if (v) return v;
    }
    return 'en';
  }

  function aplica(lg) {
    var t = T[lg] || T.pt;
    d.documentElement.lang = INFO[lg].html;
    d.title = t._title;
    if (meta) meta.content = t._desc;
    d.querySelectorAll('[data-t]').forEach(function (el) {
      var k = el.getAttribute('data-t');
      if (t[k] != null) el.innerHTML = t[k];
    });
    d.querySelectorAll('[data-ta]').forEach(function (el) {
      var k = el.getAttribute('data-ta');
      if (t[k] != null) el.alt = t[k];
    });
    d.querySelectorAll('[data-tl]').forEach(function (el) {
      var k = el.getAttribute('data-tl');
      if (t[k] != null) el.setAttribute('aria-label', t[k]);
    });
    d.querySelectorAll('a.priv').forEach(function (a) { a.href = INFO[lg].priv; });
    var en = d.getElementById('em-ingles');
    if (en) en.hidden = lg !== 'pt';
    var sel = d.getElementById('idioma');
    if (sel) sel.value = lg;
  }

  aplica(escolhe());

  var sel = d.getElementById('idioma');
  if (sel) sel.addEventListener('change', function () {
    try { localStorage.setItem(CHAVE, sel.value); } catch (e) {}
    aplica(sel.value);
  });
})();
