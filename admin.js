'use strict';

const query = (selector) => document.querySelector(selector);
const settings = query('#settings');
const editor = query('#editor');
const dialog = query('.admin-dialog');
const saveButton = query('#publish');
const addButton = query('#new-project');
const importButton = query('#import-designs');
const designFiles = query('#design-files');
const importStatus = query('#import-status');
const logoutButton = query('#logout');
const accountStatus = query('#connection-message');
const publishStatus = query('#publish-status');
const editorStatus = query('#editor-message');
const commitLink = query('#commit-link');
const categoryKeys = ['works', 'apps', 'games', 'resources'];
const settingsKeys = ['name', 'heroTitle', 'heroDescription', 'projectsTitle', 'aboutTitle', 'aboutDescription'];
const pendingAssets = new Map();
let selectedCategory = 'all';
let connection;
let draft;
let activeProject;
let editorAssets;
let dirty = false;
let saving = false;
let processing = false;
let importing = false;
let currentPublication;

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function sortHandle(label, disabled = false) {
  const handle = make('button', 'sort-handle', '⠿');
  handle.type = 'button';
  handle.disabled = disabled;
  handle.setAttribute('aria-label', `排序：${label}，可按方向键移动`);
  return handle;
}

function moveWithin(items, from, to) {
  items.splice(to, 0, ...items.splice(from, 1));
}

function attachSorter(container, move, announcement) {
  let drag;
  const itemSelector = '[data-order-key]';
  const items = (group) => [...container.children].filter((item) => item.dataset.orderGroup === group);

  function apply(from, to) {
    if (!to || from === to || from.dataset.orderGroup !== to.dataset.orderGroup) return;
    const newKey = move(from.dataset.orderKey, to.dataset.orderKey);
    items(from.dataset.orderGroup)
      .find((item) => item.dataset.orderKey === newKey)
      ?.querySelector('.sort-handle').focus({ preventScroll: true });
    announcement.textContent = '顺序已调整。';
  }

  container.addEventListener('keydown', (event) => {
    if (!event.target.matches('.sort-handle')) return;
    const direction = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const item = event.target.closest(itemSelector);
    const list = items(item.dataset.orderGroup);
    apply(item, list[list.indexOf(item) + direction]);
  });

  container.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('.sort-handle:not(:disabled)');
    if (!handle || event.button !== 0 || !event.isPrimary) return;
    drag = { id: event.pointerId, item: handle.closest(itemSelector), x: event.clientX, y: event.clientY };
    handle.setPointerCapture(event.pointerId);
  });

  container.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.started && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 6) return;
    drag.started = true;
    drag.item.classList.add('sort-source');
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(itemSelector);
    drag.target?.classList.remove('sort-target');
    drag.target = undefined;
    if (target && target !== drag.item && container.contains(target) && target.dataset.orderGroup === drag.item.dataset.orderGroup) {
      drag.target = target;
      target.classList.add('sort-target');
    }
    const scrollArea = container.closest('dialog');
    const bounds = scrollArea?.getBoundingClientRect();
    const nearTop = event.clientY < (bounds?.top ?? 0) + 52;
    const nearBottom = event.clientY > (bounds?.bottom ?? window.innerHeight) - 52;
    if (nearTop || nearBottom) (scrollArea || window).scrollBy({ top: nearTop ? -18 : 18, behavior: 'instant' });
  });

  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    const { item, target } = drag;
    drag = undefined;
    item.classList.remove('sort-source');
    target?.classList.remove('sort-target');
    if (event.type === 'pointerup') apply(item, target);
  }

  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) container.addEventListener(name, finish);
}

function status(node, text, tone = '') {
  node.textContent = text;
  node.classList.toggle('error', tone === 'error');
  node.classList.toggle('success', tone === 'success');
}

function errorMessage(error) {
  if (error instanceof TypeError || error.name === 'TimeoutError') {
    return '网络连接暂时不可用，草稿仍在页面中。请检查网络后重试。';
  }
  return error.message;
}

function addPreview(parent, path, alt) {
  const image = make('img');
  image.src = editorAssets?.get(path)?.preview || pendingAssets.get(path)?.preview || path;
  image.alt = alt || '';
  parent.append(image);
}

