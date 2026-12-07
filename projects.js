const siteContent = {
  "schema": 1,
  "revision": "241b3689-fb25-475e-ac75-ab30906e4847",
  "site": {
    "name": "造物场",
    "heroTitle": "把想法，做成东西。",
    "heroDescription": "设计、小应用和小游戏，都在这里。",
    "projectsTitle": "项目索引",
    "aboutTitle": "关于造物场",
    "aboutDescription": "这里收录设计作品、顺手做的小工具，以及可以直接玩的小游戏。",
    "categoryLabels": {
      "works": "设计",
      "apps": "应用",
      "games": "游戏"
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
      "id": "object-study",
      "category": "works",
      "title": "物件档案",
      "description": "一组关于形态、材质与光线的虚拟物件练习。",
      "cover": "./object.webp",
      "coverAlt": "橙色背景前的黄色方头概念摆件",
      "viewer": "gallery",
      "gallery": [
        {
          "src": "./object.webp",
          "alt": "橙色背景前的黄色方头概念摆件",
          "caption": "软胶摆件概念"
        },
        {
          "src": "./resin.webp",
          "alt": "紫红色半透明树脂雕塑",
          "caption": "半透明树脂"
        },
        {
          "src": "./metal.webp",
          "alt": "银灰色的层叠金属曲面",
          "caption": "层叠金属曲面"
        },
        {
          "src": "./glass.webp",
          "alt": "深蓝背景下的玻璃圆环",
          "caption": "玻璃与折射"
        }
      ],
      "example": true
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
    }
  ]
};
