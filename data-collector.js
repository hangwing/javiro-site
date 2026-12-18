// 数据采集模块 - 从免费行情接口获取 A 股数据
const axios = require('axios');

const SINA_BASE = 'https://money.finance.sina.com.cn/quotes_service/api/json_v2.php';
const TENCENT_BASE = 'https://qt.gtimg.cn/q';

// 指数列表
const INDICES = [
  { code: 'sh000001', name: '上证指数', short: '上证' },
  { code: 'sh000016', name: '上证50', short: '上证50' },
  { code: 'sh000300', name: '沪深300', short: '沪深300' },
  { code: 'sh000905', name: '中证500', short: '中证500' },
  { code: 'sh000852', name: '中证1000', short: '中证1000' },
  { code: 'sh000688', name: '科创50', short: '科创50' },
  { code: 'sz399001', name: '深证成指', short: '深成' },
  { code: 'sz399006', name: '创业板指', short: '创业板' },
];

// 板块列表（申万一级 + 热门概念）
const SECTORS = [
  { code: 'sw1_801010', name: '农林牧渔' },
  { code: 'sw1_801030', name: '基础化工' },
  { code: 'sw1_801080', name: '建材' },
  { code: 'sw1_801110', name: '机械' },
  { code: 'sw1_801120', name: '电力设备' },
  { code: 'sw1_801130', name: '国防军工' },
  { code: 'sw1_801140', name: '汽车' },
  { code: 'sw1_801150', name: '家用电器' },
  { code: 'sw1_801160', name: '轻工制造' },
  { code: 'sw1_801170', name: '纺织服饰' },
  { code: 'sw1_801180', name: '食品饮料' },
  { code: 'sw1_801200', name: '医药生物' },
  { code: 'sw1_801210', name: '公用事业' },
  { code: 'sw1_801230', name: '交通运输' },
  { code: 'sw1_801710', name: '建筑装饰' },
  { code: 'sw1_801720', name: '电力' },
  { code: 'sw1_801730', name: '房地产' },
  { code: 'sw1_801740', name: '钢铁' },
  { code: 'sw1_801750', name: '有色金属' },
  { code: 'sw1_801760', name: '采掘' },
  { code: 'sw1_801770', name: '石油石化' },
  { code: 'sw1_801780', name: '建筑材料' },
  { code: 'sw1_801790', name: '银行' },
  { code: 'sw1_801880', name: '非银金融' },
  { code: 'sw1_801890', name: '通信' },
  { code: 'sw1_801950', name: '电子' },
  { code: 'sw1_801960', name: '计算机' },
  { code: 'sw1_801970', name: '传媒' },
  { code: 'sw1_801980', name: '美容护理' },
  { code: 'sw1_801990', name: '环保' },
];

// 概念板块
const CONCEPTS = [
  { code: 'gn_002', name: 'PEEK材料' },
  { code: 'gn_003', name: '人形机器人' },
  { code: 'gn_004', name: '果链' },
  { code: 'gn_005', name: '减速器' },
  { code: 'gn_006', name: '新型烟草' },
  { code: 'gn_007', name: '海外算力' },
  { code: 'gn_008', name: '自主可控' },
  { code: 'gn_009', name: '特斯拉链' },
  { code: 'gn_010', name: '减速器' },
  { code: 'gn_011', name: '丝杠' },
  { code: 'gn_012', name: '传感器' },
  { code: 'gn_013', name: '灵巧手' },
  { code: 'gn_014', name: '脑机接口' },
  { code: 'gn_015', name: '固态电池' },
  { code: 'gn_016', name: '钙钛矿' },
  { code: 'gn_017', name: 'HBM' },
  { code: 'gn_018', name: 'Chiplet' },
  { code: 'gn_019', name: '光模块' },
  { code: 'gn_020', name: '液冷' },
  { code: 'gn_021', name: '铜连接' },
  { code: 'gn_022', name: 'PCB' },
  { code: 'gn_023', name: '服务器' },
  { code: 'gn_024', name: 'AI芯片' },
];

/**
 * 获取指数实时行情
 */
