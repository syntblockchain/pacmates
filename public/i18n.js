// Game9KPacMates bilingual UI: English + Tiếng Việt. One dictionary for the page's own strings
// (t(key)) and one for the English strings engine.js / net.js produce (msg(text)), so the game
// logic stays language-free and testable while every player sees their own language.
// Shared by the browser (window.PacmatesI18n) and the Node tests (require).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PacmatesI18n = factory();
})(typeof self !== 'undefined' ? self : this, () => {
  const LANGS = ['en', 'vi'];
  const STORAGE_KEY = 'g9k-pacmates-lang';

  // Strings the page owns. {n}-style placeholders are filled by t().
  const DICT = {
    en: {
      tagline: 'Online multiplayer for up to 4 mates',
      createRoom: 'Create Room',
      or: '- OR -',
      codePlaceholder: 'CODE',
      joinRoom: 'Join Room',
      connecting: 'Connecting...',
      startGame1: 'Start game with {n} player',
      startGameN: 'Start game with {n} players',
      inGameBtn: 'Game in progress',
      inProgressHint: 'A race is running — whoever joins now drops straight into it.',
      createOrJoin: 'Create or join a new room',
      roomCode: 'Room Code',
      copy: 'Copy',
      copied: 'Copied!',
      shareHint: 'Send this link to your mates. They join straight away, no code needed.',
      leaveRoom: 'Leave Room',
      scanToJoin: 'Scan to join on your phone',
      scanToOpen: 'Scan to open Game9KPacMates',
      scanToJoinRace: 'Scan to join this race',
      scanToJoinNext: 'Scan to join the next race',
      openLink: 'Open the link',
      inviteLink: 'Invite link',
      qrShow: 'Show the QR code to scan on your phone',
      qrHide: 'Hide the QR code',
      close: 'Close',
      controlsHint: 'Arrow keys or WASD to move. Eat a power pellet to eat ghosts and other Pacmates!',
      gameOver: 'GAME OVER',
      mazeCleared: 'MAZE CLEARED!',
      playAgain: 'Play Again',
      backToLobby: 'Back to Lobby',
      you: '(YOU)',
      youPlain: 'YOU',
      hostTag: 'HOST',
      emptySlot: 'EMPTY',
      out: 'OUT',
      ready: 'Ready?',
      camOff: 'Turn camera on',
      camOn: 'Turn camera off',
      camError: 'Camera unavailable. Check the browser\u2019s camera permission.',
      mute: 'Mute this player',
      unmute: 'Unmute this player',
      langLabel: 'Language',
      disconnected: 'Disconnected.',
      roomClosed: 'The room has closed.',
      enterCode: 'Enter a 4-letter room code.',
      hostLeft: 'The host left. Reconnecting...',
      hostLost: 'Lost contact with the host. Reconnecting...',
      roomControls: 'Room controls',
      adminCamera: 'Camera (video)',
      adminVoice: 'Voice (mic)',
      adminChat: 'Chat',
      adminHighlight: 'Spotlight (highlight)',
      adminHint: 'Only the host can change these.',
      roomCamOff: 'The host turned camera off for this room.',
      chatAria: 'Open or close the room chat',
      chatTitle: 'Room chat',
      chatPlaceholder: 'Message…',
      chatSend: 'Send',
      spotlightHint: 'Click a Pac-Man to spotlight them for everyone.',
      camView: 'Camera view',
      camViewOverlay: 'Inside the game, 4 corners',
      camViewGrid: 'Below the game, 4 corners',
      camViewPopup: 'Popups over the maze',
      camViewAria: 'Camera view options',
    },
    vi: {
      tagline: 'Chơi cùng nhau trực tuyến, tối đa 4 người bạn',
      createRoom: 'Tạo phòng',
      or: '- HOẶC -',
      codePlaceholder: 'MÃ PHÒNG',
      joinRoom: 'Vào phòng',
      connecting: 'Đang kết nối...',
      startGame1: 'Bắt đầu cuộc đua với {n} người chơi',
      startGameN: 'Bắt đầu cuộc đua với {n} người chơi',
      inGameBtn: 'Đang có cuộc đua',
      inProgressHint: 'Cuộc đua đang chạy — người mới vào sẽ tham gia ngay.',
      createOrJoin: 'Tạo hoặc vào phòng mới',
      roomCode: 'Mã phòng',
      copy: 'Sao chép',
      copied: 'Đã sao chép!',
      shareHint: 'Gửi liên kết này cho bạn bè. Họ vào chơi ngay, không cần mã.',
      leaveRoom: 'Rời phòng',
      scanToJoin: 'Quét mã để tham gia bằng điện thoại',
      scanToOpen: 'Quét để mở Game9KPacMates',
      scanToJoinRace: 'Quét mã để tham gia cuộc đua này',
      scanToJoinNext: 'Quét mã để tham gia cuộc đua tiếp theo',
      openLink: 'Mở liên kết',
      inviteLink: 'Liên kết mời',
      qrShow: 'Hiện mã QR để quét bằng điện thoại',
      qrHide: 'Ẩn mã QR',
      close: 'Đóng',
      controlsHint: 'Phím mũi tên hoặc WASD để di chuyển. Ăn viên năng lượng để ăn ma và các PacMate khác!',
      gameOver: 'HẾT MẠNG',
      mazeCleared: 'ĂN HẾT MÊ CUNG!',
      playAgain: 'Chơi lại',
      backToLobby: 'Về sảnh chờ',
      you: '(BẠN)',
      youPlain: 'BẠN',
      hostTag: 'CHỦ PHÒNG',
      emptySlot: 'TRỐNG',
      out: 'THUA',
      ready: 'Sẵn sàng?',
      camOff: 'Bật camera',
      camOn: 'Tắt camera',
      camError: 'Không dùng được camera. Hãy kiểm tra quyền camera của trình duyệt.',
      mute: 'Tắt tiếng người này',
      unmute: 'Bật tiếng người này',
      langLabel: 'Ngôn ngữ',
      disconnected: 'Đã mất kết nối.',
      roomClosed: 'Phòng đã đóng.',
      enterCode: 'Nhập mã phòng gồm 4 chữ cái.',
      hostLeft: 'Chủ phòng rời đi. Đang kết nối lại...',
      hostLost: 'Mất liên lạc với chủ phòng. Đang kết nối lại...',
      roomControls: 'Điều khiển phòng',
      adminCamera: 'Camera (hình)',
      adminVoice: 'Thoại (mic)',
      adminChat: 'Chat',
      adminHighlight: 'Đánh dấu (spotlight)',
      adminHint: 'Chỉ chủ phòng mới đổi được các mục này.',
      roomCamOff: 'Chủ phòng đã tắt camera cho phòng này.',
      chatAria: 'Mở hoặc đóng chat phòng',
      chatTitle: 'Chat phòng',
      chatPlaceholder: 'Tin nhắn…',
      chatSend: 'Gửi',
      spotlightHint: 'Nhấp vào một Pac-Man để đánh dấu cho cả phòng cùng thấy.',
      camView: 'Chế độ xem camera',
      camViewOverlay: 'Ngay trong màn hình game, 4 góc',
      camViewGrid: 'Bên dưới màn hình, 4 góc',
      camViewPopup: 'Popup nổi trên mê cung',
      camViewAria: 'Tuỳ chọn xem camera',
    },
  };

  // English strings produced by engine.js and net.js (kept English there so the logic and its tests
  // stay language-free); translated here for display when the player speaks Vietnamese.
  const MESSAGES_VI = {
    "Couldn't reach the PeerJS matchmaking server. A work network, VPN or ad blocker may be blocking it.":
      'Không tới được server ghép nối PeerJS. Mạng công ty, VPN hay trình chặn quảng cáo có thể đang chặn nó.',
    "Found the room but couldn't connect to the host. A firewall or VPN may be blocking peer-to-peer connections.":
      'Thấy phòng nhưng không kết nối được với chủ phòng. Firewall hoặc VPN có thể đang chặn kết nối ngang cấp.',
    'Room not found!': 'Không tìm thấy phòng!',
    'That room is busy. Try again in a moment.': 'Phòng này đang bận. Thử lại một lát nữa nhé.',
    'Unexpected reply from host.': 'Chủ phòng trả lời ngoài dự kiến.',
    'Room is full (max 4 players)!': 'Phòng đã đủ 4 người chơi!',
    'Already in this room.': 'Bạn đang ở trong phòng này rồi.',
    'Room names are 2-16 letters, numbers or dashes.': 'Tên phòng gồm 2-16 ký tự: chữ, số hoặc gạch ngang.',
    "Couldn't get into the room. Check your connection, then try again or enter a code.":
      'Không vào được phòng. Kiểm tra kết nối rồi thử lại hoặc nhập mã.',
    'Connecting to the matchmaking server...': 'Đang kết nối tới server ghép nối...',
    'Opening the room...': 'Đang mở phòng...',
    'Looking for the room...': 'Đang tìm phòng...',
    'Joining...': 'Đang vào phòng...',
    "Couldn't reach the room's host. Opening a backup room...":
      "Không tới được chủ phòng. Đang mở phòng dự phòng...",
    'Someone just opened the room. Joining them...': 'Vừa có người mở phòng này. Đang vào cùng họ...',
  };

  // Dynamic engine/net messages: [pattern, Vietnamese template with $1, $2...].
  const PATTERNS_VI = [
    [/^Couldn't create a room \((.+)\)\.$/, 'Không tạo được phòng ($1).'],
    [/^Couldn't connect \((.+)\)\.$/, 'Không kết nối được ($1).'],
  ];

  function detect() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch { /* private mode etc.: fall through to the browser language */ }
    const nav = typeof navigator !== 'undefined' ? (navigator.language || '') : '';
    return nav.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  }

  let lang = typeof window === 'undefined' ? 'en' : detect();
  const listeners = [];

  function t(key, params) {
    let s = (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
    if (params) for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  }

  // Translate an English string from the engine/net for display; unknown strings pass through.
  function msg(text) {
    const s = String(text ?? '');
    if (lang === 'en') return s;
    if (MESSAGES_VI[s]) return MESSAGES_VI[s];
    for (const [re, vi] of PATTERNS_VI) {
      const m = re.exec(s);
      if (m) return vi.replace(/\$(\d)/g, (_, d) => m[Number(d)] ?? '');
    }
    return s;
  }

  // Refresh every element tagged with data-i18n* (text, placeholder, title, aria-label).
  function applyToDom(doc) {
    if (!doc) return;
    doc.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')); });
    doc.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    doc.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    doc.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    doc.documentElement.lang = lang;
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    if (typeof document !== 'undefined') applyToDom(document);
    listeners.forEach((fn) => fn(lang));
  }

  function on(fn) {
    listeners.push(fn);
    return () => listeners.splice(listeners.indexOf(fn), 1);
  }

  return {
    LANGS,
    get lang() { return lang; },
    t,
    msg,
    setLang,
    on,
    applyToDom,
    // Keys a language carries: lets the tests check neither language forgot a string.
    keys: (lang) => Object.keys(DICT[lang] || {}),
  };
});