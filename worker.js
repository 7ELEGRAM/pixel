// ============================================
// بازی نقاشی پیکسلی مشترک - نسخه نهایی
// ============================================

const HTML_PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>بوم نقاشی پیکسلی مشترک</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 20px; font-family: Tahoma, sans-serif;
    background: #1a1a2e; color: #eee;
    display: flex; flex-direction: column; align-items: center;
    min-height: 100vh; user-select: none;
  }
  h1 { margin: 0 0 15px; font-size: 22px; text-shadow: 0 0 10px #7c3aed; }
  #toolbar {
    display: flex; gap: 10px; margin-bottom: 12px;
    flex-wrap: wrap; justify-content: center; align-items: center;
  }
  .tool-btn {
    background: #2a2a4a; color: #fff; border: 2px solid #4a4a7a;
    padding: 8px 14px; border-radius: 8px; cursor: pointer;
    font-family: inherit; font-size: 13px; transition: all 0.15s;
  }
  .tool-btn:hover { background: #3a3a6a; border-color: #7c3aed; }
  .tool-btn.active {
    background: #7c3aed; border-color: #a78bfa;
    box-shadow: 0 0 12px rgba(124,58,237,0.7);
  }
  #canvas-wrap {
    position: relative; background: #fff; padding: 6px;
    border-radius: 10px; box-shadow: 0 0 30px rgba(124,58,237,0.4);
  }
  canvas {
    display: block; cursor: crosshair; image-rendering: pixelated;
    width: 384px; height: 384px; border-radius: 4px;
    touch-action: none;
  }
  #palette {
    display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;
    max-width: 420px; padding: 12px; background: #16213e;
    border-radius: 10px; margin-top: 14px;
  }
  .swatch {
    width: 34px; height: 34px; border-radius: 50%; cursor: pointer;
    border: 3px solid transparent; transition: transform 0.1s, border-color 0.1s;
  }
  .swatch:hover { transform: scale(1.12); }
  .swatch.selected {
    border-color: #fff; transform: scale(1.18);
    box-shadow: 0 0 12px rgba(255,255,255,0.9);
  }
  #status {
    margin-top: 12px; font-size: 13px; color: #888;
    transition: color 0.3s;
  }
  #online-badge {
    display: inline-block; background: #22c55e; color: #fff;
    padding: 3px 10px; border-radius: 12px; font-size: 12px;
    margin-right: 8px;
  }
  @keyframes pixelPulse {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(2.5); opacity: 0; }
  }
</style>
</head>
<body>
  <h1>🎨 بوم نقاشی پیکسلی مشترک</h1>
  <div id="toolbar">
    <button class="tool-btn active" data-tool="paint">✏️ قلم</button>
    <button class="tool-btn" data-tool="picker">💧 قطره‌چکان</button>
    <button class="tool-btn" data-tool="rainbow">🌈 رنگین‌کمان</button>
    <button class="tool-btn" id="btn-clear">🗑️ پاک‌کردن</button>
  </div>
  <div id="canvas-wrap">
    <canvas id="pixelCanvas" width="32" height="32"></canvas>
  </div>
  <div id="palette"></div>
  <div id="status">
    <span id="online-badge">👥 0</span>در حال اتصال...
  </div>

