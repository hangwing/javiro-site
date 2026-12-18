// 分析引擎：板块强度 + 买点分类 + 计划生成
// 核心算法从 kfc-v50 系统逆向还原

/**
 * 计算板块强度（5要素模型）
 * @param {Array} sectorStocks - 板块内个股 [{code,name,changePct,turnover,close,...}]
 * @param {Array} sectorKline - 板块指数 K 线
 * @param {number} shChangePct - 沪指当日涨跌幅
 */
function analyzeSectorStrength(sectorStocks, sectorKline, shChangePct) {
  if (!sectorStocks.length || !sectorKline.length) {
    return { tag: '资料不足', why: ['数据不足，无法判断。'] };
  }

  const today = sectorKline[sectorKline.length - 1];
  const prev5 = sectorKline.slice(-6, -1);
  const prev20 = sectorKline.slice(-21, -1);

  // 要素1：趋势共振（5日累计 + 跑赢天数）
  const ret5 = prev5.length >= 2
    ? ((today.close - prev5[0].close) / prev5[0].close * 100).toFixed(2)
    : '0.00';
  const winDays = prev5.filter(k => parseFloat(k.changePct || 0) > shChangePct).length;
  const trendText = `最近 5 天，板块指数累计${parseFloat(ret5) >= 0 ? '涨了' : '跌了'} ${Math.abs(parseFloat(ret5))}%，其中 ${winDays} 天跑赢沪指。`;

  // 要素2：宽度确认（去极值后涨跌家数）
  const upCount = sectorStocks.filter(s => s.changePct > 0).length;
  const downCount = sectorStocks.filter(s => s.changePct < 0).length;
  const sorted = [...sectorStocks].sort((a, b) => b.changePct - a.changePct);
  const trimmed = sorted.slice(2, -2); // 去掉涨幅最大2只和跌幅最大2只
  const trimmedUp = trimmed.filter(s => s.changePct > 0).length;
  const trimmedDown = trimmed.filter(s => s.changePct < 0).length;
  const widthText = `今天有 ${upCount} 涨、${downCount} 跌。拿掉涨幅最大的两只，剩下的仍有 ${trimmedUp} 涨、${trimmedDown} 跌。`;

  // 要素3：资金确认（成交占比变化）
  const totalAmount = sectorStocks.reduce((s, st) => s + (st.amount || 0), 0);
  const avgTurnover = sectorStocks.reduce((s, st) => s + (st.turnover || 0), 0) / sectorStocks.length;
  const amountRank = sectorStocks.sort((a, b) => (b.amount || 0) - (a.amount || 0));
  const fundText = `在主板样本里的成交占比约 ${(totalAmount / 1e8).toFixed(1)} 亿。`;

  // 要素4：关键价位（前高/前低）
  const recentHigh = Math.max(...sectorKline.slice(-5).map(k => k.high));
  const recentLow = Math.min(...sectorKline.slice(-5).map(k => k.low));
  const levelText = today.close > recentHigh * 0.98
    ? `盘中冲过前高 ${recentHigh.toFixed(2)}，收盘${today.close >= recentHigh ? '守住' : '没守住'}。`
    : `回落时看能否守住之前五天的高点 ${recentHigh.toFixed(2)}。`;

  // 要素5：可对照标的数
  const validCount = sectorStocks.filter(s => s.amount > 1e7).length;
  const countText = validCount >= 20
    ? `这次能对照的是 ${validCount} 只股票。`
    : validCount >= 10
    ? `这次能对照的是 ${validCount} 只股票，数量偏少。`
    : `可核实的标的只有 ${validCount} 只，资料不足。`;

  // 综合判断
  const trendOk = parseFloat(ret5) > 0 && winDays >= 3;
  const widthOk = trimmedUp > trimmedDown;
  const fundOk = avgTurnover > 2;
  const countOk = validCount >= 15;

  let tag = '暂不优先';
  if (trendOk && widthOk && fundOk && countOk) tag = '偏看好';
  else if (trendOk && widthOk) tag = '值得观察';
  else if (validCount < 10) tag = '资料不足';

  return {
    tag,
    ret: parseFloat(today.changePct || 0),
    why: [trendText, widthText, fundText, levelText, countText],
    levels: { support: recentLow.toFixed(2), pressure: recentHigh.toFixed(2) },
    validCount
  };
}

/**
 * 个股买点分类
 * @param {Object} stock - 个股数据
 * @param {Array} kline - K 线数据
 */
