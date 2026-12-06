export const TREE_THEMES = [
  {
    id: 'rainbow',
    name: 'Cầu vồng lấp lánh',
    preview: 'linear-gradient(180deg, #ff7e5f 0%, #ffd86f 26%, #7bed9f 52%, #56ccf2 76%, #b39ddb 100%)',
    description: 'Sắc màu rực rỡ như ảnh mẫu Deco My Tree',
  },
  {
    id: 'classic',
    name: 'Thông xanh cổ điển',
    preview: 'linear-gradient(180deg, #34d399 0%, #059669 50%, #065f46 100%)',
    description: 'Sắc xanh Noel truyền thống cùng đèn vàng ấm',
  },
  {
    id: 'frost',
    name: 'Băng tuyết huyền ảo',
    preview: 'linear-gradient(180deg, #ffffff 0%, #bae6fd 50%, #60a5fa 100%)',
    description: 'Ánh bạc tinh khôi và sắc xanh mùa đông',
  },
  {
    id: 'rosegold',
    name: 'Vàng hồng ấm áp',
    preview: 'linear-gradient(180deg, #fde68a 0%, #fda4af 50%, #f43f5e 100%)',
    description: 'Sang trọng, lãng mạn với ánh champagne',
  },
];

export const TOPPERS = [
  { id: 'heart', name: 'Trái tim hồng', emoji: '💖' },
  { id: 'star', name: 'Ngôi sao vàng', emoji: '⭐' },
  { id: 'snowflake', name: 'Bông tuyết pha lê', emoji: '❄️' },
];

export const ORNAMENTS = [
  { id: 'bell', emoji: '🔔', label: 'Chuông vàng', color: '#facc15', bg: 'rgba(250, 204, 21, 0.22)' },
  { id: 'gift', emoji: '🎁', label: 'Hộp quà', color: '#fb7185', bg: 'rgba(251, 113, 133, 0.22)' },
  { id: 'candy', emoji: '🍬', label: 'Kẹo gậy', color: '#f87171', bg: 'rgba(248, 113, 113, 0.22)' },
  { id: 'sock', emoji: '🧦', label: 'Tất Noel', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.22)' },
  { id: 'snowman', emoji: '⛄', label: 'Người tuyết', color: '#bae6fd', bg: 'rgba(186, 230, 253, 0.22)' },
  { id: 'ginger', emoji: '🍪', label: 'Bánh gừng', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.22)' },
  { id: 'deer', emoji: '🦌', label: 'Tuần lộc', color: '#d97706', bg: 'rgba(217, 119, 6, 0.22)' },
  { id: 'santa', emoji: '🎅', label: 'Ông già Noel', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.22)' },
  { id: 'star', emoji: '🌟', label: 'Sao băng', color: '#fde047', bg: 'rgba(253, 224, 71, 0.22)' },
  { id: 'ribbon', emoji: '🎀', label: 'Nơ đỏ', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.22)' },
  { id: 'wreath', emoji: '🎄', label: 'Thông nhỏ', color: '#4ade80', bg: 'rgba(74, 222, 128, 0.22)' },
  { id: 'heart', emoji: '💝', label: 'Trái tim', color: '#f472b6', bg: 'rgba(244, 114, 182, 0.22)' },
];

export const DEFAULT_WISHES = [
  {
    id: 'w-1',
    sender: 'Minh Anh',
    message: 'Chúc bạn một mùa Giáng Sinh thật ấm áp, an lành và tràn ngập niềm vui bên gia đình nhé!',
    ornamentId: 'bell',
    heightRatio: 0.26,
    angle: 0.4,
    likes: 5,
    createdAt: '2026-12-06T12:00:00.000Z',
  },
  {
    id: 'w-2',
    sender: 'Hoàng Nam',
    message: 'Merry Christmas! Mong mọi điều ước tốt đẹp nhất của bạn trong năm tới đều thành hiện thực ✨',
    ornamentId: 'gift',
    heightRatio: 0.44,
    angle: 2.1,
    likes: 8,
    createdAt: '2026-12-06T13:15:00.000Z',
  },
  {
    id: 'w-3',
    sender: 'Thảo Vy',
    message: 'Giáng Sinh vui vẻ nha! Trời có lạnh nhưng trái tim luôn ấm áp và rạng rỡ như cây thông này nhé 💖',
    ornamentId: 'heart',
    heightRatio: 0.62,
    angle: -0.9,
    likes: 12,
    createdAt: '2026-12-06T14:30:00.000Z',
  },
  {
    id: 'w-4',
    sender: 'Gia Bảo',
    message: 'Chúc cả nhà sức khỏe dồi dào, công việc hanh thông và một đêm Noel thật nhiều tiếng cười!',
    ornamentId: 'snowman',
    heightRatio: 0.76,
    angle: 3.5,
    likes: 4,
    createdAt: '2026-12-06T16:10:00.000Z',
  },
  {
    id: 'w-5',
    sender: 'Khánh Linh',
    message: 'Gửi ngàn cái ôm ấm áp và những giai điệu Noel dịu dàng nhất tới bạn 🎶🎄',
    ornamentId: 'santa',
    heightRatio: 0.54,
    angle: 4.8,
    likes: 9,
    createdAt: '2026-12-06T18:00:00.000Z',
  },
];

export const DEFAULT_CONFIG = {
  treeName: 'Cây của My Tree',
  theme: 'rainbow',
  topper: 'heart',
  showTrain: true,
  snowIntensity: 1,
};

const STORAGE_KEY = 'deco_my_tree_state_v1';

export function loadSavedState() {
  try {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#tree=')) {
      const encoded = hash.slice(6);
      const json = decodeURIComponent(escape(atob(encoded)));
      const parsed = JSON.parse(json);
      if (parsed && parsed.config) {
        return {
          config: { ...DEFAULT_CONFIG, ...parsed.config },
          wishes: Array.isArray(parsed.wishes) ? parsed.wishes : DEFAULT_WISHES,
        };
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        config: { ...DEFAULT_CONFIG, ...(parsed.config || {}) },
        wishes: Array.isArray(parsed.wishes) && parsed.wishes.length > 0 ? parsed.wishes : DEFAULT_WISHES,
      };
    }
  } catch {
    // Fallback to defaults if URL hash or storage is malformed
  }
  return { config: DEFAULT_CONFIG, wishes: DEFAULT_WISHES };
}

export function saveState(config, wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ config, wishes }));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildShareUrl(config, wishes) {
  try {
    const payload = JSON.stringify({ config, wishes: wishes.slice(0, 20) });
    const encoded = btoa(unescape(encodeURIComponent(payload)));
    const url = new URL(window.location.href);
    url.hash = `tree=${encoded}`;
    return url.toString();
  } catch {
    return window.location.href;
  }
}
