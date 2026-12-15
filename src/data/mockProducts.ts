import { Product, UserProfile, ShippingAddress } from '../types/mall';

export const HERO_BANNER_IMG = '/src/assets/images/hero_chip_banner_1793471297115.jpg';
export const PRODUCT_AI_PROCESSOR_IMG = '/src/assets/images/product_ai_processor_1793471297847.jpg';
export const PRODUCT_DEV_BOARD_IMG = '/src/assets/images/product_dev_board_1793471299650.jpg';
export const PRODUCT_QUANTUM_SENSOR_IMG = '/src/assets/images/product_quantum_sensor_1793471299310.jpg';
export const LOGIN_BG_IMG = '/src/assets/images/login_chip_bg_1793471299673.jpg';

// Light-mode architectural & luxury studio assets
export const LIGHT_HERO_COMMERCE_IMG = '/src/assets/images/light_hero_commerce_1797160818464.jpg';
export const LIGHT_INVEST_BANNER_IMG = '/src/assets/images/light_invest_banner_1797160819578.jpg';
export const LIGHT_MALL_BANNER_IMG = '/src/assets/images/light_mall_banner_1797160820162.jpg';
export const LIGHT_LAMER_CREAM_IMG = '/src/assets/images/light_lamer_cream_1797160819682.jpg';
export const LIGHT_LAMER_EYE_IMG = '/src/assets/images/light_lamer_eye_1797160820700.jpg';
export const LIGHT_CORPORATE_CARD_IMG = '/src/assets/images/light_corporate_card_1797160819544.jpg';
export const MALL_CLEANSER_IMG = '/src/assets/images/mall_cleanser_botanical_1793471456355.jpg';
export const MALL_BAG_IMG = '/src/assets/images/mall_leather_bag_1793471458401.jpg';
export const MALL_LOTION_SERUM_IMG = '/src/assets/images/mall_lotion_serum_1793471457566.jpg';
export const CAPTCHA_ROBOT_IMG = '/src/assets/images/captcha_robot_arm_1793471458751.jpg';

export interface InvestmentProject {
  id: string;
  title: string;
  badge?: string;
  mode: string;
  status: string;
  progress: number;
  yieldRate: string;
  cycleDays: string;
  limitUsd: string;
  zone: '福利区' | 'VIP区' | '珍品区' | '精品区';
  tabType: '项目' | '拼团' | '能量豆';
  image: string;
  equityPriceUsd?: string;
  unitShares?: string;
  totalShares?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  summary: string;
}

