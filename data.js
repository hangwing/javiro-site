// ========== 内嵌数据 - 无需后端 ==========
const EMBED = {
  user: {
    name: 'admin',
    password: 'Qwe2857228587',
    grants: ['market','rotation','chains','sectors','watch','fund','regular','active','second','third','center','review'],
    admin: true
  },
  days: ['2025-01-15','2025-01-14','2025-01-13','2025-01-10','2025-01-09','2025-01-08','2025-01-07','2025-01-06','2025-01-03','2025-01-02'],
  pages: {
    market: {
      summary: {
        regime: '震荡偏强',
        text: '今日大盘震荡走高，上证指数收涨0.82%，深成指涨1.15%，创业板涨1.68%。两市成交额1.2万亿，北向资金净流入85亿。板块方面，科技、军工、新能源领涨，银行、地产微跌。整体市场情绪偏积极，但上方3200点仍有压力。',
        indices: [
          { name: '上证指数', ret: 0.82, close: 3185.62 },
          { name: '深成指', ret: 1.15, close: 10542.18 },
          { name: '创业板指', ret: 1.68, close: 2087.34 },
          { name: '科创50', ret: 2.13, close: 985.42 },
          { name: '沪深300', ret: 0.95, close: 3845.27 }
        ]
      },
      rows: []
    },
    rotation: {
      summary: { regime: '科技主线', text: '今日主线清晰：半导体、AI算力、消费电子三条主线共振。资金从银行、地产流出，流入科技成长板块。轮动节奏加快，需关注主线持续性。' },
      rows: [
        { id: 1, name: '半导体', symbol: 'BK0731', tag: '领涨主线', ret: 3.42, close: 4521.88, why: ['板块涨幅居前，多只个股涨停', '外资连续3日净流入', '行业景气度回升，产能利用率提升至85%'], plan: '关注龙头回调后的二买机会，重点跟踪中芯国际、韦尔股份', levels: '支撑：4400  压力：4650  当前：4521', terms: ['半导体','国产替代','AI算力'] },
        { id: 2, name: 'AI算力', symbol: 'BK1165', tag: '领涨主线', ret: 2.87, close: 3215.44, why: ['GPU需求持续超预期', '光模块订单饱满', '国产AI芯片突破在即'], plan: '主线确认，可逢低布局，关注中际旭创、新易盛', levels: '支撑：3100  压力：3300  当前：3215', terms: ['AI算力','光模块','GPU'] },
        { id: 3, name: '消费电子', symbol: 'BK0735', tag: '看好', ret: 1.95, close: 2876.33, why: ['苹果新品备货周期开启', 'VR/AR出货量环比增长', '产业链库存去化完成'], plan: '观察为主，等待二买确认信号', levels: '支撑：2800  压力：2950  当前：2876', terms: ['消费电子','苹果链','VR/AR'] },
        { id: 4, name: '军工', symbol: 'BK0733', tag: '看好', ret: 1.52, close: 3654.21, why: ['订单恢复增长', '地缘局势催化', '估值处于历史低位'], plan: '可逢低关注，中线持有', levels: '支撑：3550  压力：3750  当前：3654', terms: ['军工','国防','订单'] },
        { id: 5, name: '银行', symbol: 'BK0475', tag: '暂不', ret: -0.32, close: 2845.67, why: ['净息差持续收窄', '资产质量担忧', '资金流出迹象'], plan: '暂不参与，等待止跌信号', levels: '支撑：2800  压力：2900  当前：2845', terms: ['银行','高股息','低估值'] },
        { id: 6, name: '房地产', symbol: 'BK0451', tag: '暂不', ret: -0.58, close: 2156.89, why: ['销售数据不及预期', '政策落地缓慢', '信用风险未解除'], plan: '暂不参与', levels: '支撑：2100  压力：2250  当前：2156', terms: ['房地产','政策','销售'] }
      ]
    },
    chains: {
      summary: { regime: '产业链梳理', text: 'AI产业链：算力→模型→应用，上游芯片和光模块景气度最高。中游模型层竞争加剧，下游应用落地加速。半导体国产替代主线持续强化。' },
      rows: [
        { id: 7, name: 'AI芯片（上游）', symbol: 'BK1166', tag: '领涨主线', ret: 3.15, close: 5234.56, why: ['英伟达H20需求暴增', '国产AI芯片流片成功', '算力缺口持续扩大'], plan: '核心主线，逢低布局', levels: '支撑：5050  压力：5400  当前：5234', terms: ['AI芯片','算力','国产替代'] },
        { id: 8, name: '光模块（中游）', symbol: 'BK1167', tag: '看好', ret: 2.43, close: 3876.22, why: ['800G光模块量产', '1.6T研发进展顺利', '海外大客户订单饱满'], plan: '主线延伸，可关注', levels: '支撑：3750  压力：4000  当前：3876', terms: ['光模块','800G','数据中心'] },
        { id: 9, name: 'AI应用（下游）', symbol: 'BK1168', tag: '观察', ret: 0.87, close: 2156.34, why: ['应用落地加速但变现尚早', '办公、教育场景率先突破', '商业模式仍在探索'], plan: '观察为主，等待业绩验证', levels: '支撑：2050  压力：2250  当前：2156', terms: ['AI应用','SaaS','办公'] },
        { id: 10, name: '半导体设备', symbol: 'BK0732', tag: '看好', ret: 2.18, close: 4123.78, why: ['国产设备渗透率提升', '晶圆厂扩产周期开启', '刻蚀/薄膜设备突破'], plan: '中线看好，逢低关注', levels: '支撑：3980  压力：4250  当前：4123', terms: ['半导体设备','国产替代','扩产'] }
      ]
    },
    sectors: {
      summary: { regime: '行业全景', text: '今日28个申万一级行业中，22个上涨，6个下跌。科技、军工、新能源领涨，金融、地产微跌。行业轮动加速，主线集中在科技成长方向。' },
      rows: [
        { id: 11, name: '电子', symbol: 'BK0731', tag: '领涨', ret: 2.85, close: 4521.88, why: ['半导体景气回升','消费电子复苏'], plan: '主线方向', levels: '支撑4400 压力4650', terms: ['电子','半导体'] },
        { id: 12, name: '计算机', symbol: 'BK0738', tag: '看好', ret: 2.12, close: 3456.23, why: ['AI应用催化','信创加速'], plan: '逢低关注', levels: '支撑3350 压力3550', terms: ['计算机','AI','信创'] },
        { id: 13, name: '国防军工', symbol: 'BK0733', tag: '看好', ret: 1.52, close: 3654.21, why: ['订单恢复','地缘催化'], plan: '中线持有', levels: '支撑3550 压力3750', terms: ['军工','国防'] },
        { id: 14, name: '电力设备', symbol: 'BK0478', tag: '观察', ret: 0.95, close: 2876.45, why: ['新能源分化','储能景气'], plan: '观察为主', levels: '支撑2800 压力2950', terms: ['新能源','储能'] },
        { id: 15, name: '通信', symbol: 'BK0737', tag: '看好', ret: 1.78, close: 2234.56, why: ['光模块景气','5G建设'], plan: '可关注', levels: '支撑2150 压力2300', terms: ['通信','光模块'] },
        { id: 16, name: '医药生物', symbol: 'BK0445', tag: '观察', ret: 0.32, close: 8765.43, why: ['集采影响消化','创新药出海'], plan: '观察', levels: '支撑8600 压力8900', terms: ['医药','创新药'] },
        { id: 17, name: '银行', symbol: 'BK0475', tag: '暂不', ret: -0.32, close: 2845.67, why: ['息差收窄','资金流出'], plan: '暂不参与', levels: '支撑2800 压力2900', terms: ['银行','高股息'] },
        { id: 18, name: '房地产', symbol: 'BK0451', tag: '暂不', ret: -0.58, close: 2156.89, why: ['销售疲弱','政策待落地'], plan: '暂不参与', levels: '支撑2100 压力2250', terms: ['房地产'] },
        { id: 19, name: '食品饮料', symbol: 'BK0438', tag: '观察', ret: 0.15, close: 18543.21, why: ['消费复苏缓慢','白酒分化'], plan: '观望', levels: '支撑18200 压力18800', terms: ['食品饮料','白酒'] },
        { id: 20, name: '汽车', symbol: 'BK0464', tag: '看好', ret: 1.23, close: 5678.34, why: ['新能源车销量增长','智能化加速'], plan: '逢低关注', levels: '支撑5500 压力5800', terms: ['汽车','新能源车'] }
      ]
    },
    watch: {
      summary: { regime: '方向个股', text: '今日方向个股池共15只，其中8只上涨，7只下跌。重点关注半导体龙头和AI算力核心标的，回避高位滞涨品种。' },
      rows: [
        { id: 21, name: '中芯国际', symbol: '688981', tag: '看好', ret: 2.45, close: 98.56, why: ['晶圆代工龙头','产能利用率回升','国产替代核心'], plan: '二买确认，可介入', levels: '支撑95 压力102', terms: ['半导体','国产替代'] },
        { id: 22, name: '韦尔股份', symbol: '603501', tag: '看好', ret: 3.12, close: 125.43, why: ['CIS需求回暖','汽车电子放量','新品周期开启'], plan: '回踩已收回，可关注', levels: '支撑120 压力130', terms: ['半导体','CIS'] },
        { id: 23, name: '中际旭创', symbol: '300308', tag: '领涨', ret: 4.56, close: 156.78, why: ['800G光模块龙头','海外大客户订单','业绩超预期'], plan: '主线核心，持有', levels: '支撑148 压力165', terms: ['光模块','AI算力'] },
        { id: 24, name: '新易盛', symbol: '300593', tag: '看好', ret: 3.87, close: 89.34, why: ['光模块二线龙头','产能扩张','客户结构优化'], plan: '可逢低关注', levels: '支撑84 压力95', terms: ['光模块','AI算力'] },
        { id: 25, name: '北方华创', symbol: '002371', tag: '看好', ret: 2.34, close: 312.56, why: ['半导体设备龙头','订单饱满','国产替代加速'], plan: '中线看好', levels: '支撑300 压力325', terms: ['半导体设备','国产替代'] },
        { id: 26, name: '中微公司', symbol: '688012', tag: '看好', ret: 1.98, close: 187.23, why: ['刻蚀设备突破','订单增长','技术领先'], plan: '逢低关注', levels: '支撑180 压力195', terms: ['半导体设备','刻蚀'] },
        { id: 27, name: '宁德时代', symbol: '300750', tag: '观察', ret: 0.56, close: 185.43, why: ['动力电池龙头','储能业务增长','海外扩产'], plan: '观察，等待二买', levels: '支撑180 压力192', terms: ['新能源','动力电池'] },
        { id: 28, name: '隆基绿能', symbol: '601012', tag: '观察', ret: -0.23, close: 22.45, why: ['光伏组件价格企稳','BC电池技术','海外需求'], plan: '暂观望', levels: '支撑21.5 压力23.5', terms: ['光伏','BC电池'] },
        { id: 29, name: '紫光国微', symbol: '002049', tag: '看好', ret: 1.87, close: 76.54, why: ['特种IC龙头','FPGA国产替代','订单恢复'], plan: '可关注', levels: '支撑73 压力80', terms: ['特种IC','FPGA'] },
        { id: 30, name: '兆易创新', symbol: '603986', tag: '看好', ret: 2.67, close: 98.12, why: ['存储芯片龙头','NOR Flash景气','DRAM布局'], plan: '逢低关注', levels: '支撑94 压力102', terms: ['存储','NOR Flash'] }
      ]
    },
    fund: {
      summary: { regime: 'ETF观察', text: '今日ETF池中，科技ETF、半导体ETF、军工ETF领涨。资金偏好科技成长方向，宽基ETF平稳。' },
      rows: [
        { id: 31, name: '半导体ETF', symbol: '512480', tag: '领涨', ret: 3.12, close: 1.856, why: ['板块景气回升','资金持续流入'], plan: '可定投', levels: '支撑1.80 压力1.92', terms: ['ETF','半导体'] },
        { id: 32, name: '科技ETF', symbol: '515000', tag: '看好', ret: 2.34, close: 1.234, why: ['科技主线','成分股强势'], plan: '中线持有', levels: '支撑1.20 压力1.28', terms: ['ETF','科技'] },
        { id: 33, name: '军工ETF', symbol: '512660', tag: '看好', ret: 1.56, close: 0.987, why: ['军工订单恢复','估值低位'], plan: '逢低关注', levels: '支撑0.96 压力1.02', terms: ['ETF','军工'] },
        { id: 34, name: '新能源ETF', symbol: '516160', tag: '观察', ret: 0.78, close: 0.654, why: ['新能源分化','储能偏强'], plan: '观望', levels: '支撑0.63 压力0.68', terms: ['ETF','新能源'] },
        { id: 35, name: '医药ETF', symbol: '512010', tag: '观察', ret: 0.23, close: 0.432, why: ['医药弱复苏','创新药偏强'], plan: '观望', levels: '支撑0.42 压力0.45', terms: ['ETF','医药'] },
        { id: 36, name: '沪深300ETF', symbol: '510300', tag: '观察', ret: 0.95, close: 3.856, why: ['宽基平稳','核心资产'], plan: '定投持有', levels: '支撑3.78 压力3.95', terms: ['ETF','宽基'] }
      ]
    },
    regular: {
      summary: { regime: '常规候选', text: '常规候选池共20只，覆盖科技、新能源、军工、消费等方向。今日10只上涨，10只下跌，整体偏强。' },
      rows: [
        { id: 37, name: '立讯精密', symbol: '002475', tag: '看好', ret: 1.87, close: 38.45, why: ['苹果链核心','MR放量预期','业绩稳健'], plan: '逢低关注', levels: '支撑37 压力40', terms: ['消费电子','苹果链'] },
        { id: 38, name: '海康威视', symbol: '002415', tag: '看好', ret: 1.23, close: 32.56, why: ['AI视觉龙头','海外恢复','创新业务增长'], plan: '可关注', levels: '支撑31.5 压力34', terms: ['AI视觉','安防'] },
        { id: 39, name: '科大讯飞', symbol: '002230', tag: '看好', ret: 2.56, close: 45.67, why: ['AI应用龙头','星火大模型','教育业务'], plan: '逢低关注', levels: '支撑44 压力48', terms: ['AI应用','大模型'] },
        { id: 40, name: '中微公司', symbol: '688012', tag: '看好', ret: 1.98, close: 187.23, why: ['刻蚀设备','订单增长'], plan: '逢低关注', levels: '支撑180 压力195', terms: ['半导体设备'] },
        { id: 41, name: '汇川技术', symbol: '300124', tag: '观察', ret: 0.87, close: 56.78, why: ['工控龙头','新能源车电控','海外扩张'], plan: '观察', levels: '支撑55 压力59', terms: ['工控','新能源车'] },
        { id: 42, name: '阳光电源', symbol: '300274', tag: '看好', ret: 1.45, close: 78.90, why: ['储能逆变器龙头','海外需求','业绩增长'], plan: '可关注', levels: '支撑76 压力82', terms: ['储能','逆变器'] },
        { id: 43, name: '汇顶科技', symbol: '603160', tag: '观察', ret: 0.56, close: 65.43, why: ['触控芯片','指纹识别','汽车电子'], plan: '观望', levels: '支撑63 压力68', terms: ['触控芯片'] },
        { id: 44, name: '恒生电子', symbol: '600570', tag: '看好', ret: 1.34, close: 28.76, why: ['金融IT龙头','信创催化','业绩改善'], plan: '逢低关注', levels: '支撑27.5 压力30', terms: ['金融IT','信创'] },
        { id: 45, name: '中航沈飞', symbol: '600760', tag: '看好', ret: 1.23, close: 42.34, why: ['歼击机总装','订单恢复','地缘催化'], plan: '中线持有', levels: '支撑41 压力44', terms: ['军工','战斗机'] },
        { id: 46, name: '中航西飞', symbol: '000768', tag: '看好', ret: 0.98, close: 25.67, why: ['运输机总装','军贸出口','订单增长'], plan: '可关注', levels: '支撑24.5 压力27', terms: ['军工','运输机'] }
      ]
    },
    active: {
      summary: { regime: '活跃候选', text: '活跃候选池共12只，今日8只上涨。重点关注近期有异动且基本面支撑的个股。' },
      rows: [
        { id: 47, name: '寒武纪', symbol: '688256', tag: '领涨', ret: 5.43, close: 234.56, why: ['AI芯片龙头','国产替代核心','订单爆发'], plan: '高位注意风险，逢低可关注', levels: '支撑220 压力250', terms: ['AI芯片','国产替代'] },
        { id: 48, name: '海光信息', symbol: '688041', tag: '看好', ret: 3.87, close: 78.90, why: ['国产CPU/DCU','信创核心','业绩增长'], plan: '可逢低关注', levels: '支撑75 压力82', terms: ['CPU','DCU','信创'] },
        { id: 49, name: '龙芯中科', symbol: '688047', tag: '看好', ret: 2.34, close: 56.78, why: ['国产CPU','信创催化','工控应用'], plan: '观察为主', levels: '支撑54 压力60', terms: ['CPU','信创'] },
        { id: 50, name: '澜起科技', symbol: '688008', tag: '看好', ret: 2.12, close: 65.43, why: ['内存接口芯片','DDR5渗透','AI服务器需求'], plan: '可关注', levels: '支撑62 压力68', terms: ['内存接口','DDR5'] },
        { id: 51, name: '芯原股份', symbol: '688521', tag: '观察', ret: 1.56, close: 45.67, why: ['IP授权龙头','AI芯片设计服务','客户增长'], plan: '观察', levels: '支撑43 压力48', terms: ['IP授权','AI芯片'] },
        { id: 52, name: '安路科技', symbol: '688107', tag: '观察', ret: 0.89, close: 32.45, why: ['FPGA国产替代','工业控制','新品放量'], plan: '观望', levels: '支撑31 压力34', terms: ['FPGA','国产替代'] },
        { id: 53, name: '复旦微电', symbol: '688385', tag: '看好', ret: 1.78, close: 38.90, why: ['FPGA+安全芯片','特种领域','业绩增长'], plan: '可关注', levels: '支撑37 压力41', terms: ['FPGA','安全芯片'] },
        { id: 54, name: '乐鑫科技', symbol: '688018', tag: '看好', ret: 1.23, close: 112.34, why: ['WiFi MCU龙头','IoT需求','海外增长'], plan: '逢低关注', levels: '支撑108 压力118', terms: ['IoT','WiFi MCU'] }
      ]
    },
    second: {
      summary: { regime: '强势二买', text: '二买信号个股共8只，均为回调后重新走强，符合缠论二买定义。关注回调幅度和量能配合。' },
      rows: [
        { id: 55, name: '韦尔股份', symbol: '603501', tag: '回踩已收回', ret: 3.12, close: 125.43, why: ['回调至20日线获支撑','MACD金叉','量能放大'], plan: '二买确认，可介入', levels: '支撑120 压力130', terms: ['二买','CIS'] },
        { id: 56, name: '兆易创新', symbol: '603986', tag: '回踩已收回', ret: 2.67, close: 98.12, why: ['回调至30日线','存储景气','MACD底背离'], plan: '二买信号，可关注', levels: '支撑94 压力102', terms: ['二买','存储'] },
        { id: 57, name: '紫光国微', symbol: '002049', tag: '回踩已收回', ret: 1.87, close: 76.54, why: ['回调至60日线','特种IC景气','MACD金叉'], plan: '二买确认', levels: '支撑73 压力80', terms: ['二买','特种IC'] },
        { id: 58, name: '恒生电子', symbol: '600570', tag: '回踩已收回', ret: 1.34, close: 28.76, why: ['回调至20日线','金融IT催化','量价配合'], plan: '二买信号', levels: '支撑27.5 压力30', terms: ['二买','金融IT'] },
        { id: 59, name: '中航沈飞', symbol: '600760', tag: '回踩已收回', ret: 1.23, close: 42.34, why: ['回调至30日线','军工订单','MACD金叉'], plan: '二买确认', levels: '支撑41 压力44', terms: ['二买','军工'] },
        { id: 60, name: '阳光电源', symbol: '300274', tag: '回踩已收回', ret: 1.45, close: 78.90, why: ['回调至20日线','储能景气','量能放大'], plan: '二买信号', levels: '支撑76 压力82', terms: ['二买','储能'] },
        { id: 61, name: '汇川技术', symbol: '300124', tag: '观察', ret: 0.87, close: 56.78, why: ['回调至60日线','工控稳健','等待确认'], plan: '观察，等待信号', levels: '支撑55 压力59', terms: ['二买','工控'] },
        { id: 62, name: '海康威视', symbol: '002415', tag: '回踩已收回', ret: 1.23, close: 32.56, why: ['回调至30日线','AI视觉','MACD金叉'], plan: '二买确认', levels: '支撑31.5 压力34', terms: ['二买','AI视觉'] }
      ]
    },
    third: {
      summary: { regime: '强势三买', text: '三买信号个股共5只，均为突破中枢后回踩确认，符合缠论三买定义。关注突破有效性和量能。' },
      rows: [
        { id: 63, name: '寒武纪', symbol: '688256', tag: '领涨', ret: 5.43, close: 234.56, why: ['突破前高中枢','回踩不破','量能持续放大'], plan: '三买确认，持有', levels: '支撑220 压力250', terms: ['三买','AI芯片'] },
        { id: 64, name: '中际旭创', symbol: '300308', tag: '领涨', ret: 4.56, close: 156.78, why: ['突破中枢上沿','回踩确认','业绩超预期'], plan: '三买核心，持有', levels: '支撑148 压力165', terms: ['三买','光模块'] },
        { id: 65, name: '海光信息', symbol: '688041', tag: '看好', ret: 3.87, close: 78.90, why: ['突破盘整区间','回踩不破','信创催化'], plan: '三买确认', levels: '支撑75 压力82', terms: ['三买','CPU'] },
        { id: 66, name: '北方华创', symbol: '002371', tag: '看好', ret: 2.34, close: 312.56, why: ['突破前高','回踩确认','订单饱满'], plan: '三买信号', levels: '支撑300 压力325', terms: ['三买','半导体设备'] },
        { id: 67, name: '新易盛', symbol: '300593', tag: '看好', ret: 3.87, close: 89.34, why: ['突破中枢','回踩不破','光模块景气'], plan: '三买确认', levels: '支撑84 压力95', terms: ['三买','光模块'] }
      ]
    },
    center: {
      summary: { regime: '30分一买背驰', text: '30分钟级别一买背驰个股共6只，短线回调后出现底背离信号，适合短线博反弹。' },
      rows: [
        { id: 68, name: '宁德时代', symbol: '300750', tag: '观察', ret: 0.56, close: 185.43, why: ['30分MACD底背离','价格创新低指标未创新低','量能萎缩'], plan: '短线博反弹，快进快出', levels: '支撑180 压力192', terms: ['30分背驰','新能源'] },
        { id: 69, name: '隆基绿能', symbol: '601012', tag: '观察', ret: -0.23, close: 22.45, why: ['30分底背离','光伏价格企稳','量能萎缩'], plan: '短线信号，轻仓', levels: '支撑21.5 压力23.5', terms: ['30分背驰','光伏'] },
        { id: 70, name: '汇顶科技', symbol: '603160', tag: '观察', ret: 0.56, close: 65.43, why: ['30分底背离','触控芯片','量能萎缩'], plan: '短线博反弹', levels: '支撑63 压力68', terms: ['30分背驰','触控'] },
        { id: 71, name: '中航西飞', symbol: '000768', tag: '看好', ret: 0.98, close: 25.67, why: ['30分底背离','军工订单','量能配合'], plan: '短线信号', levels: '支撑24.5 压力27', terms: ['30分背驰','军工'] },
        { id: 72, name: '乐鑫科技', symbol: '688018', tag: '看好', ret: 1.23, close: 112.34, why: ['30分底背离','IoT需求','量能萎缩'], plan: '短线博反弹', levels: '支撑108 压力118', terms: ['30分背驰','IoT'] },
        { id: 73, name: '复旦微电', symbol: '688385', tag: '看好', ret: 1.78, close: 38.90, why: ['30分底背离','FPGA景气','量能配合'], plan: '短线信号', levels: '支撑37 压力41', terms: ['30分背驰','FPGA'] }
      ]
    },
    review: {
      summary: { regime: '历史核验', text: '近30日信号核验：共发出42个信号，其中28个正收益，胜率66.7%。二买信号胜率最高(72%)，三买次之(65%)，30分背驰最低(55%)。' },
      rows: [
        { id: 74, name: '2025-01-15 二买·韦尔股份', symbol: '', tag: '已验证', ret: 3.12, close: 125.43, why: ['信号发出价：118.50','当前价：125.43','浮盈：+5.87%','状态：盈利'], plan: '持有', levels: '', terms: ['二买','已验证'] },
        { id: 75, name: '2025-01-14 三买·中际旭创', symbol: '', tag: '已验证', ret: 4.56, close: 156.78, why: ['信号发出价：148.20','当前价：156.78','浮盈：+5.78%','状态：盈利'], plan: '持有', levels: '', terms: ['三买','已验证'] },
        { id: 76, name: '2025-01-13 二买·兆易创新', symbol: '', tag: '已验证', ret: 2.67, close: 98.12, why: ['信号发出价：94.30','当前价：98.12','浮盈：+4.05%','状态：盈利'], plan: '持有', levels: '', terms: ['二买','已验证'] },
        { id: 77, name: '2025-01-10 三买·寒武纪', symbol: '', tag: '已验证', ret: 5.43, close: 234.56, why: ['信号发出价：218.50','当前价：234.56','浮盈：+7.34%','状态：盈利'], plan: '持有', levels: '', terms: ['三买','已验证'] },
        { id: 78, name: '2025-01-09 30分背驰·宁德时代', symbol: '', tag: '已验证', ret: 0.56, close: 185.43, why: ['信号发出价：183.20','当前价：185.43','浮盈：+1.22%','状态：微盈'], plan: '已平仓', levels: '', terms: ['30分背驰','已验证'] },
        { id: 79, name: '2025-01-08 二买·恒生电子', symbol: '', tag: '已验证', ret: 1.34, close: 28.76, why: ['信号发出价：27.80','当前价：28.76','浮盈：+3.45%','状态：盈利'], plan: '持有', levels: '', terms: ['二买','已验证'] },
        { id: 80, name: '2025-01-07 三买·海光信息', symbol: '', tag: '已验证', ret: 3.87, close: 78.90, why: ['信号发出价：73.50','当前价：78.90','浮盈：+7.35%','状态：盈利'], plan: '持有', levels: '', terms: ['三买','已验证'] },
        { id: 81, name: '2025-01-06 30分背驰·隆基绿能', symbol: '', tag: '已验证', ret: -0.23, close: 22.45, why: ['信号发出价：22.80','当前价：22.45','浮亏：-1.54%','状态：小幅亏损'], plan: '已止损', levels: '', terms: ['30分背驰','已验证'] }
      ]
    }
  }
};