function stagedFiles(projects) {
  const usedPaths = new Set(projects.flatMap((project) => [
    project.cover,
    project.document,
    ...(project.gallery || []).map(({ src }) => src),
    ...(project.attachments || []).map(({ src }) => src),
  ]));
  return [...pendingAssets].filter(([path]) => usedPaths.has(path)).map(([path, asset]) => [path.slice(2), asset.file]);
}

function releaseAssets(assets) {
  for (const { preview } of assets.values()) {
    if (preview) URL.revokeObjectURL(preview);
  }
  assets.clear();
}

function setDirty() {
  currentPublication?.abort();
  dirty = true;
  saveButton.disabled = saving || importing;
  status(publishStatus, '有更改尚未发布。');
}

function displaySettings(site) {
  for (const key of settingsKeys) settings.elements[key].value = site[key];
  const labels = projectCategoryLabels(site);
  for (const key of categoryKeys) settings.elements[key].value = labels[key];
}

function readSettings() {
  for (const input of settings.querySelectorAll('input[required]')) {
    input.setCustomValidity(input.value.trim() ? '' : '请输入标题。');
  }
  if (!settings.reportValidity()) return null;
  const values = Object.fromEntries(settingsKeys.map((key) => [key, settings.elements[key].value.trim()]));
  values.categoryLabels = Object.fromEntries(categoryKeys.map((key) => [key, settings.elements[key].value.trim()]));
  return values;
}

settings.addEventListener('submit', (event) => event.preventDefault());
settings.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  setDirty();
  if (categoryKeys.includes(event.target.name)) renderProjectList();
});

function renderProjectList() {
  const locked = saving || importing;
  const filters = query('#project-filters');
  const categoryName = (key) => settings.elements[key].value.trim() || draft.site.categoryLabels[key];
  filters.replaceChildren(...['all', ...categoryKeys].map((key) => {
    const button = make('button', '', key === 'all' ? '全部' : categoryName(key));
    button.type = 'button';
    button.disabled = locked;
    button.setAttribute('aria-pressed', String(key === selectedCategory));
    button.addEventListener('click', () => {
      selectedCategory = key;
      renderProjectList();
      filters.querySelector('[aria-pressed="true"]').focus();
    });
    return button;
  }));
  const list = query('#project-list');
  const shown = selectedCategory === 'all' ? draft.projects : draft.projects.filter(({ category }) => category === selectedCategory);
  list.replaceChildren();
  if (!shown.length) {
    list.append(make('p', 'list-empty', '本栏目还没有项目，可以点击「添加项目」。'));
    return;
  }
  for (const project of shown) {
    const row = make('div', 'project-row');
    row.dataset.orderKey = project.id;
    row.dataset.orderGroup = project.category;
    const thumb = make('div', 'project-thumb');
    if (project.cover) addPreview(thumb, project.cover, '');
    const info = make('div');
    const category = categoryName(project.category);
    const subtype = project.category === 'resources' && resourceTypes[project.resourceType];
    info.append(make('h3', '', project.title), make('p', '', [category, subtype, project.example && '示例'].filter(Boolean).join(' · ')));
    const buttons = make('div', 'row-actions');
    const edit = make('button', 'small-action', '编辑');
    const remove = make('button', 'text-action remove-project', '移出列表');
    edit.type = remove.type = 'button';
    edit.disabled = remove.disabled = locked;
    edit.setAttribute('aria-label', `编辑${project.title}`);
    remove.setAttribute('aria-label', `移出${project.title}`);
    edit.addEventListener('click', () => openEditor(project));
    remove.addEventListener('click', () => {
      if (!confirm(`将「${project.title}」移出项目列表？保存并发布后会更新公开网站。`)) return;
      draft.projects = draft.projects.filter(({ id }) => id !== project.id);
      setDirty();
      renderProjectList();
    });
    buttons.append(edit, remove);
    const sortable = draft.projects.some(({ id, category: group }) => group === project.category && id !== project.id);
    row.append(sortHandle(project.title, locked || !sortable), thumb, info, buttons);
    list.append(row);
  }
}

