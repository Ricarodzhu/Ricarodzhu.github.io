'use strict';

const { site, projects, heroImages } = siteContent;
const { categoryLabels } = site;
const filters = [...document.querySelectorAll('[data-filter]')];
const projectSection = document.querySelector('#projects');
const grid = document.querySelector('.project-grid');
const projectDialog = document.querySelector('.project-dialog');
const dialogBody = document.querySelector('.dialog-body');
let returnHash = '#projects';

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function artwork(src, alt, lazy = false) {
  const image = element('img');
  image.src = src;
  image.alt = alt;
  image.width = 510;
  image.height = 510;
  image.decoding = 'async';
  if (lazy) image.loading = 'lazy';
  return image;
}

function applySiteSettings() {
  document.title = `${site.name} · 个人创作空间`;
  document.querySelector('meta[name="description"]').content = site.heroDescription;
  document.querySelector('.brand').setAttribute('aria-label', `${site.name}首页`);
  for (const node of document.querySelectorAll('[data-site-name]')) node.textContent = site.name;
  for (const node of document.querySelectorAll('.nav [data-nav], [data-filter]:not([data-filter="all"])')) {
    node.textContent = categoryLabels[node.dataset.nav || node.dataset.filter];
  }
  const heading = document.querySelector('#hero-title');
  const mark = site.heroTitle.match(/[。！!？?]$/)?.[0];
  if (mark) heading.replaceChildren(site.heroTitle.slice(0, -1), element('span', '', mark));
  else heading.textContent = site.heroTitle;
  document.querySelector('#hero-description').textContent = site.heroDescription;
  document.querySelector('#project-title').textContent = site.projectsTitle;
  document.querySelector('#about-title').textContent = site.aboutTitle;
  document.querySelector('#about-description').textContent = site.aboutDescription;
}

function mountImageStream(images) {
  const corridor = document.querySelector('.stream-cards');
  const toggle = document.querySelector('.motion-toggle');
  if (!images.length) {
    toggle.hidden = true;
    return;
  }

  const animations = [];
  const cardsPerSide = 9;
  const duration = 28000;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;

  // Port the reference's geometric depth and mirrored, curved rails to the
  // Web Animations API. Staggered phases fill the rails from the first frame.
  for (const direction of [-1, 1]) {
    const keyframes = Array.from({ length: 25 }, (_, index) => {
      const progress = index / 24;
      const scale = (2.6 / 25) * (46 / 2.6) ** progress;
      const depth = 30 * (1 - 1 / scale);
      const rail = 44 - 55 * (1 - progress) ** 3.3;
      const turn = 6 + 22 * progress;
      return {
        transform: `translate3d(${direction * rail}cqw, 0, ${depth}cqw) rotateY(${-direction * turn}deg)`,
      };
    });

    for (let index = 0; index < cardsPerSide; index++) {
      const card = element('div', 'stream-card');
      const image = artwork(images[index % images.length], '');
      image.draggable = false;
      card.append(image);
      corridor.append(card);
      const animation = card.animate(keyframes, { duration, iterations: Infinity });
      animation.currentTime = index * duration / cardsPerSide;
      animations.push(animation);
    }
  }

  function syncMotion() {
    for (const animation of animations) {
      if (paused || document.hidden) animation.pause();
      else animation.play();
    }
    toggle.dataset.paused = String(paused);
    toggle.title = paused ? '播放图片流' : '暂停图片流';
    toggle.setAttribute('aria-label', toggle.title);
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    syncMotion();
  });
  preference.addEventListener('change', (event) => {
    paused = event.matches;
    syncMotion();
  });
  document.addEventListener('visibilitychange', syncMotion);
  syncMotion();
}

