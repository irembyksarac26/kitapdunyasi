/**
 * @file adminLoginView.js
 * @description Admin girişi için şifre modalını render eder.
 */
import { el } from '../utils/dom.js';

export const renderAdminLogin = (actions = {}) => {
  const { onLogin } = actions;

  return el('div', { className: 'modal-overlay' },
    el('div', { className: 'modal-content login-modal' },
      el('h2', { className: 'modal-title' }, 'Yönetici Girişi'),
      el('p', { className: 'muted' }, 'Lütfen şifrenizi giriniz.'),
      el('input', { 
        type: 'password', 
        id: 'admin-pw', 
        placeholder: 'Şifre...',
        className: 'input-block',
        onKeyup: (e) => {
          if (e.key === 'Enter') {
            onLogin && onLogin(e.target.value);
          }
        }
      }),
      el('div', { className: 'modal-actions' },
        el('button', { className: 'btn btn-primary btn-block', onClick: () => {
          const pw = document.getElementById('admin-pw').value;
          onLogin && onLogin(pw);
        } }, 'Giriş Yap')
      )
    )
  );
};