export const MALL_PRODUCTS: Product[] = [
  {
    id: 'mall-001',
    name: '海蓝之谜（La Mer）浓缩修护眼霜15m',
    brand: 'LA MER',
    model: 'LM-EYE-15',
    category: 'sensor',
    categoryLabel: '日化用品',
    mallGroup: '日化护肤',
    subCategory: '眼部护理',
    ingotPrice: 1900,
    price: 1900.0,
    originalPrice: 2180.0,
    image: LIGHT_LAMER_EYE_IMG,
    architecture: 'Mixed',
    processNode: '超微冷萃',
    stock: 320,
    salesCount: 2480,
    rating: 4.9,
    isFlashSale: true,
    flashSaleStockPct: 76,
    tags: ['紧致淡纹', '配金属导入棒', '正品保障'],
    specs: {
      operatingTemp: '常温避光保存',
      package: '15ml 翡翠玻璃瓶 + 导入棒',
    },
    skus: [
      { id: 'sku-eye-1', name: '15ml 正装礼盒 (含银质导入棒)', price: 1900.0, stock: 220, packageType: '礼盒装' },
      { id: 'sku-eye-2', name: '15ml×2 尊享双支装', price: 3600.0, stock: 100, packageType: '双支套装' },
    ],
    description:
      '海蓝之谜（La Mer）浓缩修护眼霜在保湿滋润、淡化干纹细纹、改善眼周暗沉与浮肿方面表现比较突出，但具体效果会因系列款式、个人肤质和使用时长而有差异。\n保湿与淡纹：主打浓缩神奇活性精萃等成分，对干燥引起的干纹、细纹改善较明显，质地相对轻盈易吸收，后续上妆不易卡粉或搓泥。据 La Mer 香港官网 信息，其热门眼部精华乳霜测试显示，87% 的使用者在 4 周后感觉到干燥细纹及皱纹有所减淡。\n提亮与消肿：不少用户反馈配合按摩使用时，眼周暗沉、熬夜后的疲惫感或轻微浮肿会有一定缓解，眼周看起来更通透有精神。\n长期抗老：紧致、抗松弛等进阶抗老效果需要长期坚持使用才能逐步显现，且对遗传性黑眼圈或较深的静态纹路只能起辅助改善作用。',
  },
  {
    id: 'mall-002',
    name: '海蓝之谜轻盈型精华乳霜 60ml',
    brand: 'LA MER',
    model: 'LM-CREAM-60',
    category: 'sensor',
    categoryLabel: '日化用品',
    mallGroup: '日化护肤',
    subCategory: '面部修护',
    ingotPrice: 3380,
    price: 3380.0,
    originalPrice: 3680.0,
    image: LIGHT_LAMER_CREAM_IMG,
    architecture: 'Mixed',
    processNode: '微囊缓释',
    stock: 410,
    salesCount: 3890,
    rating: 5.0,
    isFlashSale: true,
    flashSaleStockPct: 84,
    tags: ['修护屏障', '丝滑乳霜质地', '日夜修护'],
    specs: {
      operatingTemp: '常温避光',
      package: '60ml 白瓷瓶',
    },
    skus: [
      { id: 'sku-crm-1', name: '60ml 经典瓷瓶装', price: 3380.0, stock: 310, packageType: '极简白瓷瓶' },
      { id: 'sku-crm-2', name: '100ml 院线奢享装', price: 4980.0, stock: 100, packageType: '奢享礼盒' },
    ],
    description:
      '轻盈绵密云朵质地，无需乳化即刻吸收，锁水修护受损角质屏障，赋予肌肤自然通透光泽。',
  },
  {
    id: 'mall-008',
    name: '海蓝之谜璀璨泡沫洁面乳 125ml',
    brand: 'LA MER',
    model: 'LM-CLEANSER-125',
    category: 'sensor',
    categoryLabel: '日化用品',
    mallGroup: '日化护肤',
    subCategory: '净颜洁肤',
    ingotPrice: 632,
    price: 632.0,
    originalPrice: 780.0,
    image: MALL_CLEANSER_IMG,
    architecture: 'Mixed',
    processNode: '微泡净澈',
    stock: 450,
    salesCount: 2150,
    rating: 4.9,
    tags: ['温和洁面', '绵密微泡', '正品保障'],
    specs: {
      package: '125ml 洁面管',
    },
    skus: [
      { id: 'sku-lmc-1', name: '125ml 正装', price: 632.0, stock: 450, packageType: '正装礼盒' },
    ],
    description:
      '蕴含磁解水与海藻精华，细腻微泡温和带走多余油脂与彩妆残留，洗后肌肤水润柔滑不紧绷。',
  },
  {
    id: 'mall-009',
    name: 'Dior 仲夏天堂 100ml',
    brand: 'DIOR',
    model: 'DIOR-PARADIS-100',
    category: 'module',
    categoryLabel: '奖励商品',
    mallGroup: '轻奢百货',
    subCategory: '轻奢香氛',
    ingotPrice: 3650,
    price: 3650.0,
    originalPrice: 4100.0,
    image: MALL_LOTION_SERUM_IMG,
    architecture: 'Mixed',
    processNode: '高定香氛',
    stock: 120,
    salesCount: 980,
    rating: 5.0,
    tags: ['高定典藏', '金元宝兑换', '礼盒包装'],
    specs: {
      package: '100ml 玻璃香氛瓶',
    },
    skus: [
      { id: 'sku-dior-1', name: '100ml 典藏版', price: 3650.0, stock: 120, packageType: '高定礼盒' },
    ],
    description:
      'Dior 高定香氛系列，阳光果香与温和木质调交织，呈现宛若仲夏海滨假日般的澄澈余韵。',
  },
  {
    id: 'mall-003',
    name: 'BOTANICA 辣木籽净颜卸妆水 200ml',
    brand: 'BOTANICA',
    model: 'BOT-CLEAN-200',
    category: 'processor',
    categoryLabel: '商品',
    mallGroup: '日化护肤',
    subCategory: '净颜洁肤',
    price: 268.0,
    originalPrice: 328.0,
    image: MALL_CLEANSER_IMG,
    architecture: 'Mixed',
    processNode: '植物微胞',
    stock: 580,
    salesCount: 3240,
    rating: 4.9,
    tags: ['温和净卸', '敏感肌适用'],
    specs: {
      package: '200ml 压泵瓶',
    },
    skus: [
      { id: 'sku-cl-1', name: '200ml 单瓶日常装', price: 268.0, stock: 380, packageType: '环保纸盒装' },
      { id: 'sku-cl-2', name: '200ml×2 家庭囤货装', price: 468.0, stock: 200, packageType: '双瓶礼盒' },
    ],
    description:
      '萃取天然植物洁净因子，温和卸除彩妆与防晒残留，洗后水润不紧绷。',
  },
  {
    id: 'mall-005',
    name: 'CELLUX 玻色因肌底修护精华露 120ml',
    brand: 'CELLUX LAB',
    model: 'CLX-SERUM-120',
    category: 'sensor',
    categoryLabel: '日化用品',
    mallGroup: '日化护肤',
    subCategory: '面部修护',
    price: 690.0,
    originalPrice: 880.0,
    image: MALL_LOTION_SERUM_IMG,
    architecture: 'Mixed',
    processNode: '渗透微乳',
    stock: 260,
    salesCount: 1620,
    rating: 4.9,
    tags: ['透亮肌底', '金卡 95 折'],
    specs: {
      package: '120ml 磨砂滴管瓶',
    },
    skus: [
      { id: 'sku-ser-1', name: '120ml 标准装', price: 690.0, stock: 180, packageType: '礼盒装' },
      { id: 'sku-ser-2', name: '120ml + 15ml 旅行小样', price: 760.0, stock: 80, packageType: '旅行套装' },
    ],
    description:
      '高纯度复合焕活精萃渗透肌底，细致毛孔并提升后续面霜吸收效率。',
  },
  {
    id: 'mall-004',
    name: 'AETHEL 经典头层牛皮托特手提包',
    brand: 'AETHEL',
    model: 'AET-BAG-2026',
    category: 'module',
    categoryLabel: '奖励商品',
    mallGroup: '轻奢百货',
    subCategory: '轻奢箱包',
    ingotPrice: 1680,
    price: 1680.0,
    originalPrice: 2180.0,
    image: MALL_BAG_IMG,
    architecture: 'Mixed',
    processNode: '手工鞣制',
    stock: 85,
    salesCount: 890,
    rating: 4.9,
    tags: ['意大利头层牛皮', '支持元宝抵扣'],
    specs: {
      package: '防尘布袋 + 礼品硬盒',
    },
    skus: [
      { id: 'sku-bg-1', name: '焦糖棕 (中号)', price: 1680.0, stock: 55, packageType: '中号 28×20cm' },
      { id: 'sku-bg-2', name: '极简黑 (中号)', price: 1680.0, stock: 30, packageType: '中号 28×20cm' },
    ],
    description:
      '精选意大利全粒面牛皮，手工油边与精细黄铜五金，兼具商务通勤与日常优雅。',
  },
  {
    id: 'mall-006',
    name: 'YILONG AI-X1 边缘智算家庭终端主机',
    brand: 'YILONG AI',
    model: 'YL-AIX1-PRO',
    category: 'processor',
    categoryLabel: '商品',
    mallGroup: '智能科技',
    subCategory: 'AI 算力终端',
    price: 2990.0,
    originalPrice: 3490.0,
    image: PRODUCT_AI_PROCESSOR_IMG,
    architecture: 'NPU',
    processNode: '4nm 制程',
    stock: 120,
    salesCount: 640,
    rating: 5.0,
    tags: ['本地私有部署', '合伙人优享'],
    specs: {
      package: '航空铝机身 + Type-C 供电线',
    },
    skus: [
      { id: 'sku-ai-1', name: '钛银标准版 (16G+512G)', price: 2990.0, stock: 85, packageType: '标准版' },
      { id: 'sku-ai-2', name: '旗舰算力版 (32G+1TB)', price: 3990.0, stock: 35, packageType: '旗舰版' },
    ],
    description:
      '深圳钇隆人工智能自研边缘智算主机，支持家庭私有云协同、智能语音调度及低功耗全天候节点运行。',
  },
  {
    id: 'mall-007',
    name: 'Q-SENSE 桌面环境与健康监测微传感仪',
    brand: 'Q-SENSE',
    model: 'QS-ENV-2026',
    category: 'sensor',
    categoryLabel: '奖励商品',
    mallGroup: '元宝兑换',
    subCategory: '元宝好礼',
    ingotPrice: 80,
    price: 580.0,
    originalPrice: 720.0,
    image: PRODUCT_QUANTUM_SENSOR_IMG,
    architecture: 'ARM',
    processNode: '低功耗传感',
    stock: 210,
    salesCount: 1150,
    rating: 4.8,
    tags: ['80 金元宝可兑', '空气/温湿度'],
    specs: {
      package: '精装仪体 + 磁吸底座',
    },
    skus: [
      { id: 'sku-qs-1', name: '冰川银单机版', price: 580.0, stock: 160, packageType: '标准版' },
      { id: 'sku-qs-2', name: '双机互联套装', price: 1080.0, stock: 50, packageType: '双机装' },
    ],
    description:
      '高精度多维传感器阵列，实时监测室内 PM2.5、TVOC 与温湿度曲线，支持金元宝抵扣兑换。',
  },
];