function previousSource(project) {
  if (project.document) return 'document';
  if (project.viewer === 'palette' || project.viewer === 'puzzle' || project.viewer === 'hosted') return 'builtin';
  return 'none';
}

function changeEditorFields() {
  const fields = editor.elements;
  const isResource = fields.category.value === 'resources';
  const isLocal = fields.category.value === 'apps' || fields.category.value === 'games';
  query('#source-fields').hidden = !isResource && !isLocal;
  query('#local-source-field').hidden = !isLocal;
  query('#resource-type-field').hidden = query('#url-field').hidden = !isResource;
  query('#document-field').hidden = !isLocal || fields.source.value !== 'document';
  fields.url.required = isResource;
  fields.url.disabled = !isResource;
  fields.resourceType.disabled = !isResource;
}

function changeCoverPreview() {
  const cover = query('#cover-preview');
  cover.replaceChildren();
  if (activeProject.cover) addPreview(cover, activeProject.cover, activeProject.coverAlt);
  else cover.textContent = '暂无封面';
  query('#remove-cover').hidden = !activeProject.cover;
}

function updateGalleryPreview() {
  const gallery = query('#gallery-preview');
  gallery.replaceChildren();
  activeProject.gallery.forEach((item, index) => {
    const card = make('div', 'gallery-image');
    card.dataset.orderKey = String(index);
    card.dataset.orderGroup = 'photos';
    addPreview(card, item.src, item.alt);
    const label = make('label', '', '图片说明');
    const caption = make('input');
    caption.value = item.caption || '';
    caption.maxLength = 100;
    caption.addEventListener('input', () => {
      item.caption = caption.value.trim();
      item.alt = item.caption;
    });
    label.append(caption);
    const remove = make('button', 'text-action remove-project', '移除');
    remove.type = 'button';
    remove.addEventListener('click', () => {
      activeProject.gallery = activeProject.gallery.filter((photo) => photo !== item);
      updateGalleryPreview();
    });
    card.append(sortHandle(item.caption || `第 ${index + 1} 张图片`, activeProject.gallery.length < 2), label, remove);
    gallery.append(card);
  });
}

attachSorter(query('#project-list'), (from, to) => {
  const group = draft.projects.find(({ id }) => id === from).category;
  const ordered = draft.projects.filter(({ category }) => category === group);
  moveWithin(ordered, ordered.findIndex(({ id }) => id === from), ordered.findIndex(({ id }) => id === to));
  let next = 0;
  draft.projects = draft.projects.map((project) => project.category === group ? ordered[next++] : project);
  setDirty();
  renderProjectList();
  return from;
}, query('#project-order-status'));

attachSorter(query('#gallery-preview'), (from, to) => {
  moveWithin(activeProject.gallery, Number(from), Number(to));
  updateGalleryPreview();
  return to;
}, query('#photo-order-status'));

function updateAttachmentList() {
  const list = query('#attachment-list');
  list.replaceChildren();
  for (const file of activeProject.attachments) {
    const row = make('div', 'attachment-row');
    const remove = make('button', 'text-action remove-project', '移除');
    remove.type = 'button';
    remove.setAttribute('aria-label', `移除 PDF：${file.name}`);
    remove.addEventListener('click', () => {
      activeProject.attachments = activeProject.attachments.filter((item) => item !== file);
      updateAttachmentList();
    });
    row.append(make('span', '', file.name), remove);
    list.append(row);
  }
}

function openEditor(project) {
  const category = selectedCategory === 'all' ? 'works' : selectedCategory;
  activeProject = project ? structuredClone(project) : { id: crypto.randomUUID(), category };
  activeProject.gallery ||= [];
  activeProject.attachments ||= [];
  editorAssets = new Map();
  editor.reset();
  const categories = editor.elements.category;
  categories.replaceChildren(...categoryKeys.map((key) => {
    const option = make('option', '', settings.elements[key].value.trim() || draft.site.categoryLabels[key]);
    option.value = key;
    return option;
  }));
  categories.value = activeProject.category;
  editor.elements.title.value = activeProject.title || '';
  editor.elements.description.value = activeProject.description || '';
  editor.elements.body.value = activeProject.body || '';
  editor.elements.example.checked = !!activeProject.example;
  editor.elements.coverAlt.value = activeProject.coverAlt || '';
  editor.elements.url.value = activeProject.url || '';
  editor.elements.resourceType.value = activeProject.resourceType || 'apps';
  const source = previousSource(activeProject);
  const sourceControl = editor.elements.source;
  sourceControl.querySelector('option[value="builtin"]').hidden = source !== 'builtin';
  sourceControl.value = source;
  query('#document-name').textContent = activeProject.documentName ? `当前文件：${activeProject.documentName}` : '文件需包含运行所需的代码与素材。';
  query('#editor-title').textContent = project ? '编辑项目' : '添加项目';
  status(editorStatus, '');
  changeEditorFields();
  changeCoverPreview();
  updateGalleryPreview();
  updateAttachmentList();
  dialog.showModal();
}

