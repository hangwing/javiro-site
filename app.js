// ========== 前端主应用逻辑（纯前端版 - 无需后端）==========
let state = {
  name: '',
  grants: [],
  days: [],
  currentSection: 'market',
  currentDay: '',
  chartPeriod: 'D',
  version: 0
};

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

// ========== 登录 ==========
function doLogin() {
  const name = document.getElementById('login-name').value;
  const password = document.getElementById('login-pass').value;
  if (!name || !password) return;

  if (name === EMBED.user.name && password === EMBED.user.password) {
    state.name = name;
    state.grants = EMBED.user.grants;
    state.days = EMBED.days;
    state.currentDay = EMBED.days[0] || '';
    document.getElementById('login').hidden = true;
    document.getElementById('app').hidden = false;
    document.getElementById('user-label').textContent = name + ' · 盘后阅读版';
    initApp();
  } else {
    notify('账号或密码错误');
  }
}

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
function loadSection(sectionId) {
  state.currentSection = sectionId;
  updateActiveNav();
  document.getElementById('breadcrumb').innerHTML = '';
  const content = document.getElementById('content');
  content.innerHTML = '<div class="loading">正在读取…</div>';

  setTimeout(() => {
    const data = EMBED.pages[sectionId] || { rows: [], summary: null };
    renderSection(sectionId, data);
  }, 200);
}

