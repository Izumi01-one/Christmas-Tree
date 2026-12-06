import React, { useEffect, useState } from 'react';
import { Bookmark, Menu, Music, ChevronDown, ArrowRight, Volume2 } from 'lucide-react';
import ChristmasTreeCanvas from './components/ChristmasTreeCanvas';
import MusicPopover from './components/MusicPopover';
import {
  SendWishModal,
  ViewWishModal,
  CustomizeTreeModal,
  WishesDrawerModal,
} from './components/Modals';
import { loadSavedState, saveState, buildShareUrl } from './data/presets';
import { musicEngine } from './audio/musicEngine';

export default function App() {
  const [initial] = useState(() => loadSavedState());
  const [config, setConfig] = useState(initial.config);
  const [wishes, setWishes] = useState(initial.wishes);

  const [musicState, setMusicState] = useState(() => musicEngine.getState());
  const [showMusicPopover, setShowMusicPopover] = useState(false);
  const [hasInteractedAudio, setHasInteractedAudio] = useState(false);

  const [selectedWishId, setSelectedWishId] = useState(null);
  const [hoveredWishId, setHoveredWishId] = useState(null);
  const [showSendModal, setShowSendModal] = useState(false);
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [showWishesDrawer, setShowWishesDrawer] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    saveState(config, wishes);
  }, [config, wishes]);

  useEffect(() => {
    const unsub = musicEngine.subscribe((next) => {
      setMusicState(next);
    });
    return unsub;
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(''), 2600);
  };

  const handleMusicButtonClick = () => {
    setHasInteractedAudio(true);
    if (!musicState.isPlaying && !showMusicPopover) {
      musicEngine.play();
    }
    setShowMusicPopover((prev) => !prev);
  };

  const handleQuickStartMusic = () => {
    setHasInteractedAudio(true);
    musicEngine.play();
    showToast(`🎵 Đang phát: ${musicEngine.getState().track.title}`);
  };

  const handleAddWish = ({ sender, message, ornamentId }) => {
    const idx = wishes.length;
    const newWish = {
      id: `w-${Date.now()}`,
      sender,
      message,
      ornamentId,
      heightRatio: 0.22 + ((idx * 0.17) % 0.62),
      angle: idx * 2.39996, // golden angle distribution around tree
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [newWish, ...prev]);
    setShowSendModal(false);
    musicEngine.playSparkleChime();
    showToast('🎄 Đã treo lời chúc của bạn lên cây!');
  };

  const handleLikeWish = (id) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: (w.likes || 0) + 1 } : w))
    );
    musicEngine.playSparkleChime();
  };

  const handleDeleteWish = (id) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
    setSelectedWishId(null);
    showToast('Đã gỡ lời chúc khỏi cây');
  };

  const handleShare = async () => {
    const url = buildShareUrl(config, wishes);
    window.history.replaceState(null, '', url);
    try {
      await navigator.clipboard.writeText(url);
      showToast('🔗 Đã sao chép liên kết chia sẻ!');
    } catch {
      showToast('🔗 Đã tạo liên kết trên thanh địa chỉ!');
    }
  };

  const selectedWish = wishes.find((w) => w.id === selectedWishId) || null;

  return (
    <div className="app-viewport">
      {/* Cozy cabin stage (centered 9:16 feel on desktop, full screen on mobile) */}
      <div className="cabin-stage">
        <div
          className="cabin-bg"
          style={{ backgroundImage: 'url(/cabin-bg.jpg)' }}
          aria-hidden="true"
        />
        <div className="cabin-vignette" aria-hidden="true" />

        {/* Top navigation bar */}
        <header className="top-bar">
          <div className="brand">
            <span className="brand-badge" aria-hidden="true">🎄</span>
            <span className="brand-name">Deco My Tree</span>
          </div>

          <div className="top-actions">
            <button
              className="icon-btn"
              onClick={handleShare}
              title="Lưu & Chia sẻ cây thông"
              aria-label="Lưu và chia sẻ"
            >
              <Bookmark size={20} />
            </button>
            <button
              className="icon-btn"
              onClick={() => setShowCustomizeModal(true)}
              title="Tùy chỉnh cây thông"
              aria-label="Mở menu tùy chỉnh"
            >
              <Menu size={22} />
            </button>
          </div>
        </header>

        {/* Hero Tree Title */}
        <div className="tree-title-wrap">
          <h1 className="tree-title">{config.treeName || 'Cây của My Tree'}</h1>
          <p className="tree-hint">Kéo để xoay cây · Chạm đồ trang trí để đọc lời chúc</p>
        </div>

        {/* Floating left podium / wish count badge (matches screenshot) */}
        <button
          className="podium-badge"
          onClick={() => setShowWishesDrawer(true)}
          title="Xem danh sách lời chúc"
        >
          <span className="podium-icon" aria-hidden="true">🌟</span>
          <span className="podium-count">{wishes.length}</span>
        </button>

        {/* Floating right circular Music Note button (matches screenshot) */}
        <div className="music-anchor">
          <button
            className={`music-circle-btn ${musicState.isPlaying ? 'playing' : ''}`}
            onClick={handleMusicButtonClick}
            title="Nhạc Giáng Sinh"
            aria-label="Điều khiển nhạc Giáng Sinh"
          >
            <Music size={20} />
            {musicState.isPlaying && <span className="pulse-ring" aria-hidden="true" />}
          </button>

          {!hasInteractedAudio && !musicState.isPlaying && (
            <button className="music-prompt-pill" onClick={handleQuickStartMusic}>
              <Volume2 size={14} />
              <span>Bật nhạc Noel</span>
            </button>
          )}

          {showMusicPopover && (
            <MusicPopover
              musicState={musicState}
              onTogglePlay={() => {
                setHasInteractedAudio(true);
                musicEngine.toggle();
              }}
              onPrev={() => {
                setHasInteractedAudio(true);
                musicEngine.prevTrack();
              }}
              onNext={() => {
                setHasInteractedAudio(true);
                musicEngine.nextTrack();
              }}
              onSelectTrack={(idx) => {
                setHasInteractedAudio(true);
                musicEngine.selectTrack(idx);
              }}
              onVolumeChange={(v) => musicEngine.setVolume(v)}
              onToggleFireplace={() => {
                setHasInteractedAudio(true);
                musicEngine.toggleFireplace();
              }}
              onUploadFile={(file) => {
                setHasInteractedAudio(true);
                musicEngine.loadCustomFile(file);
                showToast(`🎵 Đang phát: ${file.name}`);
              }}
              onClose={() => setShowMusicPopover(false)}
            />
          )}
        </div>

        {/* Interactive 3D Particle Christmas Tree + Train + Ornaments */}
        <ChristmasTreeCanvas
          config={config}
          wishes={wishes}
          onSelectWish={(wish) => {
            musicEngine.playSparkleChime();
            setSelectedWishId(wish.id);
          }}
          selectedWishId={selectedWishId}
          hoveredWishId={hoveredWishId}
          setHoveredWishId={setHoveredWishId}
        />

        {/* Now Playing subtle pill when music is active and popover closed */}
        {musicState.isPlaying && !showMusicPopover && (
          <button
            className="now-playing-pill"
            onClick={() => setShowMusicPopover(true)}
            title="Mở trình phát nhạc"
          >
            <span className="np-dot" />
            <span>{musicState.track.title}</span>
          </button>
        )}

        {/* Bottom CTA Controls (matches screenshot layout) */}
        <div className="bottom-controls">
          <button className="cta-primary hero-cta" onClick={() => setShowSendModal(true)}>
            <span>Gửi lời chúc</span>
            <ArrowRight size={19} />
          </button>

          <button className="create-tree-link" onClick={() => setShowCustomizeModal(true)}>
            Tạo cây của tôi
          </button>

          <button
            className="chevron-down-btn"
            onClick={() => setShowWishesDrawer(true)}
            title="Xem tất cả lời chúc"
            aria-label="Xem tất cả lời chúc"
          >
            <ChevronDown size={20} />
          </button>
        </div>

        {/* Toast Feedback */}
        {toast && <div className="toast-pill">{toast}</div>}
      </div>

      {/* Modals */}
      {showSendModal && (
        <SendWishModal
          onClose={() => setShowSendModal(false)}
          onAddWish={handleAddWish}
        />
      )}

      {selectedWish && (
        <ViewWishModal
          wish={selectedWish}
          onClose={() => setSelectedWishId(null)}
          onLike={handleLikeWish}
          onDelete={handleDeleteWish}
        />
      )}

      {showCustomizeModal && (
        <CustomizeTreeModal
          config={config}
          onUpdateConfig={(patch) => setConfig((prev) => ({ ...prev, ...patch }))}
          onShare={handleShare}
          onClose={() => setShowCustomizeModal(false)}
        />
      )}

      {showWishesDrawer && (
        <WishesDrawerModal
          wishes={wishes}
          onClose={() => setShowWishesDrawer(false)}
          onSelectWish={(w) => {
            musicEngine.playSparkleChime();
            setSelectedWishId(w.id);
          }}
          onOpenSend={() => setShowSendModal(true)}
        />
      )}
    </div>
  );
}
