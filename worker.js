const SIZE = 100;
const OLD_SIZE = 32;
const HTML_PAGE = `<!DOCTYPE html>
```javascript
const SIZE = 100;
const OLD_SIZE = 32;
const HTML_PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="theme-color" content="#080812">
<title>Pixel Arena | Pixel Art</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

<style>
:root {
  --bg:#080812;
  --panel:rgba(20,19,35,.94);
  --border:rgba(139,92,246,.25);
  --purple:#8b5cf6;
  --cyan:#06b6d4;
  --muted:#9895ad;
  --white:#fff;
}

* {
  box-sizing:border-box;
  -webkit-tap-highlight-color:transparent;
}

body {
  margin:0;
  height:100vh;
  height:100dvh;
  width:100%;
  overflow:hidden;
  font-family:'Vazirmatn',Tahoma,sans-serif;
  color:var(--white);
  background:
    radial-gradient(ellipse at 50% 40%,#19142d 0%,#090912 65%,#050508 100%);
  display:flex;
  flex-direction:column;
  overscroll-behavior:none;
}

button {font-family:inherit;}

header {
  height:62px;
  min-height:62px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 18px;
  background:rgba(8,8,18,.9);
  border-bottom:1px solid var(--border);
  z-index:20;
}

.logo {
  font-size:19px;
  font-weight:900;
  letter-spacing:.5px;
  background:linear-gradient(90deg,#c4b5fd,#22d3ee);
  color:transparent;
  background-clip:text;
  -webkit-background-clip:text;
}

.logo span {margin-left:5px;}

.dev {
  color:#aaa5c1;
  font-size:11px;
  direction:ltr;
}

.dev b {color:#22d3ee;}

.online {
  display:flex;
  align-items:center;
  gap:7px;
  font-size:12px;
  color:#67e8f9;
  background:rgba(6,182,212,.08);
  border:1px solid rgba(6,182,212,.25);
  border-radius:20px;
  padding:6px 12px;
}

.dot {
  width:7px;
  height:7px;
  border-radius:50%;
  background:#22d3ee;
  box-shadow:0 0 10px #22d3ee;
  animation:pulse 1.8s infinite;
}

@keyframes pulse {
  50% {opacity:.4;}
}

#canvas-container {
  flex:1;
  min-height:0;
  position:relative;
  overflow:hidden;
  touch-action:none;
  user-select:none;
  background-image:
    radial-gradient(rgba(139,92,246,.10) 1px,transparent 1px);
  background-size:22px 22px;
  cursor:grab;
}

#pixelCanvas {
  position:absolute;
  top:50%;
  left:50%;
  width:700px;
  height:700px;
  transform-origin:center center;
  image-rendering:pixelated;
  background:#fff;
  border:1px solid rgba(255,255,255,.3);
  border-radius:3px;
  box-shadow:
    0 0 0 5px rgba(139,92,246,.08),
    0 0 35px rgba(139,92,246,.3),
    0 20px 70px rgba(0,0,0,.7);
  touch-action:none;
}

#hint {
  position:absolute;
  top:14px;
  left:50%;
  transform:translateX(-50%);
  white-space:nowrap;
  font-size:11px;
  color:#c4b5fd;
  background:rgba(15,12,30,.85);
  border:1px solid rgba(139,92,246,.3);
  border-radius:30px;
  padding:8px 14px;
  pointer-events:none;
  opacity:1;
  transition:opacity .4s;
}

#zoom-controls {
  position:absolute;
  left:12px;
  top:65px;
  display:flex;
  flex-direction:column;
  gap:8px;
  z-index:10;
}

.zoom-btn {
  width:39px;
  height:39px;
  background:rgba(20,19,35,.9);
  color:#ddd6fe;
  border:1px solid var(--border);
  border-radius:12px;
  font-size:19px;
  display:grid;
  place-items:center;
  cursor:pointer;
}

.zoom-btn:active {background:#6d28d9;}

#zoom-level {
  text-align:center;
  color:#aaa5c1;
  font-size:10px;
  direction:ltr;
}

#toolbar {
  z-index:30;
  width:100%;
  background:linear-gradient(180deg,rgba(17,15,32,.97),rgba(9,9,18,.99));
  border-top:1px solid rgba(139,92,246,.3);
  box-shadow:0 -10px 40px rgba(0,0,0,.35);
  padding:10px 12px calc(10px + env(safe-area-inset-bottom));
}

.tool-row {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
}

.mode-group {
  display:flex;
  gap:6px;
  background:rgba(255,255,255,.035);
  border:1px solid rgba(255,255,255,.07);
  border-radius:13px;
  padding:4px;
}

.mode-btn {
  border:0;
  border-radius:9px;
  padding:8px 11px;
  font-size:11px;
  font-weight:700;
  color:#aaa5c1;
  background:transparent;
  cursor:pointer;
  white-space:nowrap;
}

