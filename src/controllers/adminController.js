/**
 * @file adminController.js
 * @description Admin girişi ve veri dışa aktarma denetleyicisi.
 */
import { showToast } from '../views/components.js';

export const login = (password) => {
  if (password === 'admin') {
    return true;
  } else {
    showToast('Hatalı şifre!', 'error');
    return false;
  }
};

export const exportData = (data) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitap-dunyasi-verileri.json';
  a.click();
  showToast('JSON dışa aktarıldı.');
};
