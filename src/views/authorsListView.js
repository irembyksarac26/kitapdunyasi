/**
 * @file authorsListView.js
 * @description Tüm yazarların listesini render eder.
 */
import { el } from '../utils/dom.js';

export const renderAuthorsList = (authors, actions = {}) => {
  const { onAuthorClick } = actions;

  return el('div', { className: 'authors-list-page' },
    el('h2', { className: 'page-title' }, 'Yazarlarımız'),
    el('div', { className: 'authors-grid' },
      ...authors.map(author => el('div', { 
        className: 'author-card', 
        onClick: () => onAuthorClick && onAuthorClick(author.id) 
      },
        el('img', { src: author.img, className: 'author-card-img', referrerPolicy: 'no-referrer' }),
        el('div', { className: 'author-card-body' },
          el('h4', {}, author.name),
          el('span', { className: 'muted' }, author.award || 'Yazar')
        )
      ))
    )
  );
};