<script>
(function() {
  const SIZE = 32;
  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const statusDiv = document.getElementById('status');
  const onlineBadge = document.getElementById('online-badge');
  const paletteDiv = document.getElementById('palette');

  let selectedColor = '#FF0000';
  let currentTool = 'paint';
  let ws = null;
  let pixels = new Array(SIZE * SIZE).fill('#FFFFFF');
  let isDrawing = false;

  const colors = [
    '#FF0000','#FF7F00','#FFFF00','#00FF00','#00FFFF','#0000FF',
    '#4B0082','#9400D3','#FF00FF','#000000','#FFFFFF','#808080',
    '#FFC0CB','#A52A2A','#00CED1','#FFD700'
  ];

  // ساخت پالت رنگ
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
      if (currentTool === 'rainbow') setTool('paint');
    });
    paletteDiv.appendChild(s);
  });

  // تغییر ابزار
  function setTool(tool) {
    currentTool = tool;
    document.querySelectorAll('.tool-btn[data-tool]').forEach(b => {
      b.classList.toggle('active', b.dataset.tool === tool);
    });
    canvas.style.cursor = tool === 'picker' ? 'copy' : 'crosshair';
  }
  document.querySelectorAll('.tool-btn[data-tool]').forEach(b => {
    b.addEventListener('click', () => setTool(b.dataset.tool));
  });

  // پاک کردن بوم
  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('مطمئنی می‌خوای کل بوم رو پاک کنی؟')) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'clear' }));
  });

  // رسم بوم
  function renderCanvas() {
    ctx.clearRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < pixels.length; i++) {
      const x = i % SIZE, y = Math.floor(i / SIZE);
      ctx.fillStyle = pixels[i];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // آپدیت یک پیکسل
  function updatePixel(index, color) {
    const x = index % SIZE, y = Math.floor(index / SIZE);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
    pixels[index] = color;
    spawnPixelEffect(x, y, color);
  }

  // افکت پالس
  function spawnPixelEffect(x, y, color) {
    const el = document.createElement('div');
    const rect = canvas.getBoundingClientRect();
    const px = rect.left + (x + 0.5) * (rect.width / SIZE);
    const py = rect.top + (y + 0.5) * (rect.height / SIZE);
    el.style.cssText = 'position:fixed;left:'+px+'px;top:'+py+'px;width:10px;height:10px;border-radius:50%;background:'+color+';pointer-events:none;transform:translate(-50%,-50%);animation:pixelPulse 0.5s ease-out forwards;z-index:999;';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 500);
  }

  // رنگین‌کمان
  let rainbowHue = 0;
  function getRainbowColor() {
    rainbowHue = (rainbowHue + 15) % 360;
    return 'hsl(' + rainbowHue + ',100%,50%)';
  }

  function getIndexFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return -1;
    return y * SIZE + x;
  }

  function handlePaint(e) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    const index = getIndexFromEvent(e);
    if (index < 0) return;
    if (currentTool === 'picker') {
      const c = pixels[index];
      document.querySelectorAll('.swatch').forEach(s => {
        s.classList.toggle('selected', s.dataset.color.toLowerCase() === c.toLowerCase());
      });
      selectedColor = c;
      setTool('paint');
      return;
    }
    let color = selectedColor;
    if (currentTool === 'rainbow') color = getRainbowColor();
    ws.send(JSON.stringify({ type: 'paint', index, color }));
  }

  // رویدادهای ماوس
  canvas.addEventListener('mousedown', e => { isDrawing = true; handlePaint(e); });
  canvas.addEventListener('mousemove', e => { if (isDrawing && currentTool !== 'picker') handlePaint(e); });
  window.addEventListener('mouseup', () => { isDrawing = false; });

  // رویدادهای لمسی
  canvas.addEventListener('touchstart', e => {
    e.preventDefault(); isDrawing = true;
    if (e.touches[0]) handlePaint(e.touches[0]);
  }, { passive: false });
  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    if (isDrawing && e.touches[0]) handlePaint(e.touches[0]);
  }, { passive: false });
  window.addEventListener('touchend', () => { isDrawing = false; });

  // اتصال WebSocket
  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws');

    ws.onopen = () => {
      statusDiv.innerHTML = '<span id="online-badge">👥 ...</span>متصل شد!';
    };
    ws.onmessage = ev => {
      const data = JSON.parse(ev.data);
      if (data.type === 'init') {
        pixels = data.pixels;
        renderCanvas();
      } else if (data.type === 'update') {
        updatePixel(data.index, data.color);
      } else if (data.type === 'count') {
        onlineBadge.textContent = '👥 ' + data.count;
      }
    };
    ws.onclose = () => {
      statusDiv.innerHTML = '<span id="online-badge">👥 0</span>اتصال قطع شد، تلاش مجدد...';
      setTimeout(connectWS, 1500);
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