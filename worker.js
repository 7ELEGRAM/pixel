// ============================================
// بازی نقاشی پیکسلی مشترک - نسخه ۲ (تک‌پیکسلی و مدرن)
// ============================================

const HTML_PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pixel Canvas | بوم نقاشی مشترک</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&display=swap" rel="stylesheet">
<style>
  :root {
    --bg-color: #0f172a;
    --panel-bg: #1e293b;
    --border-color: #334155;
    --text-main: #f8fafc;
    --text-muted: #94a3b8;
    --primary: #8b5cf6;
    --primary-hover: #7c3aed;
    --accent: #10b981;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 20px; font-family: 'Vazirmatn', Tahoma, sans-serif;
    background: linear-gradient(135deg, var(--bg-color), #020617);
    color: var(--text-main);
    display: flex; flex-direction: column; align-items: center;
    min-height: 100vh; user-select: none;
  }
  h1 { 
    margin: 0 0 20px; font-size: 24px; font-weight: 700;
    background: linear-gradient(to right, #a78bfa, #38bdf8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    display: flex; align-items: center; gap: 10px;
  }
  #top-bar {
    display: flex; justify-content: space-between; align-items: center;
    width: 100%; max-width: 450px; margin-bottom: 15px;
  }
  #online-badge {
    background: rgba(16, 185, 129, 0.2); color: var(--accent);
    padding: 6px 12px; border-radius: 20px; font-size: 13px; font-weight: bold;
    border: 1px solid rgba(16, 185, 129, 0.3);
    display: flex; align-items: center; gap: 6px;
  }
  #status { font-size: 13px; color: var(--text-muted); }
  
  #canvas-container {
    position: relative; background: #fff; padding: 8px;
    border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    margin-bottom: 20px;
  }
  canvas {
    display: block; image-rendering: pixelated;
    width: 400px; height: 400px; border-radius: 4px;
    cursor: pointer; touch-action: none;
  }

  /* انیمیشن سبک برای پیکسل */
  .pixel-pop {
    animation: pop 0.3s ease-out;
  }
  @keyframes pop {
    0% { transform: scale(0.95); box-shadow: 0 0 0px rgba(255,255,255,0); }
    50% { transform: scale(1.02); box-shadow: 0 0 20px rgba(139, 92, 246, 0.8); }
    100% { transform: scale(1); box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
  }

  #controls {
    display: flex; flex-direction: column; gap: 15px;
    background: var(--panel-bg); padding: 20px; border-radius: 16px;
    border: 1px solid var(--border-color); box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    width: 100%; max-width: 450px;
  }
  
  #tools-row { display: flex; gap: 10px; justify-content: center; }
  .tool-btn {
    background: #0f172a; color: var(--text-muted); border: 1px solid var(--border-color);
    padding: 10px 15px; border-radius: 10px; cursor: pointer; font-family: inherit;
    font-size: 14px; font-weight: bold; transition: all 0.2s; flex: 1;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .tool-btn:hover { background: #1e293b; color: var(--text-main); }
  .tool-btn.active {
    background: var(--primary); color: #fff; border-color: var(--primary);
    box-shadow: 0 0 15px rgba(139, 92, 246, 0.4);
  }

  #palette {
    display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;
  }
  .swatch {
    width: 32px; height: 32px; border-radius: 8px; cursor: pointer;
    border: 2px solid transparent; transition: transform 0.15s, border-color 0.15s;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1);
  }
  .swatch:hover { transform: translateY(-2px); }
  .swatch.selected {
    border-color: #fff; transform: scale(1.15);
    box-shadow: 0 0 10px rgba(255,255,255,0.5);
  }

  #action-row { display: flex; gap: 10px; margin-top: 5px; }
  .action-btn {
    padding: 14px; border-radius: 10px; border: none; cursor: pointer;
    font-family: inherit; font-weight: bold; font-size: 15px; flex: 1;
    transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .btn-paint { background: var(--primary); color: #fff; }
  .btn-paint:hover { background: var(--primary-hover); transform: translateY(-1px); }
  .btn-paint:disabled { background: #475569; color: #94a3b8; cursor: not-allowed; transform: none; }
  .btn-clear { background: #ef4444; color: #fff; flex: 0.4; }
  .btn-clear:hover { background: #dc2626; }

  @media (max-width: 500px) {
    canvas { width: 320px; height: 320px; }
    #controls { padding: 15px; }
  }
</style>
</head>
<body>

  <h1>🎨 بوم نقاشی پیکسلی</h1>

  <div id="top-bar">
    <div id="status">در حال اتصال...</div>
    <div id="online-badge">👥 <span id="online-count">0</span> آنلاین</div>
  </div>

  <div id="canvas-container">
    <canvas id="pixelCanvas" width="32" height="32"></canvas>
  </div>

  <div id="controls">
    <div id="tools-row">
      <button class="tool-btn active" data-tool="select">🎯 انتخاب</button>
      <button class="tool-btn" data-tool="picker">💧 قطره‌چکان</button>
    </div>

    <div id="palette"></div>

    <div id="action-row">
      <button class="action-btn btn-clear" id="btn-clear" title="پاک کردن کل بوم">🗑️</button>
      <button class="action-btn btn-paint" id="btn-paint" disabled>🎨 رنگ کردن پیکسل</button>
    </div>
  </div>

<script>
(function() {
  const SIZE = 32;
  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const statusDiv = document.getElementById('status');
  const onlineCount = document.getElementById('online-count');
  const paletteDiv = document.getElementById('palette');
  const btnPaint = document.getElementById('btn-paint');
  const canvasContainer = document.getElementById('canvas-container');

  let selectedColor = '#FF0000';
  let currentTool = 'select';
  let ws = null;
  let pixels = new Array(SIZE * SIZE).fill('#FFFFFF');
  
  // مختصات پیکسل انتخاب شده
  let selectedPixelIndex = -1;

  const colors = [
    '#FF0000','#FF7F00','#FFFF00','#00FF00','#00FFFF','#0000FF',
    '#4B0082','#9400D3','#FF00FF','#000000','#FFFFFF','#808080',
    '#FFC0CB','#A52A2A','#00CED1','#FFD700'
  ];

  // ۱. ساخت پالت رنگ
  colors.forEach(color => {
    const s = document.createElement('div');
    s.className = 'swatch';
    s.style.background = color;
    s.dataset.color = color;
    if (color === selectedColor) s.classList.add('selected');
    
    s.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach(x => x.classList.remove('selected'));
      s.classList.add('selected');
      selectedColor = color;
      updatePaintButton();
    });
    
    paletteDiv.appendChild(s);
  });

  // ۲. مدیریت ابزارها
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTool = btn.dataset.tool;
      document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      canvas.style.cursor = currentTool === 'picker' ? 'crosshair' : 'pointer';
    });
  });

  // ۳. رسم کل بوم
  function renderCanvas() {
    ctx.clearRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < pixels.length; i++) {
      const x = i % SIZE, y = Math.floor(i / SIZE);
      ctx.fillStyle = pixels[i];
      ctx.fillRect(x, y, 1, 1);
    }
    drawSelectionHighlight();
  }

  // ۴. کشیدن کادر دور پیکسل انتخاب شده
  function drawSelectionHighlight() {
    if (selectedPixelIndex < 0) return;
    const x = selectedPixelIndex % SIZE;
    const y = Math.floor(selectedPixelIndex / SIZE);
    
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#000'; // خط بیرونی مشکی
    ctx.strokeRect(x - 0.5, y - 0.5, 2, 2);
    ctx.strokeStyle = '#fff'; // خط داخلی سفید
    ctx.strokeRect(x + 0.5, y + 0.5, 1, 1);
  }

  // ۵. بررسی فعال بودن دکمه رنگ
  function updatePaintButton() {
    if (selectedPixelIndex >= 0) {
      btnPaint.disabled = false;
    } else {
      btnPaint.disabled = true;
    }
  }

  // ۶. رویداد کلیک روی بوم
  function handleCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return;
    const index = y * SIZE + x;

    if (currentTool === 'picker') {
      // برداشتن رنگ
      selectedColor = pixels[index];
      document.querySelectorAll('.swatch').forEach(s => {
        s.classList.toggle('selected', s.dataset.color.toLowerCase() === selectedColor.toLowerCase());
      });
      updatePaintButton();
      return;
    }

    if (currentTool === 'select') {
      // انتخاب پیکسل
      selectedPixelIndex = index;
      renderCanvas(); // برای آپدیت کادر دور پیکسل
      updatePaintButton();
    }
  }

  canvas.addEventListener('click', handleCanvasClick);

  // ۷. دکمه رنگ کردن
  btnPaint.addEventListener('click', () => {
    if (selectedPixelIndex < 0 || !ws || ws.readyState !== WebSocket.OPEN) return;
    
    // ارسال به سرور
    ws.send(JSON.stringify({ type: 'paint', index: selectedPixelIndex, color: selectedColor }));
    
    // انیمیشن سبک
    canvasContainer.classList.remove('pixel-pop');
    void canvasContainer.offsetWidth; // ترفند ریست انیمیشن
    canvasContainer.classList.add('pixel-pop');
  });

  // ۸. دکمه پاک کردن
  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('مطمئنی می‌خوای کل بوم رو پاک کنی؟')) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'clear' }));
    selectedPixelIndex = -1;
    updatePaintButton();
  });

  // ۹. اتصال WebSocket
  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws');

    ws.onopen = () => {
      statusDiv.textContent = 'متصل شد ✅';
      statusDiv.style.color = '#10b981';
    };

    ws.onmessage = ev => {
      const data = JSON.parse(ev.data);
      
      if (data.type === 'init') {
        pixels = data.pixels;
        renderCanvas();
      } 
      else if (data.type === 'update') {
        pixels[data.index] = data.color;
        
        // رسم فقط همون پیکسل برای بهینه بودن
        const x = data.index % SIZE;
        const y = Math.floor(data.index / SIZE);
        ctx.fillStyle = data.color;
        ctx.fillRect(x, y, 1, 1);
        
        // اگه پیکسل انتخاب شده بود، دوباره کادر بکش
        if (selectedPixelIndex >= 0) drawSelectionHighlight();
      } 
      else if (data.type === 'count') {
        onlineCount.textContent = data.count;
      }
    };

    ws.onclose = () => {
      statusDiv.textContent = 'اتصال قطع شد. تلاش مجدد...';
      statusDiv.style.color = '#ef4444';
      setTimeout(connectWS, 2000);
    };
    
    ws.onerror = () => ws.close();
  }

  renderCanvas();
  connectWS();
})();
</script>
</body>
</html>`;

// ============================================
// Worker اصلی (بدون تغییر نسبت به قبل)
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

// ============================================
// Durable Object (اتاق مشترک)
// ============================================
export class PixelRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.pixels = new Array(1024).fill('#FFFFFF');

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

  async webSocketClose(ws) {
    this.broadcastOnlineCount();
  }

  async webSocketError(ws) {
    this.broadcastOnlineCount();
  }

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
