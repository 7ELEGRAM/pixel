// ============================================
// بازی نقاشی پیکسلی مشترک - نسخه نهایی (زوم پیشرفته)
// ============================================

const HTML_PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Pixel Arena | بوم نقاشی نئونی</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
  :root {
    --bg-color: #050505;
    --panel-bg: rgba(20, 20, 25, 0.85);
    --border-color: rgba(139, 92, 246, 0.3);
    --text-main: #ffffff;
    --text-muted: #a1a1aa;
    --primary: #8b5cf6;
    --primary-glow: rgba(139, 92, 246, 0.5);
    --cyan: #06b6d4;
    --cyan-glow: rgba(6, 182, 212, 0.6);
  }
  
  * { box-sizing: border-box; }
  
  body {
    margin: 0; padding: 0; font-family: 'Vazirmatn', Tahoma, sans-serif;
    background: radial-gradient(circle at center, #111 0%, #000 100%);
    color: var(--text-main);
    height: 100vh; width: 100vw; overflow: hidden;
    display: flex; flex-direction: column;
  }

  /* هدر */
  header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 25px; background: rgba(0, 0, 0, 0.6);
    border-bottom: 1px solid var(--border-color);
    backdrop-filter: blur(10px); z-index: 10;
    box-shadow: 0 4px 20px rgba(0,0,0,0.5);
  }
  .logo { 
    font-weight: 900; font-size: 20px; letter-spacing: 1px;
    background: linear-gradient(90deg, #a78bfa, #06b6d4);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    text-shadow: 0 0 20px var(--primary-glow);
    display: flex; align-items: center; gap: 10px;
  }
  
  .developer-info {
    font-size: 13px; color: var(--text-muted);
    background: rgba(255, 255, 255, 0.05);
    padding: 5px 15px; border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    direction: ltr; /* برای نمایش صحیح آیدی */
    display: flex; align-items: center; gap: 6px;
  }
  .developer-info span { color: var(--cyan); font-weight: bold; }

  .online-badge {
    background: rgba(6, 182, 212, 0.1); color: var(--cyan);
    padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: bold;
    border: 1px solid var(--cyan); box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
    display: flex; align-items: center; gap: 6px;
  }
  .online-dot {
    width: 8px; height: 8px; background: var(--cyan); border-radius: 50%;
    box-shadow: 0 0 8px var(--cyan); animation: pulse 2s infinite;
  }
  @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }

  /* کانتینر بوم با قابلیت Pan & Zoom */
  #canvas-container {
    flex: 1; position: relative; overflow: hidden;
    background: #050505; cursor: grab;
  }
  #canvas-container:active { cursor: grabbing; }
  
  /* برای اینکه موس روی خود بوم حالت کراس‌هیر داشته باشه */
  canvas {
    position: absolute; top: 50%; left: 50%;
    transform-origin: center center;
    display: block; image-rendering: pixelated;
    background: #0d0d12;
    border-radius: 4px;
    border: 1px solid #333;
    box-shadow: 0 0 50px rgba(0,0,0,0.9), 0 0 30px var(--primary-glow);
    cursor: crosshair;
  }

  /* نوار ابزار شناور پایین */
  #toolbar {
    position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: var(--panel-bg); backdrop-filter: blur(16px);
    border-radius: 20px; padding: 12px 20px; 
    display: flex; align-items: center; gap: 15px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1);
    border: 1px solid var(--border-color);
    z-index: 100; flex-wrap: wrap; justify-content: center;
    max-width: 95vw;
  }

  .btn-paint {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff;
    border: none; padding: 12px 28px; border-radius: 14px; font-family: inherit;
    font-weight: bold; font-size: 16px; cursor: pointer;
    display: flex; align-items: center; gap: 8px;
    transition: all 0.2s; box-shadow: 0 4px 15px var(--primary-glow);
  }
  .btn-paint:disabled { background: #27272a; color: #52525b; cursor: not-allowed; box-shadow: none; }
  .btn-paint:not(:disabled):hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 6px 20px var(--primary-glow); }
  .btn-paint:not(:disabled):active { transform: scale(0.95); }

  .palette-group { display: flex; gap: 8px; flex-wrap: wrap; max-width: 320px; justify-content: center; }
  .swatch {
    width: 26px; height: 26px; border-radius: 8px; cursor: pointer;
    border: 2px solid transparent; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1);
  }
  .swatch:hover { transform: scale(1.2) translateY(-2px); z-index: 2; }
  .swatch.selected { border-color: #fff; transform: scale(1.15); box-shadow: 0 0 15px currentColor; }
  
  .current-color-box {
    width: 42px; height: 42px; border-radius: 12px; cursor: pointer;
    position: relative; overflow: hidden; border: 2px solid #3f3f46;
    box-shadow: 0 0 15px rgba(0,0,0,0.5);
  }
  .current-color-box input[type="color"] {
    position: absolute; opacity: 0; width: 100%; height: 100%; cursor: pointer;
  }
  .current-color-display { width: 100%; height: 100%; border-radius: 10px; }

  .tool-icons { display: flex; gap: 8px; align-items: center; padding: 0 10px; border-right: 1px solid #3f3f46; border-left: 1px solid #3f3f46; }
  .icon-btn {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    color: var(--text-muted); width: 40px; height: 40px; border-radius: 12px; 
    cursor: pointer; display: flex; justify-content: center; align-items: center;
    transition: all 0.2s; font-size: 18px;
  }
  .icon-btn:hover { background: rgba(255,255,255,0.1); color: #fff; transform: translateY(-2px); }
  .icon-btn.active { background: var(--cyan-glow); color: #fff; border-color: var(--cyan); box-shadow: 0 0 15px var(--cyan-glow); }

  #hint {
    position: absolute; top: 20px; left: 50%; transform: translateX(-50%);
    background: rgba(0,0,0,0.8); color: var(--cyan); padding: 10px 20px;
    border-radius: 30px; font-size: 14px; pointer-events: none;
    border: 1px solid var(--cyan-glow); box-shadow: 0 0 20px var(--cyan-glow);
    opacity: 0; transition: opacity 0.5s; z-index: 50;
  }

  @media (max-width: 900px) {
    #toolbar { flex-direction: column; width: 95%; bottom: 10px; gap: 10px; padding: 10px; }
    .palette-group { max-width: 100%; }
    .tool-icons { border: none; padding: 0; }
    .developer-info { display: none; } /* در موبایل برای تمیزی مخفی میشود */
  }
</style>
</head>
<body>

  <header>
    <div class="logo">⚡ PIXEL ARENA</div>
    <div class="developer-info">👨‍💻 Dev: <span>@AvailableGuy - 7ELEGRAM</span></div>
    <div class="online-badge">
      <div class="online-dot"></div>
      <span id="online-count">0</span> آنلاین
    </div>
  </header>

  <div id="canvas-container">
    <canvas id="pixelCanvas" width="96" height="96"></canvas>
    <div id="hint">برای شروع، یک پیکسل را انتخاب کنید</div>
  </div>

  <div id="toolbar">
    <div style="display:flex; align-items:center; gap:10px;">
      <button class="btn-paint" id="btn-paint" disabled>
        <span>🎨</span> رنگ آمیزی
      </button>
      <button class="icon-btn" id="btn-clear" title="پاک کردن کل بوم" style="color: #ef4444;">🗑️</button>
    </div>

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
    </div>
  </div>

<script>
(function() {
  const SIZE = 96;
  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('canvas-container');
  const onlineCount = document.getElementById('online-count');
  const paletteDiv = document.getElementById('palette');
  const btnPaint = document.getElementById('btn-paint');
  const colorPicker = document.getElementById('color-picker');
  const currentColorDisplay = document.getElementById('current-color-display');
  const hint = document.getElementById('hint');

  let selectedColor = '#ff0000';
  let currentTool = 'select';
  let ws = null;
  let pixels = new Array(SIZE * SIZE).fill('#0d0d12');
  let selectedPixelIndex = -1;

  // --- سیستم زوم و پن ---
  let scale = 1;
  const BASE_SIZE = 600; // اندازه پایه بوم در پیکسل
  let panX = 0, panY = 0;
  let isDragging = false;
  let startX, startY;

  // تنظیم ابعاد اولیه بوم
  canvas.style.width = BASE_SIZE + 'px';
  canvas.style.height = BASE_SIZE + 'px';
  
  function updateTransform() {
    // حرکت دادن بوم بر اساس panX و panY و بزرگنمایی
    canvas.style.transform = \`translate(calc(-50% + \${panX}px), calc(-50% + \${panY}px)) scale(\${scale})\`;
  }

  // رویدادهای زوم با غلتک موس (کامپیوتر)
  container.addEventListener('wheel', (e) => {
    e.preventDefault(); // جلوگیری از اسکرول صفحه
    
    // محاسبه زوم
    const zoomIntensity = 0.1;
    const delta = e.deltaY > 0 ? -zoomIntensity : zoomIntensity;
    const newScale = Math.min(Math.max(0.5, scale + delta), 5); // محدودیت زوم بین 0.5x تا 5x
    
    scale = newScale;
    updateTransform();
  }, { passive: false });

  // رویدادهای زوم با دو انگشت (موبایل)
  let initialDistance = 0;
  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      initialDistance = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
    }
  }, { passive: true });

  container.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && initialDistance > 0) {
      e.preventDefault(); // جلوگیری از اسکرول صفحه
      const currentDistance = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      
      const zoomFactor = currentDistance / initialDistance;
      scale = Math.min(Math.max(0.5, scale * zoomFactor), 5);
      updateTransform();
      initialDistance = currentDistance;
    }
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    initialDistance = 0;
  });

  // کشیدن بوم (Pan)
  container.addEventListener('mousedown', (e) => {
    // فقط اگر روی بوم کلیک نکرده باشیم (برای جلوگیری از تداخل با انتخاب پیکسل)
    if (e.target === container || e.target === canvas) {
      // برای اینکه در حین کشیدن، کلیک روی پیکسل ثبت نشه، فقط با کلیک راست پن میکنیم
      if (e.button === 2 || e.shiftKey) {
        isDragging = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        container.style.cursor = 'grabbing';
      }
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      updateTransform();
    }
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    container.style.cursor = 'grab';
  });

  // جلوگیری از منوی کلیک راست
  container.addEventListener('contextmenu', e => e.preventDefault());
  
  // --- پایان سیستم زوم و پن ---

  // ساخت پالت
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
    s.style.color = color; 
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
    ctx.fillStyle = '#0d0d12';
    ctx.fillRect(0, 0, SIZE, SIZE);

    // گرید ملایم
    let gridOpacity = Math.min(0.3, Math.max(0.05, scale * 0.1));
    ctx.strokeStyle = 'rgba(139, 92, 246, ' + gridOpacity + ')';
    ctx.lineWidth = 0.1;
    for (let i = 0; i <= SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
    }

    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] !== '#0d0d12') {
        const x = i % SIZE, y = Math.floor(i / SIZE);
        ctx.fillStyle = pixels[i];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    drawSelectionHighlight();
  }

  function drawSelectionHighlight() {
    if (selectedPixelIndex < 0) return;
    const x = selectedPixelIndex % SIZE;
    const y = Math.floor(selectedPixelIndex / SIZE);
    
    ctx.strokeStyle = '#06b6d4'; 
    ctx.lineWidth = 0.2;
    const offset = 0.15;
    
    // نشانگر هدف
    ctx.beginPath(); ctx.moveTo(x + offset, y + offset + 0.2); ctx.lineTo(x + offset, y + offset); ctx.lineTo(x + offset + 0.2, y + offset); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 1 - offset - 0.2, y + offset); ctx.lineTo(x + 1 - offset, y + offset); ctx.lineTo(x + 1 - offset, y + offset + 0.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + offset, y + 1 - offset - 0.2); ctx.lineTo(x + offset, y + 1 - offset); ctx.lineTo(x + offset + 0.2, y + 1 - offset); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 1 - offset - 0.2, y + 1 - offset); ctx.lineTo(x + 1 - offset, y + 1 - offset); ctx.lineTo(x + 1 - offset, y + 1 - offset - 0.2); ctx.stroke();
  }

  // محاسبه دقیق مختصات کلیک روی بوم با توجه به زوم و جابجایی
  function handleCanvasInteraction(e) {
    e.preventDefault();
    if (isDragging) return; // اگر در حال کشیدن بودیم، پیکسل انتخاب نشود

    const rect = canvas.getBoundingClientRect();
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    // محاسبه دقیق با در نظر گرفتن اندازه واقعی بوم روی صفحه
    const x = Math.floor(((clientX - rect.left) / rect.width) * SIZE);
    const y = Math.floor(((clientY - rect.top) / rect.height) * SIZE);
    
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
    hint.style.opacity = '0';
    renderCanvas();
  }

  canvas.addEventListener('mousedown', handleCanvasInteraction);
  canvas.addEventListener('touchstart', handleCanvasInteraction, {passive: false});

  btnPaint.addEventListener('click', () => {
    if (selectedPixelIndex < 0 || !ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'paint', index: selectedPixelIndex, color: selectedColor }));
    btnPaint.style.transform = 'scale(0.9)';
    setTimeout(() => btnPaint.style.transform = '', 100);
  });

  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('آیا از پاک کردن کل بوم مطمئن هستید؟')) return;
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
        
        if (data.color === '#0d0d12') {
          let gridOpacity = Math.min(0.3, Math.max(0.05, scale * 0.1));
          ctx.strokeStyle = 'rgba(139, 92, 246, ' + gridOpacity + ')';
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
  updateTransform();
  updateColorUI();
})();
</script>
</body>
</html>`;

// ============================================
// Worker اصلی و Durable Object (بدون تغییر)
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
    this.pixels = new Array(96 * 96).fill('#0d0d12');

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
      this.pixels.fill('#0d0d12');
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