function mountProject(project) {
  const card = element('article', 'project-card');
  const link = element('a', 'project-link');
  link.href = project.url || `#project-${project.id}`;
  if (project.url?.startsWith('https://')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.setAttribute('aria-label', project.title);
  const cover = element('div', 'cover');
  if (project.cover) cover.append(artwork(project.cover, project.coverAlt || project.title, true));
  else {
    cover.classList.add('cover-empty');
    cover.textContent = categoryLabels[project.category];
  }
  const meta = element('span', 'project-meta', project.example ? `${categoryLabels[project.category]} · 示例` : categoryLabels[project.category]);
  const heading = element('h3', 'project-heading', project.title);
  const launch = element('span', 'project-launch');
  launch.setAttribute('aria-hidden', 'true');
  launch.append(element('span', 'arrow ne'));
  heading.append(launch);
  link.append(cover, meta, heading, element('p', 'project-description', project.description));
  card.append(link);
  grid.append(card);
  return { project, card };
}

const cards = projects.map(mountProject);

function selectCategory(category) {
  let count = 0;
  for (const { project, card } of cards) {
    const visible = category === 'all' || category === project.category;
    card.hidden = !visible;
    if (visible) count++;
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  for (const item of document.querySelectorAll('.nav [data-nav]')) {
    if (item.dataset.nav === category) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  }
  document.querySelector('#filter-status').textContent = `显示 ${count} 个项目`;
  document.querySelector('.empty-state').hidden = count !== 0;
}

function mountGallery(project) {
  const gallery = element('div', 'gallery');
  for (const item of project.gallery) {
    const figure = element('figure');
    figure.append(artwork(item.src, item.alt, true));
    if (item.caption) figure.append(element('figcaption', '', item.caption));
    gallery.append(figure);
  }
  dialogBody.append(gallery);
}

async function mountUploadedApp(project) {
  const body = element('div', 'uploaded-app');
  const status = element('p', 'tool-message', '正在载入项目…');
  status.setAttribute('role', 'status');
  body.append(status);
  dialogBody.append(body);
  try {
    const response = await fetch(project.document);
    if (!response.ok) throw new Error('项目文件无法打开');
    const frame = element('iframe');
    frame.title = project.title;
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.referrerPolicy = 'no-referrer';
    frame.srcdoc = await response.text();
    body.replaceChildren(frame);
  } catch {
    status.textContent = '项目暂时无法打开，请稍后重试。';
  }
}

function copyText(text, message) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const field = element('textarea', 'sr-only');
      const previous = document.activeElement;
      field.value = text;
      field.readOnly = true;
      dialogBody.append(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } finally {
        field.remove();
        previous?.focus();
      }
      return copied;
    }
  }
  copy().then((copied) => {
    message.textContent = copied ? '已复制到剪贴板' : `请手动复制 ${text}`;
  }).catch(() => {
    message.textContent = `请手动复制 ${text}`;
  });
}

function mixColor(hex, target, fraction) {
  const channels = hex.match(/[0-9A-F]{2}/g);
  const mixed = channels.map((part) => {
    const channel = parseInt(part, 16);
    return Math.round(channel + (target - channel) * fraction).toString(16).padStart(2, '0');
  });
  return `#${mixed.join('').toUpperCase()}`;
}

