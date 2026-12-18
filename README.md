# javiro-site - 盘后解析系统

缠论量化分析平台，复刻 kfc-v50.cc.cd 功能。

## 部署到你的域名 (javiro.wwxx.uk)

### 方式一：Docker 一键部署（推荐）

```bash
# 1. 上传项目到服务器
scp -r javiro-site/ user@your-server:/opt/

# 2. SSH 登录
ssh user@your-server
cd /opt/javiro-site

# 3. 安装 Docker（如未安装）
curl -fsSL https://get.docker.com | sh

# 4. 启动
docker compose up -d

# 5. 查看日志
docker compose logs -f javiro
```

### 方式二：直接 Node.js 运行

```bash
cd javiro-site
npm install
node server.js
# 访问 http://localhost:3000
```

### Nginx 反向代理（域名绑定）

```bash
# 生成自签证书（测试用）
mkdir -p certs
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout certs/key.pem -out certs/cert.pem \
  -subj "/CN=javiro.wwxx.uk"

# 修改 nginx.conf 添加 HTTPS
# 然后重启
docker compose restart nginx
```

### DNS 配置

在域名服务商添加 A 记录：
```
javiro.wwxx.uk → your.server.ip
```

## API 端点

| 端点 | 方法 | 说明 |
|------|------|------|
| /api/login | POST | 登录 |
| /api/state | POST | 状态查询 |
| /api/contents | POST | 板块列表 |
| /api/page | POST | 板块数据 |
| /api/chart | POST | K线图表 |

## 功能

- 13 个数据板块（大盘/板块/个股/ETF/买点/核验）
- 缠论分析（分型/笔/线段/中枢/买卖点/背驰）
- 7 个 K 线周期（日/周/120/60/30/15/5 分）
- 响应式布局（移动端 + 桌面端）
- 定时数据采集（每日收盘后）
