'use strict';

const resourceTypes = Object.freeze({ apps: '应用', games: '游戏', videos: '视频' });

function projectCategoryLabels(site) {
  return { ...site.categoryLabels, resources: site.categoryLabels.resources || '外部资源' };
}

function classifyProject(project) {
  if ((project.category === 'apps' || project.category === 'games') && project.url && !project.viewer) {
    return { ...project, category: 'resources', resourceType: project.category };
  }
  return project;
}

function externalURL(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url;
  } catch {
    // Unpublished or malformed URLs do not have a launch link.
  }
  return null;
}
