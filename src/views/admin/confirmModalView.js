/**
 * @file confirmModalView.js
 * @description Silme onayı için reusable modal.
 */
import { el } from '../../utils/dom.js';

export const renderConfirmModal = ({ title, message, onConfirm, onCancel }) => {
  const overlay = el('div', { className: 'modal-overlay' });
  
  const handleEsc = (e) => {
    if (e.key === 'Escape') close();
  };

  const close = () => {
    document.removeEventListener('keydown', handleEsc);
    overlay.remove();
    onCancel && onCancel();
  };

  document.addEventListener('keydown', handleEsc);
  overlay.onclick = (e) => { if (e.target === overlay) close(); };

  const modal = el('div', { className: 'modal-container modal-small' },
    el('div', { className: 'modal-body' },
      el('span', { className: 'confirm-icon' }, '⚠️'),
      el('h3', { className: 'modal-title', style: { textAlign: 'center', marginBottom: '1rem' } }, title),
      el('p', { className: 'confirm-text' }, message)
    ),
    el('div', { className: 'modal-footer' },
      el('button', { className: 'btn btn-secondary', onClick: close }, 'İptal'),
      el('button', { className: 'btn btn-danger', onClick: () => {
        onConfirm();
        close();
      } }, '🗑️ Evet, Sil')
    )
  );

  overlay.appendChild(modal);
  return overlay;
};
