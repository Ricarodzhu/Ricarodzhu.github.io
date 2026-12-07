const repositoryOwner = 'Ricarodzhu';
const repositoryName = 'Ricarodzhu.github.io';
const repositoryPath = `/repos/${repositoryOwner}/${repositoryName}`;
const branch = 'main';
const contentFile = 'projects.js';

function readProjectSource(source) {
  const match = /^const siteContent = ([\s\S]+);\s*$/.exec(source);
  if (!match) throw new Error('仓库中的项目资料格式有变化，请检查 projects.js。');
  const data = JSON.parse(match[1]);
  if (data.schema !== 1 || !data.site?.categoryLabels || !Array.isArray(data.projects) || !Array.isArray(data.heroImages)) {
    throw new Error('仓库中的项目资料版本无法读取。');
  }
  return data;
}

function formatProjectSource(data) {
  return `const siteContent = ${JSON.stringify(data, null, 2)};\n`;
}

function base64Encode(bytes) {
  let binary = '';
  const chunkSize = 16384;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function decodeContent(content) {
  return new TextDecoder().decode(Uint8Array.from(atob(content), (character) => character.charCodeAt(0)));
}

class PagesRepository {
  #token;

  constructor(token) {
    this.#token = token;
  }

  async #request(path, method = 'GET', body) {
    const response = await fetch(`https://api.github.com${path}`, {
      method,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(45000),
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${this.#token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      const messages = {
        401: 'GitHub 令牌无效或已过期，请重新连接。',
        403: 'GitHub 拒绝写入。请确认令牌选中了此仓库，并授予 Contents 读写权限。',
        404: 'GitHub 找不到此仓库或文件，请核对令牌绑定的仓库。',
        409: '发布分支刚刚更新。请保留当前草稿并重试。',
        422: 'GitHub 未接受这次提交。如果分支刚刚更新，请重试。',
        429: 'GitHub 请求过于频繁，请稍后重试。',
      };
      throw new Error(messages[response.status] || `GitHub 请求失败（${response.status}），请重试。`);
    }
    return response.json();
  }

  async #head() {
    const data = await this.#request(`${repositoryPath}/git/ref/heads/${branch}`);
    return data.object.sha;
  }

  async #content(head) {
    return this.#request(`${repositoryPath}/contents/${contentFile}?ref=${head}`);
  }

  async open() {
    const user = await this.#request('/user');
    if (user.login.toLowerCase() !== repositoryOwner.toLowerCase()) {
      throw new Error(`请使用仓库所有者 ${repositoryOwner} 的令牌。`);
    }
    const head = await this.#head();
    const source = await this.#content(head);
    return { login: user.login, sha: source.sha, data: readProjectSource(decodeContent(source.content)) };
  }

  async publish(baseSha, data, files, progress) {
    const head = await this.#head();
    const current = await this.#content(head);
    if (current.sha !== baseSha) {
      throw new Error('有其他操作已经修改了网站内容。当前草稿还在，请先备份未发布的内容，再重新连接获取最新版本。');
    }
    const commit = await this.#request(`${repositoryPath}/git/commits/${head}`);
    const assets = [];
    for (const [path, file] of files) {
      progress(`正在上传文件 ${assets.length + 1} / ${files.length}…`);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = await this.#request(`${repositoryPath}/git/blobs`, 'POST', {
        content: base64Encode(bytes),
        encoding: 'base64',
      });
      assets.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
    }
    progress('正在提交网站内容…');
    const source = formatProjectSource(data);
    const contentBlob = await this.#request(`${repositoryPath}/git/blobs`, 'POST', {
      content: source,
      encoding: 'utf-8',
    });
    const tree = await this.#request(`${repositoryPath}/git/trees`, 'POST', {
      base_tree: commit.tree.sha,
      tree: [{ path: contentFile, mode: '100644', type: 'blob', sha: contentBlob.sha }, ...assets],
    });
    const next = await this.#request(`${repositoryPath}/git/commits`, 'POST', {
      message: '由网站管理更新内容',
      tree: tree.sha,
      parents: [head],
    });
    try {
      await this.#request(`${repositoryPath}/git/refs/heads/${branch}`, 'PATCH', { sha: next.sha, force: false });
    } catch (error) {
      // A timeout may happen after GitHub accepted the update.
      const applied = await this.#head().then((currentHead) => this.#content(currentHead)).catch(() => null);
      if (applied?.sha !== contentBlob.sha) throw error;
    }
    return { sha: contentBlob.sha, commit: next.sha };
  }
}
