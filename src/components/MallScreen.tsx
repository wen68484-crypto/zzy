import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  ShoppingCart,
  ShoppingBag,
  Search,
  Gem,
  ChevronRight,
  Home,
  User,
  Plus,
  Minus,
  Check,
  ArrowLeft,
  X,
  Truck,
  Sparkles,
  Calendar,
  Volume2,
  Building2,
  Globe,
  BarChart3,
  ShieldCheck,
  Award,
  BookOpen,
  Gift,
  Users,
  Eye,
  EyeOff,
  HelpCircle,
  Mail,
  RefreshCw,
  ArrowDownLeft,
  ArrowUpRight,
  FileText,
  Info,
  LogOut,
  MapPin,
  Trash2,
  Calculator,
  Lock,
  KeyRound,
  BadgeCheck,
  Ticket,
  Coins,
  ArrowUpCircle,
  History,
  CreditCard,
  TrendingUp,
  Crown,
  Landmark,
  Award as MedalIcon,
} from 'lucide-react';
import { Product, CartItem } from '../types/mall';
import {
  MALL_PRODUCTS,
  INITIAL_ADDRESS,
  INVESTMENT_PROJECTS,
  PARTNER_ENTERPRISES,
  NEWS_LIST,
  LIGHT_MALL_BANNER_IMG,
  LIGHT_HERO_COMMERCE_IMG,
  LIGHT_INVEST_BANNER_IMG,
  InvestmentProject,
  NewsItem,
} from '../data/mockProducts';
import { BrandLogo } from './BrandLogo';
import { FloatingRobotWidget } from './FloatingRobotWidget';
import { DailyCheckInModal } from './DailyCheckInModal';

interface MallScreenProps {
  user: { name: string; phone: string; email: string };
  onLogout: () => void;
  onOpen3DStudio?: () => void;
}

export type BottomTab = 'home' | 'hub' | 'cart' | 'profile';
type MallPrimaryGroup = '全部' | '日化护肤' | '轻奢百货' | '智能科技' | '元宝兑换';

const MALL_GROUPS: Array<{ id: MallPrimaryGroup; label: string; subs: string[] }> = [
  {
    id: '全部',
    label: '全部严选',
    subs: ['全部', '眼部护理', '面部修护', '净颜洁肤', '轻奢箱包', 'AI 算力终端', '元宝好礼'],
  },
  {
    id: '日化护肤',
    label: '日化护肤',
    subs: ['全部', '眼部护理', '面部修护', '净颜洁肤'],
  },
  {
    id: '轻奢百货',
    label: '轻奢百货',
    subs: ['全部', '轻奢箱包'],
  },
  {
    id: '智能科技',
    label: '智能科技',
    subs: ['全部', 'AI 算力终端'],
  },
  {
    id: '元宝兑换',
    label: '元宝兑换',
    subs: ['全部', '元宝好礼'],
  },
];