async function optimizeImage(file) {
  if (file.size > 20 * 1024 * 1024) throw new Error(`「${file.name}」超过 20 MB。`);
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const formatted = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.91));
    if (formatted?.type !== 'image/webp') throw new Error('WebP 编码不可用');
    return formatted;
  } catch {
    throw new Error(`无法读取「${file.name}」。请选择有效的 JPG、PNG、WebP 或 AVIF 图片。`);
  } finally {
    bitmap?.close();
  }
}

async function prepareImage(file) {
  const blob = await optimizeImage(file);
  return {
    path: `./uploads/${crypto.randomUUID()}.webp`,
    asset: { file: blob, preview: URL.createObjectURL(blob) },
  };
}

async function processSelection(event, message, add, update) {
  const input = event.target;
  const files = [...input.files];
  input.value = '';
  if (!files.length || processing) return;
  processing = true;
  query('#editor-apply').disabled = true;
  status(editorStatus, message);
  const errors = [];
  try {
    for (const file of files) {
      try {
        await add(file);
      } catch (error) {
        errors.push(errorMessage(error));
      }
    }
    update();
    status(editorStatus, errors.join(' '), errors.length ? 'error' : '');
  } finally {
    processing = false;
    query('#editor-apply').disabled = false;
  }
}

function chooseImages(event) {
  const cover = event.target.name === 'cover';
  return processSelection(event, '正在处理图片…', async (file) => {
    const { path, asset } = await prepareImage(file);
    editorAssets.set(path, asset);
    if (cover) activeProject.cover = path;
    else activeProject.gallery.push({ src: path, alt: '', caption: '' });
  }, cover ? changeCoverPreview : updateGalleryPreview);
}

function chooseAttachments(event) {
  return processSelection(event, '正在检查 PDF 文件…', async (file) => {
    if (file.size > 20 * 1024 * 1024) throw new Error(`「${file.name}」超过 20 MB。`);
    const signature = await file.slice(0, 8).text();
    if (!/\.pdf$/i.test(file.name) || !signature.startsWith('%PDF-')) {
      throw new Error(`「${file.name}」不是有效的 PDF 文件。`);
    }
    const path = `./uploads/${crypto.randomUUID()}.pdf`;
    editorAssets.set(path, { file });
    activeProject.attachments.push({ src: path, name: file.name });
  }, updateAttachmentList);
}

function validateDocument(file) {
  if (!/\.html?$/i.test(file.name)) throw new Error('请选择 HTML 文件。');
  if (!file.size || file.size > 8 * 1024 * 1024) throw new Error('请选择不超过 8 MB 的非空 HTML 文件。');
}

function selectDocument(event) {
  const input = event.target;
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  try {
    validateDocument(file);
    const path = `./uploads/${crypto.randomUUID()}.txt`;
    editorAssets.set(path, { file });
    activeProject.document = path;
    activeProject.documentName = file.name;
    query('#document-name').textContent = `已选择：${file.name}`;
    status(editorStatus, '');
  } catch (error) {
    status(editorStatus, errorMessage(error), 'error');
  }
}

