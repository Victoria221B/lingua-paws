CONCEPTS_DATA.forEach(c => { CONCEPTS[c.id] = c; });

// ============================================================
// CHAPTER DEFINITIONS
// ============================================================
const CHAPTERS = [
  { id:3, en:'Phonetics', zh:'语音学', emoji:'<img src="assets/icon-ch3.png" class="ch-icon-img">', city:'北京',tag:'天坛回音壁', color:'#1a6b60', cls:'ch3', desc:'探索人类语音的产生与感知——国际音标、发音部位、声波奥秘', stages:[

    { id:'basic', icon:'🎯', name:'基础闯关', desc:'听音辨音+音标匹配' },
    { id:'advanced', icon:'🧩', name:'高阶解谜', desc:'特征分析+综合应用' },
    { id:'extra1', icon:'🏮', name:'回音长廊', desc:'天坛回音壁的声学探秘' },
    { id:'extra2', icon:'🛎️', name:'钟鼓齐鸣', desc:'北京钟鼓楼的声韵故事' }
  ]},
  { id:4, en:'Phonology', zh:'音系学', emoji:'<img src="assets/icon-ch4.png" class="ch-icon-img">', city:'柏林',tag:'莱茵音素塔', color:'#2471a3', cls:'ch4', desc:'破解音位系统的抽象密码——音位变体、音系规则、音节结构', stages:[

    { id:'basic', icon:'🎯', name:'基础闯关', desc:'符文配对+音位消除' },
    { id:'advanced', icon:'🧩', name:'高阶解谜', desc:'音节搭建+音变密室' },
    { id:'extra1', icon:'🏰', name:'莱茵听音', desc:'莱茵河畔的语音辨识' },
    { id:'extra2', icon:'🍺', name:'黑森林密语', desc:'黑森林中的音韵奥秘' }
  ]},
  { id:5, en:'Word Formation', zh:'构词法', emoji:'<img src="assets/icon-ch5.png" class="ch-icon-img">', city:'巴黎',tag:'塞纳构词小馆', color:'#e8943a', cls:'ch5', desc:'追踪新词诞生的12条路径——词根词缀像乐高积木自由拼装', stages:[

    { id:'basic', icon:'🏟️', name:'概念竞技场', desc:'识别正确的定义和例句' },
    { id:'advanced', icon:'⚡', name:'二选一', desc:'判断单词属于哪个概念类别' },
    { id:'extra1', icon:'🕵️', name:'找卧底', desc:'找出不属于该类别的词' },
    { id:'extra2', icon:'🔗', name:'连线匹配', desc:'连线配对语言学概念' }
  ]},
  { id:6, en:'Morphology', zh:'形态学', emoji:'<img src="assets/icon-ch6.png" class="ch-icon-img">', city:'莫斯科',tag:'红场词形宫殿', color:'#8e44ad', cls:'ch6', desc:'拆解词语的最小意义单位——屈折变化、时态变形、跨语言对比', stages:[

    { id:'basic', icon:'🏟️', name:'概念竞技场', desc:'识别正确的定义和例句' },
    { id:'advanced', icon:'⚡', name:'二选一', desc:'判断单词属于哪个概念类别' },
    { id:'extra1', icon:'🕵️', name:'找卧底', desc:'找出不属于该类别的词' },
    { id:'extra2', icon:'🔗', name:'连线匹配', desc:'连线配对语言学概念' },
    { id:'extra3', icon:'🔬', name:'词素手术', desc:'切割单词分析词素构成' }
  ]},
  { id:9, en:'Semantics', zh:'语义学', emoji:'💡', city:'伦敦',tag:'意义星图', color:'#27ae60', cls:'ch9', desc:'追问意义的本质——语义场、词汇关系、成分分析、歧义推理', stages:[

    { id:'basic', icon:'🎯', name:'基础闯关', desc:'语义场探索' },
    { id:'advanced', icon:'🧩', name:'高阶解谜', desc:'成分分析挑战' },
    { id:'extra1', icon:'⭐', name:'星光连线', desc:'连接语义相关的词语' },
    { id:'extra2', icon:'🔍', name:'意义追踪', desc:'追寻词语意义的变迁' }
  ]},
  { id:10, en:'Pragmatics', zh:'语用学', emoji:'🎭', city:'罗马',tag:'人间对话城邦', color:'#c0392b', cls:'ch10', desc:'揭示"看不见的意义"——言语行为、合作原则、语境推理、礼貌策略', stages:[

    { id:'basic', icon:'🎯', name:'基础闯关', desc:'言语行为分析' },
    { id:'advanced', icon:'🧩', name:'高阶解谜', desc:'合作原则推理' },
    { id:'extra1', icon:'🎪', name:'对话剧场', desc:'NPC对话情景模拟' },
    { id:'extra2', icon:'🏛️', name:'罗马广场', desc:'公共语境中的语用策略' }
  ]}
];

// ============================================================
// STATE
// ============================================================
let unlockedChapter = 10;
let currentChapter = null;
let stageProgress = {};
let gameState = {};
const XP = { val: parseInt(localStorage.getItem('lqXP')||'0') };
try { stageProgress = JSON.parse(localStorage.getItem('lqStageProgress')||'{}'); } catch(e) { stageProgress = {}; }

function save() { localStorage.setItem('lqXP', XP.val); localStorage.setItem('lqStageProgress', JSON.stringify(stageProgress)); }
function addXP(n, show) { XP.val += n; save(); document.getElementById('xpDisplay').textContent = XP.val; if (show) showToast('+'+n+' 💎');
  // All chapters unlocked from start
}
function showToast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._tid); t._tid=setTimeout(()=>t.classList.remove('show'),2200); }

// ============================================================
// PAGE NAVIGATION
// ============================================================
function openPage(name) {
  stopAudio();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.querySelector('[data-page="'+name+'"]').classList.add('active');
  if (name==='map') renderMap();
  if (name==='backpack') renderBackpack();
  if (name==='achievements') renderAchievements();
}

// ============================================================
// MAP PAGE
// ============================================================
function renderMap() {
  // 干净的纯地图 — 无节点、无线条
}

// ============================================================
// BEIJING WELCOME
// ============================================================
var _playChapterMusic = false;
function playAudio(src, vol) {
  const bgm = document.getElementById('bgmAudio');
  if (!bgm) return;
  bgm.muted = true;
  bgm.loop = false;
  bgm.volume = vol || 0.3;
  bgm.src = src;
  bgm.load();
  bgm.addEventListener('play', function(){ bgm.muted = false; updateMusicBtn(true); }, {once: true});
  bgm.addEventListener('ended', function(){ updateMusicBtn(false); }, {once: true});
  const tryPlay = function() {
    bgm.play().then(function(){}).catch(function(e){
      bgm.addEventListener('canplay', function(){ bgm.play().catch(function(){}); }, {once: true});
    });
  };
  if (bgm.readyState >= 2) { tryPlay(); }
  else { bgm.addEventListener('loadeddata', tryPlay, {once: true}); }
}
function stopAudio() {
  const bgm = document.getElementById('bgmAudio');
  if (bgm) { bgm.pause(); bgm.currentTime = 0; updateMusicBtn(false); }
}
function updateMusicBtn(playing) {
  const btn = document.getElementById('musicToggle');
  if (btn) btn.textContent = playing ? '🔊' : '🔇';
}
function toggleMusic() {
  const bgm = document.getElementById('bgmAudio');
  if (!bgm) return;
  if (!bgm.paused && bgm.src) { stopAudio(); return; }
  // Try to resume chapter song
  if (currentChapter) {
    const songs = {3:'assets/beijing-song.mp3',5:'assets/paris-song.mp3',6:'assets/moscow-song.mp3'};
    const vols = {3:0.4,6:0.4};
    const song = songs[currentChapter.id];
    if (song) { playAudio(song, vols[currentChapter.id]||0.3); return; }
  }
  updateMusicBtn(false);
}

