// 前端主应用逻辑
const API = '/api';
let state = {
  name: '',
  grants: [],
  days: [],
  currentSection: 'market',
  currentDay: '',
  chartPeriod: 'D',
  version: 0
};

// 导航配置
const SECTIONS = [
  { id: 'market', label: '大盘指数', group: 'main' },
  { id: 'rotation', label: '主线与轮动', group: 'sector' },
  { id: 'chains', label: '产业链与主题', group: 'sector' },
  { id: 'sectors', label: '行业全表', group: 'sector' },
  { id: 'watch', label: '方向个股', group: 'stock' },
  { id: 'fund', label: 'ETF观察', group: 'stock' },
  { id: 'regular', label: '常规候选', group: 'stock' },
  { id: 'active', label: '活跃候选', group: 'stock' },
  { id: 'second', label: '强势二买', group: 'stock' },
  { id: 'third', label: '强势三买', group: 'stock' },
  { id: 'center', label: '30分一买背驰', group: 'stock' },
  { id: 'review', label: '历史核验', group: 'stock' }
];

const BOTTOM_NAV = [
  { id: 'market', label: '大盘' },
  { id: 'rotation', label: '板块' },
  { id: 'watch', label: '个股' },
  { id: 'review', label: '核验' }
];

// ========== API ==========
async function api(path, body = {}) {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`);
  return res.json();
}

// ========== 登录 ==========
async function login() {
  const name = document.getElementById('login-name').value;
  const password = document.getElementById('login-pass').value;
  if (!name || !password) return;

  try {
    const data = await api('/login', { name, password });
    state.name = data.name;
    state.grants = data.grants;
    state.days = data.days;
    state.currentDay = data.days[0] || '';
    document.getElementById('login').hidden = true;
    document.getElementById('app').hidden = false;
    document.getElementById('user-label').textContent = `${data.name} · 盘后阅读版`;
    initApp();
  } catch (e) {
    notify('登录失败：' + e.message);
  }
}

// ========== 初始化 ==========
function initApp() {
  renderRail();
  renderBottomNav();
  loadSection('market');
}

function renderRail() {
  const rail = document.getElementById('rail');
  rail.innerHTML = '';
  for (const sec of SECTIONS) {
    if (!state.grants.includes(sec.id)) continue;
    const btn = document.createElement('button');
    btn.textContent = sec.label;
    btn.dataset.section = sec.id;
    btn.onclick = () => loadSection(sec.id);
    rail.appendChild(btn);
  }
}

function renderBottomNav() {
  const nav = document.getElementById('bottom-nav');
  nav.innerHTML = '';
  for (const item of BOTTOM_NAV) {
    if (!state.grants.includes(item.id)) continue;
    const btn = document.createElement('button');
    btn.textContent = item.label;
    btn.dataset.section = item.id;
    btn.onclick = () => loadSection(item.id);
    nav.appendChild(btn);
  }
  updateActiveNav();
}

function updateActiveNav() {
  document.querySelectorAll('.rail button, .bottom-nav button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === state.currentSection);
  });
}

// ========== 加载板块 ==========
async function loadSection(sectionId) {
  state.currentSection = sectionId;
  updateActiveNav();
  document.getElementById('breadcrumb').innerHTML = '';
  const content = document.getElementById('content');
  content.innerHTML = '<div class="loading">正在读取…</div>';

  try {
    const data = await api('/page', { section: sectionId, day: state.currentDay });
    renderSection(sectionId, data);
  } catch (e) {
    content.innerHTML = `<div class="loading">加载失败：${e.message}</div>`;
  }
}

function renderSection(sectionId, data) {
  const content = document.getElementById('content');
  const rows = data.rows || [];
  const summary = data.summary;

  let html = '';

  // 摘要
  if (summary) {
    html += `<div class="card"><details><summary>📊 ${summary.regime || '大盘'}</summary><div class="card-body">`;
    html += `<p>${summary.text || ''}</p>`;
    if (summary.indices) {
      html += '<table><tr><th>指数</th><th>涨跌</th></tr>';
      for (const idx of summary.indices) {
        const cls = idx.ret > 0 ? 'up' : 'down';
        html += `<tr><td>${idx.name}</td><td class="${cls}">${idx.ret > 0 ? '+' : ''}${idx.ret}%</td></tr>`;
      }
      html += '</table>';
    }
    html += '</div></details></div>';
  }

  // 日期选择
  html += '<div style="margin-bottom:12px"><select id="day-select" onchange="changeDay(this.value)">';
  for (const d of state.days) {
    html += `<option value="${d}" ${d === state.currentDay ? 'selected' : ''}>${d} 收盘</option>`;
  }
  html += '</select></div>';

  // 数据行
  if (rows.length === 0) {
    html += '<div class="loading">暂无数据</div>';
  } else {
    for (const row of rows) {
      html += renderCard(row, sectionId);
    }
  }

  content.innerHTML = html;
}

function renderCard(row, sectionId) {
  const tagClass = getTagClass(row.tag);
  const retClass = row.ret > 0 ? 'up' : row.ret < 0 ? 'down' : '';

  let html = `<details class="card"><summary>`;
  html += `<span class="tag ${tagClass}">${row.tag || ''}</span>`;
  html += ` <strong>${row.name || row.symbol || ''}</strong>`;
  if (row.ret !== undefined) {
    html += ` <span class="${retClass}">${row.ret > 0 ? '+' : ''}${row.ret}%</span>`;
  }
  if (row.close) html += ` <span style="color:var(--text2)">收盘 ${row.close}</span>`;
  html += '</summary><div class="card-body">';

  // 判断依据
  if (row.why && row.why.length > 0) {
    html += '<div style="margin-bottom:8px">';
    for (const w of row.why) {
      html += `<p style="font-size:13px;color:var(--text2);margin-bottom:4px">${w}</p>`;
    }
    html += '</div>';
  }

  // 计划价位
  if (row.plan) {
    html += `<p style="font-size:13px;color:var(--text)">📋 ${row.plan}</p>`;
  }

  // levels
  if (row.levels) {
    html += `<p style="font-size:13px;color:var(--text2)">📍 ${row.levels}</p>`;
  }

  // 关联标签
  if (row.terms && row.terms.length > 0) {
    html += '<div style="margin-top:8px">';
    for (const t of row.terms) {
      html += `<span class="tag tag-neutral" style="margin-right:4px">${t}</span>`;
    }
    html += '</div>';
  }

  // K 线按钮（个股板块）
  if (['watch','regular','active','second','third','center'].includes(sectionId) && row.symbol) {
    html += `<div class="chart-container" id="chart-${row.id}" style="display:none">`;
    html += '<div class="chart-periods">';
    for (const p of ['日','周','120分','60分','30分','15分','5分']) {
      const periodMap = {'日':'D','周':'W','120分':'120','60分':'60','30分':'30','15分':'15','5分':'5'};
      html += `<button onclick="loadChart(${row.id},'${row.symbol}','${periodMap[p]}',this)">${p}</button>`;
    }
    html += '</div>';
    html += '<div id="chart-svg-' + row.id + '"></div>';
    html += '</div>';
    html += `<button onclick="toggleChart(${row.id})" style="margin-top:8px">📈 查看 K 线</button>`;
  }

  html += '</div></details>';
  return html;
}

function getTagClass(tag) {
  if (!tag) return 'tag-neutral';
  if (tag.includes('看好') || tag.includes('领涨') || tag.includes('计划') || tag.includes('回踩已收回')) return 'tag-good';
  if (tag.includes('观察') || tag.includes('待看') || tag.includes('止跌')) return 'tag-watch';
  if (tag.includes('暂不') || tag.includes('不足')) return 'tag-bad';
  return 'tag-neutral';
}

// ========== K 线 ==========
async function toggleChart(rowId) {
  const container = document.getElementById(`chart-${rowId}`);
  if (container.style.display === 'none') {
    container.style.display = 'block';
    const symbol = container.querySelector('button').textContent;
    // 加载默认日线
    const firstBtn = container.querySelector('.chart-periods button');
    if (firstBtn) loadChart(rowId, firstBtn.dataset.symbol || '', 'D', firstBtn);
  } else {
    container.style.display = 'none';
  }
}

async function loadChart(rowId, symbol, period, btn) {
  // 更新激活状态
  if (btn) {
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  try {
    const data = await api('/chart', {
      section: state.currentSection,
      row: { id: rowId, symbol },
      period
    });
    drawChart(rowId, data, period);
  } catch (e) {
    document.getElementById(`chart-svg-${rowId}`).innerHTML = `<p style="color:var(--text3)">加载失败</p>`;
  }
}

function drawChart(rowId, data, period) {
  const container = document.getElementById(`chart-svg-${rowId}`);
  if (!data.bars || data.bars.length === 0) {
    container.innerHTML = '<p style="color:var(--text3);text-align:center;padding:20px">暂无 K 线数据</p>';
    return;
  }

  const bars = data.bars;
  const n = bars.length;
  const W = 380, H = 200;
  const pad = { top: 20, bottom: 30, left: 40, right: 10 };

  const highs = bars.map(b => b.h);
  const lows = bars.map(b => b.l);
  const maxP = Math.max(...highs);
  const minP = Math.min(...lows);
  const range = maxP - minP || 1;

  const xScale = i => pad.left + (i + 0.5) * (W - pad.left - pad.right) / n;
  const yScale = v => pad.top + (maxP - v) * (H - pad.top - pad.bottom) / range;

  let svg = `<svg width="${W}" height="${H}" style="display:block;margin:0 auto">`;

  // 网格线
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + i * (H - pad.top - pad.bottom) / 4;
    const price = maxP - i * range / 4;
    svg += `<line x1="${pad.left}" y1="${y}" x2="${W-pad.right}" y2="${y}" stroke="#2d3245" stroke-width="0.5"/>`;
    svg += `<text x="${pad.left-4}" y="${y+3}" fill="#6b7280" font-size="9" text-anchor="end">${price.toFixed(2)}</text>`;
  }

  // K 线
  const barW = Math.max(1, (W - pad.left - pad.right) / n * 0.7);
  for (let i = 0; i < n; i++) {
    const b = bars[i];
    const x = xScale(i);
    const yO = yScale(b.o);
    const yC = yScale(b.c);
    const yH = yScale(b.h);
    const yL = yScale(b.l);
    const up = b.c >= b.o;
    const color = up ? '#22c55e' : '#ef4444';

    svg += `<line x1="${x}" y1="${yH}" x2="${x}" y2="${yL}" stroke="${color}" stroke-width="1"/>`;
    const top = Math.min(yO, yC);
    const h = Math.max(1, Math.abs(yC - yO));
    svg += `<rect x="${x-barW/2}" y="${top}" width="${barW}" height="${h}" fill="${color}" opacity="0.8"/>`;
  }

  // 支撑/压力
  if (data.support > 0) {
    const y = yScale(data.support);
    svg += `<line x1="${pad.left}" y1="${y}" x2="${W-pad.right}" y2="${y}" stroke="#eab308" stroke-width="1" stroke-dasharray="4,2"/>`;
    svg += `<text x="${W-pad.right}" y="${y-3}" fill="#eab308" font-size="9" text-anchor="end">支撑 ${data.support.toFixed(2)}</text>`;
  }
  if (data.pressure > 0) {
    const y = yScale(data.pressure);
    svg += `<line x1="${pad.left}" y1="${y}" x2="${W-pad.right}" y2="${y}" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,2"/>`;
    svg += `<text x="${W-pad.right}" y="${y-3}" fill="#ef4444" font-size="9" text-anchor="end">压力 ${data.pressure.toFixed(2)}</text>`;
  }

  svg += '</svg>';

  // 时间轴
  if (n > 0) {
    svg += `<div style="text-align:center;font-size:10px;color:var(--text3);margin-top:4px">`;
    svg += `${bars[0].date || ''} — ${bars[n-1].date || ''}</div>`;
  }

  container.innerHTML = svg;
}

// ========== 工具 ==========
function changeDay(day) {
  state.currentDay = day;
  loadSection(state.currentSection);
}

function notify(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 3800);
}

// ========== 事件绑定 ==========
document.getElementById('login-btn').onclick = login;
document.getElementById('login-pass').addEventListener('keypress', e => {
  if (e.key === 'Enter') login();
});
document.getElementById('logout-btn').onclick = () => {
  location.reload();
};

// 自动填充测试账号
document.getElementById('login-name').value = 'admin';
document.getElementById('login-pass').value = 'admin123';
