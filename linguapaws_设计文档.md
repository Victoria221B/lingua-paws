# 汪言探世界 · LinguaPaws — 设计文档

## 项目概述

语言学学习游戏化平台。玩家带着小狗伙伴环游世界，每到一个国家遇到一只当地名犬，通过游戏闯关学习语言学知识。

**技术栈**：纯前端（HTML + CSS + JS），`npx http-server` 本地运行，无框架。

---

## 页面架构

```
大厅 (主页)
  ├── 全屏视频背景（小狗城市合成）
  ├── 标题图片（浮动动画）
  ├── 六国国旗导航（Y=82%, X=20%~80%）
  │   ├── 🇨🇳 中国 → 北京欢迎页 → Ch3 天坛回音壁
  │   ├── 🇩🇪 德国 → 柏林欢迎页 → Ch4 莱茵音素塔
  │   ├── 🇫🇷 法国 → 巴黎欢迎页 → Ch5 塞纳构词小馆
  │   ├── 🇷🇺 俄罗斯 → 莫斯科欢迎页 → Ch6 红场词形宫殿
  │   ├── 🇬🇧 英国 → Ch9 语义学
  │   └── 🇮🇹 意大利 → Ch10 语用学
  ├── 底部导航：大厅 | 当前地点 | 背包 | 成就
  └── 爪印点击特效

欢迎页（内联/iframe）
  └── 开启探索 → 进入对应章节页
  
章节页
  ├── 章节图标 + 标题 + 描述
  ├── 阶段卡片（2~5个，全部可点）
  ├── 知识图鉴（概念列表，点击弹抽屉）
  └── 章节专属背景图
  
游戏弹窗（全屏 overlay）
  ├── 自制题目（天坛回音壁）
  └── iframe 嵌入外部游戏（巴黎/莫斯科）
```

---

## 已完成章节

| 章节 | 城市 | 主题名 | 状态 |
|---|---|---|---|
| Ch3 语音学 | 北京 | 天坛回音壁 | 欢迎页✅ 章节✅ 卡片淡绿白字 |
| Ch4 音系学 | 柏林 | 莱茵音素塔 | 欢迎页✅ 章节✅ 毛玻璃蓝底白字 |
| Ch5 构词法 | 巴黎 | 塞纳构词小馆 | 欢迎页✅ 章节✅ 4游戏✅ |
| Ch6 形态学 | 莫斯科 | 红场词形宫殿 | 欢迎页✅ 章节✅ 5游戏✅ |
| Ch9 语义学 | 伦敦 | 待定 | ⬜ |
| Ch10 语用学 | 罗马 | 待定 | ⬜ |

---

## 每个章节需替换的 4 张图

| 位置 | 路径 | 说明 |
|---|---|---|
| 章节图标 | `assets/icon-chX.png` | 页面顶部大图标，替代 emoji，去白色/绿色背景 |
| 章节背景 | `assets/chX-bg.png` | 章节页面背景，80% 不透明度 |
| 列表图标 | `assets/icon-list-chX.png` | 知识图鉴每条前的图标 |
| 国旗+提示 | `assets/flags/` + `assets/flags/tip-*.png` | 大厅导航 |

---

## 章节页面 CSS 体系

每个章节通过 `#page-chapter.chX-bg` 选择器实现独立样式：

```css
/* 章节背景 */
#page-chapter.chX-bg::before {
  content:''; position:absolute; inset:0;
  background:url('assets/chX-bg.png') center/cover no-repeat;
  opacity:.8; z-index:0;
}
#page-chapter.chX-bg>* { position:relative; z-index:1; }

/* 阶段卡片配色（每个章节不同） */
#page-chapter.ch3-bg .stage-card { /* 淡绿底 + 深绿字 */ }
#page-chapter.ch4-bg .stage-card { /* 毛玻璃蓝底 + 白色字 */ }
#page-chapter.ch5-bg .stage-card { /* 淡粉字 + 淡蓝小字 */ }
#page-chapter.ch6-bg .stage-card { /* 白底 + 金字 */ }
```

---

## 阶段卡片规则

- **全部解锁**：删除 `prevDone`/`locked` 逻辑，所有卡片直接可点击
- **完成状态**：已完成的卡片点击进入做题记录面板
- **面板全屏**：`max-width:100vw;max-height:100vh;border-radius:0`
- **关闭重置**：`closeGame()` 重置面板样式

---

## 外部游戏接入流程

### 文件结构
```
games/
  linguistic-journey/    ← 共享 CSS + JS（27MB 不要改）
    style.css
    script.js
  paris/                 ← 巴黎游戏入口（每个游戏模式一个 HTML）
    arena.html           概念竞技场
    tt.html              二选一
    intruder.html        找卧底
    compare.html         连线匹配
    welcome.html         巴黎欢迎页
  moscow/                ← 莫斯科游戏入口（5个）
    arena/tt/intruder/compare/surgery.html
    welcome.html
  beijing/               ← 北京欢迎页（已废弃，改用内联）
```

### Wrapper HTML 模板
```html
<link rel="stylesheet" href="../linguistic-journey/style.css">
<style>/* 章节覆盖样式 */</style>
<div id="app"></div>
<script>var CHAPTER=5;</script>
<script src="../linguistic-journey/script.js"></script>
<script>
var _origInit = init;
init = function() {
  startChapter(5);
  goGame("arena");   // 直通特定游戏
};
gameList = function() { window.parent.closeGame(); };
chapterSelect = function() { window.parent.closeGame(); };
</script>
```

### 游戏样式覆盖
```css
/* 大底图透明 */
.game-area { background:rgba(255,255,255,0)!important }
/* 卡片 80% 白 */
.arena-card,.find-card { background:rgba(255,255,255,.8)!important }
/* 去毛玻璃 */
backdrop-filter:none!important
/* 去全屏遮罩 */
body.ch5-mode::before { display:none!important }
/* 灰色字变黑 */
:root { --muted:#333!important;--text:#111!important }
/* 替换模糊背景 */
body { background:url(...) center/cover fixed!important }
```

---

## 已知问题和注意事项

1. **iframe 内点击无爪印**：欢迎页和游戏在 iframe 中，需要单独添加爪印（目前未做）
2. **游戏 JS 设内联背景**：`document.body.style.backgroundImage` 盖过 CSS，需用 JS 覆写 `startChapter()` 清除
3. **游戏 `backdrop-filter:blur`**：即使背景透明，模糊效果会残留，需覆盖
4. **游戏 `body::before` 遮罩**：`rgba(255,248,240,.3)` 全屏暖色遮罩需隐藏
5. **`--red` CSS 变量**：修改会影响全局红色元素，需精准覆盖
6. **Python `http.server` 不支持 Range 请求**：必须用 `npx http-server` 才能播放视频
7. **视频编码**：MP4 需 H.264 (avc1) 编码，Chrome 不支持 MPEG-4 Simple Profile
8. **`.flag-item` 不能有 `overflow:hidden`**：否则悬停提示图被裁切
9. **游戏源文件不要直接修改**：所有覆盖写在 wrapper HTML 的 `<style>` 中

---

## 启动方式

```bash
cd "E:\桌面\语言学设计平台文件"
npx http-server -p 3000 --cors -c-1
# 访问 http://localhost:3000
```

## 打包分发

```bash
# 源文件位置
E:\桌面\语言学设计平台文件\

# 打包命令
cd "E:\桌面" && python -c "import zipfile;..." 
# 输出：汪言探世界.zip

# 别人解压后同样用 npx http-server 启动
```
