// ============================================
// بازی نقاشی پیکسلی مشترک - نسخه ۴ (زوم + گرید + بوم بزرگتر)
// ============================================

const HTML_PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Pixel Canvas | بوم نقاشی</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root {
    --bg-color: #121212;
    --toolbar-bg: #1e1e24;
    --border-color: #33333d;
    --text-main: #f0f0f5;
    --text-muted: #8b8b9e;
    --primary: #8b5cf6;
    --primary-hover: #7c3aed;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0; font-family: 'Vazirmatn', Tahoma, sans-serif;
    background-color: var(--bg-color); color: var(--text-main);
    height: 100vh; width: 100vw; overflow: hidden;
    display: flex; flex-direction: column;
  }

  header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 20px; background: #1a1a20; border-bottom: 1px solid var(--border-color);
    z-index: 10;
  }
  .logo { font-weight: bold; font-size: 18px; color: var(--primary); }
  #online-badge {
    background: rgba(16, 185, 129, 0.15); color: #10b981;
    padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: bold;
  }

  #canvas-container {
    flex: 1; display: flex; justify-content: center; align-items: center;
    overflow: auto; position: relative; background: #0a0a0a;
    padding: 20px;
    /* برای زوم کردن */
    cursor: grab;
  }
  #canvas-container:active { cursor: grabbing; }
  
  canvas {
    display: block; image-rendering: pixelated;
    background: #ffffff; border-radius: 4px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    /* اندازه اولیه */
    width: 512px; height: 512px;
    transition: width 0.1s, height 0.1s;
  }

  #toolbar {
    position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: var(--toolbar-bg); border-radius: 16px;
    padding: 12px 16px; display: flex; align-items: center; gap: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.6); border: 1px solid var(--border-color);
    z-index: 100; flex-wrap: wrap; justify-content: center;
    max-width: 95vw;
  }

  .btn-paint {
    background: linear-gradient(135deg, #a78bfa, #8b5cf6); color: #fff;
    border: none; padding: 12px 24px; border-radius: 12px; font-family: inherit;
    font-weight: bold; font-size: 15px; cursor: pointer;
    display: flex; align-items: center; gap: 8px; transition: all 0.2s;
    white-space: nowrap;
  }
  .btn-paint:disabled { background: #3f3f46; color: #71717a; cursor: not-allowed; }
  .btn-paint:not(:disabled):hover { background: linear-gradient(135deg, #8b5cf6, #7c3aed); transform: translateY(-2px); }

  .palette-group { display: flex; gap: 6px; flex-wrap: wrap; max-width: 250px; }
  .swatch {
    width: 24px; height: 24px; border-radius: 6px; cursor: pointer;
    border: 2px solid transparent; transition: transform 0.1s;
  }
  .swatch:hover { transform: scale(1.15); z-index: 2; }
  .swatch.selected { border-color: #fff; transform: scale(1.1); box-shadow: 0 0 0 1px #000; }
  
  .current-color-box {
    width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
    border: 2px solid var(--border-color); position: relative;
    overflow: hidden; display: flex; justify-content: center; align-items: center;
  }
  .current-color-box input[type="color"] {
    position: absolute; opacity: 0; width: 100%; height: 100%; cursor: pointer;
  }
  .current-color-display { width: 100%; height: 100%; border-radius: 8px; }

  .tool-icons { display: flex; gap: 8px; align-items: center; padding-left: 10px; border-left: 1px solid var(--border-color); }
  .icon-btn {
    background: #2a2a35; border: none; color: var(--text-muted);
    width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
    display: flex; justify-content: center; align-items: center;
    transition: all 0.2s; font-size: 16px;
  }
  .icon-btn:hover { background: #3f3f4e; color: #fff; }
  .icon-btn.active { background: var(--primary); color: #fff; }
  
  /* دکمه‌های زوم */
  .zoom-controls {
    display: flex; gap: 5px; align-items: center;
    padding-right: 10px; border-right: 1px solid var(--border-color);
  }
  .zoom-btn {
    background: #2a2a35; border: none; color: #fff;
    width: 32px; height: 32px; border-radius: 8px; cursor: pointer;
    font-size: 18px; font-weight: bold; display: flex; justify-content: center; align-items: center;
    transition: background 0.2s;
  }
  .zoom-btn:hover { background: #4a4a5a; }

  @media (max-width: 768px) {
    #toolbar { flex-direction: column; width: 95%; bottom: 10px; gap: 8px; }
    .palette-group { max-width: 100%; justify-content: center; }
    .tool-icons { border-left: none; padding-left: 0; }
    .zoom-controls { border-right: none; padding-right: 0; }
    canvas { width: 90vw; height: 90vw; } /* در موبایل با عرض صفحه تنظیم می‌شود */
  }
</style>
</head>
<body>

  <header>
    <div class="logo">🎨 PIXEL</div>
    <div id="online-badge">👥 <span id="online-count">0</span> آنلاین</div>
  </header>

  <div id="canvas-container">
    <canvas id="pixelCanvas" width="96" height="96"></canvas>
  </div>

  <div id="toolbar">
    <div style="display:flex; align-items:center; gap:8px;">
      <button class="btn-paint" id="btn-paint" disabled>
        <span>🖌️</span> رنگ کردن
      </button>
      <button class="icon-btn" id="btn-clear" title="پاک کردن کل بوم" style="color: #ef4444;">🗑️</button>
    </div>

    <!-- پالت رنگ -->
    <div class="palette-group" id="palette"></div>

    <div style="display:flex; align-items:center; gap:10px;">
      <div class="current-color-box" title="انتخاب رنگ سفارشی">
        <div class="current-color-display" id="current-color-display" style="background: #ff0000;"></div>
        <input type="color" id="color-picker" value="#ff0000">
      </div>

      <div class="tool-icons">
        <button class="icon-btn active" data-tool="select" title="انتخاب پیکسل">🎯</button>
        <button class="icon-btn" data-tool="picker" title="قطره‌چکان">💧</button>
      </div>
      
      <!-- دکمه‌های زوم -->
      <div class="zoom-controls">
        <button class="zoom-btn" id="zoom-out" title="کوچک‌نمایی">-</button>
        <button class="zoom-btn" id="zoom-in" title="بزرگ‌نمایی">+</button>
      </div>
    </div>
  </div>

<script>
(function() {
  // بوم ۳ برابر شد: 96x96
  const SIZE = 96;
  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('canvas-container');
  const onlineCount = document.getElementById('online-count');
  const paletteDiv = document.getElementById('palette');
  const btnPaint = document.getElementById('btn-paint');
  const colorPicker = document.getElementById('color-picker');
  const currentColorDisplay = document.getElementById('current-color-display');

  let selectedColor = '#ff0000';
  let currentTool = 'select';
  let ws = null;
  let pixels = new Array(SIZE * SIZE).fill('#FFFFFF');
  let selectedPixelIndex = -1;

  // مقیاس زوم
  let zoomLevel = 512; // پیکسل عرض و ارتفاع اولیه
  const MIN_ZOOM = 256;
  const MAX_ZOOM = 1536;
  const ZOOM_STEP = 64;

  function setZoom(newSize) {
    zoomLevel = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newSize));
    canvas.style.width = zoomLevel + 'px';
    canvas.style.height = zoomLevel + 'px';
    renderCanvas(); // بازسازی برای وضوح بهتر
  }

  document.getElementById('zoom-in').addEventListener('click', () => setZoom(zoomLevel + ZOOM_STEP));
  document.getElementById('zoom-out').addEventListener('click', () => setZoom(zoomLevel - ZOOM_STEP));

  const colors = [
    '#3b82f6', '#8b5cf6', '#a78bfa', '#ec4899', '#f43f5e', '#ef4444', 
    '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981',
    '#14b8a6', '#06b6d4', '#0ea5e9', '#f8fafc', '#94a3b8', '#475569', 
    '#1e293b', '#000000', '#fcd34d', '#fda4af', '#c084fc', '#93c5fd',
    '#fef08a', '#f9a8d4', '#7dd3fc', '#166534'
  ];

  colors.forEach(color => {
    const s = document.createElement('div');
    s.className = 'swatch';
    s.style.background = color;
    s.dataset.color = color;
    if (color.toLowerCase() === selectedColor) s.classList.add('selected');
    
    s.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach(x => x.classList.remove('selected'));
      s.classList.add('selected');
      selectedColor = color;
      updateColorUI();
    });
    paletteDiv.appendChild(s);
  });

  function updateColorUI() {
    currentColorDisplay.style.background = selectedColor;
    colorPicker.value = selectedColor;
  }

  colorPicker.addEventListener('input', (e) => {
    selectedColor = e.target.value;
    document.querySelectorAll('.swatch').forEach(x => x.classList.remove('selected'));
    updateColorUI();
  });

  document.querySelectorAll('.icon-btn[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTool = btn.dataset.tool;
      document.querySelectorAll('.icon-btn[data-tool]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      canvas.style.cursor = currentTool === 'picker' ? 'copy' : 'crosshair';
    });
  });

  // رسم بوم
  function renderCanvas() {
    ctx.clearRect(0, 0, SIZE, SIZE);
    
    // پس‌زمینه
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, SIZE, SIZE);

    // خطوط گرید پررنگ‌تر
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'; // پررنگ‌تر از قبل
    ctx.lineWidth = 0.1;
    for (let i = 0; i <= SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
    }

    // پیکسل‌های رنگی
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] !== '#FFFFFF') {
        const x = i % SIZE, y = Math.floor(i / SIZE);
        ctx.fillStyle = pixels[i];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    drawSelectionHighlight();
  }

  // کشیدن حاشیه پررنگ برای پیکسل انتخاب شده
  function drawSelectionHighlight() {
    if (selectedPixelIndex < 0) return;
    const x = selectedPixelIndex % SIZE;
    const y = Math.floor(selectedPixelIndex / SIZE);
    
    // حاشیه ضخیم فسفری
    ctx.strokeStyle = '#00ffcc'; // رنگ فسفری
    ctx.lineWidth = 0.3; // ضخامت
    ctx.strokeRect(x + 0.15, y + 0.15, 0.7, 0.7);
    
    // حاشیه سفید داخلی برای کنتراست
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 0.1;
    ctx.strokeRect(x + 0.25, y + 0.25, 0.5, 0.5);
  }

  function handleCanvasInteraction(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const x = Math.floor((clientX - rect.left) * scaleX);
    const y = Math.floor((clientY - rect.top) * scaleY);
    
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return;
    const index = y * SIZE + x;

    if (currentTool === 'picker') {
      selectedColor = pixels[index];
      updateColorUI();
      document.querySelectorAll('.swatch').forEach(s => {
        s.classList.toggle('selected', s.dataset.color.toLowerCase() === selectedColor.toLowerCase());
      });
      return;
    }

    selectedPixelIndex = index;
    btnPaint.disabled = false;
    renderCanvas(); // برای آپدیت کادر
  }

  canvas.addEventListener('mousedown', handleCanvasInteraction);
  canvas.addEventListener('touchstart', handleCanvasInteraction, {passive: false});

  btnPaint.addEventListener('click', () => {
    if (selectedPixelIndex < 0 || !ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'paint', index: selectedPixelIndex, color: selectedColor }));
    
    btnPaint.style.transform = 'scale(0.95)';
    setTimeout(() => btnPaint.style.transform = '', 100);
  });

  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('مطمئنی می‌خوای کل بوم رو پاک کنی؟')) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'clear' }));
  });

  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws');

    ws.onmessage = ev => {
      const data = JSON.parse(ev.data);
      
      if (data.type === 'init') {
        pixels = data.pixels;
        renderCanvas();
      } 
      else if (data.type === 'update') {
        pixels[data.index] = data.color;
        const x = data.index % SIZE;
        const y = Math.floor(data.index / SIZE);
        
        ctx.fillStyle = data.color;
        ctx.fillRect(x, y, 1, 1);
        
        // اگر پیکسل سفید شد، گرید را دوباره بکش
        if (data.color === '#FFFFFF') {
          ctx.strokeStyle = 'rgba(0,0,0,0.2)';
          ctx.lineWidth = 0.1;
          ctx.strokeRect(x, y, 1, 1);
        }
        
        if (selectedPixelIndex >= 0) drawSelectionHighlight();
      } 
      else if (data.type === 'count') {
        onlineCount.textContent = data.count;
      }
    };

    ws.onclose = () => setTimeout(connectWS, 2000);
    ws.onerror = () => ws.close();
  }

  renderCanvas();
  connectWS();
  
  // تنظیم زوم اولیه
  setZoom(zoomLevel);
  
})();
</script>
</body>
</html>`;

// ============================================
// Worker اصلی و Durable Object
// ============================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected WebSocket', { status: 426 });
      }
      const id = env.PIXEL_ROOM.idFromName('global');
      const stub = env.PIXEL_ROOM.get(id);
      return stub.fetch(request);
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(HTML_PAGE, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    }
    return new Response('404', { status: 404 });
  }
};

export class PixelRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    // ظرفیت برای 96x96
    this.pixels = new Array(96 * 96).fill('#FFFFFF');

    this.state.blockConcurrencyWhile(async () => {
      const stored = await this.state.storage.get('pixels');
      if (stored) this.pixels = stored;
    });
  }

  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);

    server.send(JSON.stringify({ type: 'init', pixels: this.pixels }));
    this.broadcastOnlineCount();

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    let data;
    try { data = JSON.parse(message); } catch { return; }
    
    if (data.type === 'paint') {
      const { index, color } = data;
      if (typeof index !== 'number' || index < 0 || index >= this.pixels.length) return;
      if (typeof color !== 'string') return;

      this.pixels[index] = color;
      this.state.storage.put('pixels', this.pixels);
      this.broadcast(JSON.stringify({ type: 'update', index, color }));
    } 
    else if (data.type === 'clear') {
      this.pixels.fill('#FFFFFF');
      this.state.storage.put('pixels', this.pixels);
      this.broadcast(JSON.stringify({ type: 'init', pixels: this.pixels }));
    }
  }

  async webSocketClose(ws) { this.broadcastOnlineCount(); }
  async webSocketError(ws) { this.broadcastOnlineCount(); }

  broadcast(message) {
    for (const ws of this.state.getWebSockets()) {
      try { ws.send(message); } catch {}
    }
  }

  broadcastOnlineCount() {
    const count = this.state.getWebSockets().length;
    this.broadcast(JSON.stringify({ type: 'count', count }));
  }
}