.mode-btn.active {
  background:linear-gradient(135deg,#7c3aed,#6d28d9);
  color:white;
  box-shadow:0 2px 12px rgba(139,92,246,.3);
}

.main-actions {
  display:flex;
  gap:7px;
  align-items:center;
}

.action-btn {
  height:39px;
  min-width:39px;
  border:1px solid rgba(255,255,255,.1);
  border-radius:11px;
  color:#ddd6fe;
  background:rgba(255,255,255,.05);
  font-size:16px;
  cursor:pointer;
}

.action-btn:active {transform:scale(.94);}

.paint-btn {
  height:39px;
  padding:0 18px;
  border:0;
  border-radius:11px;
  color:white;
  font-size:12px;
  font-weight:800;
  background:linear-gradient(135deg,#8b5cf6,#6d28d9);
  box-shadow:0 4px 15px rgba(139,92,246,.25);
}

.paint-btn:disabled {
  opacity:.35;
  cursor:not-allowed;
  box-shadow:none;
}

.clear-btn {color:#fb7185;}

.palette-title {
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin:12px 2px 8px;
  font-size:11px;
  color:#c4b5fd;
}

#selected-color-label {
  direction:ltr;
  color:#aaa5c1;
  font-size:10px;
}

.palette-scroll {
  overflow-x:auto;
  overflow-y:hidden;
  scrollbar-width:none;
  padding:3px 1px 7px;
  touch-action:pan-x;
}

.palette-scroll::-webkit-scrollbar {display:none;}

#palette {
  display:flex;
  flex-wrap:nowrap;
  gap:9px;
  width:max-content;
  direction:ltr;
}

.swatch {
  position:relative;
  flex:0 0 31px;
  width:31px;
  height:31px;
  border-radius:10px;
  border:2px solid rgba(255,255,255,.17);
  cursor:pointer;
  transition:transform .15s,border .15s;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);
}

.swatch.selected {
  border:2px solid white;
  transform:scale(1.13);
  box-shadow:0 0 0 2px #8b5cf6,0 0 14px rgba(139,92,246,.6);
}

.swatch:active {transform:scale(.9);}

.bottom-row {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  margin-top:5px;
}

.color-tools {
  display:flex;
  align-items:center;
  gap:8px;
}

.color-picker-box {
  width:37px;
  height:37px;
  position:relative;
  overflow:hidden;
  border-radius:11px;
  border:2px solid rgba(255,255,255,.2);
  background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red);
}

#color-picker {
  position:absolute;
  inset:-5px;
  width:150%;
  height:150%;
  opacity:0;
  cursor:pointer;
}

.grid-toggle {
  display:flex;
  align-items:center;
  gap:5px;
  color:#b8b2ca;
  font-size:10px;
}

.grid-toggle input {
  accent-color:#a78bfa;
  width:15px;
  height:15px;
}

#connection-status {
  font-size:10px;
  color:#fbbf24;
}

@media(min-width:700px) {
  header {padding:0 30px;height:68px;min-height:68px;}
  #toolbar {
    position:relative;
    padding:13px 25px 16px;
  }
  .tool-row {justify-content:center;gap:25px;}
  .palette-scroll {max-width:750px;margin:auto;}
  .bottom-row {max-width:750px;margin:5px auto 0;}
  .swatch {width:35px;height:35px;flex-basis:35px;}
  #hint {font-size:13px;}
}

@media(max-width:370px) {
  .logo {font-size:16px;}
  .online {padding:5px 8px;font-size:10px;}
  .mode-btn {padding:8px;font-size:10px;}
  .paint-btn {padding:0 12px;font-size:11px;}
  .swatch {flex-basis:28px;width:28px;height:28px;}
}
</style>
</head>

<body>

<header>
  <div class="logo"><span>⚡</span> PIXEL ARENA</div>
  <div class="dev">Dev: <b>@AvailableGuy - 7ELEGRAM</b></div>
  <div class="online">
    <span class="dot"></span>
    <span id="online-count">0</span>
    آنلاین
  </div>
</header>

<div id="canvas-container">
  <canvas id="pixelCanvas" width="100" height="100"></canvas>

  <div id="hint">
    برای حرکت، حالت جابه‌جایی را انتخاب کن
  </div>

  <div id="zoom-controls">
    <button class="zoom-btn" id="zoom-in">+</button>
    <button class="zoom-btn" id="zoom-out">−</button>
    <button class="zoom-btn" id="zoom-reset" title="بازگشت به مرکز">⌖</button>
    <div id="zoom-level">100%</div>
  </div>
</div>

<div id="toolbar">

  <div class="tool-row">

    <div class="mode-group">
      <button class="mode-btn active" id="mode-paint">🎨 نقاشی</button>
      <button class="mode-btn" id="mode-pan">✋ جابه‌جایی</button>
    </div>

    <div class="main-actions">
      <button class="action-btn clear-btn" id="btn-clear" title="پاک کردن بوم">🗑</button>
      <button class="paint-btn" id="btn-paint" disabled>✓ رنگ‌آمیزی</button>
    </div>

  </div>

  <div class="palette-title">
    <span>🎨 پالت رنگ</span>
    <span id="selected-color-label">#FF0000</span>
  </div>

  <div class="palette-scroll">
    <div id="palette"></div>
  </div>

  <div class="bottom-row">

    <div class="color-tools">
      <div class="color-picker-box" title="انتخاب رنگ دلخواه">
        <input type="color" id="color-picker" value="#ff0000">
      </div>
      <label class="grid-toggle">
        <input type="checkbox" id="grid-toggle" checked>
        نمایش Grid
      </label>
    </div>

    <span id="connection-status">در حال اتصال...</span>

  </div>

</div>

