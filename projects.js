const siteContent = {
  "schema": 1,
  "revision": "a431c2b9-0f2a-4ecc-ad64-1a425c690fa5",
  "site": {
    "name": "的造物场",
    "heroTitle": "把想法，做成东西。",
    "heroDescription": "设计、应用和游戏，都在这里。",
    "projectsTitle": "项目索引",
    "aboutTitle": "关于造物场",
    "aboutDescription": "这里收录设计作品、顺手做的小工具，以及可以直接玩的小游戏。",
    "categoryLabels": {
      "works": "设计",
      "apps": "应用",
      "games": "游戏",
      "resources": "外部资源"
    }
  },
  "heroImages": [
    "./metal.webp",
    "./resin.webp",
    "./tiles.webp",
    "./swatches.webp",
    "./object.webp",
    "./glass.webp"
  ],
  "projects": [
    {
      "id": "38fec734-3608-4a56-a9df-9ef9b460fdb5",
      "category": "apps",
      "title": "会议总结器",
      "description": "",
      "body": "觉得会议又长又烦不如试试这个会议总结器，帮你去除所有的废话，总结所有的核心要求",
      "cover": "./uploads/e2cfd08b-8119-4695-a435-65602926e794.webp",
      "coverAlt": "",
      "gallery": [],
      "attachments": [],
      "viewer": "document",
      "document": "./uploads/350af9de-73fd-4d8e-b195-d2b9f9c1ccc6.txt",
      "documentName": "code_artifact.html"
    },
    {
      "id": "work-87a745c9-962d-4f00-ad08-062fd60a38db",
      "category": "works",
      "title": "萌宠打工人系列",
      "description": "一组有关打工猫猫狗狗上班的故事",
      "body": "一组可爱的打工猫猫狗狗潮玩系列，每一只都体现出不同打工人的状态",
      "cover": "./uploads/87a745c9-962d-4f00-ad08-062fd60a38db.webp",
      "coverAlt": "",
      "gallery": [
        {
          "src": "./uploads/87a745c9-962d-4f00-ad08-062fd60a38db.webp",
          "alt": "萌宠角色合照"
        },
        {
          "src": "./uploads/0baf9472-b170-4a2e-8e15-566ba08a8278.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        },
        {
          "src": "./uploads/c880659a-f6b4-4fc6-9723-3970ed160323.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        },
        {
          "src": "./uploads/e0944ecc-7a84-4877-b4f7-6e6fbb9f899c.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        },
        {
          "src": "./uploads/1424765e-7d90-454a-a47e-85c486fea6bd.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        },
        {
          "src": "./uploads/342d2fa6-8c64-4a56-9f0d-6b9a26d04134.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        },
        {
          "src": "./uploads/3e4908a5-d0cf-454f-a5e6-0f0d512fef06.webp",
          "alt": "萌宠打工人系列",
          "caption": ""
        }
      ],
      "attachments": [],
      "uploadedAt": "2026-12-08T02:14:58.000Z"
    },
    {
      "id": "palette",
      "category": "apps",
      "title": "配色工作台",
      "description": "选一个颜色，生成五个明暗色阶，一键复制色值。",
      "cover": "./swatches.webp",
      "coverAlt": "蓝色背景上由浅至深排列的色卡",
      "viewer": "palette",
      "example": true
    },
    {
      "id": "sliding-puzzle",
      "category": "games",
      "title": "数字滑块",
      "description": "移动空格旁的数字，把十五块拼图按顺序排好。",
      "cover": "./tiles.webp",
      "coverAlt": "深绿色棋盘上的黄绿色滑块",
      "viewer": "puzzle",
      "example": true
    },
    {
      "id": "github-excalidraw",
      "category": "apps",
      "title": "Excalidraw 手绘白板",
      "description": "随手画流程图、构图草稿和创意笔记，也能导出 PNG 或 SVG。",
      "body": "适合画产品流程、分镜和灵感草图。选中图形、箭头或自由画笔，直接在画布上开始。\n\n开源项目 Excalidraw · MIT 许可证。\n\n此版本用于在浏览器中绘图和导出文件。",
      "repository": "https://github.com/excalidraw/excalidraw",
      "viewer": "hosted",
      "entry": "./local-tools/excalidraw/index.html"
    },
    {
      "id": "github-squoosh",
      "category": "apps",
      "title": "Squoosh 图片压缩",
      "description": "并排对比原图和压缩效果，把作品图转换为更轻的 WebP、AVIF 或 JPEG。",
      "body": "适合把作品原图处理成网站用图。导入图片后，调整输出格式和质量，左右对比画质再下载。\n\n开源项目 GoogleChromeLabs / Squoosh · Apache-2.0 许可证。",
      "repository": "https://github.com/GoogleChromeLabs/squoosh",
      "viewer": "hosted",
      "entry": "./local-tools/squoosh/index.html"
    },
    {
      "id": "github-svgomg",
      "category": "apps",
      "title": "SVGOMG 矢量图优化",
      "description": "精简 SVG 标志和图标，预览优化结果，再下载体积更小的文件。",
      "body": "可打开 SVG 文件或粘贴源码，按需调整优化选项。处理带细节的标志时，可以切换显示原图，检查外观。\n\n开源项目 Jake Archibald / SVGOMG · MIT 许可证。",
      "repository": "https://github.com/jakearchibald/svgomg",
      "viewer": "hosted",
      "entry": "./local-tools/svgomg/index.html"
    },
    {
      "id": "github-2048",
      "category": "games",
      "title": "2048 数字合并",
      "description": "移动方格，让相同数字相碰并合并，试着拼出 2048。",
      "body": "电脑先点击棋盘，再按方向键移动。手机直接在棋盘上滑动。当前一局的进度会在离开页面后清空。\n\n原作 Gabriele Cirulli · MIT 许可证。站内版使用原项目代码，界面文字已翻译。",
      "viewer": "document",
      "document": "./open-source-2048.txt",
      "documentName": "2048.html",
      "repository": "https://github.com/gabrielecirulli/2048"
    },
    {
      "id": "github-sandspiel",
      "category": "games",
      "title": "Sandspiel 落沙实验室",
      "description": "在画布上放入沙、水、火和植物，观察不同材料碰到一起会发生什么。",
      "body": "选一种材料，在画布上拖动即可开始。可以试试用石头搭一个容器，再加入水或植物。\n\n开源项目 Max Bittker / Sandspiel · MIT 许可证。\n\n站内可直接模拟材料。作品社区见外部资源中的作者版。",
      "repository": "https://github.com/MaxBittker/sandspiel",
      "viewer": "hosted",
      "entry": "./local-tools/sandspiel/index.html"
    },
    {
      "id": "github-a-dark-room",
      "category": "games",
      "title": "A Dark Room 小黑屋",
      "description": "从点燃一堆火开始，收集资源、探索地图，慢慢拼出这个世界的故事。",
      "body": "站内版使用作者提供的简体中文翻译。它是一款逐步展开的文字冒险，第一次玩可以从火堆和房间里的按钮开始。\n\n开源项目 Doublespeak Games / A Dark Room · MPL-2.0 许可证。",
      "repository": "https://github.com/doublespeakgames/adarkroom",
      "viewer": "hosted",
      "entry": "./local-tools/a-dark-room/index.html?lang=zh_cn"
    },
    {
      "id": "resource-github-excalidraw",
      "category": "resources",
      "resourceType": "apps",
      "title": "Excalidraw 手绘白板 · 作者版",
      "description": "随手画流程图、构图草稿和创意笔记，也能导出 PNG 或 SVG。",
      "url": "https://excalidraw.com/",
      "repository": "https://github.com/excalidraw/excalidraw"
    },
    {
      "id": "resource-github-squoosh",
      "category": "resources",
      "resourceType": "apps",
      "title": "Squoosh 图片压缩 · 作者版",
      "description": "并排对比原图和压缩效果，把作品图转换为更轻的 WebP、AVIF 或 JPEG。",
      "url": "https://squoosh.app/",
      "repository": "https://github.com/GoogleChromeLabs/squoosh"
    },
    {
      "id": "resource-github-svgomg",
      "category": "resources",
      "resourceType": "apps",
      "title": "SVGOMG 矢量图优化 · 作者版",
      "description": "精简 SVG 标志和图标，预览优化结果，再下载体积更小的文件。",
      "url": "https://jakearchibald.github.io/svgomg/",
      "repository": "https://github.com/jakearchibald/svgomg"
    },
    {
      "id": "resource-github-sandspiel",
      "category": "resources",
      "resourceType": "games",
      "title": "Sandspiel 落沙实验室 · 作者版",
      "description": "在画布上放入沙、水、火和植物，观察不同材料碰到一起会发生什么。",
      "url": "https://sandspiel.club/",
      "repository": "https://github.com/MaxBittker/sandspiel"
    },
    {
      "id": "resource-github-a-dark-room",
      "category": "resources",
      "resourceType": "games",
      "title": "A Dark Room 小黑屋 · 作者版",
      "description": "从点燃一堆火开始，收集资源、探索地图，慢慢拼出这个世界的故事。",
      "url": "https://adarkroom.doublespeakgames.com/?lang=zh_cn",
      "repository": "https://github.com/doublespeakgames/adarkroom"
    }
  ]
};
