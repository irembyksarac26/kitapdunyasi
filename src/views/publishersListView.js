/**
 * @file publishersListView.js
 * @description Tüm yayın evlerinin listesini render eder.
 */
import { el } from '../utils/dom.js';

export const renderPublishersList = (publishers, actions = {}) => {
  const { onPublisherClick } = actions;

  return el('div', { className: 'publishers-list-page' },
    el('h2', { className: 'page-title' }, 'Yayın Evleri'),
    el('div', { className: 'publishers-grid' },
      ...publishers.map(pub => el('div', { 
        className: 'publisher-card', 
        onClick: () => onPublisherClick && onPublisherClick(pub.id) 
      },
        el('div', { className: 'pub-icon' }, '🏢'),
        el('h4', {}, pub.name),
        el('span', { className: 'muted' }, pub.city)
      ))
    )
  );
};
