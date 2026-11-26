/* What the page-transition curtain says for each destination */
export const PAGE_LABELS = {
  '/':      { title: 'Home',  index: '01', caption: 'Portfolio' },
  '/about': { title: 'About', index: '02', caption: 'About me' },
};

export const labelFor = path => PAGE_LABELS[path] || PAGE_LABELS['/'];
