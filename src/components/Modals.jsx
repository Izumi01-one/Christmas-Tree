import React, { useState } from 'react';
import { Heart, Sparkles, Share2, Check, Trash2, X } from 'lucide-react';
import { ORNAMENTS, TREE_THEMES, TOPPERS } from '../data/presets';

const SAMPLE_MESSAGES = [
  'Chúc bạn một mùa Giáng Sinh an lành, ấm áp và tràn ngập tiếng cười bên những người thân yêu! 🎄',
  'Merry Christmas! Mong mọi điều ước đêm Noel của bạn đều trở thành hiện thực ✨',
  'Trời mùa đông có lạnh, nhưng chúc trái tim bạn luôn rực rỡ và ấm áp như ánh đèn cây thông nhé 💖',
  'Chúc năm mới sắp tới thật nhiều sức khỏe, bình an và hạnh phúc viên mãn! 🎁',
];

export function SendWishModal({ onClose, onAddWish }) {
  const [ornamentId, setOrnamentId] = useState(ORNAMENTS[0].id);
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!sender.trim()) {
      setError('Hãy nhập tên của bạn nhé!');
      return;
    }
    if (!message.trim()) {
      setError('Hãy viết đôi lời chúc ấm áp nhé!');
      return;
    }
    onAddWish({
      sender: sender.trim(),
      message: message.trim(),
      ornamentId,
    });
  };

  const fillRandom = () => {
    const pick = SAMPLE_MESSAGES[Math.floor(Math.random() * SAMPLE_MESSAGES.length)];
    setMessage(pick);
    setError('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Gửi lời chúc lên cây</h3>
            <p>Chọn một món đồ trang trí và treo lời chúc của bạn</p>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label className="field-label">Chọn vật trang trí</label>
          <div className="ornament-grid">
            {ORNAMENTS.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`ornament-choice ${ornamentId === item.id ? 'selected' : ''}`}
                onClick={() => setOrnamentId(item.id)}
                title={item.label}
              >
                <span className="orn-emoji">{item.emoji}</span>
                <span className="orn-name">{item.label}</span>
              </button>
            ))}
          </div>

          <label className="field-label" htmlFor="sender-input">Tên của bạn</label>
          <input
            id="sender-input"
            type="text"
            maxLength={32}
            placeholder="Ví dụ: Minh Anh, Santa..."
            value={sender}
            onChange={(e) => {
              setSender(e.target.value);
              setError('');
            }}
          />

          <div className="label-row">
            <label className="field-label" htmlFor="message-input">Lời chúc Giáng Sinh</label>
            <button type="button" className="text-btn" onClick={fillRandom}>
              <Sparkles size={13} /> Gợi ý lời chúc
            </button>
          </div>
          <textarea
            id="message-input"
            rows={4}
            maxLength={240}
            placeholder="Viết lời chúc yêu thương gửi tới chủ nhân cây thông..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setError('');
            }}
          />

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="cta-primary full">
            Treo lời chúc lên cây 🎄
          </button>
        </form>
      </div>
    </div>
  );
}

