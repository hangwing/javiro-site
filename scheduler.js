// 定时任务调度器
const cron = require('node-cron');
const Database = require('./database');
const collector = require('./data-collector');
const analyzer = require('./analyzer');

class Scheduler {
  constructor() {
    this.DB = new Database();
    this.running = false;
  }

  start() {
    // 每个交易日 15:30 收盘后自动采集分析
    cron.schedule('30 15 * * 1-5', async () => {
      console.log('⏰ 定时任务触发：开始采集分析');
      await this.runAnalysis();
    });

    // 每天 18:00 刷新数据
    cron.schedule('0 18 * * 1-5', async () => {
      console.log('⏰ 定时任务触发：刷新数据');
      await this.refreshData();
    });

    console.log('📅 定时任务已启动（周一至周五）');
  }

  async runAnalysis() {
    if (this.running) return;
    this.running = true;

    try {
      const today = new Date().toISOString().slice(0, 10);

      // 1. 采集大盘数据
      console.log('📊 采集大盘数据...');
      const marketData = await collector.collectMarket();
      this.DB.saveAnalysis(today, 'market', marketData);

      // 2. 采集板块数据
      console.log('📊 采集板块数据...');
      const sectors = await collector.collectSectors();
      for (const sector of sectors) {
        this.DB.saveAnalysis(today, sector.name, sector.data);
      }

      // 3. 采集个股数据
      console.log('📊 采集个股数据...');
      const stocks = await collector.collectStocks();
      for (const stock of stocks) {
        this.DB.saveAnalysis(today, stock.section, stock.data);
      }

      // 4. 运行分析引擎
      console.log('🔬 运行缠论分析...');
      await analyzer.runFullAnalysis(today, this.DB);

      console.log(`✅ 分析完成：${today}`);
    } catch (e) {
      console.error('❌ 分析失败:', e.message);
    } finally {
      this.running = false;
    }
  }

  async refreshData() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      await this.runAnalysis();
    } catch (e) {
      console.error('❌ 刷新失败:', e.message);
    }
  }
}

module.exports = new Scheduler();
