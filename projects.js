const siteContent = {
  "schema": 1,
  "revision": "6c2a4b1a-e85a-4e72-b35e-bfde1526177b",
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
      "cover": "./local-tools/studio/meeting.webp",
      "coverAlt": "高低错落的紫水晶声波",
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
      "cover": "./local-tools/studio/palette.webp",
      "coverAlt": "扇形展开的透明树脂色卡",
      "viewer": "palette",
      "example": true
    },
    {
      "id": "sliding-puzzle",
      "category": "games",
      "title": "数字滑块",
      "description": "移动空格旁的数字，把十五块拼图按顺序排好。",
      "cover": "./local-tools/studio/slide.webp",
      "coverAlt": "绿色底座上的荧光玻璃滑块",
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
      "entry": "./local-tools/excalidraw/index.html",
      "cover": "./local-tools/studio/excalidraw.webp",
      "coverAlt": "弯成一笔涂鸦的黄色铅笔"
    },
    {
      "id": "github-squoosh",
      "category": "apps",
      "title": "Squoosh 图片压缩",
      "description": "并排对比原图和压缩效果，把作品图转换为更轻的 WebP、AVIF 或 JPEG。",
      "body": "适合把作品原图处理成网站用图。导入图片后，调整输出格式和质量，左右对比画质再下载。\n\n开源项目 GoogleChromeLabs / Squoosh · Apache-2.0 许可证。",
      "repository": "https://github.com/GoogleChromeLabs/squoosh",
      "viewer": "hosted",
      "entry": "./local-tools/squoosh/index.html",
      "cover": "./local-tools/studio/squoosh.webp",
      "coverAlt": "金属圆盘之间的玫红树脂"
    },
    {
      "id": "github-svgomg",
      "category": "apps",
      "title": "SVGOMG 矢量图优化",
      "description": "精简 SVG 标志和图标，预览优化结果，再下载体积更小的文件。",
      "body": "可打开 SVG 文件或粘贴源码，按需调整优化选项。处理带细节的标志时，可以切换显示原图，检查外观。\n\n开源项目 Jake Archibald / SVGOMG · MIT 许可证。",
      "repository": "https://github.com/jakearchibald/svgomg",
      "viewer": "hosted",
      "entry": "./local-tools/svgomg/index.html",
      "cover": "./local-tools/studio/svgomg.webp",
      "coverAlt": "银色节点之间的冰蓝曲线"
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
      "repository": "https://github.com/gabrielecirulli/2048",
      "cover": "./local-tools/studio/merge.webp",
      "coverAlt": "两颗正在融合的琥珀方块"
    },
    {
      "id": "github-sandspiel",
      "category": "games",
      "title": "Sandspiel 落沙实验室",
      "description": "在画布上放入沙、水、火和植物，观察不同材料碰到一起会发生什么。",
      "body": "选一种材料，在画布上拖动即可开始。可以试试用石头搭一个容器，再加入水或植物。\n\n开源项目 Max Bittker / Sandspiel · MIT 许可证。\n\n站内可直接模拟材料。作品社区见外部资源中的作者版。",
      "repository": "https://github.com/MaxBittker/sandspiel",
      "viewer": "hosted",
      "entry": "./local-tools/sandspiel/index.html",
      "cover": "./local-tools/studio/sand.webp",
      "coverAlt": "螺旋玻璃沙漏中的金色细沙"
    },
    {
      "id": "github-a-dark-room",
      "category": "games",
      "title": "A Dark Room 小黑屋",
      "description": "从点燃一堆火开始，收集资源、探索地图，慢慢拼出这个世界的故事。",
      "body": "站内版使用作者提供的简体中文翻译。它是一款逐步展开的文字冒险，第一次玩可以从火堆和房间里的按钮开始。\n\n开源项目 Doublespeak Games / A Dark Room · MPL-2.0 许可证。",
      "repository": "https://github.com/doublespeakgames/adarkroom",
      "viewer": "hosted",
      "entry": "./local-tools/a-dark-room/index.html?lang=zh_cn",
      "cover": "./local-tools/studio/dark.webp",
      "coverAlt": "黑色立方体里透出一线火光"
    },
    {
      "id": "resource-github-excalidraw",
      "category": "resources",
      "resourceType": "apps",
      "title": "Excalidraw 手绘白板 · 作者版",
      "description": "随手画流程图、构图草稿和创意笔记，也能导出 PNG 或 SVG。",
      "url": "https://excalidraw.com/",
      "repository": "https://github.com/excalidraw/excalidraw",
      "cover": "./local-tools/studio/excalidraw.webp",
      "coverAlt": "弯成一笔涂鸦的黄色铅笔"
    },
    {
      "id": "resource-github-squoosh",
      "category": "resources",
      "resourceType": "apps",
      "title": "Squoosh 图片压缩 · 作者版",
      "description": "并排对比原图和压缩效果，把作品图转换为更轻的 WebP、AVIF 或 JPEG。",
      "url": "https://squoosh.app/",
      "repository": "https://github.com/GoogleChromeLabs/squoosh",
      "cover": "./local-tools/studio/squoosh.webp",
      "coverAlt": "金属圆盘之间的玫红树脂"
    },
    {
      "id": "resource-github-svgomg",
      "category": "resources",
      "resourceType": "apps",
      "title": "SVGOMG 矢量图优化 · 作者版",
      "description": "精简 SVG 标志和图标，预览优化结果，再下载体积更小的文件。",
      "url": "https://jakearchibald.github.io/svgomg/",
      "repository": "https://github.com/jakearchibald/svgomg",
      "cover": "./local-tools/studio/svgomg.webp",
      "coverAlt": "银色节点之间的冰蓝曲线"
    },
    {
      "id": "resource-github-sandspiel",
      "category": "resources",
      "resourceType": "games",
      "title": "Sandspiel 落沙实验室 · 作者版",
      "description": "在画布上放入沙、水、火和植物，观察不同材料碰到一起会发生什么。",
      "url": "https://sandspiel.club/",
      "repository": "https://github.com/MaxBittker/sandspiel",
      "cover": "./local-tools/studio/sand.webp",
      "coverAlt": "螺旋玻璃沙漏中的金色细沙"
    },
    {
      "id": "resource-github-a-dark-room",
      "category": "resources",
      "resourceType": "games",
      "title": "A Dark Room 小黑屋 · 作者版",
      "description": "从点燃一堆火开始，收集资源、探索地图，慢慢拼出这个世界的故事。",
      "url": "https://adarkroom.doublespeakgames.com/?lang=zh_cn",
      "repository": "https://github.com/doublespeakgames/adarkroom",
      "cover": "./local-tools/studio/dark.webp",
      "coverAlt": "黑色立方体里透出一线火光"
    },
    {
      "id": "studio-extract",
      "category": "apps",
      "title": "图片取色",
      "description": "从照片中提取 3、5 或 8 种主色，点击色卡复制 HEX 色值。",
      "body": "选择本机图片，或用示例看看不同数量的颜色怎样改变一组配色。\n\n基于 Color Thief 2.6.0 开发，组件采用 MIT 许可。",
      "repository": "https://github.com/lokesh/color-thief",
      "viewer": "hosted",
      "entry": "./local-tools/extract/index.html",
      "cover": "./local-tools/studio/extract.webp",
      "coverAlt": "折射彩虹的蓝色三棱镜"
    },
    {
      "id": "studio-qr",
      "category": "apps",
      "title": "二维码工坊",
      "description": "将网址或中文文本做成二维码，下载高清 PNG。",
      "body": "输入内容即可预览。需要印刷时，可切换高容错模式，导出后请保留四周的白边。\n\n基于 QR Code Generator 1.4.4 开发，组件采用 MIT 许可。",
      "repository": "https://github.com/kazuhikoarase/qrcode-generator",
      "viewer": "hosted",
      "entry": "./local-tools/qr/index.html",
      "cover": "./local-tools/studio/qr.webp",
      "coverAlt": "悬浮的黑白像素方块"
    },
    {
      "id": "studio-pdf",
      "category": "apps",
      "title": "PDF 合并台",
      "description": "调整多个 PDF 的顺序，在浏览器里合成一个文件。",
      "body": "可以分批添加文件，调整排列后合并下载。适用于未加密的 PDF，文件在本机处理。\n\n基于 pdf-lib 1.17.1 开发，组件采用 MIT 许可。",
      "repository": "https://github.com/Hopding/pdf-lib",
      "viewer": "hosted",
      "entry": "./local-tools/pdf/index.html",
      "cover": "./local-tools/studio/pdf.webp",
      "coverAlt": "半透明的红色玻璃书页"
    },
    {
      "id": "studio-tower",
      "category": "games",
      "title": "重力叠塔",
      "description": "等积木移到合适的位置，点击投放，挑战稳稳叠起十层。",
      "body": "点击画面或按空格键投放。落点离中心越远，下一块积木就越难站稳。\n\n基于 Matter.js 0.20.0 开发，组件采用 MIT 许可。",
      "repository": "https://github.com/liabru/matter-js",
      "viewer": "hosted",
      "entry": "./local-tools/tower/index.html",
      "cover": "./local-tools/studio/tower.webp",
      "coverAlt": "保持微妙平衡的彩色几何积木"
    },
    {
      "id": "studio-chess",
      "category": "games",
      "title": "国际象棋",
      "description": "与电脑下一局，或和身边的朋友轮流走棋。",
      "body": "点击棋子查看可走的位置，再点击目标格。人机模式下你执白先行，切换模式将开始新对局。\n\n基于 chess.js 0.10.3 开发，组件采用 BSD-2-Clause 许可。",
      "repository": "https://github.com/jhlywa/chess.js",
      "viewer": "hosted",
      "entry": "./local-tools/chess/index.html",
      "cover": "./local-tools/studio/chess.webp",
      "coverAlt": "烟紫色玻璃马棋子"
    },
    {
      "id": "studio-sudoku",
      "category": "games",
      "title": "九宫数独",
      "description": "从简单到困难，挑战每行、每列和每个宫内数字都不重复。",
      "body": "选中空格，再点击数字或按键盘上的 1 至 9。遇到困难可以用提示填入一格。\n\n基于 Sudoku.js 开发，组件采用 MIT 许可。",
      "repository": "https://github.com/robatron/sudoku.js",
      "viewer": "hosted",
      "entry": "./local-tools/sudoku/index.html",
      "cover": "./local-tools/studio/sudoku.webp",
      "coverAlt": "白色方格里的蓝白瓷球"
    },
    {
      "id": "cma-111654",
      "category": "works",
      "title": "富士山的两种天气",
      "description": "馆藏选辑 · 葛饰北斋",
      "body": "两张版画把山峰放在相近的位置。先看晴天里一层层展开的云，再看山脚那道折线如何把雷雨带进画面。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1930.189\n\nhttps://clevelandart.org/art/1940.1002",
      "cover": "./local-tools/studio/111654.jpg",
      "coverAlt": "葛饰北斋《凯风快晴》",
      "gallery": [
        {
          "src": "./local-tools/studio/111654.jpg",
          "alt": "葛饰北斋《凯风快晴》",
          "caption": "凯风快晴"
        },
        {
          "src": "./local-tools/studio/118800.jpg",
          "alt": "葛饰北斋《山下白雨》",
          "caption": "山下白雨"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-144595",
      "category": "works",
      "title": "花卉装饰图谱",
      "description": "馆藏选辑 · 阿尔丰斯·穆夏",
      "body": "从写生到装饰图案，花茎的弧线被拉长，花瓣与叶片在不同宽度的边框里重复、转向。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1969.236\n\nhttps://clevelandart.org/art/1969.238",
      "cover": "./local-tools/studio/144595.jpg",
      "coverAlt": "阿尔丰斯·穆夏《东方罂粟》",
      "gallery": [
        {
          "src": "./local-tools/studio/144595.jpg",
          "alt": "阿尔丰斯·穆夏《东方罂粟》",
          "caption": "东方罂粟"
        },
        {
          "src": "./local-tools/studio/144597.jpg",
          "alt": "阿尔丰斯·穆夏《香豌豆》",
          "caption": "香豌豆"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-149466",
      "category": "works",
      "title": "玻璃里的花与雾",
      "description": "馆藏选辑 · 埃米尔·加莱",
      "body": "一只瓶身以粉绿交织的色层表现朦胧的纵深，另一只让花叶顺着器型绕到背面。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1979.10\n\nhttps://clevelandart.org/art/1983.225",
      "cover": "./local-tools/studio/149466.jpg",
      "coverAlt": "埃米尔·加莱《粉绿套色雕刻玻璃瓶》",
      "gallery": [
        {
          "src": "./local-tools/studio/149466.jpg",
          "alt": "埃米尔·加莱《粉绿套色雕刻玻璃瓶》",
          "caption": "粉绿套色雕刻玻璃瓶"
        },
        {
          "src": "./local-tools/studio/151387.jpg",
          "alt": "埃米尔·加莱《珐琅彩玻璃瓶》",
          "caption": "珐琅彩玻璃瓶"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-103244",
      "category": "works",
      "title": "两场骤雨",
      "description": "馆藏选辑 · 歌川广重",
      "body": "桥面和山坡把两幅画切成斜面。细长的雨线穿过画面，赶路人的姿态让风有了方向。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1921.318\n\nhttps://clevelandart.org/art/1948.306",
      "cover": "./local-tools/studio/103244.jpg",
      "coverAlt": "歌川广重《大桥安宅骤雨》",
      "gallery": [
        {
          "src": "./local-tools/studio/103244.jpg",
          "alt": "歌川广重《大桥安宅骤雨》",
          "caption": "大桥安宅骤雨"
        },
        {
          "src": "./local-tools/studio/126086.jpg",
          "alt": "歌川广重《庄野白雨》",
          "caption": "庄野白雨"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-117129",
      "category": "works",
      "title": "藏在枝叶里的纹样",
      "description": "馆藏选辑 · 威廉·莫里斯",
      "body": "从一只鸟、一朵花开始，沿着枝蔓寻找下一个重复单元。两种织物分别用深色和浅色底衬出图案。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1937.696\n\nhttps://clevelandart.org/art/1937.697",
      "cover": "./local-tools/studio/117129.jpg",
      "coverAlt": "威廉·莫里斯《草莓小偷》",
      "gallery": [
        {
          "src": "./local-tools/studio/117129.jpg",
          "alt": "威廉·莫里斯《草莓小偷》",
          "caption": "草莓小偷"
        },
        {
          "src": "./local-tools/studio/117130.jpg",
          "alt": "威廉·莫里斯《忍冬》",
          "caption": "忍冬"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-172939",
      "category": "works",
      "title": "阅读灯的两种轮廓",
      "description": "馆藏选辑 · 蒂芙尼玻璃与装饰公司",
      "body": "一盏灯把玻璃嵌在支架之间，另一盏借用鹦鹉螺的曲线。对照灯罩和底座，看看重量是怎样被托住的。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/2018.287\n\nhttps://clevelandart.org/art/1997.298",
      "cover": "./local-tools/studio/172939.jpg",
      "coverAlt": "蒂芙尼玻璃与装饰公司《龟背阅读灯》",
      "gallery": [
        {
          "src": "./local-tools/studio/172939.jpg",
          "alt": "蒂芙尼玻璃与装饰公司《龟背阅读灯》",
          "caption": "龟背阅读灯"
        },
        {
          "src": "./local-tools/studio/160037.jpg",
          "alt": "蒂芙尼玻璃与装饰公司《鹦鹉螺阅读灯》",
          "caption": "鹦鹉螺阅读灯"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    },
    {
      "id": "cma-129201",
      "category": "works",
      "title": "舞台人物的两种画法",
      "description": "馆藏选辑 · 亨利·德·图卢兹-洛特雷克",
      "body": "同是 1895 年的舞台人物，石版画用大片留白勾出舞者的姿态，油画则把人影留在一层层笔触里。\n\n图源与馆藏记录 · 克利夫兰艺术博物馆（CC0）\n\nhttps://clevelandart.org/art/1952.10\n\nhttps://clevelandart.org/art/1958.54",
      "cover": "./local-tools/studio/129201.jpg",
      "coverAlt": "亨利·德·图卢兹-洛特雷克《梅·米尔顿》",
      "gallery": [
        {
          "src": "./local-tools/studio/129201.jpg",
          "alt": "亨利·德·图卢兹-洛特雷克《梅·米尔顿》",
          "caption": "梅·米尔顿"
        },
        {
          "src": "./local-tools/studio/135515.jpg",
          "alt": "亨利·德·图卢兹-洛特雷克《梅·贝尔福》",
          "caption": "梅·贝尔福"
        }
      ],
      "uploadedAt": "2026-12-14T07:25:37.596Z"
    }
  ]
};