function openBeijingWelcome() {
  stopAudio();
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
  playAudio('assets/beijing-welcome.mp3');
  panel.innerHTML = `<div class="launch-container">
    <img class="launch-bg-img" src="assets/beijing-bg.jpg" alt="北京故宫">
    <div class="launch-overlay"></div>
    <div class="launch-content">
      <p class="launch-flag">🇨🇳</p>
      <p class="launch-welcome">欢迎来到北京</p>
      <h1 class="launch-title-w">Phonetics · 语音学</h1>
      <p class="launch-desc">探索人类语音的产生与感知——国际音标、发音部位、声波奥秘</p>
      <div class="launch-stats">
        <div class="launch-stat"><div class="launch-stat-num">20</div><div class="launch-stat-lbl">知识点</div></div>
        <div class="launch-stat"><div class="launch-stat-num">38</div><div class="launch-stat-lbl">练习题</div></div>
        <div class="launch-stat"><div class="launch-stat-num">4</div><div class="launch-stat-lbl">游戏关卡</div></div>
        <div class="launch-stat"><div class="launch-stat-num">0/4</div><div class="launch-stat-lbl">已通关</div></div>
      </div>
      <button class="launch-btn-w" onclick="_playChapterMusic=true;closeGameNoStop();openChapter(3)">开启语音学世界探索 <span class="arrow">→</span></button>
      <p class="launch-footer-w">或 <a href="javascript:closeGame()">返回选择章节</a></p>
    </div>
  </div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// PARIS WELCOME
// ============================================================
function openParisWelcome() {
  stopAudio();
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = '';
  playAudio('assets/paris-welcome.mp3');
  panel.innerHTML = `<iframe src="games/paris/welcome.html" style="position:fixed;inset:0;width:100vw;height:100vh;border:none;z-index:301"></iframe>
  <button onclick="closeGame()" style="position:fixed;top:12px;right:16px;z-index:302;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:1.2rem;cursor:pointer;border:none">✕</button>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// BERLIN WELCOME
// ============================================================
function openBerlinWelcome() {
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
  panel.innerHTML = `<div class="launch-container">
    <img class="launch-bg-img" src="assets/berlin-welcome-bg.jpg" alt="柏林">
    <div class="launch-overlay"></div>
    <div class="launch-content">
      <p class="launch-flag">🇩🇪</p>
      <p class="launch-welcome" style="font-size:2.2rem">Willkommen in Berlin!</p>
      <h1 class="launch-title-w">Phonology · 音系学</h1>
      <p class="launch-desc">破解音位系统的抽象密码——音位变体、音系规则、音节结构</p>
      <div class="launch-stats">
        <div class="launch-stat"><div class="launch-stat-num">22</div><div class="launch-stat-lbl">知识点</div></div>
        <div class="launch-stat"><div class="launch-stat-num">4</div><div class="launch-stat-lbl">游戏关卡</div></div>
        <div class="launch-stat"><div class="launch-stat-num">0/4</div><div class="launch-stat-lbl">已通关</div></div>
      </div>
      <button class="launch-btn-w" onclick="_playChapterMusic=true;closeGameNoStop();openChapter(4)">开启音系学世界探索 <span class="arrow">→</span></button>
      <p class="launch-footer-w">或 <a href="javascript:closeGame()">返回选择章节</a></p>
    </div>
  </div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// LONDON WELCOME
// ============================================================
function openLondonWelcome() {
  stopAudio();
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
  panel.innerHTML = `<div class="launch-container">
    <img class="launch-bg-img" src="assets/london-welcome-bg.jpg" alt="伦敦">
    <div class="launch-overlay"></div>
    <div class="launch-content">
      <p class="launch-flag">🇬🇧</p>
      <p class="launch-welcome" style="font-size:2.2rem">Welcome to London!</p>
      <h1 class="launch-title-w">Semantics · 语义学</h1>
      <p class="launch-desc">追问意义的本质——语义场、词汇关系、成分分析、歧义推理</p>
      <div class="launch-stats">
        <div class="launch-stat"><div class="launch-stat-num">?</div><div class="launch-stat-lbl">知识点</div></div>
        <div class="launch-stat"><div class="launch-stat-num">4</div><div class="launch-stat-lbl">游戏关卡</div></div>
        <div class="launch-stat"><div class="launch-stat-num">0/4</div><div class="launch-stat-lbl">已通关</div></div>
      </div>
      <button class="launch-btn-w" style="background:#1a5276" onclick="_playChapterMusic=true;closeGameNoStop();openChapter(9)">开启语义学世界探索 <span class="arrow">→</span></button>
      <p class="launch-footer-w">或 <a href="javascript:closeGame()">返回选择章节</a></p>
    </div>
  </div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// ROME WELCOME
// ============================================================
function openRomeWelcome() {
  stopAudio();
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
  panel.innerHTML = `<div class="launch-container">
    <div class="launch-overlay" style="background:rgba(0,0,0,.3)"></div>
    <div class="launch-content">
      <p class="launch-flag">🇮🇹</p>
      <p class="launch-welcome" style="font-size:2.2rem">Benvenuti a Roma!</p>
      <h1 class="launch-title-w">Pragmatics · 语用学</h1>
      <p class="launch-desc">揭示"看不见的意义"——言语行为、合作原则、语境推理、礼貌策略</p>
      <div class="launch-stats">
        <div class="launch-stat"><div class="launch-stat-num">?</div><div class="launch-stat-lbl">知识点</div></div>
        <div class="launch-stat"><div class="launch-stat-num">4</div><div class="launch-stat-lbl">游戏关卡</div></div>
        <div class="launch-stat"><div class="launch-stat-num">0/4</div><div class="launch-stat-lbl">已通关</div></div>
      </div>
      <button class="launch-btn-w" style="background:#8b0000" onclick="_playChapterMusic=true;closeGameNoStop();openChapter(10)">开启语用学世界探索 <span class="arrow">→</span></button>
      <p class="launch-footer-w">或 <a href="javascript:closeGame()">返回选择章节</a></p>
    </div>
  </div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// MOSCOW WELCOME
// ============================================================
function openMoscowWelcome() {
  stopAudio();
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = '';
  playAudio('assets/moscow-welcome.mp3');
  panel.innerHTML = `<iframe src="games/moscow/welcome.html" style="position:fixed;inset:0;width:100vw;height:100vh;border:none;z-index:301"></iframe>
  <button onclick="closeGame()" style="position:fixed;top:12px;right:16px;z-index:302;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:1.2rem;cursor:pointer;border:none">✕</button>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// CHAPTER PAGE
// ============================================================
function openChapter(chId) {
  stopAudio();
  currentChapter = CHAPTERS.find(c=>c.id===chId);
  if (!currentChapter) return;
  const ch = currentChapter;
  // Ch3 天坛回音壁播放章节音乐
  if (_playChapterMusic) {
    const chapterSongs = {3:'assets/beijing-song.mp3',5:'assets/paris-song.mp3',6:'assets/moscow-song.mp3'};
    const chapterVolumes = {3:0.4,6:0.4};
    const song = chapterSongs[ch.id];
    if (song) { stopAudio(); playAudio(song, chapterVolumes[ch.id]||0.3); }
    _playChapterMusic = false;
  }
  // 只有Ch3天坛回音壁有专属背景
  const pageCh = document.getElementById('page-chapter');
  pageCh.classList.toggle('ch3-bg', ch.id===3);
  pageCh.classList.toggle('ch4-bg', ch.id===4);
  pageCh.classList.toggle('ch5-bg', ch.id===5);
  pageCh.classList.toggle('ch6-bg', ch.id===6);
  pageCh.classList.toggle('ch9-bg', ch.id===9);
  pageCh.classList.toggle('ch10-bg', ch.id===10);
  document.getElementById('chapterTop').innerHTML = `<button class="back-btn" onclick="openPage(\'map\')">←</button><div class="ch-emoji">${ch.emoji}</div><h2>${ch.tag} · ${ch.en}</h2><p class="ch-sub">${ch.zh} — ${ch.desc}</p>`;
  document.getElementById('stagesRow').innerHTML = ch.stages.map((s,i)=>{
    const key=ch.id+'_'+s.id; const done=stageProgress[key];
    return `<div class="stage-card ${done?'completed':''}" onclick="${done?'openReviewPanel('+ch.id+',\''+s.id+'\')':'startStage(\''+s.id+'\')'}"><div class="st-label">${s.name}${done?' 📋':''}</div><div class="st-name">${done?'查看做题记录与解析':s.desc}</div></div>`;
  }).join('');
  // Render concept list from actual data
  const concepts = CONCEPTS_DATA.filter(c=>c.chapter===ch.id);
  const typeIcons = {place:'📍',manner:'🔧',voicing:'🔊',vowel:'🔤',concept:'📋',syllable:'🏗️',process:'⚡',rule:'📐'};
  const iconImg = ch.id===3 ? 'icon-list-ch3.png' : (ch.id===4 ? 'icon-list-ch4.png' : '') || (ch.id===5 ? 'icon-list-ch5.png' : '') || (ch.id===6 ? 'icon-list-ch6.png' : '');
  document.getElementById('conceptList').innerHTML = concepts.map(c=>{
    const icon = iconImg ? `<img src="assets/${iconImg}" class="cr-icon-img">` : (typeIcons[c.type]||'📌');
    const exCount = (c.exercises||[]).length;
    const anCount = (c.analogies||[]).length;
    return `<div class="concept-row" onclick="openConceptDrawer('${c.id}')">
      <div class="cr-icon">${icon}</div>
      <div class="cr-info"><div class="cr-en">${c.en}</div><div class="cr-zh">${c.zh} · ${exCount}习题 · ${anCount}类比</div></div>
      <div class="cr-arrow">›</div></div>`;
  }).join('');
  openPage('chapter');
}

// ============================================================
// CONCEPT DRAWER — Full knowledge card
// ============================================================

// Linguistics-themed illustrations for drawer pages
const DRAWER_ILLUSTRATIONS = [
  // 0: Sound wave / spectrogram
  `<svg viewBox="0 0 300 80" width="280" height="75"><rect width="300" height="80" fill="#fafaf6" rx="8"/>
    <text x="150" y="28" text-anchor="middle" fill="#1a6b60" font-size="11" font-weight="700">📊 声波频谱图 · Sound Spectrogram</text>
    <path d="M20 60 Q40 20 60 55 Q80 45 100 30 Q120 55 140 40 Q160 50 180 25 Q200 55 220 45 Q240 35 260 50 Q280 30 290 55" fill="none" stroke="#1a6b60" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="60" cy="55" r="3" fill="#e8943a"/><circle cx="140" cy="40" r="3" fill="#e8943a"/><circle cx="220" cy="45" r="3" fill="#e8943a"/>
  </svg>`,
  // 1: Articulatory diagram (mouth side view)
  `<svg viewBox="0 0 300 100" width="280" height="93"><rect width="300" height="100" fill="#fafaf6" rx="8"/>
    <text x="150" y="20" text-anchor="middle" fill="#2471a3" font-size="11" font-weight="700">🗣️ 发音器官示意图 · Articulators</text>
    <path d="M60 85 Q60 50 100 40 L200 40 Q240 50 240 85" fill="#f5ebe0" stroke="#2c2416" stroke-width="2"/>
    <path d="M100 40 Q120 30 150 35 Q180 30 200 40" fill="#f0d0c0" stroke="#2c2416" stroke-width="1.5"/>
    <text x="80" y="70" fill="#2c2416" font-size="8">Tongue舌</text>
    <circle cx="150" cy="32" r="4" fill="#2471a3"/><text x="158" y="34" fill="#2471a3" font-size="7">Alveolar</text>
    <circle cx="120" cy="38" r="3" fill="#e8943a"/><text x="105" y="30" fill="#e8943a" font-size="7">Palatal</text>
  </svg>`,
  // 2: IPA vowel quadrilateral
  `<svg viewBox="0 0 240 160" width="240" height="160"><rect width="240" height="160" fill="#fafaf6" rx="8"/>
    <text x="120" y="18" text-anchor="middle" fill="#8e44ad" font-size="11" font-weight="700">🔤 元音四边形 · Vowel Quadrilateral</text>
    <polygon points="40,40 200,40 160,130 80,130" fill="none" stroke="#8e44ad" stroke-width="2"/>
    <text x="35" y="35" fill="#8e44ad" font-size="12" font-weight="700">i</text>
    <text x="200" y="35" fill="#8e44ad" font-size="12" font-weight="700">u</text>
    <text x="75" y="140" fill="#8e44ad" font-size="12" font-weight="700">æ</text>
    <text x="155" y="140" fill="#8e44ad" font-size="12" font-weight="700">ɑ</text>
    <text x="120" y="85" fill="#8e44ad" font-size="9">ə (schwa)</text>
    <text x="120" y="150" text-anchor="middle" fill="#888" font-size="8">Front → Central → Back</text>
  </svg>`,
  // 3: Phoneme/allophone tree
  `<svg viewBox="0 0 280 110" width="280" height="110"><rect width="280" height="110" fill="#fafaf6" rx="8"/>
    <text x="140" y="20" text-anchor="middle" fill="#27ae60" font-size="11" font-weight="700">🌳 音位变体树 · Phoneme→Allophones</text>
    <circle cx="140" cy="45" r="14" fill="#27ae60"/><text x="140" y="49" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">/t/</text>
    <line x1="140" y1="59" x2="70" y2="78" stroke="#27ae60" stroke-width="1.5"/>
    <line x1="140" y1="59" x2="140" y2="78" stroke="#27ae60" stroke-width="1.5"/>
    <line x1="140" y1="59" x2="210" y2="78" stroke="#27ae60" stroke-width="1.5"/>
    <circle cx="70" cy="85" r="10" fill="#e8f4f1" stroke="#27ae60" stroke-width="1.5"/><text x="70" y="89" text-anchor="middle" fill="#27ae60" font-size="9">[tʰ]</text>
    <circle cx="140" cy="85" r="10" fill="#e8f4f1" stroke="#27ae60" stroke-width="1.5"/><text x="140" y="89" text-anchor="middle" fill="#27ae60" font-size="9">[ɾ]</text>
    <circle cx="210" cy="85" r="10" fill="#e8f4f1" stroke="#27ae60" stroke-width="1.5"/><text x="210" y="89" text-anchor="middle" fill="#27ae60" font-size="9">[ʔ]</text>
  </svg>`,
  // 4: Ear + brain (auditory phonetics)
  `<svg viewBox="0 0 280 90" width="280" height="90"><rect width="280" height="90" fill="#fafaf6" rx="8"/>
    <text x="140" y="20" text-anchor="middle" fill="#c0392b" font-size="11" font-weight="700">👂 听觉感知 · From Ear to Brain</text>
    <text x="50" y="60" font-size="28">👂</text>
    <text x="100" y="58" font-size="18">➡️</text>
    <text x="140" y="60" font-size="28">🧠</text>
    <text x="190" y="58" font-size="18">➡️</text>
    <text x="215" y="60" font-size="24">💬</text>
    <text x="140" y="80" text-anchor="middle" fill="#888" font-size="9">Sound wave → Auditory nerve → Brain → Comprehension</text>
  </svg>`,
];

function getDrawerIllustration(pageNum, concept) {
  const idx = (pageNum + (concept.chapter||3)) % DRAWER_ILLUSTRATIONS.length;
  return `<div class="drawer-illustration">${DRAWER_ILLUSTRATIONS[idx]}<div class="caption">语言学探索者 · LinguaQuest</div></div>`;
}

function openConceptDrawer(id) {
  stopAudio();
  const c = CONCEPTS[id];
  if (!c) return;
  
  // Build tab content pages
  const buildPage = (num, title, icon, content) => `
    <div class="drawer-page${num===1?' active':''}" id="drawerPage${num}">
      <div class="section-title">${icon} ${title}</div>
      ${content}
      ${getDrawerIllustration(num, c)}
    </div>`;
  
  // Page 1: Definitions
  const page1 = buildPage(1, '基础定义', '📋', `
    <div class="def-card" style="margin-bottom:8px"><strong>🇬🇧 ${c.en}</strong><p style="margin-top:4px">${c.def_en||''}</p></div>
    <div class="def-card"><strong>🇨🇳 ${c.zh}</strong><p style="margin-top:4px">${c.def_zh||''}</p></div>
  `);
  
  // Page 2: Mnemonic + Story + Application
  const page2 = buildPage(2, '巧记口诀 · 趣味故事 · 应用场景', '🧠📖🔧', `
    ${c.mnemonic?`<div class="mnemonic-block" style="margin-bottom:8px"><strong>🧠 巧记口诀</strong><p style="margin-top:4px">${c.mnemonic}</p></div>`:''}
    ${c.story?`<div class="story-block" style="margin-bottom:8px"><span class="slabel">📖 趣味故事</span><p style="margin-top:4px">${c.story}</p></div>`:''}
    ${c.app_scene?`<div style="background:#fafaf6;border-radius:var(--radius-sm);padding:12px"><strong>🔧 应用场景</strong><p style="margin-top:4px;font-size:.85rem">${c.app_scene}</p></div>`:''}
    ${!c.mnemonic&&!c.story&&!c.app_scene?'<p style="color:var(--muted);text-align:center;padding:20px">暂无内容</p>':''}
  `);
  
  // Page 3: Analogies
  const analogiesHTML = (c.analogies||[]).length ? c.analogies.map(a=>`<div class="analogy-pill"><span>${(a.analogy_type||'daily_life')==='daily_life'?'🏠':(a.analogy_type||'daily_life')==='cross_discipline'?'🔬':'🎬'}</span><span>${a.analogy_text||''}</span></div>`).join('') : '<p style="color:var(--muted);text-align:center;padding:20px">暂无类比</p>';
  const page3 = buildPage(3, '概念类比', '💡', `<p style="font-size:.8rem;color:var(--muted);margin-bottom:8px">${(c.analogies||[]).length} 条类比 · 通俗降低理解难度</p>${analogiesHTML}`);
  
  // Page 4: Examples + Comparisons
  const examplesHTML = (c.examples||[]).length ? `<div style="margin-bottom:12px"><strong style="font-size:.8rem">📚 实例例句 (${c.examples.length})</strong>
    <table class="ex-table" style="margin-top:6px"><thead><tr><th>实例</th><th>中文</th><th>语境</th></tr></thead><tbody>${c.examples.map(e=>`<tr><td><strong>${e.word_form||''}</strong>${e.is_prototype?' 🔵':''}</td><td>${e.meaning_zh||''}</td><td>${e.is_youth_interest?`<span class="youth-tag">🔥${e.interest_topic||''}</span> ${e.youth_explanation||''}`:'—'}</td></tr>`).join('')}</tbody></table></div>`:'';
  const compHTML = (c.comparisons||[]).length ? `<div><strong style="font-size:.8rem">🔄 概念对比辨析 (${c.comparisons.length})</strong>${c.comparisons.map(co=>`<div class="comp-block" style="margin-top:6px"><strong>${c.en} ↔ ${co.compared_with||''}</strong><div class="comp-grid"><div class="comp-col diff"><span class="clabel">❌ 不同点</span>${co.difference||''}</div><div class="comp-col sim"><span class="clabel">✅ 相同点</span>${co.similarity||''}</div></div></div>`).join('')}</div>`:'';
  const page4 = buildPage(4, '实例例句 · 对比辨析', '📚🔄', `${examplesHTML}${compHTML}${!examplesHTML&&!compHTML?'<p style="color:var(--muted);text-align:center;padding:20px">暂无内容</p>':''}`);
  
  // Page 5: Exercises
  const exHTML = (c.exercises||[]).length ? (c.exercises||[]).map((ex,i)=>{
    const exId = 'ex_'+id+'_'+i;
    const isMCQ = (ex.options||[]).length > 0;
    const isFillBlank = (ex.question_type||'') === 'fill_blank';
    const isShortAnswer = (ex.question_type||'') === 'short_answer';
    const isMatching = (ex.question_type||'') === 'matching';
    
    let interactiveHTML = '';
    if (isMCQ) {
      interactiveHTML = `<div style="margin:8px 0;display:flex;flex-direction:column;gap:5px" id="${exId}_opts">${(ex.options||[]).map(o=>`<button class="ex-opt-btn" id="${exId}_opt_${o.option_label||''}" onclick="checkDrawerAnswer('${exId}','${(o.option_label||'').replace(/'/g,"\'")}',${o.is_correct?1:0},this)" style="text-align:left;padding:10px 14px;border-radius:8px;border:2px solid #e5e5dc;background:#fff;font-size:.85rem;cursor:pointer;transition:all .15s">${o.option_label||''}. ${o.option_text||''}</button>`).join('')}</div>`;
    } else if (isFillBlank) {
      interactiveHTML = `<div style="margin:8px 0;display:flex;gap:8px"><input id="${exId}_input" style="flex:1;padding:10px 14px;border-radius:8px;border:2px solid #e5e5dc;font-size:.85rem;font-family:inherit" placeholder="输入你的答案..."><button onclick="checkDrawerFill('${exId}')" style="padding:10px 18px;border-radius:8px;background:var(--green);color:#fff;font-weight:700;font-size:.85rem;cursor:pointer">提交</button></div>`;
    } else if (isShortAnswer) {
      interactiveHTML = `<div style="margin:8px 0"><textarea id="${exId}_input" style="width:100%;min-height:80px;padding:12px;border-radius:8px;border:2px solid #e5e5dc;font-size:.85rem;font-family:inherit;resize:vertical" placeholder="在此输入你的答案..."></textarea><button onclick="checkDrawerShort('${exId}')" style="margin-top:8px;padding:10px 24px;border-radius:8px;background:var(--green);color:#fff;font-weight:700;font-size:.85rem;cursor:pointer;width:100%;transition:all .15s" id="${exId}_submitBtn">提交答案</button></div>`;
    } else if (isMatching) {
      interactiveHTML = `<button onclick="revealDrawerAnswer('${exId}')" style="margin:8px 0;padding:10px 20px;border-radius:8px;border:2px dashed #e5e5dc;background:#fafaf6;font-size:.85rem;cursor:pointer;width:100%;text-align:center;transition:all .15s" id="${exId}_revealBtn">💡 点击查看答案与解析</button>`;
    } else {
      interactiveHTML = `<button onclick="revealDrawerAnswer('${exId}')" style="margin:8px 0;padding:10px 20px;border-radius:8px;border:2px dashed #e5e5dc;background:#fafaf6;font-size:.85rem;cursor:pointer;width:100%;text-align:center;transition:all .15s" id="${exId}_revealBtn">💡 点击查看答案与解析</button>`;
    }
    
    return `<div class="ex-card" id="${exId}_card">
      <div class="ex-q">📝 ${i+1}. <span style="color:var(--muted);font-size:.7rem;text-transform:uppercase">[${ex.question_type||''}]</span> ${ex.question_text||''}</div>
      ${interactiveHTML}
      <div id="${exId}_answer" style="display:none;animation:fadeIn .3s ease">
        <div class="ex-a"><strong>📌 答案：</strong>${ex.correct_answer||''}</div>
        <div class="ex-why"><strong>💡 解析：</strong>${ex.explanation||''}</div>
        ${(ex.wrong_answer_profiles||[]).length?`<div style="margin-top:4px">${(ex.wrong_answer_profiles||[]).map(w=>`<div style="font-size:.75rem;color:var(--red)">⚠️ ${w.wrong_answer_text||''} → ${w.corrective_feedback||''} <span style="color:var(--muted)">[${w.frequency||''}]</span></div>`).join('')}</div>`:''}
      </div>
    </div>`;
  }).join('') : '<p style="color:var(--muted);text-align:center;padding:20px">暂无习题</p>';
  const page5 = buildPage(5, '配套习题', '📝', `<p style="font-size:.8rem;color:var(--muted);margin-bottom:8px">${(c.exercises||[]).length} 道练习题 · 含答案与解析</p>${exHTML}`);
  
  const drawer = document.getElementById('drawer');
  drawer.innerHTML = `
    <div class="drawer-handle"></div>
    <div class="drawer-tabs">
      <button class="drawer-tab active" onclick="switchDrawerTab(1)"><span class="tab-num">1</span>基础定义</button>
      <button class="drawer-tab" onclick="switchDrawerTab(2)"><span class="tab-num">2</span>口诀·故事</button>
      <button class="drawer-tab" onclick="switchDrawerTab(3)"><span class="tab-num">3</span>概念类比</button>
      <button class="drawer-tab" onclick="switchDrawerTab(4)"><span class="tab-num">4</span>实例·对比</button>
      <button class="drawer-tab" onclick="switchDrawerTab(5)"><span class="tab-num">5</span>配套习题</button>
    </div>
    ${page1}${page2}${page3}${page4}${page5}
  `;
  
  document.getElementById('drawerOverlay').classList.add('open');
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden';
  drawer.scrollTop = 0;
}

function switchDrawerTab(num) {
  document.querySelectorAll('.drawer-tab').forEach((t,i)=>t.classList.toggle('active',i+1===num));
  document.querySelectorAll('.drawer-page').forEach((p,i)=>p.classList.toggle('active',i+1===num));
  document.getElementById('drawer').scrollTop = 0;
}


// Interactive exercise handlers for drawer
function checkDrawerAnswer(exId, label, isCorrect, btn) {
  const card = document.getElementById(exId+'_card');
  const opts = card.querySelectorAll('.ex-opt-btn');
  opts.forEach(o => { o.style.pointerEvents = 'none'; });
  
  if (isCorrect) {
    btn.style.borderColor = 'var(--green)';
    btn.style.background = 'var(--green-light)';
    btn.style.fontWeight = '700';
  } else {
    btn.style.borderColor = 'var(--red)';
    btn.style.background = 'var(--red-light)';
    // Highlight correct answer
    opts.forEach(o => {
      if (o.textContent.trim().startsWith(label) && isCorrect) {}
    });
    // Find and highlight the correct option
    opts.forEach(o => {
      const isCorrectOpt = o.getAttribute('onclick') && o.getAttribute('onclick').indexOf(',1,') > -1;
      if (isCorrectOpt) {
        o.style.borderColor = 'var(--green)';
        o.style.background = 'var(--green-light)';
        o.style.fontWeight = '700';
      }
    });
  }
  
  // Reveal answer section
  const answerDiv = document.getElementById(exId+'_answer');
  if (answerDiv) answerDiv.style.display = 'block';
}

function checkDrawerShort(exId) {
  const textarea = document.getElementById(exId+'_input');
  if (!textarea || !textarea.value.trim()) return;
  textarea.disabled = true;
  textarea.style.borderColor = 'var(--green)';
  textarea.style.background = 'var(--green-light)';
  const btn = document.getElementById(exId+'_submitBtn');
  if (btn) { btn.textContent = '✅ 已提交'; btn.style.background = 'var(--muted)'; btn.disabled = true; }
  const answerDiv = document.getElementById(exId+'_answer');
  if (answerDiv) answerDiv.style.display = 'block';
}

function checkDrawerFill(exId) {
  const input = document.getElementById(exId+'_input');
  if (!input || !input.value.trim()) return;
  input.disabled = true;
  input.style.borderColor = 'var(--green)';
  input.style.background = 'var(--green-light)';
  const answerDiv = document.getElementById(exId+'_answer');
  if (answerDiv) answerDiv.style.display = 'block';
}

function revealDrawerAnswer(exId) {
  const btn = document.getElementById(exId+'_revealBtn');
  if (btn) { btn.textContent = '📖 答案与解析如下'; btn.style.borderColor = 'var(--green)'; btn.style.background = 'var(--green-light)'; btn.disabled = true; }
  const answerDiv = document.getElementById(exId+'_answer');
  if (answerDiv) answerDiv.style.display = 'block';
}

function closeDrawer() { document.getElementById('drawerOverlay').classList.remove('open'); document.getElementById('drawer').classList.remove('open'); document.body.style.overflow=''; }


// ============================================================
// REVIEW SYSTEM — stores attempt history for each stage
// ============================================================
let stageHistory = {};
try { stageHistory = JSON.parse(localStorage.getItem('lqStageHistory')||'{}'); } catch(e) { stageHistory = {}; }

function saveStageResult(chapterId, stageId, score, total, questions) {
  const key = chapterId+'_'+stageId;
  if (!stageHistory[key]) stageHistory[key] = [];
  stageHistory[key].push({
    date: new Date().toLocaleString('zh-CN'),
    score: score, total: total,
    questions: questions.map(q => ({
      q: q.q || q.question_text || '',
      concept: q.conceptName || '',
      userCorrect: q.userCorrect || false,
      explanation: q.expl || q.explanation || '',
      correctAnswer: q.ans || q.correct_answer || ''
    }))
  });
  localStorage.setItem('lqStageHistory', JSON.stringify(stageHistory));
}

function openReviewPanel(chapterId, stageId) {
  const ch = CHAPTERS.find(c=>c.id===chapterId) || currentChapter;
  const stage = ch.stages.find(s=>s.id===stageId);
  const key = chapterId+'_'+stageId;
  const history = stageHistory[key] || [];
  
  const panel = document.getElementById('gamePanel');
  let historyHTML = '';
  
  if (history.length === 0) {
    historyHTML = '<p style="text-align:center;color:var(--muted);padding:20px">📭 暂无做题记录<br><small>完成本阶段挑战后，做题记录将显示在这里</small></p>';
  } else {
    historyHTML = history.map((h, i) => {
      const pct = h.total > 0 ? Math.round(h.score/h.total*100) : 0;
      const emoji = pct >= 90 ? '🏆' : pct >= 60 ? '✅' : '📚';
      const questionsHTML = h.questions.map((q, qi) => `
        <div style="background:${q.userCorrect?'var(--green-light)':'var(--red-light)'};border-radius:8px;padding:10px;margin-bottom:6px">
          <div style="font-weight:700;font-size:.82rem;margin-bottom:4px">${qi+1}. ${q.q}</div>
          ${q.concept?`<div style="font-size:.7rem;color:var(--muted);margin-bottom:4px">📚 ${q.concept}</div>`:''}
          <div style="font-size:.78rem">你的答案: ${q.userCorrect?'✅ 正确':'❌ 错误'}</div>
          <div style="font-size:.78rem;color:var(--muted);margin-top:4px"><strong>💡 解析：</strong>${q.explanation}</div>
          <div style="font-size:.75rem;color:var(--muted)"><strong>📌 正确答案：</strong>${q.correctAnswer}</div>
        </div>
      `).join('');
      return `<div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-weight:700">${emoji} 第${i+1}次 · ${h.date}</span>
          <span style="font-weight:800;font-size:1.1rem;color:var(--green)">${h.score}/${h.total} (${pct}%)</span>
        </div>
        ${questionsHTML}
      </div>`;
    }).join('');
  }
  
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:#fff;box-shadow:none';
  panel.innerHTML = `<div class="game-header"><span class="gh-title">📋 ${stage.name} · 做题记录与解析</span><button class="gh-close" onclick="closeGame()">✕</button></div>
  <div class="game-body">
    <div style="text-align:center;margin-bottom:16px">
      <div style="font-size:2.5rem">📋</div>
      <div style="font-weight:900;font-size:1.1rem">${stage.name} · ${ch.tag}</div>
      <div style="color:var(--muted);font-size:.85rem">共完成 ${history.length} 次挑战</div>
    </div>
    ${historyHTML}
    <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;margin-top:12px" onclick="closeGame();startStage('${stageId}')">🔄 重新挑战本阶段</button>
  </div>`;
  document.getElementById('gameOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ============================================================
// GAME ROUTING
// ============================================================
function startStage(stageId) {
  stopAudio();
  console.log('startStage called:', stageId, 'chapter:', currentChapter?.id);
  const ch = currentChapter;
  if (!ch) { console.error('currentChapter is null!'); return; }
  const stage = ch.stages.find(s=>s.id===stageId);
  if (ch.id===3) {
    document.getElementById('gamePanel').style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
    if (stage.id==='basic') openChallengeGame('Ch3', stage);
    else if (stage.id==='advanced'||stage.id==='extra1'||stage.id==='extra2') openCh3Advanced(stage);
    else if (stage.id==='boss') openCh3Boss(stage);
  }
  else if (ch.id===4) openCh4Tower(stage); // 保留原游戏逻辑，后续替换
  else if (ch.id===5) openCh5Game(stage);
  else if (ch.id===6) openCh6Empty(stage);
  else if (ch.id===9 || ch.id===10) openCh9Or10Empty(stage);
  else openChallengeGame('Ch'+ch.id, stage);
}

// ============================================================
// UNIVERSAL CHALLENGE GAME (for Ch3, Ch4, and other chapters)
// ============================================================
function openChallengeGame(label, stage) {
  const ch = currentChapter;
  const concepts = CONCEPTS_DATA.filter(c=>c.chapter===ch.id);
  let questions = [];
  concepts.forEach(c=>{ (c.exercises||[]).forEach(ex=>{ if ((ex.options||ex.opts||[]).length) questions.push({ conceptName:c.en, conceptZh:c.zh, q:ex.question_text||ex.q, ans:ex.correct_answer||ex.ans, opts:(ex.options||ex.opts||[]), expl:ex.explanation||ex.expl }); }); });
  if (!questions.length) { showToast('本章暂无选择题数据'); return; }
  questions = questions.sort(()=>Math.random()-.5).slice(0,10);
  let idx=0, score=0;
  const panel = document.getElementById('gamePanel');
  const isCh3 = ch.id===3;
  const gameBg = isCh3 ? 'background:url(assets/ch3-game-bg.png) center/cover;min-height:100vh;' : '';

  function renderQ() {
    if (idx >= questions.length) { renderDone(); return; }
    const q = questions[idx];
    const progressHTML = questions.map((_,i)=>`<div class="pd${i<idx?' done':''}${i===idx?' current':''}"></div>`).join('');
    const qcardStyle = isCh3 ? 'background:#fff;border-radius:16px;' : '';
    const optStyle = isCh3 ? 'background:rgba(255,255,255,.9);' : '';
    const backBtn = isCh3 ? `<button class="gh-close" onclick="closeGame();openChapter(3)" style="left:16px;right:auto;width:auto;padding:0 14px;border-radius:8px;background:rgba(255,255,255,.8);font-size:.8rem;font-weight:700">← 返回</button>` : '';
    panel.innerHTML = `<div class="game-header">${backBtn}<span class="gh-title">🎯 ${label} · ${stage.name}</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body" style="${gameBg}"><div class="progress-dots">${progressHTML}</div><div class="gb-score">🏆 <span id="cgScore">${score}</span>/${questions.length*10}</div>
    <div class="challenge-qcard" style="${qcardStyle}"><div class="cq-concept">📚 ${q.conceptName} · ${q.conceptZh} · ${idx+1}/${questions.length}</div><div class="cq-text">${q.q}</div></div>
    <div class="rhythm-choices" id="cgOptions">${q.opts.sort(()=>Math.random()-.5).map(o=>`<div class="rhythm-choice" style="${optStyle}" data-correct="${o.is_correct||o.c||0}" onclick="cgAnswer(this,${o.is_correct||o.c||0})">${o.option_label||o.l||''}. ${o.option_text||o.t||''}</div>`).join('')}</div>
    <div class="challenge-fb" id="cgFeedback"></div>
    <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="cgNext" onclick="cgNext()">下一题 →</button></div>`;
  }
  window.cgAnswer = function(el, correct) {
    document.querySelectorAll('#cgOptions .rhythm-choice').forEach(o=>o.style.pointerEvents='none');
    const fb = document.getElementById('cgFeedback'); const nb = document.getElementById('cgNext');
    if (correct) { el.style.borderColor='var(--green)'; el.style.background='var(--green-light)'; score+=10; document.getElementById('cgScore').textContent=score; fb.className='challenge-fb good show'; fb.textContent='✅ 正确！'+questions[idx].expl; addXP(10,true); }
    else { el.style.borderColor='var(--red)'; el.style.background='var(--red-light)'; fb.className='challenge-fb bad show'; fb.textContent='❌ 错误！'+questions[idx].expl; document.querySelectorAll('#cgOptions .rhythm-choice').forEach(o=>{if(o.dataset.correct==='1'){o.style.borderColor='var(--green)';o.style.background='var(--green-light)';}}); }
    nb.style.display='block';
    // 显示狗狗反馈动画
    const dogOverlay = document.getElementById('dogFeedback');
    const dogImg = document.getElementById('dogFeedbackImg');
    dogImg.src = correct ? 'assets/dog-correct.gif' : 'assets/dog-wrong.gif';
    dogOverlay.classList.add('show');
  };
  window.cgNext = function() { idx++; renderQ(); };
  function renderDone() {
    const pct = score/(questions.length*10); const stars = pct>=.9?'⭐⭐⭐':pct>=.6?'⭐⭐':pct>=.3?'⭐':'';
    stageProgress[ch.id+'_'+stage.id]=true; save(); addXP(Math.floor(score/2));
    const doneStyle = isCh3 ? 'color:#fff;' : '';
    panel.innerHTML += `<div style="text-align:center;padding:16px"><p style="font-size:2rem">${pct>=.9?'🏆':pct>=.6?'🎉':'💪'}</p><p style="font-size:1.3rem;font-weight:900;color:var(--green)">${stars}</p><p style="${doneStyle}">得分: <strong style="${doneStyle}">${score}</strong>/${questions.length*10} (${Math.round(pct*100)}%)</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${ch.id})">返回关卡</button></div>`;
  }
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  gameState = { questions, idx, score };
  renderQ();
}




// ============================================================
// Ch3 STAGE 4 — BOSS试炼 (Textbook Tasks)
// ============================================================
function openCh3Boss(stage) {
  const panel = document.getElementById('gamePanel');
  // Selected textbook task questions — moderate, not too complex
  const bossQuestions = [
    {q:'以下哪个词以浊音(+V)结尾？',opts:['crash','smack','bang','splat'],ans:2,concept:'清浊辨识',expl:'bang [bæŋ] 以浊软腭鼻音[ŋ]结尾；crash[ʃ], smack[k], splat[t] 均以清音结尾。'},
    {q:'"thigh" 的首音 [θ] 属于哪种发音方法？',opts:['塞音','擦音','鼻音','流音'],ans:1,concept:'发音方法',expl:'[θ] 是清齿擦音(fricative)——气流从舌齿窄缝挤出产生摩擦。'},
    {q:'"chip" 的正确IPA转写是？',opts:['[kɪp]','[tʃɪp]','[ʃɪp]','[dʒɪp]'],ans:1,concept:'IPA转写',expl:'chip=[tʃɪp]。[tʃ]是清硬腭塞擦音，注意不要与[ʃ](ship)或[dʒ](jeep)混淆。'},
    {q:'"knee" 的首音 [n] 的发音部位是？',opts:['双唇','唇齿','齿龈','软腭'],ans:2,concept:'发音部位',expl:'[n]是浊齿龈鼻音——舌尖接触齿龈(alveolar)。注意knee的k不发音。'},
    {q:'以下哪个词的IPA转写包含双元音？',opts:['cat','sit','face','cup'],ans:2,concept:'元音辨识',expl:'face=[feɪs]，包含双元音[eɪ]。[æ][ɪ][ʌ]都是单元音。'},
    {q:'"judge" 的首音 [dʒ] 属于？',opts:['清塞音','浊塞音','清塞擦音','浊塞擦音'],ans:3,concept:'发音方法',expl:'[dʒ]是浊硬腭塞擦音(voiced palatal affricate)——先塞后擦+声带振动。'},
    {q:'哪个词的IPA是 [ðiz]？',opts:['this','these','those','thus'],ans:1,concept:'IPA解码',expl:'[ðiz]=these。[ð]是浊齿擦音，[i]是高前元音，[z]是浊齿龈擦音。'},
    {q:'以下关于鼻音的说法哪项正确？',opts:['鼻音可以是清音','英语中所有鼻音都是浊音','鼻音属于阻塞音','英语只有两个鼻音'],ans:1,concept:'鼻音特征',expl:'英语中[m][n][ŋ]三个鼻音全部是浊音(声带振动)。鼻音属于响音(sonorant)，不是阻塞音(obstruent)。'}
  ];
  let idx=0, score=0;
  const shuffled = bossQuestions.sort(()=>Math.random()-.5).slice(0,8);
  
  function renderBossQ() {
    if (idx>=shuffled.length) { renderBossDone(); return; }
    const q = shuffled[idx];
    panel.innerHTML = `<div class="game-header"><span class="gh-title">👹 BOSS试炼 · 教材综合挑战</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body">
      <div class="progress-dots">${shuffled.map((_,i)=>`<div class="pd${i<idx?' done':''}${i===idx?' current':''}"></div>`).join('')}</div>
      <div class="gb-score">🏆 <span id="bossScore2">${score}</span>/${shuffled.length*10}</div>
      <div class="challenge-qcard">
        <div class="cq-concept">📚 ${q.concept} · 第${idx+1}/${shuffled.length}题</div>
        <div class="cq-text">${q.q}</div></div>
      <div class="rhythm-choices" id="bossOpts2">${q.opts.map((o,i)=>`<div class="rhythm-choice" data-correct="${i===q.ans?1:0}" onclick="ch3BossAnswer(this,${i===q.ans})">${o}</div>`).join('')}</div>
      <div class="challenge-fb" id="bossFb2"></div>
      <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="bossNext2" onclick="ch3BossNext()">下一题 →</button></div>`;
  }
  window.ch3BossAnswer = function(el,correct) {
    document.querySelectorAll('#bossOpts2 .rhythm-choice').forEach(o=>o.style.pointerEvents='none');
    if(correct){el.style.borderColor='var(--green)';el.style.background='var(--green-light)';score+=10;addXP(10,true);document.getElementById('bossScore2').textContent=score;}
    else{el.style.borderColor='var(--red)';el.style.background='var(--red-light)';document.querySelectorAll('#bossOpts2 .rhythm-choice').forEach(o=>{if(o.dataset.correct==='1'){o.style.borderColor='var(--green)';o.style.background='var(--green-light)';}});}
    const fb=document.getElementById('bossFb2');fb.innerHTML=(correct?'✅ 正确！':'❌ 错误！')+' '+shuffled[idx].expl;fb.className='challenge-fb '+(correct?'good':'bad')+' show';
    document.getElementById('bossNext2').style.display='block';
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
  };
  window.ch3BossNext = function(){idx++;renderBossQ();};
  function renderBossDone(){
    const pct=score/(shuffled.length*10);const stars=pct>=.9?'⭐⭐⭐':pct>=.6?'⭐⭐':pct>=.3?'⭐':'';
    stageProgress[currentChapter.id+'_'+stage.id]=true;save();addXP(Math.floor(score/2));
    panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:3rem">👑</p><p style="font-size:1.3rem;font-weight:900;color:var(--gold)">BOSS击破！</p><div style="font-size:2rem">${stars}</div><p>得分: ${score}/${shuffled.length*10}(${Math.round(pct*100)}%)</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`;
  }
  document.getElementById('gameOverlay').classList.add('active');document.body.style.overflow='hidden';
  renderBossQ();
}

// ============================================================
// Ch3 STAGE 3 — 高阶解谜 (Textbook Study Questions)
// ============================================================
function openCh3Advanced(stage) {
  const panel = document.getElementById('gamePanel');
  panel.innerHTML = `<div class="game-header"><button class="gh-close" onclick="closeGame();openChapter(3)" style="left:16px;right:auto;width:auto;padding:0 14px;border-radius:8px;background:rgba(255,255,255,.8);font-size:.8rem;font-weight:700">← 返回</button><span class="gh-title">🧩 ${stage.name} · 天坛回音壁</span><button class="gh-close" onclick="closeGame()">✕</button></div>
  <div class="game-body" style="text-align:center;padding:40px"><p style="font-size:3rem">🧩</p><p style="font-weight:700;color:var(--muted)">暂无题目，请先学习知识图鉴</p></div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  return;
  const rounds_old = [
    { // Round 1: Voiced/Voiceless sorting
      title:'清浊尾音辨识', desc:'判断下列单词以清音(–V)还是浊音(+V)结尾', type:'binary',
      items:[
        {word:'crash',q:'crash 结尾是清音(–V)还是浊音(+V)？',ans:'–V',hint:'[ʃ] 声带不振动',expl:'[kræʃ] — 以清硬腭擦音[ʃ]结尾，声带不振动。'},
        {word:'bang',q:'bang 结尾是清音(–V)还是浊音(+V)？',ans:'+V',hint:'[ŋ] 鼻音都是浊音',expl:'[bæŋ] — 以浊软腭鼻音[ŋ]结尾。所有鼻音都是浊音。'},
        {word:'fizz',q:'fizz 结尾是清音(–V)还是浊音(+V)？',ans:'+V',hint:'[z] 声带振动',expl:'[fɪz] — 以浊齿龈擦音[z]结尾，声带振动。'},
        {word:'smack',q:'smack 结尾是清音(–V)还是浊音(+V)？',ans:'–V',hint:'[k] 声带不振动',expl:'[smæk] — 以清软腭塞音[k]结尾，声带不振动。'},
        {word:'thud',q:'thud 结尾是清音(–V)还是浊音(+V)？',ans:'+V',hint:'[d] 声带振动',expl:'[θʌd] — 以浊齿龈塞音[d]结尾，声带振动。'}
      ]
    },
    { // Round 2: Place of articulation (body parts)
      title:'发音部位辨识', desc:'下列身体部位词汇的首音发音部位是什么？', type:'choice',
      items:[
        {q:'calf 的首音 [k] 的发音部位是？',opts:['双唇','齿龈','软腭','声门'],ans:2,expl:'[k] 是清软腭塞音——舌后部接触软腭(velum)。'},
        {q:'thigh 的首音 [θ] 的发音部位是？',opts:['双唇','齿','齿龈','硬腭'],ans:1,expl:'[θ] 是清齿擦音——舌尖置于上下齿之间(dental)。'},
        {q:'chin 的首音 [tʃ] 的发音部位是？',opts:['齿龈','硬腭','软腭','双唇'],ans:1,expl:'[tʃ] 是清硬腭塞擦音——舌面抬起靠近硬腭(palatal)。'},
        {q:'mouth 的首音 [m] 的发音部位是？',opts:['唇齿','齿龈','软腭','双唇'],ans:3,expl:'[m] 是浊双唇鼻音——双唇闭合(bilabial)。'},
        {q:'foot 的首音 [f] 的发音部位是？',opts:['双唇','唇齿','齿','齿龈'],ans:1,expl:'[f] 是清唇齿擦音——上齿接触下唇(labiodental)。'}
      ]
    },
    { // Round 3: IPA → English words
      title:'音标解码', desc:'根据IPA音标写出对应的英文单词', type:'fill',
      items:[
        {ipa:'[baɪk]',ans:'bike',hint:'两个轮子的交通工具',expl:'[baɪk] = bike (自行车)。双元音[aɪ]+清塞音[k]。'},
        {ipa:'[feɪs]',ans:'face',hint:'你每天早上洗的那部分',expl:'[feɪs] = face (脸)。双元音[eɪ]+清擦音[s]。'},
        {ipa:'[tʃip]',ans:'chip',hint:'薯片或计算机元件',expl:'[tʃip] = chip (薯片/芯片)。塞擦音[tʃ]+高前元音[i]+清塞音[p]。'},
        {ipa:'[kju]',ans:'cue',hint:'台球杆或信号',expl:'[kju] = cue (提示/球杆)。滑音[j]在这里不是元音。'},
        {ipa:'[haʊl]',ans:'howl',hint:'狼的叫声',expl:'[haʊl] = howl (嚎叫)。双元音[aʊ]+流音[l]。'}
      ]
    }
  ];
  let round=0, score=0, rIdx=0;
  const panelEl = document.getElementById('gameOverlay');
  
  function renderRound() {
    const r = rounds[round];
    rIdx = 0; let item = r.items[0];
    let qHTML = '';
    if (r.type==='binary') {
      qHTML = `<div class="puzzle-target" style="font-size:1.3rem">🔊 ${item.word}</div>
        <div class="rhythm-choices"><div class="rhythm-choice" onclick="ch3AdvAnswer('–V')">🔇 清音 –V<br><small>声带不振动</small></div><div class="rhythm-choice" onclick="ch3AdvAnswer('+V')">🔊 浊音 +V<br><small>声带振动</small></div></div>`;
    } else if (r.type==='choice') {
      qHTML = `<div class="puzzle-target">${item.q}</div>
        <div class="rhythm-choices" style="grid-template-columns:1fr 1fr">${item.opts.map((o,i)=>`<div class="rhythm-choice" onclick="ch3AdvAnswer(${i})">${o}</div>`).join('')}</div>`;
    } else if (r.type==='fill') {
      qHTML = `<div class="puzzle-target" style="font-size:1.5rem;font-family:monospace">${item.ipa}</div>
        <div style="font-size:.85rem;color:var(--muted);text-align:center;margin-bottom:8px">💡 ${item.hint}</div>
        <div style="display:flex;gap:8px"><input id="ch3FillInput" style="flex:1;padding:12px 16px;border-radius:8px;border:2px solid #e5e5dc;font-size:1.1rem;text-align:center;font-family:inherit" placeholder="输入英文单词..."><button onclick="ch3AdvAnswer(null)" style="padding:12px 24px;border-radius:8px;background:var(--green);color:#fff;font-weight:700;font-size:1rem">提交</button></div>`;
    }
    panel.innerHTML = `<div class="game-header"><span class="gh-title">🧩 高阶解谜 · ${r.title}</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body">
      <div class="progress-dots">${rounds.map((_,i)=>`<div class="pd${i<round?' done':''}${i===round?' current':''}"></div>`).join('')}</div>
      <div class="gb-score">💎 <span id="ch3AdvScore">${score}</span></div>
      <div style="text-align:center;font-weight:700;margin-bottom:8px">${r.desc} · ${rIdx+1}/${r.items.length}</div>
      ${qHTML}
      <div class="challenge-fb" id="ch3AdvFb"></div>
      <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="ch3AdvNext" onclick="ch3AdvNext()">下一题 →</button>
    </div>`;
    window._ch3adv = {rounds,round,rIdx,score,stage};
  }
  
  window.ch3AdvAnswer = function(answer) {
    const st = window._ch3adv; const r = st.rounds[st.round];
    let item = r.items[st.rIdx], correct = false;
    if (r.type==='fill') {
      const input = document.getElementById('ch3FillInput');
      answer = (input?.value||'').trim().toLowerCase();
      correct = answer === item.ans;
      if (input) { input.disabled=true; input.style.borderColor=correct?'var(--green)':'var(--red)'; input.style.background=correct?'var(--green-light)':'var(--red-light)'; }
    } else {
      correct = answer === item.ans;
    }
    document.querySelectorAll('.rhythm-choice').forEach(o=>o.style.pointerEvents='none');
    if (correct) { st.score+=10; addXP(10,true); document.getElementById('ch3AdvScore').textContent=st.score; }
    const fb=document.getElementById('ch3AdvFb');
    fb.innerHTML=(correct?'✅ 正确！':'❌ '+(r.type==='fill'?`正确答案是 "${item.ans}"`:'错误！'))+' '+item.expl;
    fb.className='challenge-fb '+(correct?'good':'bad')+' show';
    document.getElementById('ch3AdvNext').style.display='block';
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
  };
  
  window.ch3AdvNext = function() {
    const st = window._ch3adv; st.rIdx++;
    if (st.rIdx >= st.rounds[st.round].items.length) {
      st.round++;
      if (st.round >= st.rounds.length) {
        stageProgress[currentChapter.id+'_'+st.stage.id]=true; save(); addXP(st.score);
        panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:2rem">🧩</p><p style="font-size:1.3rem;font-weight:900;color:var(--green)">高阶解谜通关！</p><p>得分: ${st.score}</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`;
      } else { renderRound(); }
    } else { renderRound(); }
  };
  
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  window._ch3adv = {rounds,round:0,rIdx:0,score:0,stage};
  renderRound();
}

// ============================================================
// Ch4 莱茵音素塔 — FULL GAME (4 stages)
// ============================================================
function openCh4Tower(stage) {
  const ch = currentChapter;
  if (stage.id === 'preview') { showToast('📖 预习浅探：请浏览下方知识图鉴，点击概念卡片查看详情'); return; }
  if (stage.id === 'basic') openCh4RuneMatch(stage);
  else if (stage.id === 'advanced') openCh4SyllableTower(stage);
  else if (stage.id === 'boss') openCh4BossTrial(stage);
}

// ============================================================
// STAGE 2: 符文配对 — Phoneme Pair Elimination
// ============================================================
function openCh4RuneMatch(stage) {
  const concepts = CONCEPTS_DATA.filter(c=>c.chapter===4);
  // Build phoneme pairs from real data + standard pairs
  const pairs = [
    {a:'/p/',b:'/b/',desc:'清浊对立·双唇塞音',done:false},{a:'/t/',b:'/d/',desc:'清浊对立·齿龈塞音',done:false},
    {a:'/k/',b:'/g/',desc:'清浊对立·软腭塞音',done:false},{a:'/f/',b:'/v/',desc:'清浊对立·唇齿擦音',done:false},
    {a:'/s/',b:'/z/',desc:'清浊对立·齿龈擦音',done:false},{a:'/θ/',b:'/ð/',desc:'清浊对立·齿擦音',done:false},
    {a:'/ʃ/',b:'/ʒ/',desc:'清浊对立·硬腭擦音',done:false},{a:'/tʃ/',b:'/dʒ/',desc:'清浊对立·硬腭塞擦音',done:false}
  ];
  // Round 1: 8 pairs (16 cells, 4x4 grid)
  let round = 1, totalRounds = 3;
  let pairSets = [pairs.slice(0,4), pairs.slice(0,6), pairs]; // 4→6→8 pairs per round
  let currentPairs = pairSets[0];
  let matched = 0, selected = null, score = 0;
  const panel = document.getElementById('gamePanel');
  
  function renderRound() {
    currentPairs = pairSets[round-1];
    currentPairs.forEach(p=>p.done=false);
    matched = 0; selected = null;
    const cells = currentPairs.flatMap(p=>[p.a,p.b]).sort(()=>Math.random()-.5);
    const gridCols = round===1?4:round===2?4:4;
    document.querySelectorAll('#gamePanel .pd').forEach((d,i)=>{ d.classList.remove('done'); if(i<round-1)d.classList.add('done'); });
    panel.innerHTML = `<div class="game-header"><span class="gh-title">🧩 符文配对 · 第${round}/${totalRounds}轮</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body">
      <div class="progress-dots">${Array.from({length:totalRounds},(_,i)=>`<div class="pd${i<round-1?' done':''}${i===round-1?' current':''}"></div>`).join('')}</div>
      <div class="gb-score">💎 符文 <span id="runeScore">${score}</span></div>
      <div class="puzzle-target">🔮 第${round}轮：找到${currentPairs.length}对互补的清浊音位符文并消除它们！<br><small style="opacity:.7">点击两个配对的符文（清/浊对）来消除</small></div>
      <div class="puzzle-grid" style="grid-template-columns:repeat(${gridCols},1fr)" id="puzzleGrid">${cells.map((c,i)=>`<div class="puzzle-cell" data-idx="${i}" data-val="${c}" onclick="runeTap(this)">${c}</div>`).join('')}</div>
      <p style="text-align:center;font-weight:700;margin-top:8px" id="runeStatus">已消除: <span style="color:var(--ch4)">0</span>/${currentPairs.length}对 | 剩余: ${cells.length}个符文</p>
    </div>`;
    window.runeState = { currentPairs, matched, selected, score, round, totalRounds, pairSets, stage };
  }
  window.runeTap = function(el) {
    const rs = window.runeState;
    if (el.classList.contains('matched')) return;
    const val = el.dataset.val;
    const pair = rs.currentPairs.find(p=>p.a===val||p.b===val);
    if (!pair || pair.done) return;
    const partnerVal = val===pair.a ? pair.b : pair.a;
    const partnerEl = document.querySelector(`#puzzleGrid [data-val="${CSS.escape(partnerVal)}"]:not(.matched)`);
    
    if (rs.selected === el) { el.classList.remove('selected'); rs.selected=null; return; }
    if (rs.selected) {
      const selPair = rs.currentPairs.find(p=>p.a===rs.selected.dataset.val||p.b===rs.selected.dataset.val);
      if (selPair===pair && partnerEl) {
        el.classList.add('matched'); partnerEl.classList.add('matched');
        if (rs.selected!==el) rs.selected.classList.add('matched');
        pair.done=true; rs.matched++; rs.score+=5; addXP(5,true);
        document.getElementById('runeScore').textContent=rs.score;
        const remaining = document.querySelectorAll('#puzzleGrid .puzzle-cell:not(.matched)').length;
        document.getElementById('runeStatus').innerHTML='已消除: <span style="color:var(--ch4)">'+rs.matched+'</span>/'+rs.currentPairs.length+'对 | 剩余: '+remaining+'个符文';
        if (rs.matched===rs.currentPairs.length) {
          setTimeout(()=>{
            if (rs.round < rs.totalRounds) {
              rs.round++; renderRound();
            } else {
              stageProgress[currentChapter.id+'_'+rs.stage.id]=true; save(); addXP(rs.score);
              panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:2rem">🏆</p><p style="font-size:1.3rem;font-weight:900;color:var(--green)">符文塔二层通关！</p><p>符文得分: ${rs.score}</p><p style="color:var(--muted)">解锁下一阶段：音节搭建塔</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`;
            }
          }, 500);
        }
      }
      rs.selected.classList.remove('selected'); rs.selected=null;
    } else { el.classList.add('selected'); rs.selected=el; }
  };
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  window.runeState = { currentPairs, matched, selected, score, round, totalRounds, pairSets, stage };
}

// ============================================================
// STAGE 3: 音节搭建塔 — Syllable Construction Tower
// ============================================================
function openCh4SyllableTower(stage) {
  // Define legal English syllable templates and pieces
  const onsets = ['', 'p','b','t','d','k','g','f','v','s','z','ʃ','h','m','n','l','r','w','j','θ','ð','sp','st','sk','sl','sm','sn','pl','pr','tr','kr','kl','br','dr','gr','gl','fl','fr','θr','ʃr','spl','spr','str','skr','skw'];
  const nuclei = ['iː','ɪ','eɪ','ɛ','æ','ə','ʌ','uː','ʊ','oʊ','ɔː','ɑ','aɪ','aʊ','ɔɪ'];
  const codas = ['', 'p','b','t','d','k','g','f','v','s','z','ʃ','m','n','ŋ','l','r','θ','ð','st','ks','ŋk','nd','nt','ld','lt','mp'];
  
  // Challenge words — student must build these using onset+nucleus+coda
  const challenges = [
    {word:'cat', hint:'🐱 会喵喵叫的动物', onset:'k', nucleus:'æ', coda:'t', ipa:'/kæt/'},
    {word:'string', hint:'🎸 吉他上的细线', onset:'str', nucleus:'ɪ', coda:'ŋ', ipa:'/strɪŋ/'},
    {word:'splash', hint:'💦 跳进水里发出的声音', onset:'spl', nucleus:'æ', coda:'ʃ', ipa:'/splæʃ/'},
    {word:'go', hint:'🚶 移动、出发（最简单的音节类型CV）', onset:'g', nucleus:'oʊ', coda:'', ipa:'/ɡoʊ/'},
    {word:'think', hint:'🤔 用大脑思考', onset:'θ', nucleus:'ɪ', coda:'ŋk', ipa:'/θɪŋk/'},
    {word:'moon', hint:'🌙 夜晚天空中的亮球', onset:'m', nucleus:'uː', coda:'n', ipa:'/muːn/'},
    {word:'sixths', hint:'🔢 序数词"第六"的复数（四辅音韵尾！）', onset:'s', nucleus:'ɪ', coda:'ksθs', ipa:'/sɪksθs/'},
  ];
  let cIdx=0, score=0, built={onset:'',nucleus:'',coda:''};
  const panel = document.getElementById('gamePanel');
  
  function renderTowerRound() {
    const ch = challenges[cIdx];
    built = {onset:'',nucleus:'',coda:''};
    // Pick pieces: include correct ones + distractors
    const onsetOpts = [ch.onset, ...onsets.filter(o=>o!==ch.onset&&o.length>=ch.onset.length-1&&o.length<=ch.onset.length+1).sort(()=>Math.random()-.5).slice(0,7)].sort(()=>Math.random()-.5);
    const nucleusOpts = [ch.nucleus, ...nuclei.filter(n=>n!==ch.nucleus).sort(()=>Math.random()-.5).slice(0,5)].sort(()=>Math.random()-.5);
    const codaOpts = ch.coda ? [ch.coda, ...codas.filter(c=>c!==ch.coda&&c.length>=Math.max(0,ch.coda.length-1)&&c.length<=ch.coda.length+1).sort(()=>Math.random()-.5).slice(0,6)].sort(()=>Math.random()-.5) : ['', ...codas.filter(c=>c).sort(()=>Math.random()-.5).slice(0,4)].sort(()=>Math.random()-.5);
    
    panel.innerHTML = `<div class="game-header"><span class="gh-title">🏗️ 音节搭建塔 · ${cIdx+1}/${challenges.length}</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body">
      <div class="progress-dots">${challenges.map((_,i)=>`<div class="pd${i<cIdx?' done':''}${i===cIdx?' current':''}"></div>`).join('')}</div>
      <div class="gb-score">🏗️ 塔层 <span id="towerScore">${score}</span></div>
      <div style="text-align:center;margin-bottom:12px">
        <div style="font-size:2rem;margin-bottom:4px">${ch.hint.split(' ')[0]}</div>
        <div style="font-weight:700;font-size:1rem">提示：${ch.hint.slice(ch.hint.indexOf(' ')+1)}</div>
        <div style="font-size:.8rem;color:var(--muted);margin-top:4px">目标IPA: ${ch.ipa}</div>
      </div>
      <div class="block-workspace" style="flex-direction:column;gap:12px">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center">
          <div style="text-align:center"><div style="font-size:.7rem;color:var(--muted);margin-bottom:4px">节首(Onset)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:400px">${onsetOpts.map(o=>`<div class="block-piece prefix" style="${built.onset===o?'outline:3px solid var(--green);outline-offset:2px':''}" onclick="sylPick('onset','${o}')">${o||'(零)'}</div>`).join('')}</div></div>
          <div style="text-align:center"><div style="font-size:.7rem;color:var(--muted);margin-bottom:4px">韵核(Nucleus)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${nucleusOpts.map(n=>`<div class="block-piece root" style="${built.nucleus===n?'outline:3px solid var(--green);outline-offset:2px':''}" onclick="sylPick('nucleus','${n}')">${n}</div>`).join('')}</div></div>
          <div style="text-align:center"><div style="font-size:.7rem;color:var(--muted);margin-bottom:4px">韵尾(Coda)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${codaOpts.map(c=>`<div class="block-piece suffix" style="${built.coda===c?'outline:3px solid var(--green);outline-offset:2px':''}" onclick="sylPick('coda','${c}')">${c||'(零)'}</div>`).join('')}</div></div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700">
          <span style="color:var(--blue)">${built.onset||'___'}</span>
          <span>+</span>
          <span style="color:var(--ch6)">${built.nucleus||'___'}</span>
          <span>+</span>
          <span style="color:var(--ch5)">${built.coda||'___'}</span>
          <span>=</span>
          <span style="font-size:1.5rem;color:var(--green)">${(built.onset&&built.nucleus!==''&&built.coda!=='')?built.onset+built.nucleus+built.coda:'???'}</span>
        </div>
      </div>
      <div class="block-result" id="towerResult"></div>
      <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="towerNext" onclick="nextTower()">🏗️ 提交搭建 →</button>
    </div>`;
    window.towerState = { challenges, cIdx, score, built, stage };
  }
  window.sylPick = function(type, val) {
    window.towerState.built[type] = val;
    renderTowerRound();
    // Auto-check if all 3 selected
    const b = window.towerState.built;
    if (b.onset && b.nucleus && b.coda!=='') {
      document.getElementById('towerNext').style.display='block';
      document.getElementById('towerNext').onclick = function() {
        const ch = window.towerState.challenges[window.towerState.cIdx];
        const builtWord = b.onset+b.nucleus+b.coda;
        const correct = builtWord===ch.onset+ch.nucleus+ch.coda;
        if (correct) {
          window.towerState.score+=15; addXP(15,true);
          document.getElementById('towerResult').innerHTML=`<div class="built-word">✅ 完美搭建！${ch.ipa} "${ch.word}"</div><div style="color:var(--muted)">音节结构：${b.onset?b.onset.length+'辅音节首 + ':'零节首 + '}韵核/${b.nucleus}/ + ${b.coda?b.coda.length+'辅音韵尾':'零韵尾(开音节)'}</div>`;
        } else {
          document.getElementById('towerResult').innerHTML=`<div style="color:var(--red);font-weight:700">❌ 音节崩塌！"${builtWord}" 不能表示"${ch.word}"</div><div style="color:var(--muted)">正确搭建：${ch.onset||'零节首'}+${ch.nucleus}+${ch.coda||'零韵尾'} = ${ch.ipa}</div>`;
        }
        const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
        document.getElementById('towerNext').textContent = '下一词 →';
        document.getElementById('towerNext').onclick = function() {
          window.towerState.cIdx++;
          if (window.towerState.cIdx >= window.towerState.challenges.length) {
            stageProgress[currentChapter.id+'_'+window.towerState.stage.id]=true; save(); addXP(window.towerState.score);
            panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:2rem">🏰</p><p style="font-size:1.3rem;font-weight:900;color:var(--green)">音节塔建成！共${window.towerState.challenges.length}层</p><p>建造得分: ${window.towerState.score}</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`;
          } else { renderTowerRound(); }
        };
      };
    } else { document.getElementById('towerNext').style.display='none'; }
  };
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  window.towerState = { challenges, cIdx:0, score:0, built:{onset:'',nucleus:'',coda:''}, stage };
  renderTowerRound();
}

// ============================================================
// STAGE 4: BOSS试炼 — 音位归纳谜题 + 综合挑战
// ============================================================
function openCh4BossTrial(stage) {
  const concepts = CONCEPTS_DATA.filter(c=>c.chapter===4);
  // Build a mixed challenge combining all Ch4 knowledge
  let questions = [];
  
  // Round 1: Assimilation vs Elision identification
  const processWords = [
    {ex:'have to → [hæftə]', type:'assimilation', hint:'/v/ → [f] (改变但没消失)'},
    {ex:'friendship → [frɛnʃɪp]', type:'elision', hint:'/d/ 完全消失'},
    {ex:'good morning → [ɡʊm mɔːnɪŋ]', type:'assimilation', hint:'/d/ → [m] (部位改变)'},
    {ex:'every → [ɛvri]', type:'elision', hint:'元音完全消失'},
    {ex:'did you → [dɪdʒə]', type:'assimilation', hint:'/d/+/j/ → [dʒ] (合并)'},
    {ex:'government → [ɡʌvmənt]', type:'elision', hint:'/n/ 在/m/后消失'},
    {ex:'ten bikes → [tɛm‿baɪks]', type:'assimilation', hint:'/n/ → [m] (跨词边界)'},
    {ex:'you and me → [ju‿ən‿mi]', type:'elision', hint:'/d/ 消失，and→[ən]'},
  ];
  
  // Round 2: Phoneme induction from word sets
  const inductionSets = [
    {words:'pat, bat, cat, fat, hat, mat, rat, sat, vat', question:'从这组词中，所有词共享的词尾部分/__æt/。出现在词首的不同辅音/p,b,k,f,h,m,r,s,v/各自产生不同的词。这证明了什么？', answer:'这些辅音在/__æt/环境中形成对比分布(contrastive distribution)，因此它们是英语中的9个独立辅音音位。'},
    {words:'big, pig, rig, fig, dig, wig', question:'这六个词共享词框/__ɪɡ/。词首辅音/b,p,r,f,d,w/在同一个/__ɪɡ/环境中各自产生不同的英语词。这个最小对立组证明了什么？', answer:'这六个辅音/b,p,r,f,d,w/处于对比分布，它们都是英语中的独立音位。这是最小对立组(Minimal Set)的经典案例——一组词在同一位置轮流替换一个音位，每个替换都产生一个不同的英语词。'},
  ];
  
  let round=0, score=0, totalRounds=3;
  const processQ = processWords.sort(()=>Math.random()-.5).slice(0,6);
  let pIdx=0;
  
  const panel = document.getElementById('gamePanel');
  
  function renderBossRound() {
    if (round===0) {
      // Assimilation vs Elision round
      const pw = processQ[pIdx];
      panel.innerHTML = `<div class="game-header"><span class="gh-title">👹 BOSS试炼 · 音变密室 第1/3关</span><button class="gh-close" onclick="closeGame()">✕</button></div>
      <div class="game-body">
        <div class="progress-dots">${Array.from({length:totalRounds},(_,i)=>`<div class="pd${i<round?' done':''}${i===round?' current':''}"></div>`).join('')}</div>
        <div class="gb-score">🏆 BOSS血量 <span id="bossScore">${score}</span></div>
        <div class="puzzle-target">🔮 音变密室：判断以下音变是 <b style="color:var(--ch4)">同化(Assimilation)</b> 还是 <b style="color:var(--red)">省略(Elision)</b>？<br><small>提示：声音改变了=同化 | 声音消失了=省略</small></div>
        <div style="text-align:center;font-size:1.8rem;font-weight:900;margin:20px 0;font-family:monospace">${pw.ex}</div>
        <div style="font-size:.85rem;color:var(--muted);text-align:center;margin-bottom:12px">💡 ${pw.hint}</div>
        <div class="rhythm-choices">
          <div class="rhythm-choice" onclick="bossAnswer('assimilation',this)" style="font-size:1.1rem">🔄 同化 Assimilation</div>
          <div class="rhythm-choice" onclick="bossAnswer('elision',this)" style="font-size:1.1rem">🗑️ 省略 Elision</div>
        </div>
        <div class="challenge-fb" id="bossFb"></div>
        <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="bossNext" onclick="bossNext()">继续 →</button>
      </div>`;
      window.bossState = { round:0, pIdx, processQ, inductionSets, score, totalRounds, stage, questions };
    } else if (round===1) {
      // Induction round 1
      const iset = inductionSets[0];
      panel.innerHTML = `<div class="game-header"><span class="gh-title">👹 BOSS试炼 · 音位归纳 第2/3关</span><button class="gh-close" onclick="closeGame()">✕</button></div>
      <div class="game-body">
        <div class="progress-dots">${Array.from({length:totalRounds},(_,i)=>`<div class="pd${i<round?' done':''}${i===round?' current':''}"></div>`).join('')}</div>
        <div class="gb-score">🏆 BOSS血量 <span id="bossScore">${score}</span></div>
        <div class="puzzle-target">🔮 音位归纳谜题：分析以下词集，回答音系学问题</div>
        <div style="background:#fafaf6;border-radius:var(--radius);padding:16px;margin-bottom:12px">
          <div style="font-size:1.5rem;font-weight:900;text-align:center;margin-bottom:8px">${iset.words}</div>
          <div style="font-weight:700;text-align:center;color:var(--ch4)">${iset.question}</div>
        </div>
        <div class="rhythm-choices" style="grid-template-columns:1fr">
          <div class="rhythm-choice" onclick="bossAnswer('correct',this)" style="font-size:.9rem">✅ 这些辅音处于对比分布——它们是9个独立音位，因为在同一位置/__æt/替换它们产生9个不同英语词</div>
          <div class="rhythm-choice" onclick="bossAnswer('wrong',this)" style="font-size:.9rem">❌ 这些辅音是同一音位的变体——它们只是同一音位/p/在不同位置的不同表现</div>
        </div>
        <div class="challenge-fb" id="bossFb"></div>
        <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="bossNext" onclick="bossNext()">继续 →</button>
      </div>`;
      window.bossState.round=1; window.bossState.inductionIdx=0;
    } else if (round===2) {
      // Final: random MCQs from Ch4
      let allMCQs = [];
      concepts.forEach(c=>{ (c.exercises||[]).forEach(ex=>{ if ((ex.options||ex.opts||[]).length) allMCQs.push({conceptName:c.en, q:ex.question_text||ex.q, ans:ex.correct_answer||ex.ans, opts:(ex.options||ex.opts||[]), expl:ex.explanation||ex.expl}); }); });
      allMCQs = allMCQs.sort(()=>Math.random()-.5).slice(0,5);
      const q = allMCQs[0];
      panel.innerHTML = `<div class="game-header"><span class="gh-title">👹 BOSS试炼 · 终极挑战 第3/3关</span><button class="gh-close" onclick="closeGame()">✕</button></div>
      <div class="game-body">
        <div class="progress-dots">${Array.from({length:totalRounds},(_,i)=>`<div class="pd${i<round?' done':''}${i===round?' current':''}"></div>`).join('')}</div>
        <div class="gb-score">🏆 BOSS血量 <span id="bossScore">${score}</span></div>
        <div class="puzzle-target">🔮 终极试炼：随机音系学选择题 · 第1/5题</div>
        <div class="challenge-qcard"><div class="cq-concept">📚 ${q.conceptName}</div><div class="cq-text">${q.q}</div></div>
        <div class="rhythm-choices" id="bossOpts">${q.opts.sort(()=>Math.random()-.5).map(o=>`<div class="rhythm-choice" data-correct="${o.is_correct||o.c||0}" onclick="bossMCQAnswer(this,${o.is_correct||o.c||0})">${o.option_label||o.l||''}. ${o.option_text||o.t||''}</div>`).join('')}</div>
        <div class="challenge-fb" id="bossFb"></div>
        <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="bossNext" onclick="bossNext()">继续 →</button>
      </div>`;
      window.bossState = { ...window.bossState, round:2, mcqs:allMCQs, mcqIdx:0 };
    }
  }
  
  window.bossAnswer = function(answer, el) {
    const bs = window.bossState;
    let correct = false, fbText = '';
    if (bs.round===0) {
      const pw = bs.processQ[bs.pIdx];
      correct = answer===pw.type;
      fbText = correct ? `✅ 正确！${pw.ex} —— ${pw.type==='assimilation'?'这是同化：音段改变了特征但依然存在(位置还有声音)':'这是省略：音段完全消失了(原位置没有声音了)'}` : `❌ 错误！${pw.ex}是<b>${pw.type==='assimilation'?'同化Assimilation':'省略Elision'}</b>而不是${answer==='assimilation'?'同化':'省略'}。${pw.hint}`;
    } else if (bs.round===1) {
      correct = answer==='correct';
      fbText = correct ? `✅ 正确！${bs.inductionSets[0].answer}` : `❌ 错误！这些辅音确实是独立音位——它们在同一环境中形成了对比分布。如果是同一音位的变体，替换不会产生不同的英语词。`;
    }
    document.querySelectorAll('.rhythm-choices .rhythm-choice').forEach(o=>o.style.pointerEvents='none');
    el.style.borderColor=correct?'var(--green)':'var(--red)'; el.style.background=correct?'var(--green-light)':'var(--red-light)';
    if (correct) { bs.score+=20; addXP(20,true); document.getElementById('bossScore').textContent=bs.score; }
    const fb=document.getElementById('bossFb'); fb.innerHTML=fbText; fb.className='challenge-fb '+(correct?'good':'bad')+' show';
    document.getElementById('bossNext').style.display='block';
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
  };
  
  window.bossMCQAnswer = function(el, correct) {
    document.querySelectorAll('#bossOpts .rhythm-choice').forEach(o=>o.style.pointerEvents='none');
    const bs = window.bossState;
    const q = bs.mcqs[bs.mcqIdx];
    if (correct) { el.style.borderColor='var(--green)'; el.style.background='var(--green-light)'; bs.score+=15; addXP(15,true); document.getElementById('bossScore').textContent=bs.score; }
    else { el.style.borderColor='var(--red)'; el.style.background='var(--red-light)'; document.querySelectorAll('#bossOpts .rhythm-choice').forEach(o=>{if(o.dataset.correct==='1'){o.style.borderColor='var(--green)';o.style.background='var(--green-light)';}}); }
    const fb=document.getElementById('bossFb'); fb.innerHTML=(correct?'✅ 正确！':'❌ 错误！')+' '+q.expl; fb.className='challenge-fb '+(correct?'good':'bad')+' show';
    document.getElementById('bossNext').style.display='block';
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
  };
  
  window.bossNext = function() {
    const bs = window.bossState;
    if (bs.round===0) { bs.pIdx++; if (bs.pIdx>=bs.processQ.length) { bs.round=1; bs.pIdx=0; } }
    else if (bs.round===1) { bs.round=2; bs.mcqIdx=0; }
    else if (bs.round===2) { bs.mcqIdx++; if (bs.mcqIdx>=bs.mcqs.length) { bs.round=3; } }
    
    if (bs.round>=3) {
      stageProgress[currentChapter.id+'_'+bs.stage.id]=true; save(); try { saveStageResult(currentChapter.id, bs.stage.id, bs.score, 100, []); } catch(e) {}; addXP(bs.score);
      panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:3rem">👑</p><p style="font-size:1.5rem;font-weight:900;color:var(--gold)">BOSS试炼通关！</p><p>最终得分: ${bs.score}</p><p style="color:var(--green)">🏆 莱茵音素塔全部四阶段已征服！</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`;
    } else { renderBossRound(); }
  };
  
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  window.bossState = { round:0, pIdx:0, processQ, inductionSets, score:0, totalRounds, stage };
  renderBossRound();
}

// ============================================================
// Ch6 EMPTY STAGE
// ============================================================
function openCh6Empty(stage) {
  const gameMap = {basic:'arena',advanced:'tt',extra1:'intruder',extra2:'compare',extra3:'surgery'};
  const gid = gameMap[stage.id];
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = '';
  if (gid) {
    panel.innerHTML = `<iframe src="games/moscow/${gid}.html" style="position:fixed;inset:0;width:100vw;height:100vh;border:none;z-index:301"></iframe>
    <button onclick="closeGame()" style="position:fixed;top:12px;right:16px;z-index:302;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:1.2rem;cursor:pointer;border:none">✕</button>`;
  } else {
    panel.innerHTML = `<div class="game-header"><span class="gh-title">${stage.icon||'📋'} ${stage.name} · 红场词形宫殿</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body" style="text-align:center;padding:40px"><p style="font-size:3rem">${stage.icon||'📋'}</p><p style="font-weight:700;color:var(--muted)">暂无题目</p></div>`;
  }
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

function openCh9Or10Empty(stage) {
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = 'max-width:100vw;max-height:100vh;border-radius:0;background:transparent;box-shadow:none';
  panel.innerHTML = `<div class="game-header"><button class="gh-close" onclick="closeGame();openChapter(${currentChapter.id})" style="left:16px;right:auto;width:auto;padding:0 14px;border-radius:8px;background:rgba(255,255,255,.8);font-size:.8rem;font-weight:700">← 返回</button><span class="gh-title">${stage.icon||'📋'} ${stage.name} · ${currentChapter.tag}</span><button class="gh-close" onclick="closeGame()">✕</button></div>
  <div class="game-body" style="text-align:center;padding:40px"><p style="font-size:3rem">${stage.icon||'📋'}</p><p style="font-weight:700;color:var(--muted)">暂无题目，敬请期待</p></div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
}

// ============================================================
// Ch5 BUILDING GAME
// ============================================================
function openCh5Game(stage) {
  const advancedChallenges = [
    { prompt:'构建意为"再次加热"的词', prefix:'re-', root:'heat', suffix:'', result:'reheat', meaning:'再次加热' },
    { prompt:'构建意为"不可相信的"的词', prefix:'un-', root:'believ', suffix:'-able', result:'unbelievable', meaning:'难以置信的' },
    { prompt:'构建意为"快乐的状态"的词', prefix:'', root:'happy', suffix:'-ness', result:'happiness', meaning:'幸福/快乐' },
    { prompt:'构建意为"行为/动作"的词（词根act+后缀）', prefix:'', root:'act', suffix:'-ion', result:'action', meaning:'行动/行为' },
  ];
  const panel = document.getElementById('gamePanel');
  panel.style.cssText = '';
  const gameMap = {basic:'arena',advanced:'tt',extra1:'intruder',extra2:'compare'};
  const gid = gameMap[stage.id];
  if (gid) {
    panel.innerHTML = `<iframe src="games/paris/${gid}.html" style="position:fixed;inset:0;width:100vw;height:100vh;border:none;z-index:301"></iframe>
    <button onclick="closeGame()" style="position:fixed;top:12px;right:16px;z-index:302;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:1.2rem;cursor:pointer;border:none">✕</button>`;
    document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
    return;
  }
  const challenges = advancedChallenges;
  let cIdx=0;
  panel.innerHTML = `<div class="game-header"><span class="gh-title">🏗️ ${stage.name} · 塞纳构词小馆</span><button class="gh-close" onclick="closeGame()">✕</button></div>
  <div class="game-body"><div class="progress-dots">${challenges.map((_,i)=>`<div class="pd" id="bpd${i}"></div>`).join('')}</div>
  <div class="gb-score">🧱 词条 <span id="buildScore">1/${challenges.length}</span></div>
  <div style="text-align:center;font-weight:700;margin-bottom:12px" id="buildPrompt">${challenges[0].prompt}</div>
  <div class="block-workspace" id="blockWorkspace">
    <div class="block-slot" id="slotPrefix" onclick="clearSlot('prefix')">前缀</div><span>+</span>
    <div class="block-slot" id="slotRoot" onclick="clearSlot('root')">词根</div><span>+</span>
    <div class="block-slot" id="slotSuffix" onclick="clearSlot('suffix')">后缀</div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:12px" id="blockPieces"></div>
  <div class="block-result" id="blockResult"></div>
  <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="buildNext" onclick="nextBuild()">提交 ✓</button></div>`;
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  gameState = { challenges, cIdx:0, built:{prefix:'',root:'',suffix:''}, stage, score:0 };
  renderBuildRound();
}
function renderBuildRound() {
  const ch = gameState.challenges[gameState.cIdx];
  gameState.built = {prefix:'',root:'',suffix:''};
  document.getElementById('buildPrompt').textContent = ch.prompt;
  ['prefix','root','suffix'].forEach(k=>{ const s=document.getElementById('slot'+k.charAt(0).toUpperCase()+k.slice(1)); s.classList.remove('filled'); s.textContent=k==='prefix'?'前缀':k==='root'?'词根':'后缀'; });
  document.getElementById('blockResult').innerHTML=''; document.getElementById('buildNext').style.display='none';
  const pieces = [];
  if (ch.prefix) pieces.push({text:ch.prefix,type:'prefix'}); if (ch.root) pieces.push({text:ch.root,type:'root'}); if (ch.suffix) pieces.push({text:ch.suffix,type:'suffix'});
  ['mis-','-less','pre-','-ly','-er','dis-','-ful','-ment','re-','-ed'].sort(()=>Math.random()-.5).slice(0,4).forEach(d=>pieces.push({text:d,type:d.startsWith('-')||d.startsWith('re-')||d.startsWith('mis-')||d.startsWith('pre-')||d.startsWith('dis-')? (d.startsWith('-')?'suffix':'prefix'):'suffix'}));
  pieces.sort(()=>Math.random()-.5);
  document.getElementById('blockPieces').innerHTML = pieces.map(p=>`<div class="block-piece ${p.type==='prefix'?'prefix':p.type==='root'?'root':'suffix'}" onclick="tapPiece('${p.text}','${p.type}')">${p.text}</div>`).join('');
  document.getElementById('buildScore').textContent = `${gameState.cIdx+1}/${gameState.challenges.length}`;
}
window.tapPiece = function(text, type) {
  const b = gameState.built; if (b[type]) return; b[type]=text;
  const slot=document.getElementById('slot'+type.charAt(0).toUpperCase()+type.slice(1)); slot.textContent=text; slot.classList.add('filled');
  const ch=gameState.challenges[gameState.cIdx];
  const allFilled=(!ch.prefix||b.prefix)&&(!ch.root||b.root)&&(!ch.suffix||b.suffix);
  if (allFilled) { const result=(b.prefix||'')+(b.root||'')+(b.suffix||''); const correct=result===ch.result;
    document.getElementById('blockResult').innerHTML=correct?`<div class="built-word">✅ ${ch.result}</div><div style="color:var(--muted)">${ch.meaning}</div>`:`<div style="color:var(--red)">❌ "${result}"不是合法组合</div>`;
    document.getElementById('buildNext').style.display='block'; if (correct) { gameState.score+=10; addXP(10,true); }
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show');
  }
};
window.clearSlot = function(type) { gameState.built[type]=''; const s=document.getElementById('slot'+type.charAt(0).toUpperCase()+type.slice(1)); s.textContent=type==='prefix'?'前缀':type==='root'?'词根':'后缀'; s.classList.remove('filled'); document.getElementById('blockResult').innerHTML=''; document.getElementById('buildNext').style.display='none'; };
window.nextBuild = function() { gameState.cIdx++; if (gameState.cIdx>=gameState.challenges.length) { addXP(gameState.score); stageProgress[currentChapter.id+'_'+gameState.stage.id]=true; save(); document.getElementById('gamePanel').innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:1.5rem;font-weight:900;color:var(--green)">🎉 工坊挑战完成！</p><p>得分: ${gameState.score}</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`; } else { renderBuildRound(); } };

// ============================================================
// Ch10 DIALOGUE GAME
// ============================================================
function openCh10Game(stage) {
  const scenes = [
    { npc:'👩‍💼 咖啡店店员', text:'欢迎光临！想喝点什么？', choices:[
      { text:'"给我一杯水。" (直接命令)', correct:false, fb:'⚠️ 太直接了！缺少礼貌缓冲。英文中"Give me water"在服务场景中可能显得生硬。试试"Could I have..."' },
      { text:'"请问有美式咖啡吗？" (礼貌请求)', correct:true, fb:'✅ 完美！使用了间接言语行为——以询问可能性的形式表达请求，符合服务场景的礼貌原则。' },
      { text:'"我渴了。" (陈述状态)', correct:false, fb:'🤔 这是一种暗示(implicature)——你期望店员从"我渴了"推导出"我需要喝的"。但有些间接，可能不确定你到底要不要点单。' }
    ]},
    { npc:'👴 教授办公室', text:'你的期末论文已经迟了一周了。', choices:[
      { text:'"我知道，但我太忙了。" (直接辩解)', correct:false, fb:'⚠️ 违反了质量准则——给出不充分的理由可能被视为借口。教授期待的回应应该包含补救方案。' },
      { text:'"非常抱歉给您添麻烦了。我已经完成了初稿，能否请您给我两天时间修改后提交？" (承认+补救)', correct:true, fb:'✅ 这个回应遵循了礼貌策略：①承认错误（正面面子威胁）②给出补救方案（维护了教授的消极面子）。同时遵守了合作原则的量准则（提供足够信息）。' },
      { text:'"论文太难了，我真的写不出来。" (求助)', correct:false, fb:'🤔 虽然表达了真实困难（遵守质量准则），但缺少主动解决问题的姿态。教授可能会觉得你在推卸责任。更好的方式是承认拖延+提出具体补救方案。' }
    ]},
    { npc:'🧑‍🤝‍🧑 好友', text:'（看到你穿了新衣服）"哇，你今天看起来真不错！"', choices:[
      { text:'"谢谢！这件是上周在优衣库买的。" (接受赞美+信息分享)', correct:true, fb:'✅ 完美回应！既接受了赞美（维护对方的积极面子），又提供了额外信息延续对话（遵守量准则），同时通过自我谦逊（"优衣库"而非炫耀品牌）避免显得自大。' },
      { text:'"没有没有，我看起来很胖。" (过度自贬)', correct:false, fb:'⚠️ 违反了质量准则（你在说谎——你知道自己看起来不错）。过度自贬可能让对方感到尴尬——他们需要再次赞美你来修复对话。这在语用学中称为"强迫他人进行面子修复工作"。' },
      { text:'"你也觉得？我特意选的！" (自恋回应)', correct:false, fb:'🤔 虽然接受了赞美，但过于自得的回应可能威胁对方的积极面子——暗示你比对方更在意外表。得体做法是接受赞美的同时表现出适度的谦逊。' }
    ]}
  ];
  let sIdx=0;
  const panel = document.getElementById('gamePanel');
  const renderScene = () => {
    const s=scenes[sIdx];
    panel.innerHTML = `<div class="game-header"><span class="gh-title">🎭 ${stage.name} · 人间对话城邦</span><button class="gh-close" onclick="closeGame()">✕</button></div>
    <div class="game-body"><div class="progress-dots">${scenes.map((_,i)=>`<div class="pd${i<sIdx?' done':''}"></div>`).join('')}</div>
    <div class="dialogue-box"><div class="npc-name">${s.npc}</div><div class="npc-text">${s.text}</div></div>
    <div class="dialogue-choices" id="dialogueChoices">${s.choices.map((c,i)=>`<div class="dialogue-choice" data-correct="${c.correct}" onclick="dialoguePick(this,${i})">${c.text}</div>`).join('')}</div>
    <div class="dialogue-feedback" id="dialogueFeedback"></div>
    <button class="rhythm-choice" style="background:var(--green);color:#fff;width:100%;display:none;margin-top:8px" id="dialogueNext" onclick="nextDialogue()">下一场景 →</button></div>`;
  };
  window.dialoguePick = function(el,i) { const s=scenes[sIdx]; const c=s.choices[i]; document.querySelectorAll('#dialogueChoices .dialogue-choice').forEach(ch=>ch.style.pointerEvents='none'); el.classList.add(c.correct?'correct':'wrong'); if(c.correct){gameState.score=(gameState.score||0)+10;addXP(10);} const fb=document.getElementById('dialogueFeedback'); fb.textContent=c.fb; fb.className='dialogue-feedback show'; fb.style.background=c.correct?'var(--green-light)':'var(--red-light)'; fb.style.color=c.correct?'var(--green-dark)':'var(--red)'; document.getElementById('dialogueNext').style.display='block';
    const d=document.getElementById('dogFeedback');document.getElementById('dogFeedbackImg').src=c.correct?'assets/dog-correct.gif':'assets/dog-wrong.gif';d.classList.add('show'); };
  window.nextDialogue = function() { sIdx++; if(sIdx>=scenes.length) { addXP(gameState.score||0); stageProgress[currentChapter.id+'_'+stage.id]=true; save(); try { saveStageResult(currentChapter.id, stage.id, gameState.score||score, (gameState.challenges||gameState.questions||[]).length*10, []); } catch(e) {}; panel.innerHTML+=`<div style="text-align:center;padding:16px"><p style="font-size:2rem">🎭</p><p style="font-size:1.3rem;font-weight:900;color:var(--green)">对话城邦通关！</p><p>语用智慧得分: ${gameState.score||0}/${scenes.length*10}</p><button class="rhythm-choice" style="background:var(--green);color:#fff;width:auto;display:inline-block;margin-top:8px" onclick="closeGame();openChapter(${currentChapter.id})">返回关卡</button></div>`; } else { renderScene(); } };
  document.getElementById('gameOverlay').classList.add('active'); document.body.style.overflow='hidden';
  gameState = { scenes, sIdx:0, stage, score:0 };
  renderScene();
}

// ============================================================
// UTILS
// ============================================================
function dismissDogFeedback() { document.getElementById('dogFeedback').classList.remove('show'); }
function closeGame() { stopAudio(); document.getElementById('gameOverlay').classList.remove('active'); document.getElementById('dogFeedback').classList.remove('show'); document.body.style.overflow=''; gameState={}; document.getElementById('gamePanel').style.cssText=''; }
function closeGameNoStop() { document.getElementById('gameOverlay').classList.remove('active'); document.body.style.overflow=''; gameState={}; document.getElementById('gamePanel').style.cssText=''; }
function renderBackpack() { const items=[]; CHAPTERS.forEach(ch=>{if(ch.stages.some(s=>stageProgress[ch.id+'_'+s.id]))items.push({icon:ch.emoji,name:ch.tag,desc:'已开启探险'});}); if(!items.length)items.push({icon:'🎒',name:'空空如也',desc:'完成关卡阶段即可获得道具'}); document.getElementById('backpackItems').innerHTML=items.map(i=>`<div style="background:var(--white);border-radius:var(--radius-sm);padding:16px;text-align:center;box-shadow:var(--shadow-sm)"><div style="font-size:2rem">${i.icon}</div><div style="font-weight:700;font-size:.85rem">${i.name}</div><div style="font-size:.75rem;color:var(--muted)">${i.desc}</div></div>`).join(''); }
function renderAchievements() { const achievements=[{icon:'🔊',name:'语音徽章',cond:'完成Ch3全部4阶段',done:CHAPTERS[0].stages.every(s=>stageProgress['3_'+s.id])},{icon:'🧩',name:'音系水晶',cond:'完成Ch4全部4阶段',done:CHAPTERS[1].stages.every(s=>stageProgress['4_'+s.id])},{icon:'🏗️',name:'构词积木',cond:'完成Ch5全部4阶段',done:CHAPTERS[2].stages.every(s=>stageProgress['5_'+s.id])},{icon:'🧱',name:'形态图腾',cond:'完成Ch6全部4阶段',done:CHAPTERS[3].stages.every(s=>stageProgress['6_'+s.id])},{icon:'💡',name:'语义星光',cond:'完成Ch9全部4阶段',done:CHAPTERS[4].stages.every(s=>stageProgress['9_'+s.id])},{icon:'🎭',name:'语用勋章',cond:'完成Ch10全部4阶段',done:CHAPTERS[5].stages.every(s=>stageProgress['10_'+s.id])}]; const totalDone=achievements.filter(a=>a.done).length; document.getElementById('achievementList').innerHTML=`<div style="text-align:center;margin-bottom:16px;font-weight:800;font-size:1.1rem">🏅 已解锁 ${totalDone}/6 个典藏成就</div>${achievements.map(a=>`<div style="background:var(--white);border-radius:var(--radius-sm);padding:12px 16px;display:flex;align-items:center;gap:12px;box-shadow:var(--shadow-sm);opacity:${a.done?1:.4}"><div style="font-size:2rem">${a.done?a.icon:'🔒'}</div><div><div style="font-weight:700">${a.name}</div><div style="font-size:.8rem;color:var(--muted)">${a.cond}</div></div></div>`).join('')}${totalDone===6?'<div style="text-align:center;margin-top:16px"><p style="font-size:2rem">👑</p><p style="font-weight:900;color:var(--gold)">🎉 恭喜！你已集齐六枚典藏证书——"语言大师"皮肤已解锁！</p></div>':''}`; }

// 爪印点击特效（交互元素先播特效再执行动作）
// [临时关闭调试]
function _pawClosest(el, sel) {
  var node = el.nodeType === 1 ? el : el.parentElement;
  return node ? node.closest(sel) : null;
}
let _pawReplay = false;
document.addEventListener('click', function(e) {
  // 只播爪印，不拦截点击
  const paw = document.createElement('div');
  paw.className = 'paw-print';
  paw.style.left = e.clientX + 'px';
  paw.style.top = e.clientY + 'px';
  document.body.appendChild(paw);
  setTimeout(function() { paw.remove(); }, 800);
});
document.addEventListener('keydown', e => { if (e.key==='Escape') { closeDrawer(); closeGame(); } });

// ============================================================
// LOGIN SYSTEM
// ============================================================
let userProfile = null;
try { userProfile = JSON.parse(localStorage.getItem('lqUser')); } catch(e) { userProfile = null; }
// 开发模式：自动跳过登录
if (!userProfile) { userProfile = { class:'开发测试', name:'开发者', studentId:'000', loginTime:new Date().toISOString() }; localStorage.setItem('lqUser', JSON.stringify(userProfile)); }

function renderLoginParticles() {
  const container = document.getElementById('loginParticles');
  if (!container) return;
  let dots = '';
  for (let i=0; i<25; i++) {
    const size = Math.random()*4+2;
    const left = Math.random()*100;
    const dur = Math.random()*10+8;
    const delay = Math.random()*8;
    dots += `<div class="lp-dot" style="width:${size}px;height:${size}px;left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;
  }
  container.innerHTML = dots;
}

function doLogin() {
  const cls = document.getElementById('loginClass').value.trim();
  const name = document.getElementById('loginName').value.trim();
  const sid = document.getElementById('loginId').value.trim();
  const errEl = document.getElementById('loginError');
  
  if (!cls) { errEl.textContent = '请输入班级'; return; }
  if (!name) { errEl.textContent = '请输入姓名'; return; }
  if (!sid) { errEl.textContent = '请输入学号'; return; }
  
  userProfile = { class:cls, name:name, studentId:sid, loginTime:new Date().toISOString() };
  localStorage.setItem('lqUser', JSON.stringify(userProfile));
  
  // Success animation
  const btn = document.getElementById('loginBtn');
  btn.textContent = '✅ 正在进入秘境...';
  btn.disabled = true;
  btn.style.background = 'var(--gold)';
  
  setTimeout(() => {
    document.getElementById('loginPage').classList.add('hidden');
    updateUserDisplay();
    showToast('🎉 欢迎，' + userProfile.name + '！');
  }, 600);
}

function updateUserDisplay() {
  if (!userProfile) return;
  // Update the logo text to show user name
  const logoText = document.querySelector('.logo-text');
  if (logoText) logoText.textContent = userProfile.name;
  // Update streak to show class
  const streakEl = document.getElementById('streakDisplay');
  if (streakEl && userProfile.class) streakEl.textContent = '🏫 ' + userProfile.class;
}

function doLogout() {
  if (confirm('确定要退出登录吗？学习进度已保存。')) {
    userProfile = null;
    localStorage.removeItem('lqUser');
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('loginClass').value = '';
    document.getElementById('loginName').value = '';
    document.getElementById('loginId').value = '';
    document.getElementById('loginBtn').textContent = '🗺️ 进入语言秘境';
    document.getElementById('loginBtn').disabled = false;
    document.getElementById('loginBtn').style.background = 'var(--green)';
  }
}

// Modify init to handle login
const _origInit = window.init;
window.init = function() {
  renderLoginParticles();
  if (userProfile) {
    document.getElementById('loginPage').classList.add('hidden');
    updateUserDisplay();
  } else {
    document.getElementById('loginPage').classList.remove('hidden');
  }
  // Original init
  if (typeof _origInit === 'function') {
    // Skip calling original init if it was already defined
  }
  document.getElementById('xpDisplay').textContent = XP.val;
  document.getElementById('streakDisplay').textContent = userProfile ? ('🏫 '+userProfile.class) : '🔥 1天';
  renderMap();
  renderAchievements();
  // 强制播放背景视频（解决浏览器 autoplay 限制）
  const bgv = document.getElementById('bgVideo');
  if (bgv) { bgv.play().catch(() => { bgv.muted = true; bgv.play(); }); }
};

// Add logout button to top bar
document.addEventListener('DOMContentLoaded', function() {
  // Wait for DOM then add logout
  setTimeout(() => {
    const actions = document.querySelector('.top-actions');
    if (actions && userProfile) {
      const logoutBtn = document.createElement('button');
      logoutBtn.className = 'top-btn';
      logoutBtn.title = '退出登录';
      logoutBtn.textContent = '🚪';
      logoutBtn.onclick = doLogout;
      actions.appendChild(logoutBtn);
    }
  }, 100);
});

function init() {
  // 登录处理
  if (userProfile) {
    document.getElementById('loginPage').classList.add('hidden');
    updateUserDisplay();
  }
  document.getElementById('xpDisplay').textContent=XP.val;
  document.getElementById('streakDisplay').textContent=userProfile ? ('🏫 '+userProfile.class) : ('🔥 '+Math.max(1,Math.floor(XP.val/100+1))+'天');
  renderMap();
  renderAchievements();
  // 强制播放背景视频
  const bgv = document.getElementById('bgVideo');
  if (bgv) { bgv.play().catch(() => { bgv.muted = true; bgv.play(); }); }
}
init();