<script>
(function() {
  const SIZE = 100;
  const BASE_SIZE = 700;
  const MIN_ZOOM = 0.25;
  const MAX_ZOOM = 8;

  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('canvas-container');

  const palette = document.getElementById('palette');
  const btnPaint = document.getElementById('btn-paint');
  const colorPicker = document.getElementById('color-picker');
  const onlineCount = document.getElementById('online-count');
  const status = document.getElementById('connection-status');

  let pixels = new Array(SIZE * SIZE).fill('#ffffff');
  let selectedPixelIndex = -1;
  let selectedColor = '#ff0000';
  let currentMode = 'paint';
  let showGrid = true;
  let ws = null;

  let scale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragPointer = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragPanX = 0;
  let dragPanY = 0;

  const pointers = new Map();
  let pinchStartDistance = 0;
  let pinchStartScale = 1;
  let pinchWorldX = 0;
  let pinchWorldY = 0;
  let pinchCenterX = 0;
  let pinchCenterY = 0;

  canvas.style.width = BASE_SIZE + 'px';
  canvas.style.height = BASE_SIZE + 'px';

  const colors = [
    '#000000','#202124','#404040','#737373','#A3A3A3','#D4D4D4','#FFFFFF',
    '#7F1D1D','#991B1B','#DC2626','#EF4444','#F87171','#FCA5A5',
    '#7C2D12','#C2410C','#EA580C','#F97316','#FB923C','#FDBA74',
    '#78350F','#A16207','#CA8A04','#EAB308','#FACC15','#FEF08A',
    '#365314','#4D7C0F','#65A30D','#84CC16','#A3E635','#BEF264',
    '#14532D','#15803D','#16A34A','#22C55E','#4ADE80','#86EFAC',
    '#064E3B','#047857','#059669','#10B981','#34D399','#6EE7B7',
    '#134E4A','#0F766E','#0D9488','#14B8A6','#2DD4BF','#5EEAD4',
    '#164E63','#0E7490','#0891B2','#06B6D4','#22D3EE','#67E8F9',
    '#0C4A6E','#0369A1','#0284C7','#0EA5E9','#38BDF8','#7DD3FC',
    '#1E3A8A','#1D4ED8','#2563EB','#3B82F6','#60A5FA','#93C5FD',
    '#312E81','#4338CA','#4F46E5','#6366F1','#818CF8','#A5B4FC',
    '#4C1D95','#6D28D9','#7C3AED','#8B5CF6','#A78BFA','#C4B5FD',
    '#701A75','#A21CAF','#C026D3','#D946EF','#E879F9','#F0ABFC',
    '#831843','#BE185D','#DB2777','#EC4899','#F472B6','#F9A8D4',
    '#881337','#BE123C','#E11D48','#F43F5E','#FB7185','#FDA4AF',
    '#FEF3C7','#FFEDD5','#FCE7F3','#F3E8FF','#E0F2FE','#DCFCE7'
  ];

  function updateTransform() {
    canvas.style.transform =
      'translate(-50%, -50%) translate(' +
      panX + 'px,' + panY + 'px) scale(' + scale + ')';

    document.getElementById('zoom-level').textContent =
      Math.round(scale * 100) + '%';
  }

  function fitCanvas() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    scale = Math.min(1, (w - 40) / BASE_SIZE, (h - 40) / BASE_SIZE);
    scale = Math.max(MIN_ZOOM, scale);
    panX = 0;
    panY = 0;
    updateTransform();
  }

  function zoomAt(newScale, clientX, clientY) {
    newScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, newScale));

    const bounds = container.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    const worldX = (clientX - centerX - panX) / scale;
    const worldY = (clientY - centerY - panY) / scale;

    panX = clientX - centerX - worldX * newScale;
    panY = clientY - centerY - worldY * newScale;

    scale = newScale;
        updateTransform();
  }

  function zoomCenter(factor) {
    const rect = container.getBoundingClientRect();
    zoomAt(scale * factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  document.getElementById('zoom-in').onclick = () => zoomCenter(1.25);
  document.getElementById('zoom-out').onclick = () => zoomCenter(0.8);
  document.getElementById('zoom-reset').onclick = fitCanvas;

  container.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(scale * (e.deltaY < 0 ? 1.12 : 0.89), e.clientX, e.clientY);
  }, {passive:false});

  function distance(a,b) {
    return Math.hypot(a.x-b.x,a.y-b.y);
  }

  function midpoint(a,b) {
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  }

  function beginPinch() {
    const list = Array.from(pointers.values());
    if (list.length < 2) return;

    const a = list[0];
    const b = list[1];
    const mid = midpoint(a,b);
    const rect = container.getBoundingClientRect();

    pinchStartDistance = distance(a,b);
    pinchStartScale = scale;
    pinchCenterX = mid.x;
    pinchCenterY = mid.y;

    pinchWorldX = (mid.x - rect.left - rect.width/2 - panX) / scale;
    pinchWorldY = (mid.y - rect.top - rect.height/2 - panY) / scale;

    isDragging = false;
    dragPointer = null;
  }

  container.addEventListener('pointerdown', e => {
    if (e.target.closest('#zoom-controls')) return;

    container.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});

    if (pointers.size >= 2) {
      beginPinch();
      return;
    }

    if (currentMode === 'pan') {
      isDragging = true;
      dragPointer = e.pointerId;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragPanX = panX;
      dragPanY = panY;
      container.style.cursor = 'grabbing';
      return;
    }

    if (e.target === canvas && e.pointerType !== 'touch') {
      selectPixel(e.clientX,e.clientY);
    }

    if (e.target === canvas && e.pointerType === 'touch') {
      selectPixel(e.clientX,e.clientY);
    }

  });

  container.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;

    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});

    if (pointers.size >= 2) {
      const list = Array.from(pointers.values());
      const a = list[0];
      const b = list[1];
      const mid = midpoint(a,b);
      const newScale = Math.min(
        MAX_ZOOM,
        Math.max(MIN_ZOOM, pinchStartScale * distance(a,b) / Math.max(1,pinchStartDistance))
      );

      const rect = container.getBoundingClientRect();

      const currentCenterX = mid.x;
      const currentCenterY = mid.y;

      panX = currentCenterX - rect.left - rect.width/2 - pinchWorldX * newScale;
      panY = currentCenterY - rect.top - rect.height/2 - pinchWorldY * newScale;

      scale = newScale;
      updateTransform();
      return;
    }

    if (isDragging && e.pointerId === dragPointer) {
      panX = dragPanX + e.clientX - dragStartX;
      panY = dragPanY + e.clientY - dragStartY;
      updateTransform();
    }
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);

    if (pointers.size < 2) {
      pinchStartDistance = 0;
    }

    if (dragPointer === e.pointerId) {
      isDragging = false;
      dragPointer = null;
      container.style.cursor = 'grab';
    }

    if (pointers.size === 1 && currentMode === 'pan') {
      const p = Array.from(pointers.entries())[0];
      dragPointer = p[0];
      dragStartX = p[1].x;
      dragStartY = p[1].y;
      dragPanX = panX;
      dragPanY = panY;
      isDragging = true;
    }
  }

  container.addEventListener('pointerup',endPointer);
  container.addEventListener('pointercancel',endPointer);
  container.addEventListener('lostpointercapture',endPointer);
  container.addEventListener('contextmenu',e=>e.preventDefault());

  function selectPixel(clientX,clientY) {
    const rect = canvas.getBoundingClientRect();

    const x = Math.floor((clientX-rect.left)/rect.width*SIZE);
    const y = Math.floor((clientY-rect.top)/rect.height*SIZE);

    if (x<0 || x>=SIZE || y<0 || y>=SIZE) return;

    selectedPixelIndex = y*SIZE+x;
    btnPaint.disabled = false;
    renderCanvas();
  }

  function renderCanvas() {
    ctx.clearRect(0,0,SIZE,SIZE);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0,0,SIZE,SIZE);

    for (let i=0;i<pixels.length;i++) {
      const color = pixels[i] || '#ffffff';
      if (color.toLowerCase() === '#ffffff') continue;

      const x = i%SIZE;
      const y = Math.floor(i/SIZE);

      ctx.fillStyle = color;
      ctx.fillRect(x,y,1,1);
    }

    if (showGrid) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(25,25,40,.35)';
      ctx.lineWidth = .035;

      for (let i=0;i<=SIZE;i++) {
        ctx.moveTo(i,0);
        ctx.lineTo(i,SIZE);
        ctx.moveTo(0,i);
        ctx.lineTo(SIZE,i);
      }

      ctx.stroke();
    }

    drawSelection();
  }

  function drawSelection() {
    if (selectedPixelIndex < 0) return;

    const x = selectedPixelIndex%SIZE;
    const y = Math.floor(selectedPixelIndex/SIZE);

    ctx.save();

    ctx.fillStyle = 'rgba(6,182,212,.16)';
    ctx.fillRect(x,y,1,1);

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = .28;
    ctx.strokeRect(x+.03,y+.03,.94,.94);

    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = .11;
    ctx.strokeRect(x+.08,y+.08,.84,.84);

    const cornerSize = .22;
    ctx.fillStyle = '#8b5cf6';

    const corners = [
      [x,y],
      [x+1-cornerSize,y],
      [x,y+1-cornerSize],
      [x+1-cornerSize,y+1-cornerSize]
    ];

    corners.forEach(c => {
      ctx.fillRect(c[0],c[1],cornerSize,cornerSize);
    });

    ctx.restore();
  }

  function updateColorUI() {
    document.getElementById('selected-color-label').textContent =
      selectedColor.toUpperCase();

    document.getElementById('selected-color-label').style.color = selectedColor;
    colorPicker.value = selectedColor;

    document.querySelectorAll('.swatch').forEach(s => {
      s.classList.toggle(
        'selected',
        s.dataset.color.toLowerCase() === selectedColor.toLowerCase()
      );
    });
  }

  colors.forEach(color => {
    const swatch = document.createElement('button');
    swatch.type = 'button';
    swatch.className = 'swatch';
    swatch.style.background = color;
    swatch.dataset.color = color;
    swatch.title = color;

    swatch.addEventListener('click',() => {
      selectedColor = color;
      updateColorUI();
    });

    palette.appendChild(swatch);
  });

  colorPicker.addEventListener('input',e => {
    selectedColor = e.target.value;
    updateColorUI();
  });

  document.getElementById('grid-toggle').addEventListener('change',e => {
    showGrid = e.target.checked;
    renderCanvas();
  });

  function setMode(mode) {
    currentMode = mode;
    document.getElementById('mode-paint').classList.toggle('active',mode==='paint');
    document.getElementById('mode-pan').classList.toggle('active',mode==='pan');

    container.style.cursor = mode==='pan' ? 'grab' : 'crosshair';
    document.getElementById('hint').textContent =
      mode==='pan'
        ? 'برای جابه‌جایی، انگشتت را روی بوم بکش'
        : 'برای انتخاب، پیکسل موردنظر را لمس کن';

    document.getElementById('hint').style.opacity = '1';
    setTimeout(() => {
          document.getElementById('hint').style.opacity = '0';
    },2500);
  }

  document.getElementById('mode-paint').onclick = () => setMode('paint');
  document.getElementById('mode-pan').onclick = () => setMode('pan');

  btnPaint.addEventListener('click',() => {
    if (selectedPixelIndex < 0 || !ws || ws.readyState!==WebSocket.OPEN) return;

    ws.send(JSON.stringify({
      type:'paint',
      index:selectedPixelIndex,
      color:selectedColor
    }));
  });

  // پاک‌کردن بوم فقط از پنل ادمین و با مجوز سمت سرور انجام می‌شود.
  document.getElementById('btn-clear').style.display = 'none';

  function connectWS() {
    const proto = location.protocol==='https:' ? 'wss:' : 'ws:';

    let nickname = localStorage.getItem('pixel_nickname');
    if (!nickname) {
      nickname = 'Player_' + Math.random().toString(36).slice(2, 7);
      localStorage.setItem('pixel_nickname', nickname);
    }
    ws = new WebSocket(proto+'//'+location.host+'/ws?name='+encodeURIComponent(nickname));

    ws.onopen = () => {
      status.textContent = '● متصل';
      status.style.color = '#34d399';
    };

    ws.onmessage = ev => {
      let data;
      try {data=JSON.parse(ev.data);} catch {return;}

      if (data.type==='error') {
        status.textContent = data.message || 'خطای اتصال';
        status.style.color = '#fb7185';
        return;
      }

      if (data.type==='init') {
        if (Array.isArray(data.pixels) && data.pixels.length===SIZE*SIZE) {
          pixels = data.pixels;
        }
        renderCanvas();
      }

      else if (data.type==='update') {
        if (Number.isInteger(data.index) && data.index>=0 && data.index<SIZE*SIZE) {
          pixels[data.index] = data.color;
          renderCanvas();
        }
      }

      else if (data.type==='count') {
        onlineCount.textContent = data.count;
      }
    };

    ws.onclose = (ev) => {
      btnPaint.disabled = true;
      if (ev.code === 4001) {
        status.textContent = 'از بازی خارج شدی؛ برای ورود دوباره صفحه را تازه‌سازی کن';
        status.style.color = '#fbbf24';
        return;
      }
      if (ev.code === 4002) {
        status.textContent = 'دسترسی بازی برای این حساب مسدود است';
        status.style.color = '#fb7185';
        return;
      }
      status.textContent = '● اتصال مجدد...';
      status.style.color = '#fbbf24';
      setTimeout(connectWS,2000);
    };

    ws.onerror = () => ws.close();
  }

  window.addEventListener('resize',() => {
    if (window.innerWidth<700) fitCanvas();
  });

  fitCanvas();
  renderCanvas();
  updateColorUI();
  connectWS();

})();
</script>
</body>
</html>`;


const ADMIN_HTML = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#080812">
<title>Pixel Arena | Admin</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#080812;color:#f8fafc;font-family:Vazirmatn,Tahoma,sans-serif;background-image:radial-gradient(ellipse at 50% 0%,#21163d,#080812 60%)}
header{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid #39285e;background:#0b0a16;position:sticky;top:0}
h1{font-size:20px;margin:0;color:#c4b5fd}.sub{color:#9993ad;font-size:12px}
main{max-width:1100px;margin:24px auto;padding:0 14px;display:grid;gap:16px}
.card{background:#151326;border:1px solid #39285e;border-radius:16px;padding:17px;box-shadow:0 12px 35px #0005}
.card h2{font-size:16px;margin:0 0 14px;color:#ddd6fe}
.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.stat{background:#0d0c19;border:1px solid #332650;border-radius:12px;padding:13px}.stat b{display:block;font-size:24px;color:#67e8f9}.stat span{font-size:11px;color:#aaa5c1}
button,input,select{font:inherit}button{border:0;border-radius:10px;padding:9px 13px;color:white;background:#6d28d9;cursor:pointer;font-weight:700}button.danger{background:#be123c}button.secondary{background:#312e81}button:disabled{opacity:.5;cursor:not-allowed}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}input,select{min-width:0;background:#0b0a16;color:white;border:1px solid #514071;border-radius:9px;padding:10px}input{flex:1}
table{width:100%;border-collapse:collapse;font-size:12px}th,td{text-align:right;padding:10px 7px;border-bottom:1px solid #302544;overflow-wrap:anywhere}th{color:#c4b5fd;font-weight:700}td{color:#e5e7eb}.muted{color:#9b95ad;font-size:11px}.empty{text-align:center;color:#9993ad;padding:20px}
.notice{color:#fbbf24;font-size:12px;line-height:1.9}.top-actions{display:flex;gap:8px;align-items:center}
@media(max-width:600px){header{padding:14px}h1{font-size:16px}.card{padding:12px}table{font-size:10px}th,td{padding:8px 4px}.hide-mobile{display:none}}
</style>
</head>
<body>
<header><div><h1>⚡ PIXEL ARENA — پنل مدیریت</h1><div class="sub">مدیریت کاربران و بوم نقاشی</div></div><div class="top-actions"><button class="secondary" onclick="location.href='/'">مشاهده بازی</button><button class="danger" id="logout">خروج</button></div></header>
<main>
<section class="stats">
<div class="stat"><b id="onlineCount">0</b><span>کاربر آنلاین</span></div>
<div class="stat"><b id="banCount">0</b><span>محرومیت فعال</span></div>
</section>
<section class="card">
<h2>کاربران آنلاین</h2><div id="usersWrap"><div class="empty">در حال دریافت اطلاعات...</div></div>
</section>
<section class="card">
<h2>افزودن محرومیت دستی</h2>
<div class="row"><input id="manualUid" placeholder="شناسه کاربر (User ID)" autocomplete="off"><input id="manualName" placeholder="نام نمایشی (اختیاری)" autocomplete="off"><select id="manualDuration"><option value="3600000">۱ ساعت</option><option value="86400000">۱ روز</option><option value="604800000">۱ هفته</option><option value="custom">مدت دلخواه</option></select><input id="customHours" type="number" min="1" max="8760" value="2" style="max-width:105px" aria-label="ساعت دلخواه"><button id="addBan">ثبت محرومیت</button></div>
<p class="notice">برای محرومیت دستی، شناسه کاربر را از فهرست کاربران آنلاین کپی کن. محرومیت‌ها بر اساس شناسه مرورگر هستند؛ با پاک‌کردن داده‌های مرورگر ممکن است کاربر شناسه تازه‌ای بگیرد.</p>
</section>
<section class="card">
<h2>فهرست محرومان</h2><div id="bansWrap"><div class="empty">در حال دریافت اطلاعات...</div></div>
</section>
<section class="card">
<h2>عملیات حساس</h2><p class="notice">پاک‌کردن بوم برای همه کاربران قابل مشاهده است و قابل بازگشت نیست.</p><button class="danger" id="clearCanvas">پاک‌کردن کل بوم</button>
</section>
</main>
<script>
const $=id=>document.getElementById(id);
async function api(path,body){
  const res=await fetch('/admin-api/'+path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
  const data=await res.json().catch(()=>({error:'پاسخ نامعتبر سرور'}));
  if(!res.ok) throw new Error(data.error||'درخواست ناموفق بود');
  return data;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function duration(){
  const v=$('manualDuration').value;
  return v==='custom'?Math.min(8760,Math.max(1,Number($('customHours').value)||1))*3600000:Number(v);
}
async function refresh(){
  try{
    const d=await api('state');
    $('onlineCount').textContent=d.online.length;
    $('banCount').textContent=d.bans.length;
    $('usersWrap').innerHTML=d.online.length?'<table><thead><tr><th>نام</th><th>شناسه</th><th>اتصال</th><th>عملیات</th></tr></thead><tbody>'+d.online.map(u=>'<tr><td>'+esc(u.nickname)+'</td><td dir="ltr">'+esc(u.uid)+'</td><td>'+u.connections+'</td><td><div class="row"><button class="secondary" data-copy="'+esc(u.uid)+'">کپی شناسه</button><button class="danger" data-kick="'+esc(u.uid)+'">اخراج</button><button data-ban="'+esc(u.uid)+'">محروم‌سازی</button></div></td></tr>').join('')+'</tbody></table>':'<div class="empty">کاربری آنلاین نیست</div>';
    $('bansWrap').innerHTML=d.bans.length?'<table><thead><tr><th>نام</th><th>شناسه</th><th>پایان محرومیت</th><th>عملیات</th></tr></thead><tbody>'+d.bans.map(b=>'<tr><td>'+esc(b.nickname||'—')+'</td><td dir="ltr">'+esc(b.uid)+'</td><td>'+new Date(b.expiresAt).toLocaleString('fa-IR')+'</td><td><button class="secondary" data-unban="'+esc(b.uid)+'">رفع محرومیت</button></td></tr>').join('')+'</tbody></table>':'<div class="empty">فهرست محرومیت خالی است</div>';
  }catch(e){$('usersWrap').innerHTML='<div class="empty">'+esc(e.message)+'</div>';}
}
document.addEventListener('click',async e=>{
 const t=e.target;
 try{
  if(t.dataset.copy){await navigator.clipboard.writeText(t.dataset.copy);t.textContent='کپی شد';}
  if(t.dataset.kick){if(confirm('این کاربر از بازی خارج شود؟')){await api('kick',{uid:t.dataset.kick});await refresh();}}
  if(t.dataset.ban){const h=prompt('مدت محرومیت به ساعت؟ (۱ تا ۸۷۶۰)', '24');if(h!==null){const hours=Math.min(8760,Math.max(1,Number(h)||1));await api('ban',{uid:t.dataset.ban,durationMs:hours*3600000});await refresh();}}
  if(t.dataset.unban){await api('unban',{uid:t.dataset.unban});await refresh();}
 }catch(err){alert(err.message);}
});
$('addBan').onclick=async()=>{try{const uid=$('manualUid').value.trim();if(!uid)throw new Error('شناسه کاربر را وارد کن');await api('add-ban',{uid,nickname:$('manualName').value.trim(),durationMs:duration()});$('manualUid').value='';$('manualName').value='';await refresh();}catch(e){alert(e.message);}};
$('clearCanvas').onclick=async()=>{if(confirm('کل نقاشی برای همه کاربران پاک شود؟ این کار قابل بازگشت نیست.')){try{await api('clear');alert('بوم پاک شد');}catch(e){alert(e.message);}}};
$('logout').onclick=async()=>{await fetch('/admin-logout',{method:'POST',credentials:'same-origin'});location.href='/';};
refresh();setInterval(refresh,5000);
</script>
</body></html>`;