export const INVESTMENT_PROJECTS: InvestmentProject[] = [
  {
    id: 'inv-01',
    title: 'VIP3赠送',
    badge: '进行中',
    mode: '按天付收益，到期返本',
    status: '进行中',
    progress: 33,
    yieldRate: '12%',
    cycleDays: '2天',
    limitUsd: '100-5000',
    zone: 'VIP区',
    tabType: '项目',
    image: LIGHT_INVEST_BANNER_IMG,
  },
  {
    id: 'inv-02',
    title: '按天付，到期返本',
    badge: '进行中',
    mode: '按天付收益，到期返本',
    status: '进行中',
    progress: 12,
    yieldRate: '10%',
    cycleDays: '1天',
    limitUsd: '100-5000',
    zone: '福利区',
    tabType: '项目',
    image: LIGHT_HERO_COMMERCE_IMG,
  },
  {
    id: 'inv-03',
    title: '拼团人数固定奖励',
    badge: '拼团',
    mode: '按天付收益，到期返本',
    status: '进行中',
    progress: 21,
    yieldRate: '10%',
    cycleDays: '1天',
    limitUsd: '100-5000',
    zone: '福利区',
    tabType: '拼团',
    image: LIGHT_MALL_BANNER_IMG,
  },
  {
    id: 'inv-04',
    title: '拼团人数，百分比',
    badge: '拼团',
    mode: '按天付收益，到期返本',
    status: '进行中',
    progress: 32,
    yieldRate: '10%',
    cycleDays: '1天',
    limitUsd: '100-5000',
    zone: '福利区',
    tabType: '拼团',
    image: LIGHT_HERO_COMMERCE_IMG,
  },
  {
    id: 'inv-05',
    title: '股权1号',
    badge: '能量豆',
    mode: '股权认购',
    status: '认购中',
    progress: 0,
    yieldRate: '200 USD',
    cycleDays: '1000股',
    limitUsd: '200000',
    zone: '珍品区',
    tabType: '能量豆',
    image: LIGHT_CORPORATE_CARD_IMG,
    equityPriceUsd: '200 USD',
    unitShares: '1000股',
    totalShares: '200000',
  },
  {
    id: 'inv-06',
    title: '1000股权',
    badge: '能量豆',
    mode: '股权认购',
    status: '认购中',
    progress: 0,
    yieldRate: '100 USD',
    cycleDays: '1000股',
    limitUsd: '50000',
    zone: '精品区',
    tabType: '能量豆',
    image: LIGHT_INVEST_BANNER_IMG,
    equityPriceUsd: '100 USD',
    unitShares: '1000股',
    totalShares: '50000',
  },
];