function projectFromEditor(previous) {
  const fields = editor.elements;
  const title = fields.title.value.trim();
  const category = fields.category.value;
  if (!title) throw new Error('请输入项目名称。');
  const result = {
    id: activeProject.id,
    category,
    title,
    description: fields.description.value.trim(),
    body: fields.body.value.trim(),
    cover: activeProject.cover || '',
    coverAlt: fields.coverAlt.value.trim(),
    gallery: activeProject.gallery.map((photo) => ({ ...photo, alt: photo.alt || title })),
    attachments: activeProject.attachments,
    ...(fields.example.checked ? { example: true } : {}),
  };

  if (!result.cover && result.gallery.length) {
    result.cover = result.gallery[0].src;
    result.coverAlt ||= result.gallery[0].alt;
  }
  if (activeProject.uploadedAt) result.uploadedAt = activeProject.uploadedAt;
  else if (category === 'works' && result.cover && !previous?.cover && !previous?.gallery?.length) {
    result.uploadedAt = new Date().toISOString();
  }
  if (activeProject.repository) result.repository = activeProject.repository;
  const source = category === 'works' ? 'none' : fields.source.value;
  if (category === 'resources') {
    const url = externalURL(fields.url.value.trim());
    if (!url) throw new Error('请输入有效的 HTTPS 外部网址，网址中请勿包含登录信息。');
    result.url = url.href;
    result.resourceType = fields.resourceType.value;
  } else if (source === 'document') {
    if (!activeProject.document) throw new Error('请选择要上传的 HTML 文件。');
    result.viewer = 'document';
    result.document = activeProject.document;
    result.documentName = activeProject.documentName;
  } else if (source === 'builtin') {
    result.viewer = activeProject.viewer;
    if (activeProject.entry) result.entry = activeProject.entry;
  }
  return result;
}

function closeEditor() {
  if (!processing) dialog.close();
}

editor.addEventListener('submit', (event) => {
  event.preventDefault();
  if (processing) return;
  try {
    const index = draft.projects.findIndex(({ id }) => id === activeProject.id);
    const updated = projectFromEditor(draft.projects[index]);
    if (index < 0) draft.projects.unshift(updated);
    else draft.projects[index] = updated;
    for (const [path, asset] of editorAssets) pendingAssets.set(path, asset);
    editorAssets.clear();
    setDirty();
    if (selectedCategory !== 'all') selectedCategory = updated.category;
    renderProjectList();
    closeEditor();
  } catch (error) {
    status(editorStatus, errorMessage(error), 'error');
  }
});

editor.elements.category.addEventListener('change', changeEditorFields);
editor.elements.source.addEventListener('change', changeEditorFields);
editor.elements.cover.addEventListener('change', chooseImages);
editor.elements.gallery.addEventListener('change', chooseImages);
editor.elements.attachments.addEventListener('change', chooseAttachments);
editor.elements.document.addEventListener('change', selectDocument);
query('#remove-cover').addEventListener('click', () => {
  activeProject.cover = '';
  changeCoverPreview();
});
query('#editor-cancel').addEventListener('click', closeEditor);
query('#editor-close').addEventListener('click', closeEditor);
dialog.addEventListener('cancel', (event) => {
  if (processing) event.preventDefault();
});
dialog.addEventListener('close', () => {
  releaseAssets(editorAssets);
  activeProject = editorAssets = undefined;
});

async function waitForPublication(revision) {
  currentPublication?.abort();
  const watcher = new AbortController();
  currentPublication = watcher;
  for (let count = 0; count < 24; count++) {
    if (watcher.signal.aborted) return;
    try {
      const fresh = new URL(`./${contentFile}`, location.href);
      fresh.searchParams.set('check', `${revision}-${count}`);
      const response = await fetch(fresh, { cache: 'no-store', signal: watcher.signal });
      if (response.ok && readProjectSource(await response.text()).revision === revision) {
        status(publishStatus, '网站已发布。刷新首页即可查看。', 'success');
        return;
      }
    } catch {
      // The live copy may still be serving the previous release.
    }
    await new Promise((resolve) => setTimeout(resolve, 6500));
  }
  if (!watcher.signal.aborted) status(publishStatus, 'GitHub 已接收提交。Pages 仍在部署，可通过提交链接查看进度。');
}

