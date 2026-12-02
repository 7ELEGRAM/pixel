// ============================================
// بازی نقاشی پیکسلی مشترک - نسخه ۳ (دقیقاً مثل عکس)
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
    --danger: #ef4444;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0; font-family: 'Vazirmatn', Tahoma, sans-serif;
    background-color: var(--bg-color); color: var(--text-main);
    height: 100vh; width: 100vw; overflow: hidden;
    display: flex; flex-direction: column;
  }

  /* هدر بالای صفحه */
  header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 20px; background: #1a1a20; border-bottom: 1px solid var(--border-color);
    z-index: 10; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  }
  .logo { font-weight: bold; font-size: 18px; color: var(--primary); }
  #online-badge {
    background: rgba(16, 185, 129, 0.15); color: #10b981;
    padding: 4px 12px; border-radius: 20px; font-size: 13px;
    border: 1px solid rgba(16, 185, 129, 0.3); font-weight: bold;
  }

  /* کانتینر بوم */
  #canvas-container {
    flex: 1; display: flex; justify-content: center; align-items: center;
    overflow: auto; position: relative; background: #e5e5e5;
    padding: 20px;
  }
  canvas {
    display: block; image-rendering: pixelated; cursor: crosshair;
    background: #ffffff; border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    /* اندازه ثابت برای جلوگیری از زوم ناخواسته در موبایل */
    width: 512px; height: 512px; 
  }

  /* نوار ابزار شناور پایین */
  #toolbar {
    position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: var(--toolbar-bg); border-radius: 16px;
    padding: 12px 16px; display: flex; align-items: center; gap: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.6); border: 1px solid var(--border-color);
    z-index: 100; transition: transform 0.2s;
  }

  /* دکمه رنگ کردن */
  .btn-paint {
    background: linear-gradient(135deg, #a78bfa, #8b5cf6); color: #fff;
    border: none; padding: 12px 24px; border-radius: 12px; font-family: inherit;
    font-weight: bold; font-size: 15px; cursor: pointer;
    display: flex; align-items: center; gap: 8px; transition: all 0.2s;
    white-space: nowrap;
  }
  .btn-paint:disabled {
    background: #3f3f46; color: #71717a; cursor: not-allowed;
    box-shadow: none;
  }
  .btn-paint:not(:disabled):hover { background: linear-gradient(135deg, #8b5cf6, #7c3aed); transform: translateY(-2px); }

  /* پالت رنگ */
  .palette-group { display: flex; gap: 6px; flex-wrap: wrap; max-width: 260px; }
  .swatch {
    width: 22px; height: 22px; border-radius: 6px; cursor: pointer;
    border: 2px solid transparent; transition: transform 0.1s;
    box-shadow: inset 0 0 0 1px rgba(0,0,0,0.1);
  }
  .swatch:hover { transform: scale(1.15); z-index: 2; }
  .swatch.selected { border-color: #fff; transform: scale(1.1); box-shadow: 0 0 0 1px #000; }
  
  /* رنگ انتخابی فعلی */
  .current-color-box {
    width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
    border: 2px solid var(--border-color); position: relative;
    overflow: hidden; display: flex; justify-content: center; align-items: center;
  }
  .current-color-box input[type="color"] {
    position: absolute; opacity: 0; width: 100%; height: 100%; cursor: pointer;
  }
  .current-color-display {
    width: 100%; height: 100%; border-radius: 8px;
  }

  /* دکمه‌های کوچک ابزار */
  .tool-icons { display: flex; gap: 8px; align-items: center; padding-left: 10px; border-left: 1px solid var(--border-color); }
  .icon-btn {
    background: #2a2a35; border: none; color: var(--text-muted);
    width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
    display: flex; justify-content: center; align-items: center;
    transition: all 0.2s; font-size: 16px;
  }
  .icon-btn:hover { background: #3f3f4e; color: #fff; }
  .icon-btn.active { background: var(--primary); color: #fff; }

  /* راهنما */
  #hint {
    position: absolute; top: 20px; left: 50%; transform: translateX(-50%);
    background: rgba(0,0,0,0.7); color: #fff; padding: 8px 16px;
    border-radius: 20px; font-size: 13px; pointer-events: none;
    opacity: 0; transition: opacity 0.3s;
  }

  @media (max-width: 768px) {
    canvas { width: 100% !important; height: auto !important; max-width: 90vw; }
    #toolbar { flex-direction: column; width: 90%; bottom: 10px; gap: 8px; }
    .palette-group { max-width: 100%; justify-content: center; }
    .tool-icons { border-left: none; border-top: 1px solid var(--border-color); padding-top: 8px; padding-left: 0; }
  }
</style>
</head>
<body>

  <header>
    <div class="logo">🎨 PIXEL</div>
    <div id="online-badge">👥 <span id="online-count">0</span> آنلاین</div>
  </header>

  <div id="canvas-container">
    <canvas id="pixelCanvas" width="32" height="32"></canvas>
    <div id="hint">روی یک پیکسل کلیک کنید تا انتخاب شود</div>
  </div>

  <div id="toolbar">
    <div style="display:flex; align-items:center; gap:8px;">
      <!-- دکمه رنگ کردن -->
      <button class="btn-paint" id="btn-paint" disabled>
        <span>🖌️</span> رنگ کردن
      </button>
      
      <!-- دکمه پاک کردن کل بوم (اختیاری) -->
      <button class="icon-btn" id="btn-clear" title="پاک کردن کل بوم" style="color: #ef4444;">🗑️</button>
    </div>

    <!-- پالت رنگ -->
    <div class="palette-group" id="palette"></div>

    <!-- رنگ انتخابی و ابزارها -->
    <div style="display:flex; align-items:center; gap:10px;">
      <div class="current-color-box" title="انتخاب رنگ سفارشی">
        <div class="current-color-display" id="current-color-display" style="background: #ff0000;"></div>
        <input type="color" id="color-picker" value="#ff0000">
      </div>

      <div class="tool-icons">
        <button class="icon-btn active" data-tool="select" title="انتخاب پیکسل">🎯</button>
        <button class="icon-btn" data-tool="picker" title="قطره‌چکان">💧</button>
      </div>
    </div>
  </div>

<script>
(function() {
  const SIZE = 32;
  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const onlineCount = document.getElementById('online-count');
  const paletteDiv = document.getElementById('palette');
  const btnPaint = document.getElementById('btn-paint');
  const colorPicker = document.getElementById('color-picker');
  const currentColorDisplay = document.getElementById('current-color-display');
  const hint = document.getElementById('hint');

  let selectedColor = '#ff0000';
  let currentTool = 'select';
  let ws = null;
  let pixels = new Array(SIZE * SIZE).fill('#FFFFFF');
  let selectedPixelIndex = -1;

  // رنگ‌های پالت مشابه عکس
  const colors = [
    '#3b82f6', '#8b5cf6', '#a78bfa', '#ec4899', '#f43f5e', '#ef4444', 
    '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981',
    '#14b8a6', '#06b6d4', '#0ea5e9', '#f8fafc', '#94a3b8', '#475569', 
    '#1e293b', '#000000', '#fcd34d', '#fda4af', '#c084fc', '#93c5fd',
    '#fef08a', '#f9a8d4', '#7dd3fc', '#166534'
  ];

  // ساخت پالت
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

  // آپدیت UI رنگ
  function updateColorUI() {
    currentColorDisplay.style.background = selectedColor;
    colorPicker.value = selectedColor;
  }

  // رویداد انتخاب رنگ سفارشی
  colorPicker.addEventListener('input', (e) => {
    selectedColor = e.target.value;
    document.querySelectorAll('.swatch').forEach(x => x.classList.remove('selected'));
    updateColorUI();
  });

  // مدیریت ابزارها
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
    
    // ۱. رسم پس‌زمینه (سفید)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, SIZE, SIZE);

    // ۲. رسم خطوط راهنمای ملایم (Grid)
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 0.05;
    for (let i = 0; i <= SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
    }

    // ۳. رسم پیکسل‌های رنگی
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] !== '#FFFFFF') {
        const x = i % SIZE, y = Math.floor(i / SIZE);
        ctx.fillStyle = pixels[i];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // ۴. رسم نشانگر انتخاب
    drawSelectionHighlight();
  }

  function drawSelectionHighlight() {
    if (selectedPixelIndex < 0) return;
    const x = selectedPixelIndex % SIZE;
    const y = Math.floor(selectedPixelIndex / SIZE);
    
    // کادر سفید بیرونی
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 0.2;
    ctx.strokeRect(x - 0.1, y - 0.1, 1.2, 1.2);
    
    // کادر مشکی درونی (کراس‌هیر)
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 0.1;
    ctx.strokeRect(x + 0.1, y + 0.1, 0.8, 0.8);
  }

  // رویداد کلیک روی بوم
  function handleCanvasInteraction(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    // تبدیل مختصات صفحه به مختصات بوم ۳۲x۳۲
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    // پشتیبانی از لمس و موس
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const x = Math.floor((clientX - rect.left) * scaleX);
    const y = Math.floor((clientY - rect.top) * scaleY);
    
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return;
    const index = y * SIZE + x;

    if (currentTool === 'picker') {
      // قطره‌چکان
      selectedColor = pixels[index];
      updateColorUI();
      document.querySelectorAll('.swatch').forEach(s => {
        s.classList.toggle('selected', s.dataset.color.toLowerCase() === selectedColor.toLowerCase());
      });
      return;
    }

    // انتخاب پیکسل
    selectedPixelIndex = index;
    btnPaint.disabled = false;
    hint.style.opacity = '0'; // مخفی کردن راهنما پس از اولین کلیک
    renderCanvas();
  }

  canvas.addEventListener('mousedown', handleCanvasInteraction);
  canvas.addEventListener('touchstart', handleCanvasInteraction, {passive: false});

  // دکمه رنگ کردن
  btnPaint.addEventListener('click', () => {
    if (selectedPixelIndex < 0 || !ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'paint', index: selectedPixelIndex, color: selectedColor }));
    
    // افکت کوچک روی دکمه
    btnPaint.style.transform = 'scale(0.95)';
    setTimeout(() => btnPaint.style.transform = '', 100);
  });

  // دکمه پاک کردن
  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('مطمئنی می‌خوای کل بوم رو پاک کنی؟')) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'clear' }));
  });

  // اتصال WebSocket
  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws');

    ws.onopen = () => {
      setTimeout(() => { hint.style.opacity = '1'; }, 1000);
    };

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
        
        // بازسازی گرید و نشانگر
        if (pixels[data.index] === '#FFFFFF') {
           // اگر سفید شد، گرید را دوباره بکش
           ctx.strokeStyle = 'rgba(0,0,0,0.06)';
           ctx.lineWidth = 0.05;
           ctx.strokeRect(x, y, 1, 1);
        }
        
        if (selectedPixelIndex >= 0) drawSelectionHighlight();
      } 
      else if (data.type === 'count') {
        onlineCount.textContent = data.count;
      }
    };

    ws.onclose = () => {
      setTimeout(connectWS, 2000);
    };
    
    ws.onerror = () => ws.close();
  }

  // شروع
  renderCanvas();
  connectWS();
})();
</script>
</body>
</html>`;

// ============================================
// Worker اصلی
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
