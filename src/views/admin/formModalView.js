/**
 * @file formModalView.js
 * @description Ekleme/Düzenleme formları için reusable modal konteyner.
 */
import { el } from '../../utils/dom.js';

export const renderFormModal = ({ title, formContent, onSave, onCancel, saveText = '💾 Kaydet' }) => {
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

  const modal = el('div', { className: 'modal-container' },
    el('div', { className: 'modal-header' },
      el('h2', { className: 'modal-title' }, title),
      el('button', { className: 'modal-close', onClick: close }, '✕')
    ),
    el('div', { className: 'modal-body' }, formContent),
    el('div', { className: 'modal-footer' },
      el('button', { className: 'btn btn-secondary', onClick: close }, 'İptal'),
      el('button', { className: 'btn btn-primary', onClick: onSave }, saveText)
    )
  );

  overlay.appendChild(modal);
  return overlay;
};