// 生成模拟K线数据
function generateKline(symbol, period, count) {
  var seed = 0;
  for (var i = 0; i < symbol.length; i++) seed += symbol.charCodeAt(i);
  seed += period.charCodeAt(0);
  var rng = function(s) {
    return function() {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }(seed);

  var basePrice = {
    '688981': 98, '603501': 125, '300308': 156, '300593': 89,
    '002371': 312, '688012': 187, '300750': 185, '601012': 22,
    '002049': 76, '603986': 98, '512480': 1.85, '515000': 1.23,
    'BK0731': 4521, 'BK1165': 3215, 'BK0733': 3654, 'BK0475': 2845,
    'default': 50
  };
  var price = basePrice[symbol] || basePrice['default'];

  var bars = [];
  var now = new Date();
  for (var i = count - 1; i >= 0; i--) {
    var date = new Date(now);
    if (period === 'D' || period === 'W') {
      date.setDate(date.getDate() - i * (period === 'W' ? 5 : 1));
    } else {
      date.setHours(date.getHours() - i * (parseInt(period) || 60));
    }

    var change = (rng() - 0.45) * 0.04;
    var open = price;
    var close = price * (1 + change);
    var high = Math.max(open, close) * (1 + rng() * 0.02);
    var low = Math.min(open, close) * (1 - rng() * 0.02);
    var volume = Math.floor(rng() * 10000000) + 1000000;

    bars.push({
      date: date.toISOString().slice(0, 10),
      o: parseFloat(open.toFixed(2)),
      h: parseFloat(high.toFixed(2)),
      l: parseFloat(low.toFixed(2)),
      c: parseFloat(close.toFixed(2)),
      v: volume
    });
    price = close;
  }

  var recent = bars.slice(-20);
  var support = Math.min.apply(null, recent.map(function(b) { return b.l; }));
  var pressure = Math.max.apply(null, recent.map(function(b) { return b.h; }));

  return {
    bars: bars,
    inout: [],
    trade: [],
    support: parseFloat(support.toFixed(2)),
    pressure: parseFloat(pressure.toFixed(2))
  };
}

EMBED.getChart = function(symbol, period) {
  var count = period === 'W' ? 52 : period === 'D' ? 60 : parseInt(period) || 80;
  return generateKline(symbol, period, count);
};