async function getIndexQuote(code) {
  try {
    const res = await axios.get(`${SINA_BASE}/CN_MarketDataService.getKLineData`, {
      params: { symbol: code, scale: '240', ma: 'no' },
      timeout: 8000
    });
    const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    if (!Array.isArray(data) || data.length === 0) return null;
    const last = data[data.length - 1];
    const prev = data.length > 1 ? data[data.length - 2] : last;
    return {
      code,
      date: last.day,
      close: parseFloat(last.close),
      open: parseFloat(last.open),
      high: parseFloat(last.high),
      low: parseFloat(last.low),
      volume: parseFloat(last.volume),
      amount: parseFloat(last.amount),
      change: parseFloat(last.close) - parseFloat(prev.close),
      changePct: ((parseFloat(last.close) - parseFloat(prev.close)) / parseFloat(prev.close) * 100).toFixed(2),
      periods: {}
    };
  } catch (e) {
    return null;
  }
}

/**
 * 获取指数日 K 线
 */
async function getIndexKline(code, count = 60) {
  try {
    const res = await axios.get(`${SINA_BASE}/CN_MarketDataService.getKLineData`, {
      params: { symbol: code, scale: '240', ma: 'no', datalen: count },
      timeout: 8000
    });
    const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    return Array.isArray(data) ? data.map(d => ({
      date: d.day,
      open: parseFloat(d.open),
      high: parseFloat(d.high),
      low: parseFloat(d.low),
      close: parseFloat(d.close),
      volume: parseFloat(d.volume)
    })) : [];
  } catch (e) {
    return [];
  }
}

/**
 * 获取个股日 K 线
 */
async function getStockKline(symbol, count = 60) {
  try {
    const res = await axios.get(`${SINA_BASE}/CN_MarketDataService.getKLineData`, {
      params: { symbol, scale: '240', ma: 'no', datalen: count },
      timeout: 8000
    });
    const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    return Array.isArray(data) ? data.map(d => ({
      date: d.day,
      open: parseFloat(d.open),
      high: parseFloat(d.high),
      low: parseFloat(d.low),
      close: parseFloat(d.close),
      volume: parseFloat(d.volume)
    })) : [];
  } catch (e) {
    return [];
  }
}

/**
 * 获取板块涨跌幅排行
 */
async function getSectorRanking() {
  try {
    const res = await axios.get('https://push2.eastmoney.com/api/qt/clist/get', {
      params: {
        pn: 1, pz: 100, po: 1, np: 1,
        fltt: 2, invt: 2,
        fid: 'f3', fs: 'm:90+t:2', fields: 'f2,f3,f4,f12,f14'
      },
      timeout: 8000
    });
    const data = res.data?.data?.diff || [];
    return data.map(d => ({
      code: d.f12,
      name: d.f14,
      close: d.f2,
      changePct: d.f3,
      change: d.f4
    }));
  } catch (e) {
    return [];
  }
}

/**
 * 获取个股列表（按板块）
 */
async function getStocksBySector(sectorCode) {
  try {
    const res = await axios.get('https://push2.eastmoney.com/api/qt/clist/get', {
      params: {
        pn: 1, pz: 50, po: 1, np: 1,
        fltt: 2, invt: 2,
        fid: 'f3', fs: `b:${sectorCode}`,
        fields: 'f2,f3,f4,f5,f6,f7,f8,f9,f10,f12,f14,f15,f16,f17,f18'
      },
      timeout: 8000
    });
    const data = res.data?.data?.diff || [];
    return data.map(d => ({
      code: d.f12,
      name: d.f14,
      close: d.f2,
      changePct: d.f3,
      change: d.f4,
      volume: d.f5,
      amount: d.f6,
      turnover: d.f8,
      pe: d.f9,
      high: d.f15,
      low: d.f16,
      open: d.f17,
      prevClose: d.f18
    }));
  } catch (e) {
    return [];
  }
}

/**
 * 批量获取指数行情
 */
async function getAllIndices() {
  const results = [];
  for (const idx of INDICES.slice(0, 7)) {
    const quote = await getIndexQuote(idx.code);
    if (quote) {
      results.push({ ...quote, name: idx.name, short: idx.short });
    }
    await new Promise(r => setTimeout(r, 100)); // 限速
  }
  return results;
}

module.exports = {
  INDICES, SECTORS, CONCEPTS,
  getIndexQuote, getIndexKline,
  getStockKline, getSectorRanking,
  getStocksBySector, getAllIndices
};
