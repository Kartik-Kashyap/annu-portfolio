import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || 'Expanded portfolio visual'}
      onClick={onClose}
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          style={{
            position: 'absolute',
            top: '-14px',
            right: '-14px',
            width: '40px',
            height: '40px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.3)',
            background: '#112642',
            color: '#FAF6EE',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <X size={18} />
        </button>
        <img src={item.src} alt={item.caption || ''} />
        {item.caption && (
          <p
            style={{
              margin: 0,
              color: '#FAF6EE',
              fontSize: '0.92rem',
              textAlign: 'center',
              maxWidth: '70ch',
              lineHeight: 1.5,
            }}
          >
            {item.caption}
          </p>
        )}
      </div>
    </div>
  );
}