query('#connect-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const tokenInput = query('#token');
  const token = tokenInput.value.trim();
  if (!token.startsWith('github_pat_')) {
    status(accountStatus, '请粘贴以 github_pat_ 开头的细粒度 GitHub 令牌。', 'error');
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  status(accountStatus, '正在连接仓库…');
  try {
    const repo = new PagesRepository(token);
    const base = await repo.open();
    connection = { repo, ...base };
    draft = structuredClone(base.data);
    draft.projects = draft.projects.map(classifyProject);
    displaySettings(draft.site);
    renderProjectList();
    query('#account-label').textContent = `已连接 ${base.login} / ${repositoryName}`;
    query('#connection').hidden = true;
    query('#workspace').hidden = false;
    status(publishStatus, '当前内容已同步。');
    tokenInput.value = '';
    settings.elements.name.focus();
  } catch (error) {
    status(accountStatus, errorMessage(error), 'error');
  } finally {
    button.disabled = false;
  }
});

logoutButton.addEventListener('click', () => {
  if (dirty && !confirm('退出连接会丢弃页面里尚未发布的更改。仍要退出吗？')) return;
  currentPublication?.abort();
  releaseAssets(pendingAssets);
  selectedCategory = 'all';
  connection = draft = undefined;
  dirty = false;
  saveButton.disabled = true;
  commitLink.hidden = true;
  query('#workspace').hidden = true;
  query('#connection').hidden = false;
  status(accountStatus, '');
  status(importStatus, '');
  query('#token').focus();
});

function syncWorkspace() {
  const locked = saving || importing;
  saveButton.disabled = locked || !dirty;
  addButton.disabled = importButton.disabled = logoutButton.disabled = locked;
  settings.querySelector('fieldset').disabled = locked;
  renderProjectList();
}

importButton.addEventListener('click', () => designFiles.click());
designFiles.addEventListener('change', async () => {
  const files = [...designFiles.files];
  designFiles.value = '';
  if (!files.length || !connection || saving || importing) return;
  importing = true;
  syncWorkspace();
  const cards = [];
  const errors = [];
  const uploadedAt = new Date().toISOString();
  try {
    for (const [index, file] of files.entries()) {
      status(importStatus, `正在处理第 ${index + 1} / ${files.length} 张图片…`);
      try {
        const { path, asset } = await prepareImage(file);
        const name = file.name.replace(/\.[^.]*$/, '').trim();
        const title = name.slice(0, 54).trim() || '未命名设计';
        cards.push({
          id: crypto.randomUUID(), category: 'works', title, uploadedAt,
          cover: path, coverAlt: title, gallery: [{ src: path, alt: title }],
        });
        pendingAssets.set(path, asset);
      } catch (error) {
        errors.push(errorMessage(error));
      }
    }
    if (cards.length) {
      draft.projects = [...cards, ...draft.projects];
      selectedCategory = 'works';
      setDirty();
    }
    const result = cards.length
      ? `已生成 ${cards.length} 张待发布的设计卡片。可逐张编辑，也可以直接保存并发布。`
      : '没有生成设计卡片。';
    status(importStatus, [result, ...errors].join(' '), errors.length ? 'error' : 'success');
  } finally {
    importing = false;
    syncWorkspace();
    importButton.focus({ preventScroll: true });
  }
});

addButton.addEventListener('click', () => openEditor());
saveButton.addEventListener('click', async () => {
  if (!connection || saving || importing || !dirty) return;
  const site = readSettings();
  if (!site) return;
  saving = true;
  syncWorkspace();
  status(publishStatus, '正在检查仓库版本…');
  const data = { ...draft, revision: crypto.randomUUID(), site };
  try {
    const saved = await connection.repo.publish(connection.sha, data, stagedFiles(data.projects), (message) => status(publishStatus, message));
    connection.sha = saved.sha;
    draft = data;
    dirty = false;
    releaseAssets(pendingAssets);
    commitLink.href = `https://github.com/${repositoryOwner}/${repositoryName}/commit/${saved.commit}`;
    commitLink.hidden = false;
    status(publishStatus, '已提交到 GitHub，正在等待 Pages 发布…');
    void waitForPublication(data.revision);
  } catch (error) {
    status(publishStatus, errorMessage(error), 'error');
  } finally {
    saving = false;
    syncWorkspace();
  }
});

window.addEventListener('beforeunload', (event) => {
  if (dirty || saving || importing) event.preventDefault();
});
