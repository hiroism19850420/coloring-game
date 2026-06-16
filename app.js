/* ==========================================================================
   あにまる・すぴんぬりえ - メインJavaScript
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. 動物のSVG線画データ定義（透過背景・黒線）
// --------------------------------------------------------------------------
const ANIMAL_TEMPLATES = {
  panda: {
    name: 'パンダ',
    svg: `
      <svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- 耳 -->
        <circle cx="120" cy="110" r="35" fill="#2c3e50" stroke="#2c3e50" stroke-width="8" />
        <circle cx="280" cy="110" r="35" fill="#2c3e50" stroke="#2c3e50" stroke-width="8" />
        <circle cx="120" cy="110" r="18" fill="#ffffff" />
        <circle cx="280" cy="110" r="18" fill="#ffffff" />
        <!-- 顔の輪郭 -->
        <circle cx="200" cy="220" r="110" fill="none" stroke="#2c3e50" stroke-width="8" />
        <!-- 目の周りの黒い模様 -->
        <ellipse cx="160" cy="205" rx="25" ry="35" transform="rotate(-15 160 205)" fill="none" stroke="#2c3e50" stroke-width="8" />
        <ellipse cx="240" cy="205" rx="25" ry="35" transform="rotate(15 240 205)" fill="none" stroke="#2c3e50" stroke-width="8" />
        <!-- 目玉 -->
        <circle cx="165" cy="200" r="10" fill="#2c3e50" />
        <circle cx="235" cy="200" r="10" fill="#2c3e50" />
        <circle cx="162" cy="196" r="3" fill="#ffffff" />
        <circle cx="232" cy="196" r="3" fill="#ffffff" />
        <!-- 鼻 -->
        <polygon points="190,240 210,240 200,250" fill="#2c3e50" stroke="#2c3e50" stroke-width="4" stroke-linejoin="round" />
        <!-- 口 -->
        <path d="M 185 260 Q 200 272 200 260 Q 200 272 215 260" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linecap="round" />
        <!-- ほっぺ -->
        <circle cx="115" cy="245" r="14" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <circle cx="285" cy="245" r="14" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <!-- おなかのライン -->
        <path d="M 120 310 A 100 100 0 0 0 280 310" fill="none" stroke="#2c3e50" stroke-width="6" />
      </svg>
    `
  },
  cat: {
    name: 'ネコ',
    svg: `
      <svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- 顔と耳の輪郭 -->
        <path d="M 120 150 L 90 85 L 160 120 Q 200 110 240 120 L 310 85 L 280 150 Q 330 200 320 260 Q 300 325 200 325 Q 100 325 80 260 Q 70 200 120 150 Z" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linejoin="round" />
        <!-- 内耳 -->
        <path d="M 120 140 L 105 105 L 140 125 Z" fill="none" stroke="#2c3e50" stroke-width="4" />
        <path d="M 280 140 L 295 105 L 260 125 Z" fill="none" stroke="#2c3e50" stroke-width="4" />
        <!-- 目 -->
        <ellipse cx="155" cy="195" rx="16" ry="22" fill="none" stroke="#2c3e50" stroke-width="8" />
        <ellipse cx="245" cy="195" rx="16" ry="22" fill="none" stroke="#2c3e50" stroke-width="8" />
        <circle cx="155" cy="195" r="7" fill="#2c3e50" />
        <circle cx="245" cy="195" r="7" fill="#2c3e50" />
        <circle cx="151" cy="191" r="2.5" fill="#ffffff" />
        <circle cx="241" cy="191" r="2.5" fill="#ffffff" />
        <!-- ほっぺ -->
        <circle cx="120" cy="235" r="12" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <circle cx="280" cy="235" r="12" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <!-- 鼻と口 -->
        <polygon points="195,220 205,220 200,226" fill="#2c3e50" stroke="#2c3e50" stroke-width="4" />
        <path d="M 185 235 Q 200 245 200 235 Q 200 245 215 235" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linecap="round" />
        <!-- ひげ -->
        <line x1="90" y1="215" x2="45" y2="205" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="230" x2="40" y2="230" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="245" x2="45" y2="255" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <line x1="310" y1="215" x2="355" y2="205" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <line x1="310" y1="230" x2="360" y2="230" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <line x1="310" y1="245" x2="355" y2="255" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
      </svg>
    `
  },
  rabbit: {
    name: 'ウサギ',
    svg: `
      <svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- 耳 -->
        <path d="M 140 160 C 110 40 170 20 175 160 Z" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linejoin="round" />
        <path d="M 260 160 C 290 40 230 20 225 160 Z" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linejoin="round" />
        <!-- 内耳 -->
        <path d="M 147 150 C 125 65 160 55 163 150 Z" fill="none" stroke="#2c3e50" stroke-width="4" />
        <path d="M 253 150 C 275 65 240 55 237 150 Z" fill="none" stroke="#2c3e50" stroke-width="4" />
        <!-- 顔 -->
        <circle cx="200" cy="240" r="95" fill="none" stroke="#2c3e50" stroke-width="8" />
        <!-- 目 -->
        <circle cx="160" cy="225" r="10" fill="none" stroke="#2c3e50" stroke-width="8" />
        <circle cx="240" cy="225" r="10" fill="none" stroke="#2c3e50" stroke-width="8" />
        <circle cx="160" cy="225" r="4" fill="#2c3e50" />
        <circle cx="240" cy="225" r="4" fill="#2c3e50" />
        <circle cx="158" cy="222" r="1.5" fill="#ffffff" />
        <circle cx="238" cy="222" r="1.5" fill="#ffffff" />
        <!-- 鼻と口 -->
        <polygon points="195,248 205,248 200,253" fill="#2c3e50" stroke="#2c3e50" stroke-width="4" />
        <path d="M 185 262 Q 200 272 200 262 Q 200 272 215 262" fill="none" stroke="#2c3e50" stroke-width="8" stroke-linecap="round" />
        <!-- ほっぺの丸 -->
        <circle cx="125" cy="252" r="15" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <circle cx="275" cy="252" r="15" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
      </svg>
    `
  },
  bear: {
    name: 'クマ',
    svg: `
      <svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- 耳 -->
        <circle cx="120" cy="130" r="35" fill="none" stroke="#2c3e50" stroke-width="8" />
        <circle cx="280" cy="130" r="35" fill="none" stroke="#2c3e50" stroke-width="8" />
        <circle cx="120" cy="130" r="18" fill="none" stroke="#2c3e50" stroke-width="4" />
        <circle cx="280" cy="130" r="18" fill="none" stroke="#2c3e50" stroke-width="4" />
        <!-- 顔 -->
        <circle cx="200" cy="230" r="100" fill="none" stroke="#2c3e50" stroke-width="8" />
        <!-- 目 -->
        <circle cx="160" cy="210" r="10" fill="#2c3e50" />
        <circle cx="240" cy="210" r="10" fill="#2c3e50" />
        <circle cx="158" cy="207" r="2.5" fill="#ffffff" />
        <circle cx="238" cy="207" r="2.5" fill="#ffffff" />
        <!-- マズル -->
        <ellipse cx="200" cy="255" rx="35" ry="25" fill="none" stroke="#2c3e50" stroke-width="6" />
        <!-- 鼻と口 -->
        <ellipse cx="200" cy="245" rx="12" ry="8" fill="#2c3e50" />
        <path d="M 200 253 L 200 265 Q 200 273 185 273 M 200 265 Q 200 273 215 273" fill="none" stroke="#2c3e50" stroke-width="6" stroke-linecap="round" />
        <!-- ほっぺ -->
        <circle cx="120" cy="250" r="12" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
        <circle cx="280" cy="250" r="12" fill="none" stroke="#2c3e50" stroke-width="4" stroke-dasharray="4,4" />
      </svg>
    `
  }
};

// --------------------------------------------------------------------------
// 2. ルーレットの色系統パレット定義
// --------------------------------------------------------------------------
const THEME_PALETTES = {
  red: {
    label: '赤系 (Red)',
    badgeClass: 'red',
    colors: ['#FF3B30', '#FF453A', '#D12E24', '#FF8E86', '#A50F0F', '#E05345'],
    isLight: false
  },
  blue: {
    label: '青系 (Blue)',
    badgeClass: 'blue',
    colors: ['#007AFF', '#0A84FF', '#004085', '#5AC8FA', '#1D3557', '#457B9D'],
    isLight: false
  },
  green: {
    label: '緑系 (Green)',
    badgeClass: 'green',
    colors: ['#34C759', '#2ECC71', '#1E4620', '#81C784', '#2D6A4F', '#52B788'],
    isLight: false
  },
  yellow: {
    label: '黄色 (Yellow)',
    badgeClass: 'yellow',
    colors: ['#FFCC00', '#FFD60A', '#D4AF37', '#FFEE58', '#F5B041', '#F9E79F'],
    isLight: true
  },
  purple: {
    label: '紫系 (Purple)',
    badgeClass: 'purple',
    colors: ['#AF52DE', '#BF5AF2', '#5B2C6F', '#D7BDE2', '#8E44AD', '#9B59B6'],
    isLight: false
  },
  pastel: {
    label: 'パステル (Pastel)',
    badgeClass: 'pastel',
    colors: ['#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#FFC6FF'],
    isLight: true
  },
  monotone: {
    label: 'モノトーン (Monotone)',
    badgeClass: 'monotone',
    colors: ['#1C1C1E', '#2C2C2E', '#3A3A3C', '#8E8E93', '#AEAEB2', '#E5E5EA'],
    isLight: false
  }
};

// ルーレットのインデックス順 (時計回りにConic-Gradientの定義に対応)
const ROULETTE_SECTORS = [
  { key: 'red', name: '赤' },       // 0deg ~ 51.4deg
  { key: 'blue', name: '青' },      // 51.4deg ~ 102.8deg
  { key: 'green', name: '緑' },     // 102.8deg ~ 154.2deg
  { key: 'yellow', name: '黄' },    // 154.2deg ~ 205.6deg
  { key: 'purple', name: '紫' },    // 205.6deg ~ 257deg
  { key: 'pastel', name: 'パステル' }, // 257deg ~ 308.4deg
  { key: 'monotone', name: 'モノ' }  // 308.4deg ~ 360deg
];
const TOTAL_SECTORS = ROULETTE_SECTORS.length;

// --------------------------------------------------------------------------
// 3. Web Audio API によるサウンドシンセサイザー (ゲームらしい効果音)
// --------------------------------------------------------------------------
const SoundEffects = {
  audioCtx: null,

  init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },

  // ルーレット回転中のカチカチ音
  playTick(frequency = 800) {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.audioCtx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.05);
    
    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.05);
  },

  // 当選したときのキラキラファンファーレ音
  playSuccess(isLight = false) {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const now = this.audioCtx.currentTime;
    // C和音（アルペジオ）を連続して再生
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; // C4, E4, G4, C5, E5, G5
    
    notes.forEach((freq, index) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);
      
      gain.gain.setValueAtTime(0, now + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.4);
      
      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.5);
    });
  },

  // ボタンを押した時の効果音
  playClick() {
    this.init();
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.audioCtx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.1, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.08);
    
    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.09);
  }
};

// --------------------------------------------------------------------------
// 4. アプリケーションの状態変数 (State)
// --------------------------------------------------------------------------
let currentAnimalKey = null;
let activeThemeKey = 'monotone'; // 初期はモノトーンを適当に入れておく
let activeColor = '#1C1C1E';
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let rouletteRotation = 0;
let isSpinning = false;

// Undo履歴管理
let undoStack = [];
const MAX_UNDO = 30;

// キャンバス要素の参照
const canvas = document.getElementById('paint-canvas');
const ctx = canvas.getContext('2d');
const canvasWrapper = document.getElementById('canvas-wrapper');

// --------------------------------------------------------------------------
// 5. アプリケーションの初期化と画面遷移
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initAnimalGrid();
  initRouletteLayout();
  setupEventListeners();
  
  // キャンバスのピクセル解像度を設定
  resizeCanvas();
});

// 動物選択グリッドの作成
function initAnimalGrid() {
  const grid = document.getElementById('animal-grid');
  grid.innerHTML = '';
  
  Object.keys(ANIMAL_TEMPLATES).forEach(key => {
    const animal = ANIMAL_TEMPLATES[key];
    const card = document.createElement('div');
    card.className = 'animal-card';
    card.innerHTML = `
      <div class="animal-preview">${animal.svg}</div>
      <div class="animal-name">${animal.name}</div>
    `;
    card.addEventListener('click', () => {
      SoundEffects.playClick();
      startColoring(key);
    });
    grid.appendChild(card);
  });
}

// ルーレット盤面に文字と仕切り線を挿入する
function initRouletteLayout() {
  const wheel = document.getElementById('roulette-wheel');
  wheel.innerHTML = '';
  
  const anglePerSector = 360 / TOTAL_SECTORS;
  
  ROULETTE_SECTORS.forEach((sector, idx) => {
    // 境界線の追加
    const divider = document.createElement('div');
    divider.className = 'wheel-divider';
    divider.style.transform = `rotate(${idx * anglePerSector}deg)`;
    wheel.appendChild(divider);
    
    // ラベルの追加 (セクターの真ん中に来るように配置)
    const label = document.createElement('div');
    const isLightText = sector.key === 'yellow' || sector.key === 'pastel';
    label.className = `wheel-label ${isLightText ? 'dark-text' : ''}`;
    // ラベルの回転角度 = そのセクターの開始角度 + セクターの半分の角度
    const labelAngle = idx * anglePerSector + anglePerSector / 2;
    label.style.transform = `rotate(${labelAngle}deg)`;
    label.innerText = sector.name;
    
    wheel.appendChild(label);
  });
}

// 塗り絵画面へ移行
function startColoring(animalKey) {
  currentAnimalKey = animalKey;
  
  // SVGオーバーレイをセット
  const overlay = document.getElementById('svg-overlay');
  overlay.innerHTML = ANIMAL_TEMPLATES[animalKey].svg;
  
  // 画面遷移
  document.getElementById('start-screen').classList.remove('active');
  document.getElementById('game-screen').classList.add('active');
  
  // キャンバスを白でクリア＆スタック初期化
  setTimeout(() => {
    resizeCanvas();
    clearCanvas();
    undoStack = [];
    saveState(); // 初期状態をスタックに保存
  }, 100);
  
  // 初期パレット設定
  setPalette('monotone');
}

// メイン画面から戻る
document.getElementById('btn-back').addEventListener('click', () => {
  SoundEffects.playClick();
  document.getElementById('game-screen').classList.remove('active');
  document.getElementById('start-screen').classList.add('active');
});

// --------------------------------------------------------------------------
// 6. キャンバス描画コントロール
// --------------------------------------------------------------------------
function resizeCanvas() {
  // 表示サイズに合わせてピクセル解像度をアスペクト比1:1(500x500固定)で初期化する
  canvas.width = 500;
  canvas.height = 500;
}

function clearCanvas() {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 履歴保存 (Undoスタック)
function saveState() {
  if (undoStack.length >= MAX_UNDO) {
    undoStack.shift(); // 古い履歴を破棄
  }
  undoStack.push(canvas.toDataURL());
}

// 元に戻す (Undo)
function undo() {
  if (undoStack.length > 1) { // 初期状態を残すため
    undoStack.pop(); // 現在の状態を取り除く
    const prevStateData = undoStack[undoStack.length - 1];
    
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = prevStateData;
    SoundEffects.playClick();
  }
}

// リセット (やり直し)
function resetCanvas() {
  if (confirm('ぜんぶ消して、はじめからやり直しますか？')) {
    clearCanvas();
    undoStack = [];
    saveState(); // リセット後の状態を最初の状態として保存
    SoundEffects.playClick();
  }
}

// --------------------------------------------------------------------------
// 7. ブラシペイント処理
// --------------------------------------------------------------------------
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  
  // キャンバスの実際の解像度(500x500)と画面上での表示サイズ(CSS)の比率を考慮
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  
  return {
    x: ((clientX - rect.left) / rect.width) * canvas.width,
    y: ((clientY - rect.top) / rect.height) * canvas.height
  };
}

function startDrawing(e) {
  isDrawing = true;
  const pos = getMousePos(e);
  lastX = pos.x;
  lastY = pos.y;
  
  // タップした点だけにも点を描くようにする
  draw(e);
}

function draw(e) {
  if (!isDrawing) return;
  e.preventDefault(); // スクロール等の無効化
  
  const pos = getMousePos(e);
  
  // ブラシ設定の取得
  const brushSize = parseInt(document.getElementById('slider-brush-size').value);
  const opacity = parseInt(document.getElementById('slider-brush-opacity').value) / 100;
  
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  
  // スタイル適用
  ctx.strokeStyle = activeColor;
  ctx.lineWidth = brushSize;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // 重ね塗り（半透明）設定
  ctx.globalAlpha = opacity;
  ctx.globalCompositeOperation = 'source-over';
  
  ctx.stroke();
  
  lastX = pos.x;
  lastY = pos.y;
}

function stopDrawing() {
  if (isDrawing) {
    isDrawing = false;
    saveState(); // ストローク終了時に状態保存
  }
}

// --------------------------------------------------------------------------
// 8. ルーレット (カラー・すぴんナー) ロジック
// --------------------------------------------------------------------------
function spinRoulette() {
  if (isSpinning) return;
  
  isSpinning = true;
  SoundEffects.playClick();
  
  // 操作系パネルを一時的に無効化
  document.getElementById('btn-spin').classList.add('disabled');
  document.getElementById('btn-back').style.pointerEvents = 'none';
  
  const wheel = document.getElementById('roulette-wheel');
  
  // 3回転〜5回転 + ランダム角度
  const minSpins = 3;
  const maxSpins = 5;
  const randomSpins = minSpins + Math.random() * (maxSpins - minSpins);
  const addDegrees = randomSpins * 360;
  
  rouletteRotation += addDegrees;
  
  // 人生ゲーム風に回るカチカチ音の演出
  playSpinTickSound(addDegrees, 4000); // 4秒かけて回る
  
  // アニメーション設定
  wheel.style.transition = 'transform 4000ms cubic-bezier(0.1, 0.8, 0.2, 1)';
  wheel.style.transform = `rotate(${rouletteRotation}deg)`;
  
  // 回転終了時の処理
  setTimeout(() => {
    isSpinning = false;
    document.getElementById('btn-spin').classList.remove('disabled');
    document.getElementById('btn-back').style.pointerEvents = 'auto';
    
    // 針が指し示す色を決定する
    // 12時の位置にあるセグメントを求める。
    // 回転は時計回り。12時の針(頂点)に対してどのセクターが止まったかを計算。
    // 例: wheel が時計回りに 90deg 回ると、12時の針は元の盤の「9時の位置(-90degの位置)」を指すことになる。
    // 従って、指している位置は (360 - (現在の総回転角度 % 360)) % 360。
    const currentModulo = rouletteRotation % 360;
    const pointerAngle = (360 - currentModulo) % 360;
    
    const anglePerSector = 360 / TOTAL_SECTORS;
    const selectedSectorIndex = Math.floor(pointerAngle / anglePerSector) % TOTAL_SECTORS;
    
    const selectedSector = ROULETTE_SECTORS[selectedSectorIndex];
    
    // パレット切り替え
    setPalette(selectedSector.key);
    SoundEffects.playSuccess(THEME_PALETTES[selectedSector.key].isLight);
    
  }, 4000);
}

// 回転中のテンポに合わせた「カチカチ音」
function playSpinTickSound(totalAngle, durationMs) {
  const startTime = performance.now();
  
  // cubic-bezier(0.1, 0.8, 0.2, 1) の減速カーブをエミュレートする
  // 簡易的にイージング関数を計算して、tickを発生させる
  function easeOutQuad(x) {
    return 1 - (1 - x) * (1 - x);
  }
  
  // 針がセクター境界を越えるタイミングで物理的に音を鳴らせればベスト
  // ここでは10度回転するごとに音を鳴らす計算を行う
  let lastTickAngle = 0;
  
  function checkTick() {
    const elapsed = performance.now() - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    
    // イージングカーブを通した進捗角度
    const currentProgressAngle = totalAngle * (1 - Math.pow(1 - progress, 3)); // cubic-bezier風に減速
    
    // 約15度動くごとにカチッと鳴らす
    const tickInterval = 15;
    if (currentProgressAngle - lastTickAngle >= tickInterval) {
      // 速度が落ちるにつれてカチッという音の高さ（ピッチ）を少し低くするとさらにリアル
      const pitch = 800 - (progress * 400); // 800Hzから400Hzへ
      SoundEffects.playTick(pitch);
      lastTickAngle = currentProgressAngle;
    }
    
    if (progress < 1) {
      requestAnimationFrame(checkTick);
    }
  }
  
  requestAnimationFrame(checkTick);
}

// --------------------------------------------------------------------------
// 9. カラーパレットの切り替え & 生成
// --------------------------------------------------------------------------
function setPalette(themeKey) {
  activeThemeKey = themeKey;
  const paletteInfo = THEME_PALETTES[themeKey];
  
  // バッジの更新
  const badge = document.getElementById('current-theme-badge');
  badge.className = `theme-badge ${paletteInfo.badgeClass}`;
  badge.innerText = paletteInfo.label;
  
  // パレットドットの生成
  const container = document.getElementById('palette-colors');
  container.innerHTML = '';
  
  paletteInfo.colors.forEach((color, idx) => {
    const dot = document.createElement('div');
    dot.className = 'color-dot';
    if (paletteInfo.isLight) {
      dot.classList.add('light-color'); // 明るい色の場合はチェックマークを黒に
    }
    dot.style.backgroundColor = color;
    
    // 最初の色をアクティブにする
    if (idx === 0) {
      dot.classList.add('active');
      activeColor = color;
    }
    
    dot.addEventListener('click', () => {
      SoundEffects.playClick();
      // 他のドットのアクティブを解除
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      activeColor = color;
    });
    
    container.appendChild(dot);
  });
}

// --------------------------------------------------------------------------
// 10. 保存 (Download) 処理 - 背景と前面SVGの合成
// --------------------------------------------------------------------------
function downloadColoring() {
  SoundEffects.playClick();
  
  const overlay = document.getElementById('svg-overlay');
  const svgElement = overlay.querySelector('svg');
  if (!svgElement) return;

  // 1. SVGのクローンを作成し、絶対的なサイズを設定
  const svgClone = svgElement.cloneNode(true);
  svgClone.setAttribute('width', '500');
  svgClone.setAttribute('height', '500');
  
  // 2. SVGテキストをBase64に変換
  const svgString = new XMLSerializer().serializeToString(svgClone);
  // 日本語や特殊文字がバグらないように、かつ安全にbase64にするため encodeURIComponent を経由する
  const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));
  const svgDataUrl = 'data:image/svg+xml;base64,' + svgBase64;
  
  // 3. Imageオブジェクトに読み込ませてキャンバスに描画
  const tempImg = new Image();
  tempImg.onload = () => {
    // テンポラリキャンバス作成
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = 500;
    tempCanvas.height = 500;
    const tempCtx = tempCanvas.getContext('2d');
    
    // 塗りキャンバス（ユーザーの描画）を描く
    tempCtx.drawImage(canvas, 0, 0);
    
    // その上に透過線画SVGを描く
    tempCtx.drawImage(tempImg, 0, 0, 500, 500);
    
    // ダウンロードトリガー
    const downloadLink = document.createElement('a');
    downloadLink.download = `すぴんぬりえ_${ANIMAL_TEMPLATES[currentAnimalKey].name}.png`;
    downloadLink.href = tempCanvas.toDataURL('image/png');
    downloadLink.click();
  };
  
  tempImg.src = svgDataUrl;
}

// --------------------------------------------------------------------------
// 11. イベントリスナーの一括設定
// --------------------------------------------------------------------------
function setupEventListeners() {
  // ブラシ太さスライダー
  const sizeSlider = document.getElementById('slider-brush-size');
  const sizeLabel = document.getElementById('val-brush-size');
  sizeSlider.addEventListener('input', (e) => {
    sizeLabel.innerText = `${e.target.value}px`;
  });
  
  // ブラシ不透明度スライダー
  const opacitySlider = document.getElementById('slider-brush-opacity');
  const opacityLabel = document.getElementById('val-brush-opacity');
  opacitySlider.addEventListener('input', (e) => {
    opacityLabel.innerText = `${e.target.value}%`;
  });
  
  // アクションボタン
  document.getElementById('btn-undo').addEventListener('click', undo);
  document.getElementById('btn-reset').addEventListener('click', resetCanvas);
  document.getElementById('btn-download').addEventListener('click', downloadColoring);
  
  // ルーレットスピン
  document.getElementById('btn-spin').addEventListener('click', spinRoulette);
  
  // キャンバスお絵かきイベント (PCマウス)
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  window.addEventListener('mouseup', stopDrawing); // 画面外で離しても止まるように
  
  // キャンバスお絵かきイベント (スマホタッチ)
  canvas.addEventListener('touchstart', startDrawing, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  window.addEventListener('touchend', stopDrawing);
}