function json(data, status=200, headers={}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  });
}

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    if (part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

function randomId() {
  return crypto.randomUUID().replace(/-/g, '');
}

function b64url(bytes) {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value)));
}

async function createAdminSession(secret) {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000);
  return expires + '.' + b64url(await hmac(secret, expires));
}

async function verifyAdminSession(request, secret) {
  if (!secret) return false;
  const token = getCookie(request, 'pa_admin');
  if (!token) return false;
  const [expires, signature, extra] = token.split('.');
  if (extra || !/^\d{13}$/.test(expires || '') || Number(expires) < Date.now() || Number(expires) > Date.now() + 8 * 60 * 60 * 1000 + 60000) return false;
  const expected = b64url(await hmac(secret, expires));
  if (expected.length !== (signature || '').length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

async function sameSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const [x, y] = await Promise.all([
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(a)),
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(b))
  ]);
  const aa = new Uint8Array(x), bb = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < aa.length; i++) diff |= aa[i] ^ bb[i];
  return diff === 0;
}

const COOKIE_BASE = 'Path=/; Secure; HttpOnly; SameSite=Lax';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secure = url.protocol === 'https:';

    if (url.pathname.startsWith('/admin-access/')) {
      if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
      if (!env.ADMIN_LINK_TOKEN || !env.ADMIN_SESSION_SECRET) return new Response('Admin secrets are not configured', { status: 503 });
      const supplied = decodeURIComponent(url.pathname.slice('/admin-access/'.length));
      if (!await sameSecret(supplied, env.ADMIN_LINK_TOKEN)) return new Response('404', { status: 404 });
      const session = await createAdminSession(env.ADMIN_SESSION_SECRET);
      return new Response(null, {
        status: 302,
        headers: {
          'Location': '/admin',
          'Cache-Control': 'no-store',
          'Set-Cookie': 'pa_admin=' + encodeURIComponent(session) + '; ' + COOKIE_BASE + '; Max-Age=28800'
        }
      });
    }

    if (url.pathname === '/admin') {
      if (!await verifyAdminSession(request, env.ADMIN_SESSION_SECRET)) {
        return new Response('برای ورود، از لینک اختصاصی ادمین استفاده کن.', { status: 401, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      return new Response(ADMIN_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }

    if (url.pathname === '/admin-logout') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
            return new Response(null, { status: 204, headers: { 'Set-Cookie': 'pa_admin=; ' + COOKIE_BASE + '; Max-Age=0' } });
    }

    if (url.pathname.startsWith('/admin-api/')) {
      if (!await verifyAdminSession(request, env.ADMIN_SESSION_SECRET)) return json({ error: 'دسترسی غیرمجاز' }, 401);
      if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) return json({ error: 'درخواست نامعتبر' }, 403);
      const action = url.pathname.slice('/admin-api/'.length);
      const allowed = new Set(['state', 'kick', 'ban', 'unban', 'add-ban', 'clear']);
      if (!allowed.has(action)) return json({ error: 'مسیر نامعتبر' }, 404);
      if (action === 'state' && request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
      if (action !== 'state' && request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
      let body = {};
      if (request.method === 'POST') {
        try { body = await request.json(); } catch { return json({ error: 'JSON نامعتبر' }, 400); }
      }
      const stub = env.PIXEL_ROOM.get(env.PIXEL_ROOM.idFromName('global'));
      const internal = new Request('https://pixel-room.internal/admin/' + action, {
        method: action === 'state' ? 'GET' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: action === 'state' ? undefined : JSON.stringify(body)
      });
      return stub.fetch(internal);
    }

    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected WebSocket', { status: 426 });
      const id = env.PIXEL_ROOM.idFromName('global');
      return env.PIXEL_ROOM.get(id).fetch(request);
    }

    if (url.pathname === '/' || url.pathname === '/index.html') {
      let uid = getCookie(request, 'pa_uid');
      const headers = {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache'
      };
      if (!uid || !/^[a-f0-9]{32}$/i.test(uid)) {
        uid = randomId();
        headers['Set-Cookie'] = 'pa_uid=' + uid + '; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000';
      }
      return new Response(HTML_PAGE, { headers });
    }

    return new Response('404', { status: 404 });
  }
};

export class PixelRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.pixels = new Array(SIZE * SIZE).fill('#ffffff');
    this.state.blockConcurrencyWhile(async () => {
      const stored = await this.state.storage.get('pixels');
      if (Array.isArray(stored)) {
        if (stored.length === SIZE * SIZE) {
          this.pixels = stored;
        } else if (stored.length === OLD_SIZE * OLD_SIZE) {
          const offset = Math.floor((SIZE - OLD_SIZE) / 2);
          for (let y = 0; y < OLD_SIZE; y++) {
            for (let x = 0; x < OLD_SIZE; x++) {
              this.pixels[(y + offset) * SIZE + (x + offset)] = stored[y * OLD_SIZE + x] || '#ffffff';
            }
          }
          await this.state.storage.put('pixels', this.pixels);
        }
      }
    });
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/admin/')) {
      let body = {};
      if (request.method === 'POST') {
        try { body = await request.json(); } catch { return json({ error: 'JSON نامعتبر' }, 400); }
      }
      try {
        if (url.pathname === '/admin/state' && request.method === 'GET') {
          return json(await this.adminState());
        }
        if (url.pathname === '/admin/kick' && request.method === 'POST') {
          return json(await this.kick(body.uid));
        }
        if ((url.pathname === '/admin/ban' || url.pathname === '/admin/add-ban') && request.method === 'POST') {
          return json(await this.ban(body));
        }
        if (url.pathname === '/admin/unban' && request.method === 'POST') {
          return json(await this.unban(body.uid));
        }
        if (url.pathname === '/admin/clear' && request.method === 'POST') {
          this.pixels = new Array(SIZE * SIZE).fill('#ffffff');
          await this.state.storage.put('pixels', this.pixels);
          this.broadcast(JSON.stringify({ type: 'init', pixels: this.pixels }));
          return json({ ok: true });
        }
        return json({ error: 'مسیر داخلی نامعتبر' }, 404);
      } catch (e) {
        return json({ error: e.message || 'خطای داخلی' }, 500);
      }
    }

    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected WebSocket', { status: 426 });
    const uid = getCookie(request, 'pa_uid');
    if (!uid || !/^[a-f0-9]{32}$/i.test(uid)) return new Response('ابتدا صفحه بازی را باز کن.', { status: 403 });
    const bans = await this.getBans();
    const ban = bans[uid];

    const nickname = this.cleanNickname(new URL(request.url).searchParams.get('name'));
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ uid, nickname, joinedAt: Date.now() });

    if (ban && ban.expiresAt > Date.now()) {
      try { server.close(4002, 'BANNED'); } catch {}
      return new Response(null, { status: 101, webSocket: client });
    }

    server.send(JSON.stringify({ type: 'init', pixels: this.pixels }));
    this.broadcastOnlineCount();
    return new Response(null, { status: 101, webSocket: client });
  }

  cleanNickname(value) {
    const name = String(value || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 24);
    return name || 'Player';
  }

  attachment(ws) {
    try { return ws.deserializeAttachment() || {}; } catch { return {}; }
  }

  async getBans() {
    const bans = (await this.state.storage.get('bans')) || {};
    const now = Date.now();
    let changed = false;
    for (const [uid, ban] of Object.entries(bans)) {
      if (!ban || !Number.isFinite(ban.expiresAt) || ban.expiresAt <= now) {
        delete bans[uid];
        changed = true;
      }
    }
    if (changed) await this.state.storage.put('bans', bans);
    return bans;
  }

  async scheduleBanAlarm(bans) {
    const expiries = Object.values(bans).map(b => b.expiresAt).filter(t => Number.isFinite(t) && t > Date.now());
    if (!expiries.length) {
      await this.state.storage.deleteAlarm();
      return;
    }
    await this.state.storage.setAlarm(Math.min(...expiries));
  }

  async alarm() {
    const bans = await this.getBans();
    await this.scheduleBanAlarm(bans);
  }

  async adminState() {
    const onlineMap = new Map();
    for (const ws of this.state.getWebSockets()) {
      const a = this.attachment(ws);
      if (!a.uid) continue;
      const item = onlineMap.get(a.uid) || { uid: a.uid, nickname: a.nickname || 'Player', connections: 0 };
      item.connections++;
      onlineMap.set(a.uid, item);
    }
    const bans = await this.getBans();
    return {
      online: Array.from(onlineMap.values()).sort((a, b) => a.nickname.localeCompare(b.nickname)),
      bans: Object.values(bans).sort((a, b) => a.expiresAt - b.expiresAt)
    };
  }

  async kick(uid) {
    if (typeof uid === 'string') uid = uid.toLowerCase();
    if (typeof uid !== 'string' || !/^[a-f0-9]{32}$/i.test(uid)) throw new Error('شناسه کاربر نامعتبر است');
    let count = 0;
    for (const ws of this.state.getWebSockets()) {
      if (this.attachment(ws).uid === uid) {
        try { ws.close(4001, 'KICKED'); count++; } catch {}
      }
    }
    return { ok: true, kicked: count };
  }

  async ban(body) {
    const uid = String(body.uid || '').trim().toLowerCase();
    if (!/^[a-f0-9]{32}$/i.test(uid)) throw new Error('شناسه کاربر نامعتبر است');
    const durationMs = Number(body.durationMs);
    if (!Number.isFinite(durationMs) || durationMs < 60000 || durationMs > 365 * 24 * 60 * 60 * 1000) {
      throw new Error('مدت محرومیت باید بین یک دقیقه تا یک سال باشد');
    }
    const bans = await this.getBans();
    const online = this.state.getWebSockets().map(ws => this.attachment(ws)).find(a => a.uid === uid);
    const nickname = this.cleanNickname(body.nickname || (online && online.nickname) || 'Player');
    const record = { uid, nickname, createdAt: Date.now(), expiresAt: Date.now() + durationMs };
    bans[uid] = record;
    await this.state.storage.put('bans', bans);
    await this.scheduleBanAlarm(bans);
    let disconnected = 0;
    for (const ws of this.state.getWebSockets()) {
      if (this.attachment(ws).uid === uid) {
        try { ws.close(4002, 'BANNED'); disconnected++; } catch {}
      }
    }
    return { ok: true, ban: record, disconnected };
  }

  async unban(uid) {
    if (typeof uid === 'string') uid = uid.toLowerCase();
    if (typeof uid !== 'string' || !/^[a-f0-9]{32}$/i.test(uid)) throw new Error('شناسه کاربر نامعتبر است');
    const bans = await this.getBans();
    const existed = !!bans[uid];
    delete bans[uid];
    await this.state.storage.put('bans', bans);
    await this.scheduleBanAlarm(bans);
    return { ok: true, removed: existed };
  }

  async webSocketMessage(ws, message) {
    let data;
    try { data = JSON.parse(typeof message === 'string' ? message : ''); } catch { return; }
    const attachment = this.attachment(ws);
    if (!attachment.uid) return;
    const bans = await this.getBans();
    if (bans[attachment.uid]) {
      try { ws.close(4002, 'BANNED'); } catch {}
      return;
    }

    if (data.type === 'paint') {
      const { index, color } = data;
      if (!Number.isInteger(index) || index < 0 || index >= this.pixels.length) return;
      if (typeof color !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(color)) return;
      this.pixels[index] = color;
      await this.state.storage.put('pixels', this.pixels);
      this.broadcast(JSON.stringify({ type: 'update', index, color }));
    }
    // پیام clear از WebSocket عمداً پذیرفته نمی‌شود؛ پاک‌کردن فقط از API ادمین است.
  }

  async webSocketClose() {
    this.broadcastOnlineCount();
  }

  async webSocketError() {
    this.broadcastOnlineCount();
  }

  broadcast(message) {
    for (const ws of this.state.getWebSockets()) {
      try { ws.send(message); } catch {}
    }
  }

  broadcastOnlineCount() {
    this.broadcast(JSON.stringify({ type: 'count', count: this.state.getWebSockets().length }));
  }
}