function renderSection(sectionId, data) {
  const content = document.getElementById('content');
  const rows = data.rows || [];
  const summary = data.summary;

  let html = '';

  if (summary) {
    html += '<div class="card"><details><summary>📊 ' + (summary.regime || '大盘') + '</summary><div class="card-body">';
    html += '<p>' + (summary.text || '') + '</p>';
    if (summary.indices) {
      html += '<table><tr><th>指数</th><th>涨跌</th></tr>';
      for (const idx of summary.indices) {
        const cls = idx.ret > 0 ? 'up' : 'down';
        html += '<tr><td>' + idx.name + '</td><td class="' + cls + '">' + (idx.ret > 0 ? '+' : '') + idx.ret + '%</td></tr>';
      }
      html += '</table>';
    }
    html += '</div></details></div>';
  }

  html += '<div style="margin-bottom:12px"><select id="day-select" onchange="changeDay(this.value)">';
  for (const d of state.days) {
    html += '<option value="' + d + '"' + (d === state.currentDay ? ' selected' : '') + '>' + d + ' 收盘</option>';
  }
  html += '</select></div>';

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

  let html = '<details class="card"><summary>';
  html += '<span class="tag ' + tagClass + '">' + (row.tag || '') + '</span>';
  html += ' <strong>' + (row.name || row.symbol || '') + '</strong>';
  if (row.ret !== undefined) {
    html += ' <span class="' + retClass + '">' + (row.ret > 0 ? '+' : '') + row.ret + '%</span>';
  }
  if (row.close) html += ' <span style="color:var(--text2)">收盘 ' + row.close + '</span>';
  html += '</summary><div class="card-body">';

  if (row.why && row.why.length > 0) {
    html += '<div style="margin-bottom:8px">';
    for (const w of row.why) {
      html += '<p style="font-size:13px;color:var(--text2);margin-bottom:4px">' + w + '</p>';
    }
    html += '</div>';
  }

  if (row.plan) {
    html += '<p style="font-size:13px;color:var(--text)">📋 ' + row.plan + '</p>';
  }

  if (row.levels) {
    html += '<p style="font-size:13px;color:var(--text2)">📍 ' + row.levels + '</p>';
  }

  if (row.terms && row.terms.length > 0) {
    html += '<div style="margin-top:8px">';
    for (const t of row.terms) {
      html += '<span class="tag tag-neutral" style="margin-right:4px">' + t + '</span>';
    }
    html += '</div>';
  }

  if (['watch','regular','active','second','third','center'].includes(sectionId) && row.symbol) {
    html += '<div class="chart-container" id="chart-' + row.id + '" style="display:none">';
    html += '<div class="chart-periods">';
    const periodMap = [['日','D'],['周','W'],['120分','120'],['60分','60'],['30分','30'],['15分','15'],['5分','5']];
    for (const p of periodMap) {
      html += '<button onclick="loadChart(' + row.id + ",'" + row.symbol + "','" + p[1] + "',this)" + '>' + p[0] + '</button>';
    }
    html += '</div>';
    html += '<div id="chart-svg-' + row.id + '"></div>';
    html += '</div>';
    html += '<button onclick="toggleChart(' + row.id + ')" style="margin-top:8px">📈 查看 K 线</button>';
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
function toggleChart(rowId) {
  const container = document.getElementById('chart-' + rowId);
  if (container.style.display === 'none') {
    container.style.display = 'block';
    const firstBtn = container.querySelector('.chart-periods button');
    if (firstBtn) loadChart(rowId, '', 'D', firstBtn);
  } else {
    container.style.display = 'none';
  }
}

function loadChart(rowId, symbol, period, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  var data = EMBED.getChart(symbol, period);
  drawChart(rowId, data, period);
}

function drawChart(rowId, data, period) {
  var container = document.getElementById('chart-svg-' + rowId);
  if (!data.bars || data.bars.length === 0) {
    container.innerHTML = '<p style="color:var(--text3);text-align:center;padding:20px">暂无 K 线数据</p>';
    return;
  }

  var bars = data.bars;
  var n = bars.length;
  var W = 380, H = 200;
  var pad = { top: 20, bottom: 30, left: 40, right: 10 };

  var highs = bars.map(function(b) { return b.h; });
  var lows = bars.map(function(b) { return b.l; });
  var maxP = Math.max.apply(null, highs);
  var minP = Math.min.apply(null, lows);
  var range = maxP - minP || 1;

  function xScale(i) { return pad.left + (i + 0.5) * (W - pad.left - pad.right) / n; }
  function yScale(v) { return pad.top + (maxP - v) * (H - pad.top - pad.bottom) / range; }

  var svg = '<svg width="' + W + '" height="' + H + '" style="display:block;margin:0 auto">';

  for (var i = 0; i <= 4; i++) {
    var y = pad.top + i * (H - pad.top - pad.bottom) / 4;
    var price = maxP - i * range / 4;
    svg += '<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="#2d3245" stroke-width="0.5"/>';
    svg += '<text x="' + (pad.left - 4) + '" y="' + (y + 3) + '" fill="#6b7280" font-size="9" text-anchor="end">' + price.toFixed(2) + '</text>';
  }

  var barW = Math.max(1, (W - pad.left - pad.right) / n * 0.7);
  for (var i = 0; i < n; i++) {
    var b = bars[i];
    var x = xScale(i);
    var yO = yScale(b.o);
    var yC = yScale(b.c);
    var yH = yScale(b.h);
    var yL = yScale(b.l);
    var up = b.c >= b.o;
    var color = up ? '#22c55e' : '#ef4444';

    svg += '<line x1="' + x + '" y1="' + yH + '" x2="' + x + '" y2="' + yL + '" stroke="' + color + '" stroke-width="1"/>';
    var top = Math.min(yO, yC);
    var h = Math.max(1, Math.abs(yC - yO));
    svg += '<rect x="' + (x - barW / 2) + '" y="' + top + '" width="' + barW + '" height="' + h + '" fill="' + color + '" opacity="0.8"/>';
  }

  if (data.support > 0) {
    var y = yScale(data.support);
    svg += '<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="#eab308" stroke-width="1" stroke-dasharray="4,2"/>';
    svg += '<text x="' + (W - pad.right) + '" y="' + (y - 3) + '" fill="#eab308" font-size="9" text-anchor="end">支撑 ' + data.support.toFixed(2) + '</text>';
  }
  if (data.pressure > 0) {
    var y = yScale(data.pressure);
    svg += '<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,2"/>';
    svg += '<text x="' + (W - pad.right) + '" y="' + (y - 3) + '" fill="#ef4444" font-size="9" text-anchor="end">压力 ' + data.pressure.toFixed(2) + '</text>';
  }

  svg += '</svg>';

  if (n > 0) {
    svg += '<div style="text-align:center;font-size:10px;color:var(--text3);margin-top:4px">';
    svg += bars[0].date || '' + ' — ' + (bars[n - 1].date || '');
    svg += '</div>';
  }

  container.innerHTML = svg;
}

// ========== 工具 ==========
function changeDay(day) {
  state.currentDay = day;
  loadSection(state.currentSection);
}

function notify(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.hidden = false;
  setTimeout(function() { toast.hidden = true; }, 3800);
}

// ========== 事件绑定 ==========
document.getElementById('login-btn').onclick = doLogin;
document.getElementById('login-pass').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') doLogin();
});
document.getElementById('logout-btn').onclick = function() {
  location.reload();
};

document.getElementById('login-name').value = 'admin';
document.getElementById('login-pass').value = 'Qwe2857228587';
