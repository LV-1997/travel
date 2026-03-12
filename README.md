# 🌍 全球旅游景点推荐网站

一个精美的全球旅游景点推荐网站，涵盖世界五大洲的热门旅行目的地！

## 🌟 功能特点

- **25 个全球热门景点** - 覆盖亚洲、欧洲、美洲、非洲、大洋洲
- **智能筛选** - 按大洲、类型（自然风光/历史文化/城市景观/海滨度假/冒险探索）筛选
- **搜索功能** - 快速查找目的地
- **随机推荐** - 不知道去哪？让系统帮你决定！
- **详细信息** - 每个景点都有最佳时间、预算、亮点和旅行贴士
- **响应式设计** - 完美适配手机、平板和电脑
- **精美 UI** - 渐变背景、卡片动画、模态框详情

## 🌏 覆盖地区

### 亚洲 🌏
富士山、泰姬陵、巴厘岛、吴哥窟、马尔代夫、长城、下龙湾、迪拜

### 欧洲 🌍
埃菲尔铁塔、圣托里尼、罗马斗兽场、瑞士阿尔卑斯、圣家堂、冰岛极光、威尼斯

### 美洲 🌎
大峡谷、马丘比丘、里约热内卢、尼亚加拉大瀑布

### 非洲 🌍
金字塔、塞伦盖蒂国家公园、开普敦

### 大洋洲 🌏
大堡礁、悉尼歌剧院、皇后镇

## 🚀 在线访问

本网站托管于 GitHub Pages：

```
https://LV-1997.github.io/travel
```

## 📁 项目结构

```
global-travel/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互逻辑和 25 个景点数据
└── README.md       # 说明文档
```

## 🛠️ 本地运行

1. 克隆项目
```bash
git clone https://github.com/LV-1997/travel.git
cd global-travel
```

2. 直接在浏览器打开 `index.html` 即可

## 📦 部署说明

本项目使用 GitHub Pages 托管：

1. 推送代码到 GitHub
2. Settings → Pages → 选择 main 分支
3. 等待几分钟即可访问

## 🎨 自定义

你可以轻松修改 `script.js` 中的 `destinations` 数组来添加更多景点！

每个景点数据结构：
```javascript
{
    id: 1,
    name: "景点名称",
    location: "国家/城市",
    continent: "大洲 (asia/europe/americas/africa/oceania)",
    type: "类型 (nature/history/city/beach/adventure)",
    season: ["适合的季节"],
    emoji: "🏞️",
    description: "简介",
    details: {
        bestTime: "最佳时间",
        duration: "建议时长",
        budget: "预估预算",
        highlights: ["亮点 1", "亮点 2"],
        tips: "旅行小贴士"
    }
}
```

## 📄 许可证

MIT License

---

Made with ❤️ for travelers around the world
