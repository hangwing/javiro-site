// SQLite 数据库模块
const Database = require('better-sqlite3');
const path = require('path');

class AppDatabase {
  constructor() {
    this.path = path.join(__dirname, 'data', 'javiro.db');
    this.db = new Database(this.path);
    this.db.pragma('journal_mode = WAL');
    this._init();
  }

  _init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        name TEXT PRIMARY KEY,
        password TEXT NOT NULL,
        admin INTEGER DEFAULT 0,
        grants TEXT DEFAULT '[]'
      );

      CREATE TABLE IF NOT EXISTS analysis (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day TEXT NOT NULL,
        section TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at INTEGER DEFAULT (strftime('%s','now')),
        UNIQUE(day, section)
      );

      CREATE TABLE IF NOT EXISTS charts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        symbol TEXT NOT NULL,
        period TEXT NOT NULL,
        data TEXT NOT NULL,
        updated_at INTEGER DEFAULT (strftime('%s','now')),
        UNIQUE(symbol, period)
      );

      CREATE INDEX IF NOT EXISTS idx_analysis_day ON analysis(day);
      CREATE INDEX IF NOT EXISTS idx_analysis_section ON analysis(section);
    `);
  }

  // 用户
  getUser(name) {
    const row = this.db.prepare('SELECT * FROM users WHERE name = ?').get(name);
    return row ? { ...row, grants: JSON.parse(row.grants || '[]'), admin: !!row.admin } : null;
  }

  createUser(name, password, admin = false, grants = []) {
    this.db.prepare('INSERT OR REPLACE INTO users (name, password, admin, grants) VALUES (?, ?, ?, ?)')
      .run(name, password, admin ? 1 : 0, JSON.stringify(grants));
  }

  // 分析数据
  saveAnalysis(day, section, data) {
    this.db.prepare('INSERT OR REPLACE INTO analysis (day, section, data) VALUES (?, ?, ?)')
      .run(day, section, JSON.stringify(data));
  }

  getAnalysis(day, section) {
    const row = this.db.prepare('SELECT data FROM analysis WHERE day = ? AND section = ?').get(day, section);
    return row ? JSON.parse(row.data) : null;
  }

  getAvailableDays() {
    const rows = this.db.prepare('SELECT DISTINCT day FROM analysis ORDER BY day DESC LIMIT 30').all();
    return rows.map(r => r.day);
  }

  getLatestDay() {
    const row = this.db.prepare('SELECT day FROM analysis ORDER BY day DESC LIMIT 1').get();
    return row ? row.day : new Date().toISOString().slice(0, 10);
  }

  getPublishedDays() {
    return this.getAvailableDays();
  }

  getPageData(section, day) {
    return this.getAnalysis(day, section);
  }

  // 图表数据
  saveChart(symbol, period, data) {
    this.db.prepare('INSERT OR REPLACE INTO charts (symbol, period, data) VALUES (?, ?, ?)')
      .run(symbol, period, JSON.stringify(data));
  }

  getChart(symbol, period) {
    const row = this.db.prepare('SELECT data FROM charts WHERE symbol = ? AND period = ?').get(symbol, period);
    return row ? JSON.parse(row.data) : null;
  }

  close() {
    this.db.close();
  }
}

module.exports = AppDatabase;