export const MallScreen: React.FC<MallScreenProps> = ({
  user,
  onLogout,
  onOpen3DStudio,
}) => {
  const [activeTab, setActiveTab] = useState<BottomTab>('home');

  // Shared Eco Assets & Overview Metrics
  const [goldIngots, setGoldIngots] = useState<number>(87.0);
  const [teamCount] = useState<number>(6);
  const [activeInvestCount, setActiveInvestCount] = useState<number>(2);
  const [equityShares] = useState<number>(120);
  const [vipLevel] = useState<string>('VIP1');

  // Tab 2 (购物车 - 分级商城选单 & 购物袋) state
  const [cartViewMode, setCartViewMode] = useState<'menu' | 'bag'>('menu');
  const [mallPrimaryGroup, setMallPrimaryGroup] = useState<MallPrimaryGroup>('全部');
  const [mallSubCategory, setMallSubCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  // Tab 3 (智臻源 - 共创与权益中心) state
  const [investSearch, setInvestSearch] = useState('');
  const [investPrimaryTab, setInvestPrimaryTab] = useState<'项目' | '拼团' | '能量豆'>('项目');
  const [investZone, setInvestZone] = useState<'全部' | '福利区' | 'VIP区' | '珍品区' | '精品区'>('全部');
  const [selectedProject, setSelectedProject] = useState<InvestmentProject | null>(null);
  const [investAmount, setInvestAmount] = useState('500');

  // Tab 4 (我的 - 数据总览 & 钱包 & 工具) state
  const [hideBalance, setHideBalance] = useState(true);
  const [walletUsd, setWalletUsd] = useState(12850.0);
  const [totalIncomeUsd] = useState(1240.5);
  const [withdrawableUsd, setWithdrawableUsd] = useState(8500.0);
  const [rateMode, setRateMode] = useState<'1:1' | '7.18'>('1:1');

  // Cart & Favorites & Orders
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'cart-1',
      product: MALL_PRODUCTS[0],
      sku: MALL_PRODUCTS[0].skus[0],
      quantity: 1,
      selected: true,
    },
    {
      id: 'cart-2',
      product: MALL_PRODUCTS[1],
      sku: MALL_PRODUCTS[1].skus[0],
      quantity: 1,
      selected: true,
    },
  ]);
  const [favorites, setFavorites] = useState<string[]>(['mall-001', 'mall-002']);
  const [orders, setOrders] = useState([
    {
      id: 'SO-20261213-8901',
      product: MALL_PRODUCTS[0],
      skuName: MALL_PRODUCTS[0].skus[0].name,
      quantity: 1,
      total: 1280.0,
      status: '待发货',
    },
  ]);

  // Sub-modals
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSkuIdx, setSelectedSkuIdx] = useState(0);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPaySuccessOpen, setIsPaySuccessOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay' | 'wallet'>('wallet');
  const [infoModal, setInfoModal] = useState<{ title: string; body: string } | null>(null);
  const [newsModal, setNewsModal] = useState<NewsItem | null>(null);
  const [walletActionModal, setWalletActionModal] = useState<'deposit' | 'withdraw' | null>(null);
  const [walletInputAmt, setWalletInputAmt] = useState('500');
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [calcAmt, setCalcAmt] = useState('1000');
  const [calcRate, setCalcRate] = useState('12');
  const [calcDays, setCalcDays] = useState('7');
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState('');
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2200);
  };

  const currentSubCategories = useMemo(() => {
    return MALL_GROUPS.find((g) => g.id === mallPrimaryGroup)?.subs || ['全部'];
  }, [mallPrimaryGroup]);

  const filteredProducts = useMemo(() => {
    return MALL_PRODUCTS.filter((p) => {
      const matchPrimary =
        mallPrimaryGroup === '全部' ||
        p.mallGroup === mallPrimaryGroup ||
        (mallPrimaryGroup === '元宝兑换' && typeof p.ingotPrice === 'number');
      const matchSub = mallSubCategory === '全部' || p.subCategory === mallSubCategory;
      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchPrimary && matchSub && matchSearch;
    });
  }, [mallPrimaryGroup, mallSubCategory, searchQuery]);

  const filteredProjects = INVESTMENT_PROJECTS.filter((proj) => {
    const matchTab = proj.tabType === investPrimaryTab;
    const matchZone = investZone === '全部' || proj.zone === investZone;
    const matchQuery = !investSearch || proj.title.toLowerCase().includes(investSearch.toLowerCase());
    return matchTab && matchZone && matchQuery;
  });

  const favoriteProducts = MALL_PRODUCTS.filter((p) => favorites.includes(p.id));
  const cartTotal = cart
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.sku.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const selectedCartCount = cart
    .filter((c) => c.selected)
    .reduce((count, item) => count + item.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1, sku = product.skus[0]) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.product.id === product.id && c.sku.id === sku.id);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity, selected: true };
        return next;
      }
      return [
        ...prev,
        { id: `cart-${Date.now()}`, product, sku, quantity, selected: true },
      ];
    });
    showToast(`已加入购物车：${product.name.slice(0, 10)}...`);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const switchTabClean = (tab: BottomTab, cartMode?: 'menu' | 'bag') => {
    setIsFavoritesOpen(false);
    setIsOrdersOpen(false);
    setSelectedProduct(null);
    setIsCheckInOpen(false);
    if (tab === 'cart' && cartMode) {
      setCartViewMode(cartMode);
    }
    setActiveTab(tab);
  };

  const handlePrimaryGroupChange = (groupId: MallPrimaryGroup) => {
    setMallPrimaryGroup(groupId);
    setMallSubCategory('全部');
  };

  return (
    <div className="relative w-full h-full bg-[#F4F6F9] flex flex-col overflow-hidden select-none font-sans text-slate-900">
      {/* Subtle Ambient Light Aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 -right-16 w-72 h-72 rounded-full opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(168, 85, 247, 0.08) 55%, transparent 80%)',
          }}
        />
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-full shadow-xl whitespace-nowrap">
          {toastMsg}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. iOS STATUS BAR                                                         */}
      {/* ========================================================================= */}
      <div className="relative z-20 flex items-center justify-between px-7 pt-3.5 pb-1.5 text-slate-900 font-semibold text-sm tabular-nums shrink-0">
        <span>19:15</span>
        <div className="flex items-center gap-1.5">
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 h-1 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-1.5 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-2 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-2.5 bg-slate-900 rounded-xs" />
          </div>
          <svg className="w-3.5 h-3.5 fill-slate-900" viewBox="0 0 24 24">
            <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21L24 8.98C20.93 5.9 16.69 4 12 4Z" />
          </svg>
          <div className="w-5 h-2.5 rounded-sm border border-slate-800/80 p-0.5 flex items-center">
            <div className="w-full h-full bg-slate-900 rounded-xs" />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SCROLLABLE CONTENT VIEWPORT                                            */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar pb-5">
        {/* ----------------------------------------------------------------------- */}
        {/* TAB 1: 首页 (官方资料与安全合规 + 合作企业 + 福利活动 + 严选好物 + 共创推荐 + 滚动提示) */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'home' && (
          <div className="px-4 pt-0.5 pb-4 space-y-2.5">
            {/* Top Brand Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BrandLogo size="sm" />
                <span className="text-xs text-slate-400">·</span>
                <span className="text-[11px] font-medium text-slate-600">数字生态门户</span>
              </div>
              <span className="text-[10px] font-medium text-slate-400">www.yilongai.org</span>
            </div>

            {/* Compact Open 2.5D Translucent Brand Stage */}
            <div className="relative h-24 flex flex-col justify-end pb-2 px-1 overflow-visible">
              <div
                className="pointer-events-none absolute -inset-x-4 -top-1 bottom-0 overflow-hidden"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 92% 85% at 62% 45%, rgba(0,0,0,0.85) 25%, transparent 82%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 92% 85% at 62% 45%, rgba(0,0,0,0.85) 25%, transparent 82%)',
                }}
              >
                <img
                  src={LIGHT_HERO_COMMERCE_IMG}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover opacity-50 animate-float-slow"
                />
              </div>

              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: 'perspective(900px) rotateX(12deg) rotateY(-18deg)',
                }}
                className="pointer-events-none absolute right-1 top-0 w-24 h-24 object-contain opacity-38 drop-shadow-[0_14px_22px_rgba(37,99,235,0.20)]"
              />

              <div className="relative z-10 max-w-[82%] space-y-0.5">
                <span className="inline-block px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-md border border-white text-[10px] font-semibold text-[#1D4ED8]">
                  深圳钇隆人工智能 · 官方数字生态
                </span>
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent leading-tight">
                  智臻源 · 严选与共创
                </h1>
                <p className="text-[11px] font-medium text-slate-600">官方严选消费 · 智能算力共创 · 安全透明结算</p>
              </div>
            </div>

            {/* 提示滚动 (Scrolling Announcement Ticker) */}
            <button
              onClick={() =>
                setInfoModal({
                  title: '平台最新提示公告',
                  body: '1. 底部「购物车」已升级为分级商城选单，支持金元宝 1:1 兑换余额与金卡 95 折；\n2. 「智臻源」整合了全部共创计划、股权中心、VIP与团队长晋升权益；\n3. 每日连续签到 7 天最高可领 50 USD 现金奖励！',
                })
              }
              className="w-full flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E5EAF1] hover:border-[#BFDBFE] rounded-xl text-xs text-slate-700 shadow-2xs cursor-pointer overflow-hidden"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
              <div className="flex-1 overflow-hidden whitespace-nowrap">
                <div className="inline-flex items-center gap-8 animate-marquee-ticker text-[11px] font-medium text-slate-700">
                  <span>提示：连续签到 7 天最高领 50 USD 现金奖励 · 商城金卡 95 折生效中 · 新季生态共创持股计划已开放</span>
                  <span>提示：连续签到 7 天最高领 50 USD 现金奖励 · 商城金卡 95 折生效中 · 新季生态共创持股计划已开放</span>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {/* 左侧：官方资料与安全合规 + 右侧：日常活动（竖排） */}
            <div className="flex items-stretch gap-2">
              {/* 官方资料与安全合规 */}
              <div className="flex-1 min-w-0 bg-white rounded-2xl border border-[#E5EAF1] p-2.5 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between px-0.5 mb-1.5">
                  <span className="text-xs font-bold text-slate-900 truncate">官方资料与安全合规</span>
                  <span className="text-[10px] text-slate-400 shrink-0 ml-1">资质公示</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5 text-center">
                  {[
                    {
                      label: '公司简介',
                      icon: Building2,
                      span: 'col-span-2',
                      body: '深圳钇隆人工智能有限公司旗下「智臻源」聚焦 AI 算力服务、AI 技术服务与智能产品落地，构建实体严选消费与数字生态协同网络。',
                    },
                    {
                      label: '公司官网',
                      icon: Globe,
                      span: 'col-span-2',
                      body: '官方门户地址：www.yilongai.org — 提供平台白皮书、生态合作伙伴查询及最新资讯发布。',
                    },
                    {
                      label: '行业前景',
                      icon: BarChart3,
                      span: 'col-span-2',
                      body: 'AI 驱动的智慧供应链与透明数字结算正成为新消费基础设施，具备高确定性的长期产业增长空间。',
                    },
                    {
                      label: '安全保障',
                      icon: ShieldCheck,
                      span: 'col-span-3',
                      body: '采用多层硬件级冷热隔离、银行级 TLS 传输加密与实时风控审计，保障每一笔资产流转可追溯。',
                    },
                    {
                      label: '公司资质',
                      icon: Award,
                      span: 'col-span-3',
                      body: '已通过 ISO27001 信息安全管理体系认证及合规企业信用公示，合作供应链均持完整品牌授权。',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        onClick={() => setInfoModal({ title: item.label, body: item.body })}
                        className={`${item.span} flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] transition-colors cursor-pointer`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8]">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[10px] font-medium text-slate-700 whitespace-nowrap">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 日常活动（竖排位于右侧） */}
              <div className="w-[106px] shrink-0 bg-white rounded-2xl border border-[#E5EAF1] p-2 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between px-0.5 mb-1">
                  <span className="text-xs font-bold text-slate-900">日常活动</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                </div>
                <div className="flex flex-col gap-1 flex-1 justify-between">
                  <button
                    onClick={() => {
                      setGoldIngots((g) => g + 15);
                      showToast('幸运转盘抽中二等奖：+15.00 金元宝');
                    }}
                    className="w-full flex items-center gap-1.5 px-1.5 py-1 rounded-xl bg-amber-50/70 hover:bg-amber-50 border border-amber-100/80 transition-colors cursor-pointer text-left"
                  >
                    <div className="w-5 h-5 rounded-md bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <Gift className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 whitespace-nowrap">幸运转盘</span>
                  </button>

                  <button
                    onClick={() =>
                      setInfoModal({
                        title: '任务奖励',
                        body: '每日完成浏览严选商品、连续签到 3 天或首次加入生态共创，即可解锁额外金元宝与现金代金券奖励。',
                      })
                    }
                    className="w-full flex items-center gap-1.5 px-1.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] transition-colors cursor-pointer text-left"
                  >
                    <div className="w-5 h-5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <MedalIcon className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 whitespace-nowrap">任务奖励</span>
                  </button>

                  <button
                    onClick={() =>
                      setInfoModal({
                        title: '知识学堂',
                        body: '涵盖智能供应链原理、共创持股收益机制科普及安全风控指南，帮助您快速熟悉平台核心生态。',
                      })
                    }
                    className="w-full flex items-center gap-1.5 px-1.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] transition-colors cursor-pointer text-left"
                  >
                    <div className="w-5 h-5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <BookOpen className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 whitespace-nowrap">知识学堂</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText('ZZY-VIP-2026');
                      showToast('已复制您的专属邀请码：ZZY-VIP-2026');
                    }}
                    className="w-full flex items-center gap-1.5 px-1.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] transition-colors cursor-pointer text-left"
                  >
                    <div className="w-5 h-5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <Users className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 whitespace-nowrap">邀请好友</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 严选好物 -> 打开首页即直接可见，直达分级商城 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">严选好物</h2>
                <button
                  onClick={() => switchTabClean('cart', 'menu')}
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1D4ED8] cursor-pointer"
                >
                  <span>进入分级商城</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {MALL_PRODUCTS.slice(0, 2).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSelectedProduct(p);
                      setSelectedSkuIdx(0);
                      setDetailQuantity(1);
                    }}
                    className="bg-white rounded-2xl p-2 border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs flex flex-col justify-between cursor-pointer transition-all"
                  >
                    <div>
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#F8FAFC] mb-1.5">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <h3 className="text-xs font-semibold text-slate-900 line-clamp-1">{p.name}</h3>
                      <span className="text-[10px] text-slate-400">{p.subCategory}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1.5">
                      <span className="text-xs font-bold text-[#1D4ED8] font-mono tabular-nums">
                        ¥{p.price.toFixed(0)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(p);
                        }}
                        className="w-6 h-6 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center cursor-pointer"
                        title="加购"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 共创推荐 -> 直达 Tab 3 智臻源共创中心 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">共创推荐</h2>
                <button
                  onClick={() => switchTabClean('hub')}
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1D4ED8] cursor-pointer"
                >
                  <span>进入智臻源共创</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {(() => {
                const featured = INVESTMENT_PROJECTS[0];
                return (
                  <div className="bg-white rounded-2xl border border-[#E5EAF1] p-3.5 shadow-2xs flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] flex flex-col items-center justify-center shrink-0">
                      <span className="text-sm font-extrabold text-[#1D4ED8] tabular-nums leading-none">
                        {featured.yieldRate}
                      </span>
                      <span className="text-[9px] text-slate-500 mt-0.5">预期回报</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-bold text-slate-900 truncate">{featured.title}</h3>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        周期 {featured.cycleDays} · {featured.mode}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedProject(featured);
                        setInvestAmount('500');
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#1D4ED8] text-white text-[11px] font-semibold shrink-0 cursor-pointer"
                    >
                      加入共创
                    </button>
                  </div>
                );
              })()}
            </div>

            {/* 合作企业生态 3x3 Grid */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">合作企业生态</h2>
                <span className="text-[11px] text-slate-400">全球供应链伙伴</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {PARTNER_ENTERPRISES.map((partner) => (
                  <div
                    key={partner.name}
                    className="bg-white border border-[#E5EAF1] rounded-xl py-2.5 px-2 flex flex-col items-center justify-center text-center shadow-2xs"
                  >
                    <span className="text-xs font-bold tracking-wider text-slate-800">{partner.name}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5">{partner.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 新闻资讯 */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">新闻资讯</h2>
                <button
                  onClick={() => setNewsModal(NEWS_LIST[0])}
                  className="inline-flex items-center gap-0.5 text-xs text-slate-500 hover:text-[#1D4ED8] cursor-pointer"
                >
                  <span>查看全部</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-2.5">
                {NEWS_LIST.map((news) => (
                  <button
                    key={news.id}
                    onClick={() => setNewsModal(news)}
                    className="w-full text-left bg-white border border-[#E5EAF1] hover:border-[#BFDBFE] rounded-2xl p-2.5 flex items-center gap-3 shadow-2xs transition-colors cursor-pointer"
                  >
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-24 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug">
                        {news.title}
                      </h4>
                      <span className="block text-[10px] text-slate-400 mt-1.5 tabular-nums">
                        {news.date}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 2: 购物车 (顶部: 我的金元宝 + 我的收藏 + 我的订单 + 购物车 + 商城会员 + 分级商城选单) */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'cart' && (
          <div className="px-4 pt-1 pb-20 space-y-3">
            {/* Top Hero Card inside Cart Tab: 元宝商城 + 我的金元宝 */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#EFF5FF] to-[#E4EDFF] border border-white shadow-[0_12px_28px_-12px_rgba(37,99,235,0.18)]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  maskImage:
                    'linear-gradient(125deg, transparent 10%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.8) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(125deg, transparent 10%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.8) 100%)',
                }}
              >
                <img
                  src={LIGHT_MALL_BANNER_IMG}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover opacity-42"
                />
              </div>

              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-3 -top-2 w-28 h-28 object-contain opacity-28"
              />

              <div className="relative z-10 px-4 pt-3 pb-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BrandLogo size="sm" />
                  <span className="text-xs font-extrabold text-slate-900">元宝商城</span>
                </div>
                <button
                  onClick={() => setIsCheckInOpen(true)}
                  className="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white text-[11px] font-semibold text-[#1D4ED8] hover:bg-white cursor-pointer"
                >
                  签到领元宝
                </button>
              </div>

              <div className="relative z-10 px-4 pt-1.5 pb-3 flex items-end justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-600">我的金元宝</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent tabular-nums">
                      {goldIngots.toFixed(2)}
                    </span>
                    <span className="text-xs font-semibold text-amber-600">枚</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (goldIngots >= 10) {
                      setGoldIngots((g) => g - 10);
                      setWalletUsd((w) => w + 10);
                      showToast('已将 10.00 金元宝兑换为 $10.00 账户余额');
                    } else {
                      showToast('金元宝不足 10 枚，签到可继续获取');
                    }
                  }}
                  className="inline-flex items-center gap-0.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-[11px] font-semibold shadow-xs cursor-pointer"
                >
                  <span>金元宝可兑换现金 · 去兑换</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* 3-Column Utility Row: 我的收藏 + 我的订单 + 购物车 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setIsFavoritesOpen(true)}
                className="bg-white border border-[#E5EAF1] hover:border-rose-200 rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800">我的收藏</span>
              </button>

              <button
                onClick={() => setIsOrdersOpen(true)}
                className="bg-white border border-[#E5EAF1] hover:border-[#BFDBFE] rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800">我的订单</span>
              </button>

              <button
                onClick={() => setCartViewMode(cartViewMode === 'bag' ? 'menu' : 'bag')}
                className={`relative border rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer ${
                  cartViewMode === 'bag'
                    ? 'bg-[#EFF6FF] border-[#1D4ED8]'
                    : 'bg-white border-[#E5EAF1] hover:border-[#BFDBFE]'
                }`}
              >
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#1D4ED8] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
                <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                  <ShoppingCart className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800">购物车</span>
              </button>
            </div>

            {/* Dedicated 2.5D Iridescent Membership Card: 智臻源商城会员 */}
            <div
              onClick={() =>
                setInfoModal({
                  title: '智臻源商城会员 · 金卡权益',
                  body: '当前等级：金卡会员（权益已开通）\n1. 全站严选商品享金卡专属 95 折优惠；\n2. 订单享顺丰极速免邮特权；\n3. 每日连续签到双倍金元宝加成，可 1:1 兑换账户现金；\n4. 累计消费或参与共创可升级黑金卡（9 折 + 季度好礼）。',
                })
              }
              className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#DCE7FF] via-[#F2F6FF] to-[#D4E0FF] border border-white p-4 shadow-[0_12px_28px_-12px_rgba(37,99,235,0.28)] flex items-center justify-between cursor-pointer group"
            >
              {/* Soft specular diagonal sweep */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-white/60 to-transparent opacity-75" />

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                    智臻源商城会员
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full border border-[#1D4ED8]/35 bg-white/80 text-[11px] font-semibold text-[#1D4ED8] group-hover:bg-white transition-colors">
                    查看详情
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                  <span>金卡</span>
                  <span className="text-slate-400">|</span>
                  <span>会员权益已开通</span>
                </div>
                <p className="text-[10px] font-medium text-slate-600">
                  享全站 95 折 · 顺丰免邮 · 签到元宝双倍激励
                </p>
              </div>

              {/* 2.5D Hexagonal Metallic Emblem */}
              <div className="relative z-10 w-16 h-16 shrink-0 flex items-center justify-center">
                <div className="absolute inset-0 rounded-2xl rotate-12 bg-gradient-to-br from-white via-[#C7D8FF] to-[#8AA9F8] opacity-80 blur-[1px] shadow-md" />
                <div
                  className="relative w-14 h-14 flex items-center justify-center bg-gradient-to-br from-white via-[#E5EEFF] to-[#B7CCFA] border border-white shadow-[0_8px_18px_-6px_rgba(29,78,216,0.35)]"
                  style={{
                    clipPath: 'polygon(50% 2%, 95% 26%, 95% 74%, 50% 98%, 5% 74%, 5% 26%)',
                  }}
                >
                  <img
                    src="/assets/official_logo.png"
                    alt="会员徽章"
                    className="w-8 h-8 object-contain drop-shadow-xs"
                  />
                </div>
              </div>
            </div>

            {/* Segmented Switcher: 分级商城选单 | 购物车 */}
            <div className="grid grid-cols-2 p-1 bg-white border border-[#E5EAF1] rounded-2xl">
              <button
                onClick={() => setCartViewMode('menu')}
                className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  cartViewMode === 'menu'
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                分级商城选单
              </button>
              <button
                onClick={() => setCartViewMode('bag')}
                className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer tabular-nums ${
                  cartViewMode === 'bag'
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                购物车 ({cartCount})
              </button>
            </div>

            {cartViewMode === 'menu' ? (
              <>
                {/* Search Box */}
                <div className="flex items-center px-3.5 py-2 bg-white rounded-full border border-[#E2E8F0] focus-within:border-[#2563EB] transition-all">
                  <Search className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索品牌、护肤、智能硬件或元宝好礼"
                    className="w-full text-xs text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Level-1 Primary Category Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {MALL_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      onClick={() => handlePrimaryGroupChange(group.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer ${
                        mallPrimaryGroup === group.id
                          ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-xs'
                          : 'bg-white text-slate-600 border border-[#E2E8F0] hover:border-slate-300'
                      }`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>

                {/* Split Master-Detail Level-2 Sub-Category Sidebar + Product Feed */}
                <div className="flex gap-2.5 items-start">
                  <div className="w-[86px] shrink-0 bg-white rounded-2xl border border-[#E5EAF1] p-1.5 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-bold text-slate-400">二级类目</div>
                    {currentSubCategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => setMallSubCategory(sub)}
                        className={`w-full text-left px-2 py-2 rounded-xl text-[11px] font-semibold leading-tight transition-colors cursor-pointer ${
                          mallSubCategory === sub
                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    {filteredProducts.length === 0 ? (
                      <div className="bg-white rounded-2xl border border-[#E5EAF1] py-12 text-center text-xs text-slate-400">
                        该分级下暂无匹配商品
                      </div>
                    ) : (
                      filteredProducts.map((p) => {
                        const isFav = favorites.includes(p.id);
                        return (
                          <div
                            key={p.id}
                            onClick={() => {
                              setSelectedProduct(p);
                              setSelectedSkuIdx(0);
                              setDetailQuantity(1);
                            }}
                            className="bg-white rounded-2xl p-2.5 border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs flex gap-2.5 cursor-pointer transition-all"
                          >
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-100 shrink-0">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(p.id);
                                }}
                                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white/90 flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                              >
                                <Heart className={`w-3 h-3 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                              </button>
                            </div>

                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="text-[10px] text-[#1D4ED8] font-medium truncate">
                                  {p.mallGroup} · {p.subCategory}
                                </div>
                                <h3 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug mt-0.5">
                                  {p.name}
                                </h3>
                              </div>

                              <div className="flex items-end justify-between pt-1.5">
                                <div>
                                  <div className="text-xs font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                                    ¥{p.price.toFixed(0)}
                                  </div>
                                  {typeof p.ingotPrice === 'number' && (
                                    <div className="text-[9px] font-semibold text-amber-600 tabular-nums">
                                      或 {p.ingotPrice} 金元宝兑
                                    </div>
                                  )}
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToCart(p);
                                  }}
                                  className="px-2.5 py-1 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[10px] font-semibold flex items-center gap-0.5 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>加购</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </>
            ) : (
              /* Cart Bag & Checkout View */
              <div className="space-y-3">
                {cart.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#E5EAF1] py-14 px-4 text-center space-y-3">
                    <ShoppingBag className="w-10 h-10 mx-auto text-slate-300" />
                    <div className="text-xs text-slate-500">购物车还是空的，去分级商城选单逛逛吧</div>
                    <button
                      onClick={() => setCartViewMode('menu')}
                      className="px-5 py-2 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                    >
                      去选好物
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="bg-white rounded-2xl border border-[#E5EAF1] p-3 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                        <span className="text-slate-600 truncate">
                          配送至：{INITIAL_ADDRESS.province} {INITIAL_ADDRESS.district} {INITIAL_ADDRESS.detail}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#1D4ED8] font-medium shrink-0">免运费</span>
                    </div>

                    <div className="space-y-2.5">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-white border border-[#E5EAF1] flex items-center gap-2.5 shadow-2xs"
                        >
                          <input
                            type="checkbox"
                            checked={item.selected}
                            onChange={() =>
                              setCart((prev) =>
                                prev.map((c) => (c.id === item.id ? { ...c, selected: !c.selected } : c))
                              )
                            }
                            className="rounded accent-[#1D4ED8] cursor-pointer"
                          />
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-xl object-cover bg-[#F8FAFC] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-1">
                              <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.product.name}</h4>
                              <button
                                onClick={() => setCart((prev) => prev.filter((c) => c.id !== item.id))}
                                className="text-slate-300 hover:text-rose-500 p-0.5 cursor-pointer"
                                title="移除"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-[10px] text-slate-500 block mt-0.5">{item.sku.name}</span>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                                ¥{(item.sku.price * item.quantity).toFixed(2)}
                              </span>
                              <div className="flex items-center gap-1.5 bg-[#F4F6F9] rounded-full p-0.5 border border-[#E2E8F0]">
                                <button
                                  onClick={() => {
                                    if (item.quantity > 1) {
                                      setCart((prev) =>
                                        prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity - 1 } : c))
                                      );
                                    }
                                  }}
                                  className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-slate-600 cursor-pointer"
                                >
                                  <Minus className="w-2.5 h-2.5" />
                                </button>
                                <span className="text-[11px] font-bold font-mono tabular-nums px-1 text-slate-900">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    setCart((prev) =>
                                      prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c))
                                    )
                                  }
                                  className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-slate-600 cursor-pointer"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-2xl border border-[#E5EAF1] p-4 flex items-center justify-between shadow-2xs">
                      <div>
                        <span className="text-[10px] text-slate-500">已选 {selectedCartCount} 件合计</span>
                        <div className="text-lg font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                          {cartTotal.toFixed(2)} CNY
                        </div>
                      </div>
                      <button
                        onClick={() => setIsCheckoutOpen(true)}
                        disabled={cartTotal === 0}
                        className="px-6 py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] disabled:opacity-40 text-white font-bold text-xs rounded-full cursor-pointer shadow-xs"
                      >
                        立即结算
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 3: 智臻源 (共创全部 + 右上角签到 + 我的团队 + 我的投资 + 股权中心 + VIP中心 + 成为团队长) */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'hub' && (
          <div className="px-4 pt-1 pb-4 space-y-4">
            {/* Header + 右上角签到 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BrandLogo size="md" />
                <span className="text-xs text-slate-400">·</span>
                <span className="text-xs font-medium text-slate-600">共创与权益中心</span>
              </div>
              <button
                onClick={() => setIsCheckInOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DCE4F0] hover:border-[#1D4ED8] shadow-2xs text-xs font-semibold text-[#1D4ED8] cursor-pointer"
                title="每日签到"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>签到</span>
              </button>
            </div>

            {/* Open 2.5D Overlapping Stage */}
            <div className="relative h-36 flex flex-col justify-end pb-5 px-2 overflow-visible">
              <div
                className="pointer-events-none absolute -inset-x-4 -top-2 bottom-0 overflow-hidden"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 90% 85% at 62% 45%, rgba(0,0,0,0.85) 22%, transparent 80%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 90% 85% at 62% 45%, rgba(0,0,0,0.85) 22%, transparent 80%)',
                }}
              >
                <img
                  src={LIGHT_INVEST_BANNER_IMG}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover opacity-50 animate-float-slow"
                />
              </div>

              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -7, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: 'perspective(900px) rotateX(12deg) rotateY(-18deg)',
                }}
                className="pointer-events-none absolute right-0 top-0 w-36 h-36 object-contain opacity-32"
              />

              <div className="relative z-10 space-y-0.5">
                <span className="text-[10px] font-semibold tracking-wider text-[#1D4ED8]">
                  ZZY CO-CREATION & EQUITY HUB
                </span>
                <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent">
                  智臻源 · 共创股权中心
                </h1>
                <p className="text-[11px] text-slate-600 font-medium">
                  共创计划 · 团队协同 · 股权分红 · VIP 节点晋升
                </p>
              </div>
            </div>

            {/* VIP中心板块 (Moved cleanly from 我的 -> 智臻源) */}
            <div className="relative overflow-hidden bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-2.5">
              <img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 object-contain opacity-12"
              />
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                    <Gem className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      VIP 中心 · {vipLevel} 会员（暂无节点星级）
                    </div>
                    <div className="text-[10px] text-slate-400 tabular-nums">
                      会员成长值 120 / 500 · 享连续签到 10 USD 档
                    </div>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setInfoModal({
                      title: 'VIP 会员中心与星级规则',
                      body: '1. 当前等级：VIP1（金卡权益已激活）；\n2. 参与商城消费或生态共创均可累积成长值，晋升 VIP2–VIP4 后 7 天连签现金奖励最高可达 50 USD；\n3. 团队达标后解锁一星至五星节点分红权。',
                    })
                  }
                  className="inline-flex items-center gap-0.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[11px] font-semibold text-[#1D4ED8] hover:bg-blue-100 cursor-pointer"
                >
                  <span>VIP中心</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="relative z-10 h-1.5 bg-[#E8EDF5] rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-[#1D4ED8] rounded-full" />
              </div>
            </div>

            {/* 我的团队 | 我的投资 | 股权中心 | 成为团队长版块 (2x2 Bento Grid) */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() =>
                  setInfoModal({
                    title: '我的团队',
                    body: `直推有效成员：${teamCount} 人\n团队总算力活跃度：良好\n专属邀请码：ZZY-VIP-2026`,
                  })
                }
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">我的团队</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">直推 {teamCount} 位成员</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() =>
                  setInfoModal({
                    title: '我的投资（共创持仓）',
                    body: `当前在投项目：${activeInvestCount} 笔\n累计分红收益：$${totalIncomeUsd.toFixed(2)} USD\n下一结算周期：每日 00:00 自动返息至 USD 钱包`,
                  })
                }
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">我的投资</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">{activeInvestCount} 笔进行中</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() =>
                  setInfoModal({
                    title: '股权中心 · 数字持股凭证',
                    body: `您当前持有智臻源生态股权：${equityShares} 股\n持股身份：初级共创合伙人\n季度生态净利润分红池按持股比例自动分配。`,
                  })
                }
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">股权中心</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">持有 {equityShares} 股权益</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() =>
                  setInfoModal({
                    title: '成为团队长 · 晋升通道',
                    body: '晋升条件：直推 10 位有效共创成员且团队累计算力达标。\n团队长专享权益：直推激励提升、专属节点分红加权及季度持股礼包。',
                  })
                }
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-[#EFF6FF] via-[#F5F3FF] to-[#FFFFFF] border border-[#DCE4F0] hover:border-[#1D4ED8] shadow-2xs text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                    <Crown className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">成为团队长</div>
                    <div className="text-[10px] text-[#1D4ED8] font-medium">查看晋升权益</div>
                  </div>
                </div>
              </button>
            </div>

            {/* 共创的全部 (Search + Tools + 项目/拼团/能量豆 + Zone Pills + Plan Cards) */}
            <div className="pt-1 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">生态共创计划</h2>
                <span className="text-[11px] text-slate-400">透明周期 · 持股分红</span>
              </div>

              {/* Search Bar */}
              <div className="flex items-center pl-4 pr-1.5 py-1.5 bg-white rounded-full border border-[#E2E8F0] focus-within:border-[#2563EB] transition-all">
                <input
                  type="text"
                  value={investSearch}
                  onChange={(e) => setInvestSearch(e.target.value)}
                  placeholder="搜索共创计划或权益名称"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  className="w-7 h-7 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 2-Col Quick Tools: 共创制度说明 + 收益计算器 */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() =>
                    setInfoModal({
                      title: '共创制度与持股分红规则',
                      body: '1. 按天计息、到期返本至 USD 账户；\n2. 成为持股共创人可叠加使用「加息券」提升周期回报；\n3. 团队节点星级达标后享额外分红加权。',
                    })
                  }
                  className="bg-white border border-[#E5EAF1] hover:border-[#BFDBFE] rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-800 shadow-2xs cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#1D4ED8]" />
                    <span>共创制度说明</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => setIsCalcOpen(true)}
                  className="bg-white border border-[#E5EAF1] hover:border-[#BFDBFE] rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-800 shadow-2xs cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-[#1D4ED8]" />
                    <span>收益计算器</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>

              {/* 3 Primary Sub-Tabs: 项目 | 拼团 | 能量豆 */}
              <div className="grid grid-cols-3 border-b border-slate-200 text-center">
                {(['项目', '拼团', '能量豆'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setInvestPrimaryTab(tab)}
                    className={`relative py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      investPrimaryTab === tab ? 'text-[#1D4ED8]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span>{tab}</span>
                    {investPrimaryTab === tab && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[#1D4ED8]" />
                    )}
                  </button>
                ))}
              </div>

              {/* Zone Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(['全部', '福利区', 'VIP区', '珍品区', '精品区'] as const).map((zone) => (
                  <button
                    key={zone}
                    onClick={() => setInvestZone(zone)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap cursor-pointer ${
                      investZone === zone
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white'
                        : 'bg-white text-slate-600 border border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>

              {/* Project Cards */}
              <div className="space-y-3">
                {filteredProjects.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E5EAF1] py-12 text-center text-xs text-slate-400">
                    当前分类暂无共创计划，请切换筛选条件查看
                  </div>
                ) : (
                  filteredProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFD] to-[#EEF4FC] rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3"
                    >
                      <img
                        src="/assets/official_logo.png"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 -top-4 w-24 h-24 object-contain opacity-12"
                      />
                      <div className="relative z-10 flex items-center gap-3.5">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-white shadow-2xs flex flex-col items-center justify-center shrink-0">
                          <span className="text-base font-extrabold text-[#1D4ED8] tabular-nums leading-none">
                            {proj.yieldRate}
                          </span>
                          <span className="text-[9px] font-semibold text-slate-500 mt-1">
                            {proj.badge || proj.zone}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                          <h3 className="text-sm font-bold text-slate-900 truncate">{proj.title}</h3>
                          <p className="text-[11px] text-slate-500">权益模式：{proj.mode}</p>
                          <span className="text-[10px] font-medium text-[#1D4ED8]">
                            {proj.zone} · {proj.status}
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center gap-2.5">
                        <div className="flex-1 h-1.5 bg-[#E8EDF5] rounded-full overflow-hidden">
                          <div className="h-full bg-[#1D4ED8] rounded-full" style={{ width: `${proj.progress}%` }} />
                        </div>
                        <span className="text-xs font-bold text-[#1D4ED8] font-mono tabular-nums">
                          {proj.progress}%
                        </span>
                      </div>

                      <div className="relative z-10 grid grid-cols-3 gap-2 pt-1 text-center border-t border-slate-100">
                        <div>
                          <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.yieldRate}</div>
                          <div className="text-[11px] text-slate-400">权益回报</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.cycleDays}</div>
                          <div className="text-[11px] text-slate-400">共创周期</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.limitUsd}</div>
                          <div className="text-[11px] text-slate-400">参与额度(USD)</div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedProject(proj);
                          setInvestAmount('500');
                        }}
                        className="relative z-10 w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-semibold rounded-full cursor-pointer"
                      >
                        加入共创 · 成为持股人
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 4: 我的 (数据总览显示 + 钱包资产 + 常用功能 + 安全中心 + 退出登录) */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'profile' && (
          <div className="px-4 pt-1 pb-4 space-y-3.5">
            {/* Top User Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white border border-[#DCE3EE] shadow-xs flex items-center justify-center">
                  <BrandLogo size="md" showText={false} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{user.name}</span>
                    <button
                      onClick={() => setHideBalance(!hideBalance)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      title={hideBalance ? '显示资产' : '隐藏资产'}
                    >
                      {hideBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                    <span>ID: 8849201</span>
                    <button
                      onClick={() =>
                        setInfoModal({
                          title: '账户编号说明',
                          body: 'ID: 8849201 为您的智臻源全生态唯一数字身份识别码，用于团队协同与大额资产核验。',
                        })
                      }
                      className="text-slate-400 hover:text-[#1D4ED8] cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  setInfoModal({
                    title: '站内信箱',
                    body: '暂无未读异常通知。您已成功开启金卡会员权益，当前账户安全等级：高。',
                  })
                }
                className="w-9 h-9 rounded-full bg-white border border-[#E5EAF1] shadow-2xs flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>

            {/* 2.5D Translucent Titanium Wallet Balance Card */}
            <div className="relative overflow-hidden rounded-3xl p-4.5 bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E6EEFF] border border-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.16)] space-y-3.5">
              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -7, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: 'perspective(900px) rotateX(12deg) rotateY(-18deg)',
                }}
                className="pointer-events-none absolute -right-4 top-3 w-44 h-44 object-contain opacity-24"
              />
              <div className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer-sweep" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <span>账户可用余额</span>
                  <button
                    onClick={() => setHideBalance(!hideBalance)}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {hideBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <button
                  onClick={() =>
                    setInfoModal({
                      title: '账户资金明细',
                      body: `可用余额：$${walletUsd.toFixed(2)} USD\n累计分红收益：$${totalIncomeUsd.toFixed(2)} USD\n可提现余额：$${withdrawableUsd.toFixed(2)} USD`,
                    })
                  }
                  className="inline-flex items-center gap-0.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-[11px] font-semibold cursor-pointer"
                >
                  <span>账户详情</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="relative z-10 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent font-mono tabular-nums">
                  {hideBalance ? '*****' : walletUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs font-semibold text-slate-500">USD</span>
              </div>

              <div className="relative z-10">
                <button
                  onClick={() => setRateMode((r) => (r === '1:1' ? '7.18' : '1:1'))}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 backdrop-blur-md border border-white text-[11px] text-slate-700 font-medium tabular-nums hover:border-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <span>实时汇率: 1 USD = {rateMode === '1:1' ? '1' : '7.18'} CNY</span>
                  <RefreshCw className="w-3 h-3 text-[#1D4ED8]" />
                </button>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4 pt-2 border-t border-white/80">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <span>累计共创收益(USD)</span>
                    <Info className="w-3 h-3 text-slate-400" />
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                    {hideBalance ? '*****' : totalIncomeUsd.toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <span>提现余额(USD)</span>
                    <Info className="w-3 h-3 text-slate-400" />
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                    {hideBalance ? '*****' : withdrawableUsd.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={() => {
                    setWalletActionModal('deposit');
                    setWalletInputAmt('500');
                  }}
                  className="py-2 rounded-full bg-white/85 backdrop-blur-md border border-white hover:border-[#BFDBFE] flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors cursor-pointer"
                >
                  <ArrowDownLeft className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>充值</span>
                </button>
                <button
                  onClick={() => {
                    setWalletActionModal('withdraw');
                    setWalletInputAmt('200');
                  }}
                  className="py-2 rounded-full bg-white/85 backdrop-blur-md border border-white hover:border-[#BFDBFE] flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>提现</span>
                </button>
              </div>
            </div>

            {/* 个人生态数据总览 (Summary View of 团队 / 投资 / 股权 / VIP — 管理入口在智臻源!) */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-bold text-slate-900">生态数据总览</h2>
                  <span className="text-[10px] text-slate-400">团队、持仓与股权资产实时汇总</span>
                </div>
                <button
                  onClick={() => switchTabClean('hub')}
                  className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1D4ED8] cursor-pointer"
                >
                  <span>智臻源管理</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center bg-[#F8FAFC] rounded-2xl p-3 border border-slate-100">
                <div>
                  <div className="text-sm font-extrabold text-slate-900 tabular-nums">{teamCount}人</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">我的团队</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#1D4ED8] tabular-nums">{activeInvestCount}笔</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">在投共创</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900 tabular-nums">{equityShares}股</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">持有股权</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#7C3AED] tabular-nums">{vipLevel}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">VIP等级</div>
                </div>
              </div>
            </div>

            {/* 订单与收藏速览 */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setIsOrdersOpen(true)}
                className="bg-white rounded-2xl p-3.5 border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs text-left cursor-pointer flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">我的订单</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">{orders.length} 笔待跟踪</div>
                </div>
              </button>

              <button
                onClick={() => setIsFavoritesOpen(true)}
                className="bg-white rounded-2xl p-3.5 border border-[#E5EAF1] hover:border-[#BFDBFE] shadow-2xs text-left cursor-pointer flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">我的收藏</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">{favorites.length} 件心选</div>
                </div>
              </button>
            </div>

            {/* 常用功能 · 账户与卡券 */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">常用功能 · 账户与卡券</span>
                <span className="text-[10px] text-slate-400">资金与权益工具</span>
              </div>
              <div className="grid grid-cols-4 gap-y-3 gap-x-1 text-center">
                {[
                  {
                    label: '账户详情',
                    icon: CreditCard,
                    onClick: () =>
                      setInfoModal({
                        title: '账户资金详情',
                        body: `账户可用余额：$${walletUsd.toFixed(2)} USD\n累计共创收益：$${totalIncomeUsd.toFixed(2)} USD\n可提现余额：$${withdrawableUsd.toFixed(2)} USD`,
                      }),
                  },
                  {
                    label: '交易明细',
                    icon: History,
                    onClick: () =>
                      setInfoModal({
                        title: '交易明细流水',
                        body: '• 2026-12-13  每日签到金元宝  +5.00 枚\n• 2026-12-12  共创周期结算  +$62.40 USD\n• 2026-12-10  严选商城订单  -1280.00 CNY',
                      }),
                  },
                  {
                    label: '共创制度',
                    icon: Award,
                    onClick: () =>
                      setInfoModal({
                        title: '共创制度',
                        body: '参与生态共创项目按日计息、到期返本；持有节点星级可享全生态消费返利与算力分红加权。',
                      }),
                  },
                  {
                    label: '计算器',
                    icon: Calculator,
                    onClick: () => setIsCalcOpen(true),
                  },
                  {
                    label: '无忧易贷',
                    icon: Coins,
                    onClick: () =>
                      setInfoModal({
                        title: '无忧易贷 · 生态授信',
                        body: '基于您在智臻源的会员等级与持仓资产，当前可享最高 $5,000 USD 免抵押周转额度（日费率 0.02%）。',
                      }),
                  },
                  {
                    label: '任务奖励',
                    icon: Gift,
                    onClick: () =>
                      setInfoModal({
                        title: '任务奖励中心',
                        body: '本周已完成 3/5 项任务，再完成 1 笔严选加购或共创加入即可领取 +20 金元宝。',
                      }),
                  },
                  {
                    label: '加息券',
                    icon: Ticket,
                    onClick: () =>
                      setInfoModal({
                        title: '我的加息券 (2张)',
                        body: '1. +1.5% 生态共创增益券（满 $200 可用，7天内有效）\n2. +0.8% 新季专属增益券（无门槛）',
                      }),
                  },
                  {
                    label: '代金券',
                    icon: Ticket,
                    onClick: () =>
                      setInfoModal({
                        title: '商城代金券 (4张)',
                        body: '1. 满 ¥500 减 ¥50 护肤通用券\n2. 满 ¥1000 减 ¥120 轻奢百货券\n3. 顺丰特快免邮券 ×2',
                      }),
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={item.onClick}
                      className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-[#F4F6F9] transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium text-slate-700">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 安全中心 */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">安全中心</span>
                <span className="text-[10px] text-emerald-600 font-medium">高安全防护中</span>
              </div>
              <div className="grid grid-cols-4 gap-y-3 gap-x-1 text-center">
                {[
                  {
                    label: '登录密码',
                    icon: ShieldCheck,
                    onClick: () =>
                      setInfoModal({
                        title: '登录密码管理',
                        body: '当前已启用高强度字母+数字组合密码。如需修改，请通过绑定手机号接收验证码验证后重置。',
                      }),
                  },
                  {
                    label: '支付密码',
                    icon: Lock,
                    onClick: () =>
                      setInfoModal({
                        title: '6位数字支付密码',
                        body: '支付密码已开启，用于商城余额结算、资产提现及加入生态共创时的安全二次确认。',
                      }),
                  },
                  {
                    label: '实名认证',
                    icon: BadgeCheck,
                    onClick: () =>
                      setInfoModal({
                        title: '实名认证状态',
                        body: '实名认证已通过（身份核验等级：Lv.2 完整授权），支持全部合规提现与共创权益签署。',
                      }),
                  },
                  {
                    label: '提现管理',
                    icon: RefreshCw,
                    onClick: () => {
                      setWalletActionModal('withdraw');
                      setWalletInputAmt('200');
                    },
                  },
                  {
                    label: '收货地址',
                    icon: MapPin,
                    onClick: () =>
                      setInfoModal({
                        title: '收货地址管理',
                        body: `默认收货人：${INITIAL_ADDRESS.receiver}（${INITIAL_ADDRESS.phone}）\n地址：${INITIAL_ADDRESS.province} ${INITIAL_ADDRESS.district} ${INITIAL_ADDRESS.detail}`,
                      }),
                  },
                  {
                    label: '查看密钥',
                    icon: KeyRound,
                    onClick: () => {
                      navigator.clipboard?.writeText('ZZY-SEC-KEY-8849-A92F');
                      showToast('安全恢复密钥已复制：ZZY-SEC-KEY-8849-A92F');
                    },
                  },
                  {
                    label: '版本升级',
                    icon: ArrowUpCircle,
                    onClick: () => showToast('当前已是最新轻奢钛金版 (Build 2026.12)'),
                  },
                  {
                    label: '3D打版系统',
                    icon: Sparkles,
                    onClick: () => onOpen3DStudio && onOpen3DStudio(),
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={item.onClick}
                      className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-[#F4F6F9] transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#F4F6F9] text-slate-700 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium text-slate-700">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 退出登录 */}
            <button
              onClick={onLogout}
              className="w-full py-3 rounded-full bg-white border border-[#DCE4F0] hover:border-rose-200 hover:bg-rose-50/40 text-xs font-semibold text-rose-600 flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>退出登录</span>
            </button>
          </div>
        )}
      </div>

      {/* Quick Sticky Mini-Cart Bar when browsing Tiered Mall Menu */}
      {activeTab === 'cart' && cartViewMode === 'menu' && cartCount > 0 && (
        <div className="absolute bottom-[70px] inset-x-3.5 z-25 bg-white/95 backdrop-blur-xl border border-[#DCE4F0] rounded-full px-3.5 py-2 shadow-[0_10px_28px_-8px_rgba(29,78,216,0.22)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
              <ShoppingCart className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-900 font-mono tabular-nums">
                ¥{cartTotal.toFixed(2)}
              </span>
              <span className="text-[10px] text-slate-500 ml-1.5 tabular-nums">已选 {selectedCartCount} 件</span>
            </div>
          </div>
          <button
            onClick={() => setCartViewMode('bag')}
            className="px-3.5 py-1.5 rounded-full bg-[#1D4ED8] text-white text-[11px] font-semibold cursor-pointer"
          >
            去购物车结算
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* FLOATING CUTE MALL MASCOT ROBOT BUBBLE (Customer Service)                 */}
      {/* ========================================================================= */}
      <FloatingRobotWidget onQuickJumpMall={() => switchTabClean('cart', 'menu')} />

      {/* ========================================================================= */}
      {/* 3. DOCKED BOTTOM 4-TAB BAR (1首页 | 2智臻源 | 3购物车 | 4我的)             */}
      {/* ========================================================================= */}
      <nav
        aria-label="移动端底部导航"
        className="relative z-40 shrink-0 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] grid grid-cols-4 items-center h-16 px-2 pb-1"
      >
        <button
          onClick={() => switchTabClean('home')}
          className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
            activeTab === 'home' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold">首页</span>
        </button>

        <button
          onClick={() => switchTabClean('hub')}
          className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
            activeTab === 'hub' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <BrandLogo size="sm" showText={false} className={activeTab === 'hub' ? 'opacity-100 scale-105' : 'opacity-70'} />
          <span className="text-[10px] font-semibold">智臻源</span>
        </button>

        <button
          onClick={() => switchTabClean('cart', 'menu')}
          className={`relative flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
            activeTab === 'cart' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#1D4ED8] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold">购物车</span>
        </button>

        <button
          onClick={() => switchTabClean('profile')}
          className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
            activeTab === 'profile' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-semibold">我的</span>
        </button>
      </nav>

      {/* ========================================================================= */}
      {/* 4. MODALS & DRAWERS                                                       */}
      {/* ========================================================================= */}
      {isFavoritesOpen && (
        <div className="absolute inset-x-0 top-0 bottom-16 z-30 flex items-end sm:items-center justify-center p-3 bg-slate-900/35 backdrop-blur-sm">
          <div className="relative w-full max-w-sm max-h-[85%] bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>我的收藏 ({favoriteProducts.length})</span>
              </div>
              <button onClick={() => setIsFavoritesOpen(false)} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2.5">
              {favoriteProducts.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">暂无收藏商品</div>
              ) : (
                favoriteProducts.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setIsFavoritesOpen(false);
                      setSelectedProduct(item);
                      setSelectedSkuIdx(0);
                      setDetailQuantity(1);
                    }}
                    className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] flex items-center gap-3 cursor-pointer hover:border-[#BFDBFE]"
                  >
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover bg-white" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 truncate">{item.name}</h4>
                      <span className="text-xs font-bold text-[#1D4ED8] font-mono tabular-nums mt-1 block">
                        {item.price.toFixed(2)} CNY
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-full cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-rose-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {isOrdersOpen && (
        <div className="absolute inset-x-0 top-0 bottom-16 z-30 flex items-end sm:items-center justify-center p-3 bg-slate-900/35 backdrop-blur-sm">
          <div className="relative w-full max-w-sm max-h-[85%] bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <span className="font-bold text-sm text-slate-900">我的订单 ({orders.length})</span>
              <button onClick={() => setIsOrdersOpen(false)} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] pb-2 border-b border-slate-200/70">
                    <span className="font-mono text-slate-500 tabular-nums">{ord.id}</span>
                    <span className="text-[#1D4ED8] font-semibold">{ord.status}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src={ord.product.image} alt={ord.product.name} className="w-12 h-12 rounded-xl object-cover bg-white" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 truncate">{ord.product.name}</h4>
                      <span className="text-[11px] text-slate-500">{ord.skuName} × {ord.quantity}</span>
                      <div className="text-xs font-bold text-slate-900 mt-0.5 font-mono tabular-nums">
                        实付: {ord.total.toFixed(2)} CNY
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() => showToast('顺丰单号 SF1893478902 已发出')}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-700 hover:border-[#1D4ED8] cursor-pointer"
                    >
                      查看物流
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div className="absolute inset-x-0 top-0 bottom-16 z-30 flex items-end sm:items-center justify-center p-3 bg-slate-900/35 backdrop-blur-sm">
          <div className="relative w-full max-w-sm max-h-[92%] bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-8 h-8 rounded-full bg-[#F4F6F9] flex items-center justify-center text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-slate-900">商品详情</span>
              <button
                onClick={() => toggleFavorite(selectedProduct.id)}
                className="w-8 h-8 rounded-full bg-[#F4F6F9] flex items-center justify-center text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(selectedProduct.id) ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#F8FAFC] border border-slate-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div>
                <div className="text-xl font-bold text-[#1D4ED8] font-mono tabular-nums">
                  {(selectedProduct.skus[selectedSkuIdx]?.price || selectedProduct.price).toFixed(2)} CNY
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">{selectedProduct.name}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{selectedProduct.description}</p>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-800 mb-2">规格选择</span>
                <div className="space-y-1.5">
                  {selectedProduct.skus.map((sku, idx) => (
                    <button
                      key={sku.id}
                      onClick={() => setSelectedSkuIdx(idx)}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        selectedSkuIdx === idx
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{sku.name}</span>
                      <span className="font-mono tabular-nums">¥{sku.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-slate-800">购买数量</span>
                <div className="flex items-center gap-2 bg-[#F4F6F9] border border-[#E2E8F0] rounded-full p-1">
                  <button
                    onClick={() => setDetailQuantity((q) => Math.max(1, q - 1))}
                    className="w-6 h-6 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-2xs cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold font-mono tabular-nums text-slate-900">
                    {detailQuantity}
                  </span>
                  <button
                    onClick={() => setDetailQuantity((q) => q + 1)}
                    className="w-6 h-6 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-2xs cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-slate-100 bg-[#F8FAFC] flex items-center gap-2">
              <button
                onClick={() => {
                  handleAddToCart(selectedProduct, detailQuantity, selectedProduct.skus[selectedSkuIdx]);
                  setSelectedProduct(null);
                }}
                className="flex-1 py-3 bg-white border border-[#E2E8F0] hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-full cursor-pointer"
              >
                加入购物车
              </button>
              <button
                onClick={() => {
                  handleAddToCart(selectedProduct, detailQuantity, selectedProduct.skus[selectedSkuIdx]);
                  setSelectedProduct(null);
                  setIsCheckoutOpen(true);
                }}
                className="flex-1 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold rounded-full cursor-pointer"
              >
                立即购买
              </button>
            </div>
          </div>
        </div>
      )}

      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-sm bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <span className="font-bold text-sm text-slate-900">收银台结算</span>
              <button onClick={() => setIsCheckoutOpen(false)} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1]">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
                  <Truck className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>{INITIAL_ADDRESS.receiver} · {INITIAL_ADDRESS.phone}</span>
                </div>
                <p className="text-slate-500 leading-relaxed">
                  {INITIAL_ADDRESS.province} {INITIAL_ADDRESS.district} {INITIAL_ADDRESS.detail}
                </p>
              </div>
              <div className="space-y-1.5">
                {[
                  { id: 'wallet', label: '智臻源 USD 余额支付' },
                  { id: 'wechat', label: '微信支付' },
                  { id: 'alipay', label: '支付宝' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id as 'wallet' | 'wechat' | 'alipay')}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between cursor-pointer ${
                      paymentMethod === pm.id
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                        : 'border-[#E2E8F0] text-slate-700'
                    }`}
                  >
                    <span>{pm.label}</span>
                    {paymentMethod === pm.id && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  const first = cart.find((c) => c.selected) || cart[0];
                  if (first) {
                    setOrders((prev) => [
                      {
                        id: `SO-${Date.now().toString().slice(-8)}`,
                        product: first.product,
                        skuName: first.sku.name,
                        quantity: first.quantity,
                        total: cartTotal,
                        status: '待发货',
                      },
                      ...prev,
                    ]);
                  }
                  setCart((prev) => prev.filter((c) => !c.selected));
                  setIsCheckoutOpen(false);
                  setIsPaySuccessOpen(true);
                }}
                className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold rounded-full cursor-pointer"
              >
                确认支付 {cartTotal.toFixed(2)} CNY
              </button>
            </div>
          </div>
        </div>
      )}

      {isPaySuccessOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 border border-[#E2E8F0] shadow-2xl text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">支付成功</h3>
            <p className="text-xs text-slate-500 mb-4">您的订单已生成并同步至物流中心。</p>
            <button
              onClick={() => {
                setIsPaySuccessOpen(false);
                setIsOrdersOpen(true);
              }}
              className="w-full py-2.5 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              查看订单
            </button>
          </div>
        </div>
      )}

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">加入共创 · {selectedProject.title}</h3>
              <button onClick={() => setSelectedProject(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">预期权益回报</span>
                <span className="font-bold text-[#1D4ED8] tabular-nums">{selectedProject.yieldRate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">共创周期</span>
                <span className="font-semibold text-slate-800 tabular-nums">{selectedProject.cycleDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">参与额度</span>
                <span className="font-semibold text-slate-800 tabular-nums">{selectedProject.limitUsd} USD</span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">认购共创份额 (USD)</label>
              <input
                type="number"
                value={investAmount}
                onChange={(e) => setInvestAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-[#E2E8F0] text-xs font-mono font-bold text-slate-900 focus:border-[#1D4ED8] focus:outline-none tabular-nums"
              />
            </div>
            <button
              onClick={() => {
                const amt = Number(investAmount) || 0;
                if (amt <= 0 || amt > walletUsd) {
                  showToast('请输入有效的共创参与额度');
                  return;
                }
                setWalletUsd((w) => w - amt);
                setActiveInvestCount((c) => c + 1);
                setSelectedProject(null);
                showToast(`已成功加入「${selectedProject.title}」持股共创 $${amt} USD`);
              }}
              className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              确认加入共创
            </button>
          </div>
        </div>
      )}

      {walletActionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                {walletActionModal === 'deposit' ? '账户充值 (USD)' : '申请提现 (USD)'}
              </h3>
              <button onClick={() => setWalletActionModal(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="number"
              value={walletInputAmt}
              onChange={(e) => setWalletInputAmt(e.target.value)}
              className="w-full px-4 py-3 rounded-full border border-[#E2E8F0] text-sm font-mono font-bold text-slate-900 focus:border-[#1D4ED8] focus:outline-none tabular-nums"
            />
            <button
              onClick={() => {
                const amt = Number(walletInputAmt) || 0;
                if (amt <= 0) {
                  showToast('请输入有效金额');
                  return;
                }
                if (walletActionModal === 'deposit') {
                  setWalletUsd((w) => w + amt);
                  showToast(`充值成功：+$${amt.toFixed(2)} USD 已入账`);
                } else {
                  if (amt > withdrawableUsd) {
                    showToast('超出当前可提现余额');
                    return;
                  }
                  setWithdrawableUsd((w) => w - amt);
                  setWalletUsd((w) => Math.max(0, w - amt));
                  showToast(`提现申请已提交：-$${amt.toFixed(2)} USD`);
                }
                setWalletActionModal(null);
              }}
              className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              确认{walletActionModal === 'deposit' ? '充值' : '提现'}
            </button>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{infoModal.title}</h3>
              <button onClick={() => setInfoModal(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{infoModal.body}</p>
            <button
              onClick={() => setInfoModal(null)}
              className="w-full py-2.5 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

      {isCalcOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-[#1D4ED8]" />
                <h3 className="text-sm font-bold text-slate-900">共创收益计算器</h3>
              </div>
              <button onClick={() => setIsCalcOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">参与额度 (USD)</label>
                <input
                  type="number"
                  value={calcAmt}
                  onChange={(e) => setCalcAmt(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-full border border-[#E2E8F0] font-mono font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">预期回报率 (%)</label>
                  <input
                    type="number"
                    value={calcRate}
                    onChange={(e) => setCalcRate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-full border border-[#E2E8F0] font-mono font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">共创周期 (天)</label>
                  <input
                    type="number"
                    value={calcDays}
                    onChange={(e) => setCalcDays(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-full border border-[#E2E8F0] font-mono font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
            </div>
            {(() => {
              const p = Math.max(0, Number(calcAmt) || 0);
              const r = Math.max(0, Number(calcRate) || 0);
              const d = Math.max(1, Number(calcDays) || 1);
              const profit = (p * (r / 100) * d) / 30;
              return (
                <div className="p-3.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span>预估周期收益</span>
                    <span className="font-bold text-[#1D4ED8] font-mono tabular-nums">+${profit.toFixed(2)} USD</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-slate-900">
                    <span>到期本息合计</span>
                    <span className="font-mono tabular-nums">${(p + profit).toFixed(2)} USD</span>
                  </div>
                </div>
              );
            })()}
            <button
              onClick={() => setIsCalcOpen(false)}
              className="w-full py-2.5 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              完成测算
            </button>
          </div>
        </div>
      )}

      {newsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-2xl">
            <img src={newsModal.image} alt={newsModal.title} className="w-full h-36 object-cover" />
            <div className="p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{newsModal.title}</h3>
              <div className="text-[11px] text-slate-400 tabular-nums">{newsModal.date}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{newsModal.summary}</p>
              <button
                onClick={() => setNewsModal(null)}
                className="w-full py-2.5 mt-2 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
              >
                关闭阅读
              </button>
            </div>
          </div>
        </div>
      )}

      <DailyCheckInModal
        isOpen={isCheckInOpen}
        onClose={() => setIsCheckInOpen(false)}
        onRewardIngots={(amt, msg) => {
          setGoldIngots((g) => g + amt);
          showToast(msg);
        }}
        onRewardCash={(usd, msg) => {
          setWalletUsd((w) => w + usd);
          showToast(msg);
        }}
      />
    </div>
  );
};
