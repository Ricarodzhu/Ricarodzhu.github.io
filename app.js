'use strict';

const { site, heroImages } = siteContent;
const projects = siteContent.projects.map(classifyProject);
const categoryLabels = projectCategoryLabels(site);
const toolArea = document.querySelector('#detail-runner');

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
  image.decoding = 'async';
  if (lazy) image.loading = 'lazy';
  return image;
}

function applySiteSettings() {
  document.title = `${site.name} · 个人创作空间`;
  document.querySelector('meta[name="description"]').content = site.heroDescription;
  document.querySelector('.brand').setAttribute('aria-label', `${site.name}首页`);
  for (const node of document.querySelectorAll('[data-site-name]')) node.textContent = site.name;
  for (const node of document.querySelectorAll('.nav [data-nav]')) {
    node.textContent = categoryLabels[node.dataset.nav];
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

function makeCard({ title, href, coverPath, coverAlt, summary, label, headingTag = 'h2' }) {
  const card = element('article', 'project-card');
  const link = element('a', 'project-link');
  link.href = href;
  link.setAttribute('aria-label', title);
  const cover = element('div', 'cover');
  if (coverPath) cover.append(artwork(coverPath, coverAlt || '', true));
  else {
    cover.classList.add('cover-empty');
    cover.textContent = title;
  }
  const heading = element(headingTag, 'project-heading', title);
  const launch = element('span', 'project-launch');
  launch.setAttribute('aria-hidden', 'true');
  launch.append(element('span', 'arrow ne'));
  heading.append(launch);
  link.append(cover);
  if (label) link.append(element('span', 'project-meta', label));
  link.append(heading);
  if (summary) link.append(element('p', 'project-description', summary));
  card.append(link);
  return card;
}

function sectionUrl(category) {
  return `?section=${encodeURIComponent(category)}`;
}

function projectUrl(project) {
  return `${sectionUrl(project.category)}&project=${encodeURIComponent(project.id)}`;
}

function mountHomepage() {
  const grid = document.querySelector('#category-grid');
  const defaults = { works: './object.webp', apps: './swatches.webp', games: './tiles.webp', resources: './glass.webp' };
  for (const [category, title] of Object.entries(categoryLabels)) {
    const entries = projects.filter((project) => project.category === category);
    const showcase = entries.find((project) => project.cover || project.gallery?.length);
    grid.append(makeCard({
      title,
      href: sectionUrl(category),
      coverPath: showcase?.cover || showcase?.gallery?.[0]?.src || defaults[category],
      label: `${entries.length} 个项目`,
      headingTag: 'h3',
    }));
  }
  const latestCovers = projects.filter((project) => !project.example && project.cover).map((project) => project.cover);
  mountImageStream([...new Set([...latestCovers, ...heroImages])].slice(0, 9));
}

function mountCatalog(category) {
  const title = categoryLabels[category];
  let entries = projects.filter((project) => project.category === category);
  const empty = document.querySelector('#catalog-empty');
  if (category === 'resources') {
    const filters = document.querySelector('#resource-filters');
    const requested = new URLSearchParams(location.search).get('type');
    const active = Object.hasOwn(resourceTypes, requested) ? requested : 'all';
    for (const [type, label] of Object.entries({ all: '全部', ...resourceTypes })) {
      const link = element('a', '', label);
      link.href = type === 'all' ? sectionUrl(category) : `${sectionUrl(category)}&type=${type}`;
      if (type === active) link.setAttribute('aria-current', 'page');
      filters.append(link);
    }
    filters.hidden = false;
    if (active !== 'all') entries = entries.filter((project) => project.resourceType === active);
    empty.textContent = active === 'videos' ? '暂无视频资源。' : '这个分类暂时没有外部资源。';
  }
  document.title = `${title} · ${site.name}`;
  document.querySelector('#catalog-title').textContent = title;
  document.querySelector('#catalog-crumb').textContent = title;
  document.querySelector('#catalog-count').textContent = `${entries.length} 个项目`;
  empty.hidden = entries.length > 0;
  const grid = document.querySelector('#catalog-grid');
  grid.replaceChildren(...entries.map((project) => {
    const destination = category === 'resources' ? externalURL(project.url) : null;
    const card = makeCard({
      title: project.title,
      href: destination?.href || projectUrl(project),
      coverPath: project.cover || project.gallery?.[0]?.src,
      coverAlt: project.coverAlt,
      label: category === 'resources' ? resourceTypes[project.resourceType] : project.example ? '示例' : '',
      summary: project.description,
    });
    const link = card.querySelector('a');
    link.dataset.projectId = project.id;
    if (destination) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${project.title}（在新标签页打开）`);
    }
    return card;
  }));
  document.querySelector('#catalog-view').hidden = false;
}

function orderedPhotos(project) {
  if (project.gallery?.length) return project.gallery;
  return project.cover ? [{ src: project.cover, alt: project.coverAlt || project.title }] : [];
}

const uploadDateFormat = new Intl.DateTimeFormat('zh-CN', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Shanghai',
});

function mountGallery(project) {
  const photos = orderedPhotos(project);
  if (!photos.length) return;
  const gallery = document.querySelector('.image-wall');
  photos.forEach((item, index) => {
    const figure = element('figure');
    const button = element('button', 'photo-thumbnail');
    button.type = 'button';
    button.setAttribute('aria-label', `放大第 ${index + 1} 张：${item.caption || item.alt || project.title}`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(artwork(item.src, item.alt || project.title, true));
    button.addEventListener('click', () => photoViewer.open({ photos, title: project.title, index, trigger: button }));
    figure.append(button);
    if (item.caption) figure.append(element('figcaption', '', item.caption));
    gallery.append(figure);
  });
  document.querySelector('#detail-photos').hidden = false;
}

function createPhotoViewer() {
  const dialog = document.querySelector('#photo-viewer');
  const stage = dialog.querySelector('.photo-stage');
  const frame = dialog.querySelector('.photo-frame');
  const image = dialog.querySelector('.photo-full');
  const caption = dialog.querySelector('.photo-caption');
  const counter = dialog.querySelector('.photo-counter');
  const error = dialog.querySelector('.photo-error');
  const previous = dialog.querySelector('.photo-prev');
  const next = dialog.querySelector('.photo-next');
  const close = dialog.querySelector('.photo-close');
  const description = dialog.querySelector('.design-description');
  let photos = [];
  let title = '';
  let position = 0;
  let returnTo;
  let gesture;

  function show(index) {
    if (!photos.length) {
      image.hidden = caption.hidden = true;
      image.removeAttribute('src');
      error.textContent = '这个项目暂时没有图片。';
      error.hidden = false;
      counter.textContent = '';
      return;
    }
    position = (index + photos.length) % photos.length;
    const photo = photos[position];
    image.hidden = false;
    image.src = photo.src;
    image.alt = photo.alt || photo.caption || title;
    error.hidden = true;
    caption.textContent = photo.caption || '';
    caption.hidden = !photo.caption;
    counter.textContent = `第 ${position + 1} 张，共 ${photos.length} 张`;
  }

  function step(direction) {
    if (photos.length < 2) return;
    show(position + direction);
    if (dialog.classList.contains('design-reader')) dialog.scrollTop = 0;
  }

  function restorePosition() {
    gesture = undefined;
    if (!returnTo) return;
    const { trigger, x, y, onClose } = returnTo;
    returnTo = undefined;
    trigger?.focus({ preventScroll: true });
    window.scrollTo({ left: x, top: y, behavior: 'instant' });
    onClose?.();
  }

  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', restorePosition);
  stage.addEventListener('click', (event) => {
    if (event.target === stage) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    error.textContent = '图片暂时无法加载。';
    error.hidden = false;
  });

  frame.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || photos.length < 2) return;
    gesture = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY } : undefined;
  });
  frame.addEventListener('pointercancel', () => { gesture = undefined; });
  frame.addEventListener('pointerup', (event) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.25) step(dx < 0 ? 1 : -1);
  });

  return {
    open(options) {
      ({ photos, title } = options);
      returnTo = { trigger: options.trigger, x: window.scrollX, y: window.scrollY, onClose: options.onClose };
      description.replaceChildren();
      description.hidden = !options.side;
      dialog.classList.toggle('design-reader', !!options.side);
      if (options.side) description.append(options.side);
      previous.hidden = next.hidden = photos.length < 2;
      show(options.index ?? 0);
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      close.focus({ preventScroll: true });
    },
    close: () => dialog.close(),
  };
}

function mountDocuments(attachments, list) {
  for (const { name, src } of attachments) {
    const row = element('details', 'project-file');
    const summary = element('summary', 'file-heading');
    summary.append(element('span', 'file-extension', 'PDF'), element('span', '', name));
    const actions = element('div', 'file-actions');
    const open = element('a', 'small-action', '打开 PDF');
    open.href = src;
    open.target = '_blank';
    open.rel = 'noopener';
    const download = element('a', 'small-action', '下载');
    download.href = src;
    download.download = name;
    actions.append(open, download);
    row.append(summary, actions);
    row.addEventListener('toggle', () => {
      if (!row.open || row.querySelector('iframe')) return;
      const preview = element('iframe', 'pdf-preview');
      preview.title = name;
      preview.src = src;
      row.append(preview);
    });
    list.append(row);
  }
}

function appendProjectText(container, body) {
  const paragraphs = body.split(/\n\s*\n/).filter((part) => part.trim());
  let recordNumber = 0;
  for (const part of paragraphs) {
    const text = part.trim();
    if (/^https:\/\/clevelandart\.org\/art\/[\w.-]+$/.test(text)) {
      const link = element('a', 'small-action', `查看图 ${++recordNumber} 的馆藏记录 ↗`);
      link.href = text;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      container.append(link);
    } else {
      container.append(element('p', '', text));
    }
  }
  return paragraphs.length;
}

function mountDesignCatalog(initialProject) {
  mountCatalog('works');
  const grid = document.querySelector('#catalog-grid');
  const entries = new Map(projects.filter((project) => project.category === 'works').map((project) => [project.id, project]));
  const catalogTitle = document.title;

  function renderOpenProject(trigger) {
    const id = new URLSearchParams(location.search).get('project');
    const project = entries.get(id);
    if (!project) {
      document.title = catalogTitle;
      photoViewer.close();
      return;
    }
    document.title = `${project.title} · ${site.name}`;
    const side = element('div', 'design-copy');
    side.append(element('h2', '', project.title));
    const uploadedAt = Date.parse(project.uploadedAt);
    if (Number.isFinite(uploadedAt)) {
      const date = element('time', 'design-upload-date', uploadDateFormat.format(uploadedAt));
      date.dateTime = project.uploadedAt;
      const metadata = element('p', 'design-meta', '上传于 ');
      metadata.append(date);
      side.append(metadata);
    }
    if (project.description) side.append(element('p', 'design-summary', project.description));
    if (project.body) {
      const prose = element('div', 'project-prose');
      appendProjectText(prose, project.body);
      side.append(prose);
    }
    if (project.attachments?.length) {
      const list = element('div', 'document-list');
      mountDocuments(project.attachments, list);
      side.append(element('h3', '', '项目文件'), list);
    }
    photoViewer.open({
      photos: orderedPhotos(project),
      title: project.title,
      side,
      trigger,
      onClose() {
        document.title = catalogTitle;
        if (new URLSearchParams(location.search).get('project') !== id) return;
        if (history.state?.openedDesignCard) history.back();
        else history.replaceState(null, '', sectionUrl('works'));
      },
    });
  }

  grid.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-project-id]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState({ openedDesignCard: true }, '', link.href);
    renderOpenProject(link);
  });
  window.addEventListener('popstate', () => renderOpenProject());
  if (initialProject) renderOpenProject();
}

async function mountUploadedApp(project) {
  const body = element('div', 'uploaded-app');
  const status = element('p', 'tool-message', '正在载入项目…');
  status.setAttribute('role', 'status');
  body.append(status);
  toolArea.append(body);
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
      toolArea.append(field);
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
  toolArea.append(document.querySelector('#palette-template').content.cloneNode(true));
  const picker = toolArea.querySelector('input[type="color"]');
  const hexField = toolArea.querySelector('input[type="text"]');
  const swatches = toolArea.querySelector('.palette-swatches');
  const message = toolArea.querySelector('.tool-message');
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
  toolArea.querySelector('[data-action="random"]').addEventListener('click', () => {
    const color = Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
    paint(`#${color}`);
  });
  toolArea.querySelector('[data-action="copy-all"]').addEventListener('click', () => copyText(colors.join(', '), message));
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
  toolArea.append(document.querySelector('#puzzle-template').content.cloneNode(true));
  const board = toolArea.querySelector('.puzzle-board');
  const count = toolArea.querySelector('.move-count');
  const message = toolArea.querySelector('.puzzle-message');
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
  toolArea.querySelector('[data-action="shuffle"]').addEventListener('click', () => {
    tiles = shuffledTiles();
    moves = 0;
    paint(null);
  });
  paint(null);
}

function mountHostedProject(project) {
  if (!/^\.\/local-tools\/[a-z0-9-]+\/index\.html(?:\?lang=zh_cn)?$/.test(project.entry)) {
    toolArea.append(element('p', 'tool-message', '项目入口暂不可用。'));
    return;
  }
  const body = element('div', 'uploaded-app hosted-app');
  const frame = element('iframe');
  frame.title = project.title;
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-downloads');
  frame.referrerPolicy = 'no-referrer';
  frame.src = project.entry;
  body.append(frame);
  toolArea.append(body);
}

const viewers = { palette: mountPalette, puzzle: mountPuzzle, document: mountUploadedApp, hosted: mountHostedProject };

function mountDetail(project) {
  document.title = `${project.title} · ${site.name}`;
  document.querySelector('#detail-title').textContent = project.title;
  document.querySelector('#detail-crumb').textContent = project.title;
  const back = document.querySelector('#detail-back');
  const crumb = document.querySelector('#detail-category');
  back.href = crumb.href = sectionUrl(project.category);
  crumb.textContent = categoryLabels[project.category];
  const summary = document.querySelector('#detail-summary');
  summary.textContent = project.description || '';
  summary.hidden = !project.description;
  if (project.body) {
    const notes = document.querySelector('#detail-notes');
    notes.hidden = !appendProjectText(notes.querySelector('.project-prose'), project.body);
  }
  const destination = project.category === 'resources' ? externalURL(project.url) : null;
  if (destination) {
    const launch = document.querySelector('#detail-launch');
    launch.href = destination.href;
    launch.hidden = false;
  }
  if (/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(project.repository)) {
    const source = document.querySelector('#detail-repository');
    source.href = project.repository;
    source.hidden = false;
  }
  if (Object.hasOwn(viewers, project.viewer)) {
    toolArea.hidden = false;
    viewers[project.viewer](project);
  }
  if (project.gallery?.length || !project.viewer) mountGallery(project);
  if (project.attachments?.length) {
    mountDocuments(project.attachments, document.querySelector('#detail-documents .document-list'));
    document.querySelector('#detail-documents').hidden = false;
  }
  document.querySelector('#detail-view').hidden = false;
}

function route() {
  const query = new URLSearchParams(location.search);
  const old = location.hash.slice(1);
  if (!query.has('project') && !query.has('section')) {
    if (old.startsWith('project-')) query.set('project', old.slice(8));
    else if (Object.hasOwn(categoryLabels, old)) query.set('section', old);
  }
  const projectId = query.get('project');
  const project = projects.find(({ id }) => id === projectId);
  const retiredDesign = projectId === 'object-study' && !project;
  const category = project?.category || (retiredDesign ? 'works' : query.get('section'));
  const hasCategory = Object.hasOwn(categoryLabels, category);
  if (!projectId && !query.has('section')) {
    mountHomepage();
    return;
  }
  for (const node of document.querySelectorAll('[data-home]')) node.hidden = true;
  if (hasCategory) {
    document.querySelector(`[data-nav="${category}"]`).setAttribute('aria-current', project ? 'true' : 'page');
  }
  if (category === 'works' && (project || !projectId || retiredDesign)) {
    const address = project ? projectUrl(project) : sectionUrl(category);
    if (location.search !== address || old) history.replaceState(null, '', address);
    mountDesignCatalog(project);
  } else if (project) {
    const address = projectUrl(project);
    if (location.search !== address || old.startsWith('project-')) history.replaceState(null, '', address);
    mountDetail(project);
  } else if (!projectId && hasCategory) {
    if (old === category) history.replaceState(null, '', sectionUrl(category));
    mountCatalog(category);
  } else {
    const empty = document.querySelector('#catalog-empty');
    empty.textContent = '这个页面暂时无法找到。';
    empty.hidden = false;
    document.querySelector('#catalog-title').textContent = '页面已不存在';
    document.querySelector('#catalog-view').hidden = false;
  }
}

const photoViewer = createPhotoViewer();
applySiteSettings();
route();