export function ViewWishModal({ wish, onClose, onLike, onDelete }) {
  if (!wish) return null;
  const orn = ORNAMENTS.find((o) => o.id === wish.ornamentId) || ORNAMENTS[0];
  const dateText = wish.createdAt
    ? new Date(wish.createdAt).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : '';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card wish-view-card" onClick={(e) => e.stopPropagation()}>
        <button className="icon-close floating-close" onClick={onClose} aria-label="Đóng">
          <X size={20} />
        </button>

        <div className="wish-ornament-hero" style={{ background: orn.bg, borderColor: orn.color }}>
          <span>{orn.emoji}</span>
        </div>

        <div className="wish-sender">Từ {wish.sender}</div>
        {dateText && <div className="wish-date">{dateText}</div>}

        <blockquote className="wish-message">“{wish.message}”</blockquote>

        <div className="wish-actions-row">
          <button className="like-btn" onClick={() => onLike(wish.id)}>
            <Heart size={16} fill="#fb7185" color="#fb7185" />
            <span>Thả tim ({wish.likes || 0})</span>
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(wish.id)}
            title="Gỡ lời chúc này"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CustomizeTreeModal({ config, onUpdateConfig, onShare, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await onShare();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Tạo cây thông của bạn</h3>
            <p>Cá nhân hóa màu sắc, đỉnh cây và chia sẻ với bạn bè</p>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>

        <div className="modal-form">
          <label className="field-label" htmlFor="tree-name-input">Tên cây thông</label>
          <input
            id="tree-name-input"
            type="text"
            maxLength={36}
            value={config.treeName}
            onChange={(e) => onUpdateConfig({ treeName: e.target.value })}
            placeholder="Ví dụ: Cây của My Tree"
          />

          <label className="field-label">Màu ánh sáng cây thông</label>
          <div className="theme-grid">
            {TREE_THEMES.map((t) => (
              <button
                type="button"
                key={t.id}
                className={`theme-card ${config.theme === t.id ? 'selected' : ''}`}
                onClick={() => onUpdateConfig({ theme: t.id })}
              >
                <span className="theme-swatch" style={{ background: t.preview }} />
                <span className="theme-name">{t.name}</span>
              </button>
            ))}
          </div>

          <label className="field-label">Đỉnh cây (Topper)</label>
          <div className="topper-row">
            {TOPPERS.map((tp) => (
              <button
                type="button"
                key={tp.id}
                className={`topper-pill ${config.topper === tp.id ? 'selected' : ''}`}
                onClick={() => onUpdateConfig({ topper: tp.id })}
              >
                <span>{tp.emoji}</span>
                <span>{tp.name}</span>
              </button>
            ))}
          </div>

          <div className="toggle-row">
            <span>Đoàn tàu Giáng Sinh chạy quanh gốc</span>
            <button
              type="button"
              className={`switch-btn ${config.showTrain ? 'on' : ''}`}
              onClick={() => onUpdateConfig({ showTrain: !config.showTrain })}
              aria-pressed={config.showTrain}
            >
              <span />
            </button>
          </div>

          <div className="toggle-row">
            <span>Hiệu ứng tuyết rơi</span>
            <input
              type="range"
              min="0"
              max="1.5"
              step="0.25"
              value={config.snowIntensity}
              onChange={(e) => onUpdateConfig({ snowIntensity: parseFloat(e.target.value) })}
              style={{ width: 120 }}
            />
          </div>

          <div className="customize-footer">
            <button type="button" className="cta-secondary" onClick={handleCopy}>
              {copied ? <Check size={17} /> : <Share2 size={17} />}
              <span>{copied ? 'Đã sao chép link!' : 'Chia sẻ cây của tôi'}</span>
            </button>
            <button type="button" className="cta-primary" onClick={onClose}>
              Hoàn tất
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WishesDrawerModal({ wishes, onClose, onSelectWish, onOpenSend }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card drawer-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Tất cả lời chúc ({wishes.length})</h3>
            <p>Chạm vào từng lời chúc để xem chi tiết</p>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>

        <div className="wishes-list">
          {wishes.length === 0 ? (
            <div className="empty-wishes">
              <p>Chưa có lời chúc nào trên cây thông.</p>
              <button className="cta-primary" onClick={() => { onClose(); onOpenSend(); }}>
                Gửi lời chúc đầu tiên
              </button>
            </div>
          ) : (
            wishes.map((w) => {
              const orn = ORNAMENTS.find((o) => o.id === w.ornamentId) || ORNAMENTS[0];
              return (
                <button
                  key={w.id}
                  className="wish-list-item"
                  onClick={() => {
                    onClose();
                    onSelectWish(w);
                  }}
                >
                  <span className="wish-list-emoji" style={{ background: orn.bg }}>
                    {orn.emoji}
                  </span>
                  <div className="wish-list-body">
                    <div className="wish-list-sender">{w.sender}</div>
                    <div className="wish-list-preview">{w.message}</div>
                  </div>
                  <span className="wish-list-likes">❤️ {w.likes || 0}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