export const PARTNER_ENTERPRISES = [
  { name: 'TSMC', sub: '晶圆制造' },
  { name: 'ASML', sub: '光刻系统' },
  { name: 'NVIDIA', sub: 'AI 算力' },
  { name: 'SIEMENS', sub: '工业精密' },
  { name: 'BOSCH', sub: '智能传感' },
  { name: 'QUALCOMM', sub: '芯片通信' },
  { name: 'ARM', sub: '架构授权' },
  { name: 'ZEISS', sub: '光学技术' },
  { name: 'INFINEON', sub: '功率半导体' },
];

export const NEWS_LIST: NewsItem[] = [
  {
    id: 'news-1',
    title: '推进人工智能在医疗健康领域的应用：通过全球合作，从实验室走向临床',
    date: '2026-12-07 19:40:21',
    image: LIGHT_CORPORATE_CARD_IMG,
    summary: '智臻源联合多家国际科研机构共同发布医疗健康领域人工智能全球合作与应用规范。',
  },
  {
    id: 'news-2',
    title: '推动“三农”发展迈上新台阶（议政）',
    date: '2026-12-10 16:02:14',
    image: LIGHT_MALL_BANNER_IMG,
    summary: '聚焦“三农”高质量发展与现代农业科技赋能，推动城乡融合与实体产业迈上新台阶。',
  },
];