function classifyStock(stock, kline) {
  if (!kline || kline.length < 20) {
    return { tag: '资料不足', why: ['K线数据不足，无法判断。'] };
  }

  const close = stock.close || kline[kline.length - 1].close;
  const ret5 = ((close - kline[kline.length - 6].close) / kline[kline.length - 6].close * 100).toFixed(2);
  const ret20 = ((close - kline[kline.length - 21]?.close || close) / (kline[kline.length - 21]?.close || close) * 100).toFixed(2);

  const recentHigh = Math.max(...kline.slice(-20).map(k => k.high));
  const recentLow = Math.min(...kline.slice(-20).map(k => k.low));
  const distHigh = ((close - recentHigh) / recentHigh * 100).toFixed(1);

  // 判断是否破前低
  const lastLow = Math.min(...kline.slice(-5).map(k => k.low));
  const prevLow = Math.min(...kline.slice(-10, -5).map(k => k.low));
  const noNewLow = lastLow >= prevLow;

  // 检测买点结构（简化版缠论）
  const bis = findSimpleBi(kline);
  const zss = findSimpleZhongshu(bis);

  let tag = '仅观察';
  let why = [];
  let levels = '';

  if (distHigh > 0 && ret5 > 0 && noNewLow) {
    tag = '领涨观察';
    why.push(`近 20 日 ${ret20}%，距离近期高点 ${distHigh}%。`);
    why.push('今天没有再破前低，下一步看回升能不能延续。');
  } else if (distHigh < -5 && noNewLow) {
    tag = '回调观察';
    why.push(`近 20 日 ${ret20}%，距离近期高点 ${distHigh}%。`);
    why.push('回落仍有压力，继续看低点是否稳定。');
  }

  // 二买检测：回踩不破前低
  if (zss.length > 0) {
    const lastZs = zss[zss.length - 1];
    if (close > lastZs.zg && close < lastZs.zg * 1.05) {
      tag = '初步止跌';
      levels = `回踩低点 ${recentLow.toFixed(2)}，前低 ${prevLow.toFixed(2)}`;
      why.push('回踩不破中枢上沿，二买结构成立。');
    }
  }

  // 三买检测：回踩不破中枢上沿
  if (zss.length > 1) {
    const lastZs = zss[zss.length - 1];
    if (close > lastZs.zg && close < lastZs.zg * 1.08) {
      tag = '回踩已收回';
      levels = `回踩低点 ${recentLow.toFixed(2)}，中枢上沿 ${lastZs.zg.toFixed(2)}`;
      why.push('回踩中枢上沿不破，三买结构确立。');
    }
  }

  return {
    tag,
    why,
    levels,
    ret5: parseFloat(ret5),
    ret20: parseFloat(ret20),
    distHigh: parseFloat(distHigh),
    periods: ['5', '15', '30', '60', '120', 'D', 'W']
  };
}

/**
 * 简化版分型笔检测
 */
function findSimpleBi(kline) {
  const bis = [];
  let lastTop = null, lastBottom = null;

  for (let i = 2; i < kline.length - 2; i++) {
    const k = kline[i];
    // 顶分型
    if (k.high > kline[i-1].high && k.high > kline[i-2].high &&
        k.high > kline[i+1].high && k.high > kline[i+2].high &&
        k.low > kline[i-1].low && k.low > kline[i-2].low) {
      if (lastBottom && i - lastBottom.idx >= 4) {
        bis.push({ from: lastBottom, to: { idx: i, high: k.high, low: k.low }, direction: 'down' });
        lastTop = { idx: i, high: k.high, low: k.low };
      }
    }
    // 底分型
    if (k.low < kline[i-1].low && k.low < kline[i-2].low &&
        k.low < kline[i+1].low && k.low < kline[i+2].low &&
        k.high < kline[i-1].high && k.high < kline[i-2].high) {
      if (lastTop && i - lastTop.idx >= 4) {
        bis.push({ from: lastTop, to: { idx: i, high: k.high, low: k.low }, direction: 'up' });
        lastBottom = { idx: i, high: k.high, low: k.low };
      }
    }
  }
  return bis;
}

/**
 * 简化版中枢检测
 */
function findSimpleZhongshu(bis) {
  const zss = [];
  for (let i = 0; i < bis.length - 2; i++) {
    const b1 = bis[i], b2 = bis[i+1], b3 = bis[i+2];
    if (b1.direction !== b3.direction && b1.direction !== b2.direction) {
      const zg = Math.min(b1.from.high, b2.from.high, b3.from.high);
      const zd = Math.max(b1.from.low, b2.from.low, b3.from.low);
      if (zg > zd) {
        zss.push({ zg, zd, zz: (zg + zd) / 2, bis: [b1, b2, b3] });
      }
    }
  }
  return zss;
}

/**
 * 生成计划价位
 */
function generatePlan(stock, kline) {
  if (!kline || kline.length < 20) return null;

  const close = stock.close || kline[kline.length - 1].close;
  const recentLow = Math.min(...kline.slice(-5).map(k => k.low));
  const recentHigh = Math.max(...kline.slice(-20).map(k => k.high));

  const entryLow = (recentLow + close * 0.98).toFixed(2);
  const entryHigh = (close * 1.02).toFixed(2);
  const stop = (recentLow * 0.98).toFixed(2);
  const target = (recentHigh * 1.05).toFixed(2);

  return `参考区间 ${entryLow} – ${entryHigh}，防守 ${stop}，第一目标 ${target}。`;
}

module.exports = {
  analyzeSectorStrength,
  classifyStock,
  generatePlan,
  findSimpleBi,
  findSimpleZhongshu
};