function swatchText(hex) {
  const linear = hex.match(/[0-9A-F]{2}/g).map((part) => {
    const channel = parseInt(part, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  return luminance > 0.179 ? '#000000' : '#FFFFFF';
}

function mountPalette() {
  dialogBody.append(document.querySelector('#palette-template').content.cloneNode(true));
  const picker = dialogBody.querySelector('input[type="color"]');
  const hexField = dialogBody.querySelector('input[type="text"]');
  const swatches = dialogBody.querySelector('.palette-swatches');
  const message = dialogBody.querySelector('.tool-message');
  let colors = [];

  function paint(hex) {
    const value = hex.toUpperCase();
    picker.value = value;
    hexField.value = value;
    hexField.removeAttribute('aria-invalid');
    message.textContent = '';
    colors = [
      mixColor(value, 255, 0.76),
      mixColor(value, 255, 0.40),
      value,
      mixColor(value, 0, 0.25),
      mixColor(value, 0, 0.56),
    ];
    swatches.replaceChildren(...colors.map((color) => {
      const button = element('button', 'swatch', color);
      button.type = 'button';
      button.style.backgroundColor = color;
      button.style.color = swatchText(color);
      button.setAttribute('aria-label', `复制色值 ${color}`);
      button.addEventListener('click', () => copyText(color, message));
      return button;
    }));
  }

  function applyHex() {
    let value = hexField.value.trim().replace(/^#/, '');
    if (/^[\da-f]{3}$/i.test(value)) value = Array.from(value, (digit) => digit.repeat(2)).join('');
    if (/^[\da-f]{6}$/i.test(value)) {
      paint(`#${value}`);
    } else {
      hexField.setAttribute('aria-invalid', 'true');
      message.textContent = '请输入三位或六位十六进制色值，例如 #3048E8。';
    }
  }

  picker.addEventListener('input', () => paint(picker.value));
  hexField.addEventListener('change', applyHex);
  hexField.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') applyHex();
  });
  dialogBody.querySelector('[data-action="random"]').addEventListener('click', () => {
    const color = Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
    paint(`#${color}`);
  });
  dialogBody.querySelector('[data-action="copy-all"]').addEventListener('click', () => copyText(colors.join(', '), message));
  paint(picker.value);
}

const puzzleSize = 4;
const goal = Array.from({ length: puzzleSize ** 2 }, (_, index) => (index + 1) % (puzzleSize ** 2));

function neighbors(index) {
  const x = index % puzzleSize;
  const y = Math.floor(index / puzzleSize);
  const indices = [];
  if (x > 0) indices.push(index - 1);
  if (x < puzzleSize - 1) indices.push(index + 1);
  if (y > 0) indices.push(index - puzzleSize);
  if (y < puzzleSize - 1) indices.push(index + puzzleSize);
  return indices;
}

function swapTiles(tiles, from, to) {
  [tiles[from], tiles[to]] = [tiles[to], tiles[from]];
}

function isSolved(tiles) {
  return tiles.every((tile, index) => tile === goal[index]);
}

function shuffledTiles() {
  const tiles = [...goal];
  let previous = -1;
  let blank = tiles.indexOf(0);

  // A sequence of legal moves from the goal always leaves a solvable board.
  for (let step = 0; step < 125; step++) {
    const candidates = neighbors(blank).filter((index) => index !== previous);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    swapTiles(tiles, blank, next);
    previous = blank;
    blank = next;
  }
  return tiles;
}

function mountPuzzle() {
  dialogBody.append(document.querySelector('#puzzle-template').content.cloneNode(true));
  const board = dialogBody.querySelector('.puzzle-board');
  const count = dialogBody.querySelector('.move-count');
  const message = dialogBody.querySelector('.puzzle-message');
  const help = '点击空格相邻的滑块，或把焦点移到棋盘后使用方向键。';
  let tiles = shuffledTiles();
  let moves = 0;

  function move(index, focusAfterMove) {
    const blank = tiles.indexOf(0);
    if (isSolved(tiles) || !neighbors(blank).includes(index)) return;
    const moved = tiles[index];
    swapTiles(tiles, index, blank);
    moves++;
    paint(focusAfterMove ? moved : null);
  }

  function paint(focusTile) {
    const solved = isSolved(tiles);
    const movable = neighbors(tiles.indexOf(0));
    count.textContent = `已移动 ${moves} 步`;
    message.textContent = solved ? `拼图完成，用了 ${moves} 步！` : help;
    board.replaceChildren(...tiles.map((value, index) => {
      if (value === 0) {
        const blank = element('span', 'tile blank');
        blank.setAttribute('aria-hidden', 'true');
        return blank;
      }
      const canMove = !solved && movable.includes(index);
      const tile = element('button', canMove ? 'tile movable' : 'tile', String(value));
      tile.type = 'button';
      tile.dataset.value = String(value);
      tile.tabIndex = canMove ? 0 : -1;
      tile.setAttribute('aria-disabled', String(!canMove));
      tile.addEventListener('click', () => move(index, true));
      return tile;
    }));
    if (focusTile !== null) board.querySelector(`[data-value="${focusTile}"]`)?.focus();
  }

  board.addEventListener('keydown', (event) => {
    const offsets = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: puzzleSize, ArrowDown: -puzzleSize };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    move(tiles.indexOf(0) + offsets[event.key], true);
  });
  dialogBody.querySelector('[data-action="shuffle"]').addEventListener('click', () => {
    tiles = shuffledTiles();
    moves = 0;
    paint(null);
  });
  paint(null);
}

const viewers = { gallery: mountGallery, palette: mountPalette, puzzle: mountPuzzle, document: mountUploadedApp };

function route() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('project-')) {
    const project = projects.find(({ id }) => id === hash.slice(8));
    const viewer = project && viewers[project.viewer];
    if (viewer) {
      projectDialog.querySelector('.dialog-type').textContent = project.example ? `${categoryLabels[project.category]} · 示例` : categoryLabels[project.category];
      projectDialog.querySelector('#dialog-title').textContent = project.title;
      projectDialog.querySelector('.dialog-description').textContent = project.description;
      dialogBody.replaceChildren();
      viewer(project);
      if (!projectDialog.open) projectDialog.showModal();
      return;
    }
  }
  if (projectDialog.open) projectDialog.close();
  if (Object.hasOwn(categoryLabels, hash)) {
    selectCategory(hash);
    projectSection.scrollIntoView();
  } else if (hash === 'projects') {
    selectCategory('all');
  }
}

grid.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link?.getAttribute('href').startsWith('#project-')) returnHash = location.hash || '#projects';
});
for (const button of filters) {
  button.addEventListener('click', () => {
    selectCategory(button.dataset.filter);
    const hash = button.dataset.filter === 'all' ? 'projects' : button.dataset.filter;
    history.replaceState(null, '', `#${hash}`);
  });
}
projectDialog.querySelector('.dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener('close', () => {
  if (location.hash.startsWith('#project-')) history.replaceState(null, '', returnHash);
});
window.addEventListener('hashchange', route);
applySiteSettings();
const latestCovers = projects.filter((project) => !project.example && project.cover).map((project) => project.cover);
mountImageStream([...new Set([...latestCovers, ...heroImages])].slice(0, 9));
route();
