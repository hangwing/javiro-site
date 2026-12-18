// 盘后解析系统 - 主服务器
const express = require('express');
const path = require('path');
const Database = require('./database');
const collector = require('./data-collector');
const analyzer = require('./analyzer');
const scheduler = require('./scheduler');

const app = express();
const PORT = process.env.PORT || 3000;
const DB = new Database();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// ========== API ==========

// 登录
app.post('/api/login', async (req, res) => {
  const { name, password } = req.body;
  const user = DB.getUser(name);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: '账号或密码错误' });
  }
  res.json({
    name: user.name,
    grants: user.grants || ['market','rotation','chains','sectors','watch','fund','regular','active','second','third','center','review'],
    days: DB.getAvailableDays(),
    admin: user.admin || false
  });
});

// 状态
app.post('/api/state', (req, res) => {
  res.json({
    version: Date.now(),
    paused: null,
    admin: false,
    name: 'guest',
    grants: [],
    days: DB.getAvailableDays(),
    published: DB.getPublishedDays()
  });
});

// 可用板块
app.post('/api/contents', (req, res) => {
  res.json({
    tabs: ['market','rotation','chains','sectors','watch','fund','regular','active','second','third','center','review']
  });
});

// 板块数据
app.post('/api/page', async (req, res) => {
  const { section, day } = req.body;
  const data = await DB.getPageData(section, day || DB.getLatestDay());
  if (!data) {
    return res.json({ rows: [], summary: null });
  }
  res.json(data);
});

// K 线图表
app.post('/api/chart', async (req, res) => {
  const { section, row, period } = req.body;
  const symbol = row?.symbol || row?.code;
  if (!symbol) return res.json({ bars: [], inout: [], trade: [], support: 0, pressure: 0 });

  const count = period === 'W' ? 52 : period === 'D' ? 60 : period === '120' ? 120 : 80;
  let kline;

  if (section === 'market') {
    kline = await collector.getIndexKline(symbol, count);
  } else {
    kline = await collector.getStockKline(symbol, count);
  }

  if (!kline || kline.length === 0) {
    return res.json({ bars: [], inout: [], trade: [], support: 0, pressure: 0 });
  }

  // 计算支撑/压力
  const recent = kline.slice(-20);
  const support = Math.min(...recent.map(k => k.low));
  const pressure = Math.max(...recent.map(k => k.high));

  // 买卖标记（简化）
  const inout = [];
  const trade = [];

  res.json({
    bars: kline,
    inout,
    trade,
    support: parseFloat(support.toFixed(2)),
    pressure: parseFloat(pressure.toFixed(2))
  });
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', time: new Date().toISOString() });
});

// 手动触发采集
app.post('/api/scan', async (req, res) => {
  try {
    await scheduler.runAnalysis();
    res.json({ ok: true, message: '分析完成' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ========== 启动 ==========
app.listen(PORT, async () => {
  console.log(`🚀 javiro-site running on http://localhost:${PORT}`);
  console.log(`📊 Database: ${DB.path}`);

  // 首次运行：创建默认账号
  if (!DB.getUser('admin')) {
    DB.createUser('admin', 'admin123', true, [
      'market','rotation','chains','sectors','watch','fund',
      'regular','active','second','third','center','review'
    ]);
    console.log('👤 Default admin created: admin / admin123');
  }

  // 启动定时任务
  scheduler.start();
});