export const INITIAL_USER: UserProfile = {
  name: '智臻源会员',
  phone: '188 0000 0000',
  email: '18800000000@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  vipTier: '金卡 | 会员权益已开通',
  companyName: '个人资产账户',
  creditLimit: 50000.0,
  points: 87,
  couponsCount: 4,
};

export const INITIAL_ADDRESS: ShippingAddress = {
  id: 'addr-01',
  receiver: '郭*怡',
  phone: '198****1470',
  province: '香港',
  city: '新界',
  district: '锦田',
  detail: '香港***锦田',
  isDefault: true,
};

export const INITIAL_SHIPPING_ADDRESSES: ShippingAddress[] = [
  INITIAL_ADDRESS,
];

export const INITIAL_INGOT_LEDGER = [
  {
    id: 'ingot-1',
    title: '充值成功奖励金元宝（个金元宝）',
    date: '2026-12-14 16:54:23',
    monthLabel: '2026年12月',
    amount: 50,
    balanceAfter: 137,
    type: 'earned' as const,
  },
  {
    id: 'ingot-2',
    title: '抽奖扣除金元宝（个金元宝）',
    date: '2026-12-12 09:48:26',
    monthLabel: '2026年12月',
    amount: -5,
    balanceAfter: 87,
    type: 'spent' as const,
  },
  {
    id: 'ingot-3',
    title: '成功购买(金卡)，获得金元宝（个金元宝）',
    date: '2026-12-12 09:47:55',
    monthLabel: '2026年12月',
    amount: 70,
    balanceAfter: 92,
    type: 'earned' as const,
  },
  {
    id: 'ingot-4',
    title: '成功购买(银卡)，获得金元宝（个金元宝）',
    date: '2026-12-11 01:21:46',
    monthLabel: '2026年12月',
    amount: 22,
    balanceAfter: 22,
    type: 'earned' as const,
  },
];

