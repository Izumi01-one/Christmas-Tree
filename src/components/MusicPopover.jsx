import React, { useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Flame, Upload, Music } from 'lucide-react';
import { CHRISTMAS_TRACKS } from '../audio/musicEngine';

export default function MusicPopover({
  musicState,
  onTogglePlay,
  onPrev,
  onNext,
  onSelectTrack,
  onVolumeChange,
  onToggleFireplace,
  onUploadFile,
  onClose,
}) {
  const fileInputRef = useRef(null);

  return (
    <div className="music-popover" role="dialog" aria-label="Trình phát nhạc Giáng Sinh">
      <div className="music-popover-header">
        <div className="music-title-group">
          <div className={`eq-bars ${musicState.isPlaying ? 'playing' : ''}`}>
            <span />
            <span />
            <span />
          </div>
          <div>
            <div className="music-now-title">{musicState.track.title}</div>
            <div className="music-now-sub">{musicState.track.subtitle}</div>
          </div>
        </div>
        <button className="icon-close-sm" onClick={onClose} aria-label="Đóng trình phát nhạc">
          ✕
        </button>
      </div>

      <div className="music-controls-row">
        <button className="ctrl-btn" onClick={onPrev} title="Bài trước">
          <SkipBack size={18} />
        </button>
        <button className="ctrl-btn primary" onClick={onTogglePlay} title={musicState.isPlaying ? 'Tạm dừng' : 'Phát nhạc'}>
          {musicState.isPlaying ? <Pause size={20} /> : <Play size={20} style={{ marginLeft: 2 }} />}
        </button>
        <button className="ctrl-btn" onClick={onNext} title="Bài tiếp theo">
          <SkipForward size={18} />
        </button>
      </div>

      <div className="volume-row">
        <Volume2 size={16} className="muted-icon" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={musicState.volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          aria-label="Âm lượng"
        />
      </div>

      <div className="track-list">
        {CHRISTMAS_TRACKS.map((t, idx) => {
          const active = !musicState.hasCustomAudio && musicState.trackIndex === idx;
          return (
            <button
              key={t.id}
              className={`track-item ${active ? 'active' : ''}`}
              onClick={() => onSelectTrack(idx)}
            >
              <Music size={14} />
              <div className="track-item-text">
                <span>{t.title}</span>
                <small>{t.subtitle}</small>
              </div>
              {active && musicState.isPlaying && <span className="playing-dot" />}
            </button>
          );
        })}
      </div>

      <div className="music-extras">
        <button
          className={`extra-pill ${musicState.fireplaceOn ? 'active' : ''}`}
          onClick={onToggleFireplace}
        >
          <Flame size={15} />
          <span>{musicState.fireplaceOn ? 'Lò sưởi: Bật' : 'Tiếng lò sưởi'}</span>
        </button>

        <button
          className="extra-pill"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={15} />
          <span>Tải nhạc MP3</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUploadFile(file);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );
}
