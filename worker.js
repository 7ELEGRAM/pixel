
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

  document.getElementById('btn-clear').addEventListener('click',() => {
    if (!confirm('آیا از پاک کردن کل بوم مطمئن هستید؟')) return;
    if (!ws || ws.readyState!==WebSocket.OPEN) return;

    ws.send(JSON.stringify({type:'clear'}));
    selectedPixelIndex = -1;
    btnPaint.disabled = true;
  });

  function connectWS() {
    const proto = location.protocol==='https:' ? 'wss:' : 'ws:';

    ws = new WebSocket(proto+'//'+location.host+'/ws');

    ws.onopen = () => {
      status.textContent = '● متصل';
      status.style.color = '#34d399';
    };

    ws.onmessage = ev => {
      let data;
      try {data=JSON.parse(ev.data);} catch {return;}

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

    ws.onclose = () => {
      status.textContent = '● اتصال مجدد...';
      status.style.color = '#fbbf24';
      btnPaint.disabled = selectedPixelIndex<0;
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected WebSocket',{status:426});
      }

      const id = env.PIXEL_ROOM.idFromName('global');
      const stub = env.PIXEL_ROOM.get(id);
      return stub.fetch(request);
    }

    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(HTML_PAGE,{
        headers:{
          'Content-Type':'text/html; charset=utf-8',
          'Cache-Control':'no-cache'
        }
      });
    }

    return new Response('404',{status:404});
  }
};

export class PixelRoom {
  constructor(state,env) {
    this.state = state;
    this.env = env;
    this.pixels = new Array(SIZE*SIZE).fill('#ffffff');

    this.state.blockConcurrencyWhile(async () => {
      const stored = await this.state.storage.get('pixels');

      if (Array.isArray(stored)) {
        if (stored.length === SIZE*SIZE) {
          this.pixels = stored;
        }

        else if (stored.length === OLD_SIZE*OLD_SIZE) {
          // انتقال نقاشی قبلی 32x32 به مرکز بوم 100x100
          const offset = Math.floor((SIZE-OLD_SIZE)/2);

          for (let y=0;y<OLD_SIZE;y++) {
            for (let x=0;x<OLD_SIZE;x++) {
              const oldIndex = y*OLD_SIZE+x;
              const newIndex = (y+offset)*SIZE+(x+offset);

              this.pixels[newIndex] = stored[oldIndex] || '#ffffff';
            }
          }

          await this.state.storage.put('pixels',this.pixels);
        }
      }
    });
  }

  async fetch(request) {
    const pair = new WebSocketPair();
    const [client,server] = Object.values(pair);

    this.state.acceptWebSocket(server);

    server.send(JSON.stringify({
      type:'init',
      pixels:this.pixels
    }));

    this.broadcastOnlineCount();

    return new Response(null,{
      status:101,
      webSocket:client
    });
  }

  async webSocketMessage(ws,message) {
    let data;

    try {
      data = JSON.parse(message);
    } catch {
      return;
    }

    if (data.type==='paint') {
      const {index,color} = data;

      if (!Number.isInteger(index) || index<0 || index>=this.pixels.length) return;
      if (typeof color!=='string' || !/^#[0-9a-fA-F]{6}$/.test(color)) return;

      this.pixels[index] = color;

      await this.state.storage.put('pixels',this.pixels);

      this.broadcast(JSON.stringify({
        type:'update',
        index,
        color
      }));
    }

    else if (data.type==='clear') {
      this.pixels = new Array(SIZE*SIZE).fill('#ffffff');

      await this.state.storage.put('pixels',this.pixels);

      this.broadcast(JSON.stringify({
        type:'init',
        pixels:this.pixels
      }));
    }
  }

  async webSocketClose(ws) {
    this.broadcastOnlineCount();
  }

  async webSocketError(ws) {
    this.broadcastOnlineCount();
  }

  broadcast(message) {
    for (const ws of this.state.getWebSockets()) {
      try {
        ws.send(message);
      } catch {}
    }
  }

  broadcastOnlineCount() {
    const count = this.state.getWebSockets().length;

    this.broadcast(JSON.stringify({
      type:'count',
      count
    }));
  }
}
