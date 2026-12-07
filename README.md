# 造物场

中文个人网站，收录设计作品、浏览器小应用和小游戏。直接用浏览器打开 `index.html` 即可预览。

## 新增项目

编辑 `projects.js` 中的 `projects` 数组。类别 `works`、`apps`、`games` 分别对应作品、应用和游戏。每个项目使用唯一的英文 `id`，填写标题、介绍、封面、封面替代文字和入口。下面是一项本地 HTML 应用的例子。

```js
{
  id: 'my-app',
  category: 'apps',
  title: '我的应用',
  description: '用一句话介绍这个应用。',
  cover: './my-app-cover.webp',
  coverAlt: '应用界面预览',
  url: './my-app/index.html',
}
```

将应用或游戏的完整静态文件夹一起放进仓库。若项目已经独立上线，也可把 `url` 写成完整的 HTTPS 网址。依赖服务器、数据库或私密 API 密钥的项目应独立部署，再从这里链接到它。生成的演示图片可直接用你自己的封面替换。首页图片流使用同一文件中的 `heroImages` 列表。

## 更新已发布的网站

将网站文件提交至 GitHub Pages 的发布分支，保留文件名及相对目录结构。已有发布工作流的仓库会在推送后自动重新部署。新仓库可在 Settings → Pages 选择从分支部署，然后选用 `main` 与 `/ (root)`。
