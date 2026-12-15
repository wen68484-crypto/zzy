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
  RefreshCw,
  FileText,
  LogOut,
  MapPin,
  Trash2,
  TrendingUp,
  Zap,
  UserPlus,
  ArrowRightLeft,
} from 'lucide-react';
import {
  Product,
  CartItem,
  CartCurrencyFilter,
  IngotLedgerEntry,
  MallOrderRecord,
  MallSubPage,
  ShippingAddress,
} from '../types/mall';
import {
  MALL_PRODUCTS,
  INITIAL_SHIPPING_ADDRESSES,
  INITIAL_INGOT_LEDGER,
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
import { HubSubPagesModal, HubSubPage } from './HubSubPagesModal';
import { FinanceSubPagesModal, FinanceSubPage, TransactionTab } from './FinanceSubPagesModal';
import { MallSubPagesModal } from './MallSubPagesModal';
import {
  IconSpeaker25D,
  IconCompanyProfile25D,
  IconOfficialGlobe25D,
  IconIndustryProspect25D,
  IconSecurityShield25D,
  IconCertificationMedal25D,
  IconAcademyBook25D,
  IconLuckyWheel25D,
  IconInviteFriends25D,
  IconFavorites25D,
  IconOrders25D,
  IconCart25D,
  IconCheckInCalendar25D,
  IconVipGem25D,
  IconTeamNetwork25D,
  IconInvestChart25D,
  IconEquityVault25D,
  IconLeaderCrown25D,
  IconInvestSystem25D,
  IconCalculator25D,
  IconMail25D,
  IconDeposit25D,
  IconWithdraw25D,
  IconTransfer25D,
  IconTreasurePot25D,
  IconAccountCard25D,
  IconTxHistory25D,
  IconEasyLoan25D,
  IconTaskGift25D,
  IconTicket25D,
  IconSecurityBadge25D,
  IconGoldIngot25D,
  NavHomeIcon25D,
  NavCartIcon25D,
  NavProfileIcon25D,
  ButtonBgMotif,
  ButtonMotifKind,
} from './TitaniumIcons';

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
  onOpen3DStudio: _onOpen3DStudio,
}) => {
  const [activeTab, setActiveTab] = useState<BottomTab>('home');

  // Shared Eco Assets & Overview Metrics (aligned with screenshots)
  const [goldIngots, setGoldIngots] = useState<number>(137.0);
  const [usedGoldIngots] = useState<number>(5);
  const [teamCount] = useState<number>(1);
  const [activeInvestCount, setActiveInvestCount] = useState<number>(0);
  const [equityShares] = useState<number>(0);
  const [vipLevel] = useState<string>('普通会员');

  // Sub-page navigation modals
  const [hubSubPage, setHubSubPage] = useState<HubSubPage>(null);
  const [financeSubPage, setFinanceSubPage] = useState<FinanceSubPage>(null);
  const [financeTxTab, setFinanceTxTab] = useState<TransactionTab>('股权明细');
  const [mallSubPage, setMallSubPage] = useState<MallSubPage>(null);

  // Tab 2 (购物车 - 分级商城选单 & 购物袋) state
  const [cartViewMode, setCartViewMode] = useState<'menu' | 'bag'>('menu');
  const [cartCurrencyFilter, setCartCurrencyFilter] = useState<CartCurrencyFilter>('金元宝');
  const [mallPrimaryGroup, setMallPrimaryGroup] = useState<MallPrimaryGroup>('全部');
  const [mallSubCategory, setMallSubCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  // Tab 3 (智臻源 - 投资中心与权益) state
  const [investSearch, setInvestSearch] = useState('');
  const [investPrimaryTab, setInvestPrimaryTab] = useState<'项目' | '拼团' | '能量豆'>('项目');
  const [investZone, setInvestZone] = useState<'全部' | '福利区' | 'VIP区' | '珍品区' | '精品区'>('全部');
  const [selectedProject, setSelectedProject] = useState<InvestmentProject | null>(null);
  const [investAmount, setInvestAmount] = useState('500');

  // Tab 4 (我的 - 数据总览 & 钱包 & 工具) state
  const [hideBalance, setHideBalance] = useState(false);
  const [walletUsd, setWalletUsd] = useState(49606.09);
  const [totalIncomeUsd] = useState(199.68);
  const [withdrawableUsd, setWithdrawableUsd] = useState(147.68);
  const [rateMode, setRateMode] = useState<'1:1' | '6.62'>('6.62');

  // Cart & Favorites & Orders & Addresses & Ledger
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
  const [orders, setOrders] = useState<MallOrderRecord[]>([
    {
      id: 'SO-20261213-8901',
      product: MALL_PRODUCTS[0],
      skuName: MALL_PRODUCTS[0].skus[0].name,
      quantity: 1,
      total: 1900.0,
      status: '待发货',
    },
  ]);
  const [ingotLedger, setIngotLedger] = useState<IngotLedgerEntry[]>(INITIAL_INGOT_LEDGER);
  const [shippingAddresses, setShippingAddresses] = useState<ShippingAddress[]>(INITIAL_SHIPPING_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    INITIAL_SHIPPING_ADDRESSES[0]?.id ?? null
  );
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [checkoutSource, setCheckoutSource] = useState<'cart' | 'direct'>('cart');

  // Sub-modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSkuIdx, setSelectedSkuIdx] = useState(0);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [isPaySuccessOpen, setIsPaySuccessOpen] = useState(false);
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

  const activeShippingAddress =
    shippingAddresses.find((a) => a.id === selectedAddressId) ||
    shippingAddresses.find((a) => a.isDefault) ||
    shippingAddresses[0] ||
    null;

  const filteredCart = useMemo(() => {
    return cart.filter((item) => {
      if (cartCurrencyFilter === '金元宝') {
        return typeof item.product.ingotPrice === 'number';
      }
      if (cartCurrencyFilter === '现金') {
        return typeof item.product.ingotPrice !== 'number';
      }
      return typeof item.product.ingotPrice === 'number' && item.product.mallGroup === '轻奢百货';
    });
  }, [cart, cartCurrencyFilter]);

  const cartTotal = filteredCart
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.sku.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const selectedCartCount = filteredCart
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
    setMallSubPage(null);
    setSelectedProduct(null);
    setIsCheckInOpen(false);
    setHubSubPage(null);
    setFinanceSubPage(null);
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
                  智臻源
                </h1>
                <p className="text-[11px] font-medium text-slate-600">官方严选消费 · 智臻源投资中心 · 安全透明结算</p>
              </div>
            </div>

            {/* 提示滚动 (Scrolling Announcement Ticker) */}
            <button
              onClick={() =>
                setInfoModal({
                  title: '平台最新提示公告',
                  body: '1. 底部「购物车」已升级为分级商城选单，支持金元宝 1:1 兑换余额与金卡 95 折；\n2. 「智臻源」整合了项目、拼团、能量豆、股权中心、VIP中心、我的团队、我的投资与成为团队长；\n3. 每日连续签到 7 天最高可领 50 USD 现金奖励！',
                })
              }
              className="group relative w-full flex items-center gap-2 px-3 py-1.5 bg-white/85 backdrop-blur-md border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] rounded-xl text-xs text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-10px_rgba(29,78,216,0.28)] active:scale-[0.99] transition-all cursor-pointer overflow-hidden"
            >
              <ButtonBgMotif kind="announcement" colorClass="text-[#1D4ED8]" placement="wide" />
              <span className="relative z-10 w-6 h-6 rounded-lg bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-white flex items-center justify-center shrink-0 shadow-2xs">
                <IconSpeaker25D className="w-3.5 h-3.5" />
              </span>
              <div className="relative z-10 flex-1 overflow-hidden whitespace-nowrap">
                <div className="inline-flex items-center gap-8 animate-marquee-ticker text-[11px] font-medium text-slate-700">
                  <span>提示：连续签到 7 天最高领 50 USD 现金奖励 · 商城金卡 95 折生效中 · 智臻源项目已开放</span>
                  <span>提示：连续签到 7 天最高领 50 USD 现金奖励 · 商城金卡 95 折生效中 · 智臻源项目已开放</span>
                </div>
              </div>
              <span className="relative z-10 w-5 h-5 rounded-full bg-[#F4F7FB] border border-[#DCE4F0] flex items-center justify-center shrink-0 group-hover:border-[#93C5FD]">
                <ChevronRight className="w-3 h-3 text-[#1D4ED8]" />
              </span>
            </button>

            {/* 左侧：官方资料与安全合规 + 右侧：日常活动（竖排） */}
            <div className="flex items-stretch gap-2">
              {/* 官方资料与安全合规 */}
              <div className="flex-1 min-w-0 bg-white/90 backdrop-blur-md rounded-2xl border border-white ring-1 ring-[#E2E8F2] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(37,99,235,0.2)] flex flex-col justify-between">
                <div className="flex items-center justify-between px-0.5 mb-1.5">
                  <span className="text-xs font-bold text-slate-900 truncate">官方资料与安全合规</span>
                  <span className="text-[10px] font-medium text-[#1D4ED8]/80 shrink-0 ml-1">资质公示</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5 text-center">
                  {[
                    {
                      label: '公司简介',
                      icon: IconCompanyProfile25D,
                      motif: 'company' as ButtonMotifKind,
                      motifColor: 'text-[#2563EB]',
                      span: 'col-span-2',
                      tileCls: 'from-white via-[#EFF6FF] to-[#DBEAFE] border-white ring-[#BFDBFE]/70',
                      cardHover: 'hover:ring-[#93C5FD] hover:bg-white',
                      body: '深圳钇隆人工智能有限公司旗下「智臻源」聚焦 AI 算力服务、AI 技术服务与智能产品落地，构建实体严选消费与数字生态协同网络。',
                    },
                    {
                      label: '公司官网',
                      icon: IconOfficialGlobe25D,
                      motif: 'globe' as ButtonMotifKind,
                      motifColor: 'text-sky-600',
                      span: 'col-span-2',
                      tileCls: 'from-white via-sky-50 to-cyan-100/90 border-white ring-sky-200/70',
                      cardHover: 'hover:ring-sky-300 hover:bg-white',
                      body: '官方门户地址：www.yilongai.org — 提供平台白皮书、生态合作伙伴查询及最新资讯发布。',
                    },
                    {
                      label: '行业前景',
                      icon: IconIndustryProspect25D,
                      motif: 'chart' as ButtonMotifKind,
                      motifColor: 'text-indigo-600',
                      span: 'col-span-2',
                      tileCls: 'from-white via-indigo-50 to-violet-100/85 border-white ring-indigo-200/70',
                      cardHover: 'hover:ring-indigo-300 hover:bg-white',
                      body: 'AI 驱动的智慧供应链与透明数字结算正成为新消费基础设施，具备高确定性的长期产业增长空间。',
                    },
                    {
                      label: '安全保障',
                      icon: IconSecurityShield25D,
                      motif: 'shield' as ButtonMotifKind,
                      motifColor: 'text-emerald-600',
                      span: 'col-span-3',
                      tileCls: 'from-white via-emerald-50 to-teal-100/85 border-white ring-emerald-200/70',
                      cardHover: 'hover:ring-emerald-300 hover:bg-white',
                      body: '采用多层硬件级冷热隔离、银行级 TLS 传输加密与实时风控审计，保障每一笔资产流转可追溯。',
                    },
                    {
                      label: '公司资质',
                      icon: IconCertificationMedal25D,
                      motif: 'medal' as ButtonMotifKind,
                      motifColor: 'text-amber-600',
                      span: 'col-span-3',
                      tileCls: 'from-white via-amber-50 to-orange-100/80 border-white ring-amber-200/70',
                      cardHover: 'hover:ring-amber-300 hover:bg-white',
                      body: '已通过 ISO27001 信息安全管理体系认证及合规企业信用公示，合作供应链均持完整品牌授权。',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        onClick={() => setInfoModal({ title: item.label, body: item.body })}
                        className={`${item.span} relative overflow-hidden flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl bg-gradient-to-b from-[#FAFBFD] to-[#F1F5FA] border border-white ring-1 ring-[#E2E8F0]/80 ${item.cardHover} shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_10px_-6px_rgba(15,23,42,0.12)] active:scale-[0.96] transition-all cursor-pointer`}
                      >
                        <ButtonBgMotif kind={item.motif} colorClass={item.motifColor} placement="center" />
                        <div className={`relative z-10 w-7 h-7 rounded-lg bg-gradient-to-br ${item.tileCls} border ring-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(37,99,235,0.2)] flex items-center justify-center`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="relative z-10 text-[10px] font-semibold text-slate-700 whitespace-nowrap">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 日常活动（竖排位于右侧：严格对齐 IMG_1268 三项：知识学堂 / 幸运转盘 / 邀请好友） */}
              <div className="w-[108px] shrink-0 bg-white/90 backdrop-blur-md rounded-2xl border border-white ring-1 ring-[#E2E8F2] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(37,99,235,0.2)] flex flex-col justify-between">
                <div className="flex items-center justify-between px-0.5 mb-1">
                  <span className="text-xs font-bold text-slate-900">日常活动</span>
                </div>
                <div className="flex flex-col gap-1.5 flex-1 justify-between">
                  <button
                    onClick={() => setFinanceSubPage('academy')}
                    className="relative overflow-hidden w-full flex items-center gap-1.5 px-1.5 py-1.5 rounded-xl bg-gradient-to-r from-white via-[#F4F8FF] to-[#E8F1FF] hover:to-[#DBEAFE] border border-white ring-1 ring-[#C7D9FC] active:scale-[0.96] transition-all cursor-pointer text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(29,78,216,0.22)]"
                  >
                    <ButtonBgMotif kind="academy" colorClass="text-[#1D4ED8]" placement="right" />
                    <div className="relative z-10 w-5 h-5 rounded-md bg-white border border-[#BFDBFE]/70 flex items-center justify-center shrink-0 shadow-2xs">
                      <IconAcademyBook25D className="w-3.5 h-3.5" />
                    </div>
                    <span className="relative z-10 text-[11px] font-semibold text-slate-800 whitespace-nowrap">知识学堂</span>
                  </button>

                  <button
                    onClick={() => setFinanceSubPage('lottery')}
                    className="relative overflow-hidden w-full flex items-center gap-1.5 px-1.5 py-1.5 rounded-xl bg-gradient-to-r from-white via-amber-50/90 to-orange-50/90 hover:to-amber-100/80 border border-white ring-1 ring-amber-200/90 active:scale-[0.96] transition-all cursor-pointer text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(245,158,11,0.22)]"
                  >
                    <ButtonBgMotif kind="lottery" colorClass="text-amber-600" placement="right" />
                    <div className="relative z-10 w-5 h-5 rounded-md bg-white border border-amber-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <IconLuckyWheel25D className="w-3.5 h-3.5" />
                    </div>
                    <span className="relative z-10 text-[11px] font-semibold text-slate-800 whitespace-nowrap">幸运转盘</span>
                  </button>

                  <button
                    onClick={() => setFinanceSubPage('invite')}
                    className="relative overflow-hidden w-full flex items-center gap-1.5 px-1.5 py-1.5 rounded-xl bg-gradient-to-r from-white via-emerald-50/90 to-teal-50/90 hover:to-emerald-100/75 border border-white ring-1 ring-emerald-200/85 active:scale-[0.96] transition-all cursor-pointer text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(16,185,129,0.2)]"
                  >
                    <ButtonBgMotif kind="invite" colorClass="text-emerald-600" placement="right" />
                    <div className="relative z-10 w-5 h-5 rounded-md bg-white border border-emerald-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <IconInviteFriends25D className="w-3.5 h-3.5" />
                    </div>
                    <span className="relative z-10 text-[11px] font-semibold text-slate-800 whitespace-nowrap">邀请好友</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 严选好物 -> 打开首页即直接可见，直达分级商城 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">严选好物</h2>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setMallSubPage('allCategories')}
                    className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-slate-700 hover:text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] active:scale-[0.97] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="ticket" colorClass="text-slate-600" placement="right" />
                    <span className="relative z-10">全部分类</span>
                  </button>
                  <button
                    onClick={() => switchTabClean('cart', 'menu')}
                    className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] active:scale-[0.97] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="mall" colorClass="text-[#1D4ED8]" placement="right" />
                    <span className="relative z-10">进入分级商城</span>
                    <ChevronRight className="relative z-10 w-3 h-3" />
                  </button>
                </div>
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
                    className="bg-white/95 rounded-2xl p-2 border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(37,99,235,0.18)] flex flex-col justify-between cursor-pointer transition-all"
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
                        {p.price.toFixed(0)} 金元宝
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(p);
                        }}
                        className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white border border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_4px_10px_-3px_rgba(29,78,216,0.5)] flex items-center justify-center active:scale-90 transition-all cursor-pointer"
                        title="加购"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 产品严选 (IMG_1268 / IMG_1269) -> 直达 Tab 智臻源 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">产品严选</h2>
                <button
                  onClick={() => switchTabClean('hub')}
                  className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="chart" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">查看全部</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
                </button>
              </div>
              {(() => {
                const featured = INVESTMENT_PROJECTS[1];
                return (
                  <div className="bg-white rounded-2xl border border-[#E5EAF1] p-3.5 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-[#1D4ED8] leading-none">
                          {featured.status}
                        </span>
                        <span className="text-[11px] font-extrabold text-slate-800 tabular-nums mt-1">
                          {featured.progress}%
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs font-bold text-slate-900 truncate">{featured.title}</h3>
                        <p className="text-[10.5px] text-slate-500 truncate mt-0.5">
                          交易模式：{featured.mode}
                        </p>
                        <p className="text-[10.5px] text-slate-500 truncate">
                          项目状态：{featured.status}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 tabular-nums">{featured.yieldRate}</div>
                        <div className="text-[10px] text-slate-400">项目收益</div>
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 tabular-nums">{featured.cycleDays}</div>
                        <div className="text-[10px] text-slate-400">投资周期</div>
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 tabular-nums">{featured.limitUsd}</div>
                        <div className="text-[10px] text-slate-400">限投金额(USD)</div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedProject(featured);
                        setInvestAmount('100');
                      }}
                      className="relative overflow-hidden w-full py-2.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <ButtonBgMotif kind="chart" tone="dark" placement="wide" />
                      <TrendingUp className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10">立即投资</span>
                    </button>
                  </div>
                );
              })()}
            </div>

            {/* 合作企业 3x3 Grid (IMG_1269) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">合作企业</h2>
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
                  className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-slate-600 hover:text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="mail" colorClass="text-slate-600" placement="right" />
                  <span className="relative z-10">查看全部</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2.5">
                {NEWS_LIST.map((news) => (
                  <button
                    key={news.id}
                    onClick={() => setNewsModal(news)}
                    className="relative overflow-hidden w-full text-left bg-white/95 backdrop-blur-sm border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] rounded-2xl p-2.5 flex items-center gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_18px_-14px_rgba(37,99,235,0.2)] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="mail" colorClass="text-[#1D4ED8]" placement="wide" />
                    <img
                      src={news.image}
                      alt={news.title}
                      className="relative z-10 w-24 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                    />
                    <div className="relative z-10 flex-1 min-w-0">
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
                  onClick={() => setMallSubPage('allCategories')}
                  className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-white/85 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-[#1D4ED8] shadow-2xs active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="mall" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">全部分类</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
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
                  onClick={() => setMallSubPage('ingotExchange')}
                  className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-500 to-orange-500 text-white text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_16px_-6px_rgba(245,158,11,0.5)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="treasure" tone="dark" placement="wide" />
                  <ArrowRightLeft className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">金元宝可兑换现金 · 去兑换</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
                </button>
              </div>
            </div>

            {/* 3-Column Utility Row: 我的收藏 + 我的订单 + 购物车 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setMallSubPage('favorites')}
                className="relative overflow-hidden bg-gradient-to-b from-white to-[#FAFBFD] border border-white ring-1 ring-[#E2E8F2] hover:ring-rose-300 rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(225,29,72,0.16)] active:scale-[0.96] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="heart" colorClass="text-rose-500" placement="center" />
                <div className="relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br from-white via-rose-50 to-rose-100/80 border border-white ring-1 ring-rose-200/70 flex items-center justify-center shadow-2xs">
                  <IconFavorites25D className="w-4.5 h-4.5" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">我的收藏</span>
              </button>

              <button
                onClick={() => setMallSubPage('orders')}
                className="relative overflow-hidden bg-gradient-to-b from-white to-[#FAFBFD] border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(29,78,216,0.18)] active:scale-[0.96] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="mall" colorClass="text-[#1D4ED8]" placement="center" />
                <div className="relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/80 flex items-center justify-center shadow-2xs">
                  <IconOrders25D className="w-4.5 h-4.5" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">我的订单</span>
              </button>

              <button
                onClick={() => setCartViewMode(cartViewMode === 'bag' ? 'menu' : 'bag')}
                className={`relative overflow-hidden border border-white ring-1 rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(29,78,216,0.2)] active:scale-[0.96] transition-all cursor-pointer ${
                  cartViewMode === 'bag'
                    ? 'bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/75 ring-[#3B82F6]'
                    : 'bg-gradient-to-b from-white to-[#FAFBFD] ring-[#E2E8F2] hover:ring-[#93C5FD]'
                }`}
              >
                <ButtonBgMotif kind="cart" colorClass="text-[#1D4ED8]" placement="center" />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-2 z-20 min-w-[16px] h-4 px-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white text-[9px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                    {cartCount}
                  </span>
                )}
                <div className="relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/80 flex items-center justify-center shadow-2xs">
                  <IconCart25D className="w-4.5 h-4.5" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">购物车</span>
              </button>
            </div>

            {/* Dedicated 2.5D Iridescent Membership Card: 智臻源商城会员 */}
            <div
              onClick={() => setFinanceSubPage('memberCard')}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#DCE7FF] via-[#F2F6FF] to-[#D4E0FF] border border-white ring-1 ring-[#BFDBFE]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.28)] flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer group"
            >
              {/* Soft specular diagonal sweep */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-white/60 to-transparent opacity-75" />

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                    智臻源商城会员
                  </h2>
                  <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full border border-white ring-1 ring-[#1D4ED8]/30 bg-white/85 backdrop-blur-sm text-[11px] font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] group-hover:bg-white transition-colors">
                    <span>查看详情</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                  <span>金卡</span>
                  <span className="text-slate-400">|</span>
                  <span>会员权益已开通</span>
                </div>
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
            <div className="grid grid-cols-2 p-1 bg-white/85 backdrop-blur-md border border-white ring-1 ring-[#E2E8F2] rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              <button
                onClick={() => setCartViewMode('menu')}
                className={`relative overflow-hidden py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer active:scale-[0.98] ${
                  cartViewMode === 'menu'
                    ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ButtonBgMotif
                  kind="mall"
                  tone={cartViewMode === 'menu' ? 'dark' : 'light'}
                  colorClass="text-[#1D4ED8]"
                  placement="wide"
                />
                <span className="relative z-10">分级商城选单</span>
              </button>
              <button
                onClick={() => setCartViewMode('bag')}
                className={`relative overflow-hidden py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer tabular-nums active:scale-[0.98] ${
                  cartViewMode === 'bag'
                    ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ButtonBgMotif
                  kind="cart"
                  tone={cartViewMode === 'bag' ? 'dark' : 'light'}
                  colorClass="text-[#1D4ED8]"
                  placement="wide"
                />
                <span className="relative z-10">购物车 ({cartCount})</span>
              </button>
            </div>

            {cartViewMode === 'menu' ? (
              <>
                {/* Search Box */}
                <div className="flex items-center px-3.5 py-2 bg-white/95 rounded-full border border-white ring-1 ring-[#DCE4F0] focus-within:ring-[#2563EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-all">
                  <Search className="w-3.5 h-3.5 text-[#1D4ED8]/70 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索商品"
                    className="w-full text-xs text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="w-5 h-5 rounded-full bg-[#F1F5F9] hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center active:scale-90 transition-all cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Level-1 Primary Category Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {MALL_GROUPS.map((group) => {
                    const groupMotif: ButtonMotifKind =
                      group.id === '元宝兑换'
                        ? 'treasure'
                        : group.id === '智能科技'
                        ? 'equity'
                        : group.id === '轻奢百货'
                        ? 'vip'
                        : 'mall';
                    return (
                      <button
                        key={group.id}
                        onClick={() => handlePrimaryGroupChange(group.id)}
                        className={`relative overflow-hidden px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap active:scale-[0.96] transition-all cursor-pointer ${
                          mallPrimaryGroup === group.id
                            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                            : 'bg-white/90 text-slate-600 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
                        }`}
                      >
                        <ButtonBgMotif
                          kind={groupMotif}
                          tone={mallPrimaryGroup === group.id ? 'dark' : 'light'}
                          colorClass="text-[#1D4ED8]"
                          placement="right"
                        />
                        <span className="relative z-10">{group.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Split Master-Detail Level-2 Sub-Category Sidebar + Product Feed */}
                <div className="flex gap-2.5 items-start">
                  <div className="w-[86px] shrink-0 bg-white/90 backdrop-blur-md rounded-2xl border border-white ring-1 ring-[#E2E8F2] p-1.5 space-y-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                    <div className="px-2 py-1 text-[10px] font-bold text-slate-400">二级类目</div>
                    {currentSubCategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => setMallSubCategory(sub)}
                        className={`relative overflow-hidden w-full text-left px-2 py-2 rounded-xl text-[11px] font-semibold leading-tight active:scale-[0.97] transition-all cursor-pointer ${
                          mallSubCategory === sub
                            ? 'bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE]/80 text-[#1D4ED8] border border-white ring-1 ring-[#BFDBFE] shadow-2xs'
                            : 'text-slate-600 hover:bg-[#F4F7FB]'
                        }`}
                      >
                        {mallSubCategory === sub && (
                          <ButtonBgMotif
                            kind={sub === '元宝好礼' ? 'treasure' : 'ticket'}
                            colorClass="text-[#1D4ED8]"
                            placement="right"
                          />
                        )}
                        <span className="relative z-10">{sub}</span>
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
                            className="bg-white/95 rounded-2xl p-2.5 border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-14px_rgba(37,99,235,0.2)] flex gap-2.5 cursor-pointer transition-all"
                          >
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-100 shrink-0">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(p.id);
                                }}
                                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm border border-white ring-1 ring-slate-200/70 shadow-xs flex items-center justify-center text-slate-400 hover:text-rose-500 active:scale-90 transition-all cursor-pointer"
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
                                    {p.price.toFixed(0)} <span className="text-[10px] font-semibold">金元宝</span>
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToCart(p);
                                  }}
                                  className="relative overflow-hidden px-2.5 py-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] border border-white/40 text-white text-[10px] font-bold flex items-center gap-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_10px_-3px_rgba(29,78,216,0.45)] active:scale-95 transition-all cursor-pointer"
                                >
                                  <ButtonBgMotif kind="cart" tone="dark" placement="right" />
                                  <Plus className="relative z-10 w-3 h-3" />
                                  <span className="relative z-10">加购</span>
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
              /* Cart Bag & Checkout View (IMG_1392) */
              <div className="space-y-3">
                {/* 3 Currency Filter Pills: 金元宝 | 现金 | 金元宝/现金 */}
                <div className="grid grid-cols-3 p-1 bg-white/90 rounded-full border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  {(['金元宝', '现金', '金元宝/现金'] as const).map((tab) => {
                    const active = cartCurrencyFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setCartCurrencyFilter(tab)}
                        className={`relative overflow-hidden py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <ButtonBgMotif
                          kind={tab === '现金' ? 'deposit' : 'treasure'}
                          tone={active ? 'dark' : 'light'}
                          colorClass="text-[#1D4ED8]"
                          placement="right"
                        />
                        <span className="relative z-10">{tab}</span>
                      </button>
                    );
                  })}
                </div>

                {filteredCart.length === 0 ? (
                  <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] py-14 px-4 text-center space-y-3 shadow-2xs">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE] flex items-center justify-center shadow-xs">
                      <IconCart25D className="w-8 h-8" />
                    </div>
                    <div className="text-xs font-medium text-slate-400">暂无商品</div>
                    <button
                      onClick={() => setCartViewMode('menu')}
                      className="relative overflow-hidden px-6 py-2 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.97] transition-all cursor-pointer"
                    >
                      <ButtonBgMotif kind="mall" tone="dark" placement="wide" />
                      <span className="relative z-10">去逛逛</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setMallSubPage('addressList')}
                      className="w-full text-left bg-white/95 rounded-2xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-3 flex items-center justify-between gap-2 text-xs shadow-2xs transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                        <span className="text-slate-600 truncate">
                          配送至：
                          {activeShippingAddress
                            ? `${activeShippingAddress.receiver ? activeShippingAddress.receiver + ' · ' : ''}${activeShippingAddress.detail}`
                            : '点击添加收货地址'}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#1D4ED8] font-medium shrink-0 inline-flex items-center gap-0.5">
                        <span>管理</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </button>

                    <div className="space-y-2.5">
                      {filteredCart.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-white/95 border border-white ring-1 ring-[#E2E8F2] flex items-center gap-2.5 shadow-2xs"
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
                                className="w-6 h-6 rounded-full bg-[#F8FAFC] hover:bg-rose-50 text-slate-400 hover:text-rose-500 border border-[#E2E8F0] flex items-center justify-center active:scale-90 transition-all cursor-pointer"
                                title="移除"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-[10px] text-slate-500 block mt-0.5">{item.sku.name}</span>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                                {(item.sku.price * item.quantity).toFixed(0)} 金元宝
                              </span>
                              <div className="flex items-center gap-1.5 bg-[#F1F5FA] rounded-full p-0.5 border border-white ring-1 ring-[#DCE4F0] shadow-2xs">
                                <button
                                  onClick={() => {
                                    if (item.quantity > 1) {
                                      setCart((prev) =>
                                        prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity - 1 } : c))
                                      );
                                    }
                                  }}
                                  className="w-5 h-5 rounded-full bg-white border border-white ring-1 ring-slate-200/80 shadow-2xs flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] active:scale-90 transition-all cursor-pointer"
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
                                  className="w-5 h-5 rounded-full bg-white border border-white ring-1 ring-slate-200/80 shadow-2xs flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] active:scale-90 transition-all cursor-pointer"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#DCE4F0] p-4 flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-12px_rgba(37,99,235,0.2)]">
                      <div>
                        <span className="text-[10px] text-slate-500">已选 {selectedCartCount} 件合计</span>
                        <div className="text-lg font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                          {cartTotal.toFixed(0)} 金元宝
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          const selected = filteredCart.filter((c) => c.selected);
                          if (selected.length === 0) return;
                          setCheckoutItems(selected);
                          setCheckoutSource('cart');
                          setMallSubPage('confirmOrder');
                        }}
                        disabled={cartTotal === 0}
                        className="relative overflow-hidden px-6 py-2.5 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] disabled:opacity-40 text-white font-bold text-xs rounded-full inline-flex items-center gap-1.5 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all"
                      >
                        <ButtonBgMotif kind="shield" tone="dark" placement="wide" />
                        <ShieldCheck className="relative z-10 w-3.5 h-3.5" />
                        <span className="relative z-10">立即结算</span>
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
                <span className="text-xs font-medium text-slate-600">投资中心</span>
              </div>
              <button
                onClick={() => setIsCheckInOpen(true)}
                className="relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-white via-[#F8FBFF] to-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,78,216,0.22)] text-xs font-bold text-[#1D4ED8] active:scale-[0.97] transition-all cursor-pointer"
                title="每日签到"
              >
                <ButtonBgMotif kind="checkin" colorClass="text-[#1D4ED8]" placement="right" />
                <IconCheckInCalendar25D className="relative z-10 w-4 h-4" />
                <span className="relative z-10">签到</span>
              </button>
            </div>

            {/* Open 2.5D Overlapping Stage */}
            <div className="relative h-32 flex flex-col justify-end pb-4 px-2 overflow-visible">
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
                className="pointer-events-none absolute right-0 top-0 w-32 h-32 object-contain opacity-32"
              />

              <div className="relative z-10 space-y-0.5">
                <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent">
                  智臻源 · 投资中心
                </h1>
                <p className="text-[11px] text-slate-600 font-medium">
                  项目 · 拼团 · 能量豆 · VIP中心 · 我的团队 · 我的投资 · 股权中心 · 成为团队长
                </p>
              </div>
            </div>

            {/* VIP中心板块 */}
            <div
              onClick={() => setHubSubPage('vip')}
              className="relative overflow-hidden bg-white/95 backdrop-blur-md rounded-3xl border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(37,99,235,0.2)] space-y-2.5 active:scale-[0.99] transition-all cursor-pointer"
            >
              <img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 object-contain opacity-12"
              />
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE] flex items-center justify-center shadow-2xs">
                    <IconVipGem25D className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      您的当前等级：{vipLevel}
                    </div>
                    <div className="text-[10px] text-slate-400 tabular-nums">
                      在投金额 0.00 USD · 距离升级还需交易 4000.00 USD
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-0.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE]/80 border border-white ring-1 ring-[#BFDBFE] text-[11px] font-bold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  <span>VIP中心</span>
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <div className="relative z-10 h-1.5 bg-[#E8EDF5] rounded-full overflow-hidden">
                <div className="w-0 h-full bg-[#1D4ED8] rounded-full" />
              </div>
            </div>

            {/* 我的团队 | 我的投资 | 股权中心 | 成为团队长版块 */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setHubSubPage('team')}
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(37,99,235,0.18)] active:scale-[0.97] transition-all text-left cursor-pointer"
              >
                <ButtonBgMotif kind="team" colorClass="text-[#1D4ED8]" placement="wide" />
                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <IconTeamNetwork25D className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">我的团队</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">团队总注册人数 {teamCount}</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setHubSubPage('myInvest')}
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(37,99,235,0.18)] active:scale-[0.97] transition-all text-left cursor-pointer"
              >
                <ButtonBgMotif kind="chart" colorClass="text-sky-600" placement="wide" />
                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-white via-sky-50 to-sky-100 border border-white ring-1 ring-sky-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <IconInvestChart25D className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">我的投资</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">已收利息 0.00 USD</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setHubSubPage('equity')}
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-white via-[#F6F9FE] to-[#ECF2FD] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(37,99,235,0.18)] active:scale-[0.97] transition-all text-left cursor-pointer"
              >
                <ButtonBgMotif kind="equity" colorClass="text-indigo-600" placement="wide" />
                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-white via-indigo-50 to-indigo-100 border border-white ring-1 ring-indigo-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <IconEquityVault25D className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">股权中心</div>
                    <div className="text-[10px] text-slate-500 tabular-nums">今日股权价格 3 USD</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setHubSubPage('leader')}
                className="relative overflow-hidden rounded-2xl p-3.5 bg-gradient-to-br from-[#EFF6FF] via-[#F5F3FF] to-[#FFFFFF] border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(79,70,229,0.25)] active:scale-[0.97] transition-all text-left cursor-pointer"
              >
                <ButtonBgMotif kind="leader" colorClass="text-amber-600" placement="wide" />
                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-50 via-amber-100 to-orange-100 border border-white ring-1 ring-amber-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <IconLeaderCrown25D className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">成为团队长</div>
                    <div className="text-[10px] text-[#1D4ED8] font-semibold">升级评估</div>
                  </div>
                </div>
              </button>
            </div>

            {/* 投资中心 (Search + Tools + 项目/拼团/能量豆 + Zone Pills + Plan Cards) */}
            <div className="pt-1 space-y-3">
              {/* Search Bar */}
              <div className="flex items-center pl-4 pr-1.5 py-1.5 bg-white/95 rounded-full border border-white ring-1 ring-[#DCE4F0] focus-within:ring-[#2563EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-all">
                <input
                  type="text"
                  value={investSearch}
                  onChange={(e) => setInvestSearch(e.target.value)}
                  placeholder="搜索投资"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  className="w-7 h-7 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-center shrink-0 active:scale-90 transition-all cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 2-Col Quick Tools: 投资制度 + 收益计算器 */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() =>
                    setInfoModal({
                      title: '投资制度',
                      body: '1. 按天付收益，到期返本；\n2. 累积投资到对应的金额就会升级到对应的VIP等级；\n3. 升级VIP可增加投资收益并加快提现到账速度。',
                    })
                  }
                  className="relative overflow-hidden bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-10px_rgba(37,99,235,0.2)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="system" colorClass="text-indigo-600" placement="wide" />
                  <span className="relative z-10 flex items-center gap-2">
                    <IconInvestSystem25D className="w-4.5 h-4.5" />
                    <span>投资制度</span>
                  </span>
                  <ChevronRight className="relative z-10 w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => setIsCalcOpen(true)}
                  className="relative overflow-hidden bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-10px_rgba(37,99,235,0.2)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="calculator" colorClass="text-sky-600" placement="wide" />
                  <span className="relative z-10 flex items-center gap-2">
                    <IconCalculator25D className="w-4.5 h-4.5" />
                    <span>计算器</span>
                  </span>
                  <ChevronRight className="relative z-10 w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>

              {/* 3 Primary Sub-Tabs: 项目 | 拼团 | 能量豆 */}
              <div className="grid grid-cols-3 p-1 bg-white/85 backdrop-blur-md border border-white ring-1 ring-[#E2E8F2] rounded-2xl text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                {(['项目', '拼团', '能量豆'] as const).map((tab) => {
                  const tabMotif: ButtonMotifKind =
                    tab === '项目' ? 'chart' : tab === '拼团' ? 'team' : 'equity';
                  return (
                    <button
                      key={tab}
                      onClick={() => setInvestPrimaryTab(tab)}
                      className={`relative overflow-hidden py-2 text-xs font-semibold rounded-xl active:scale-[0.97] transition-all cursor-pointer ${
                        investPrimaryTab === tab
                          ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ButtonBgMotif
                        kind={tabMotif}
                        tone={investPrimaryTab === tab ? 'dark' : 'light'}
                        colorClass="text-[#1D4ED8]"
                        placement="right"
                      />
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              {/* Zone Filter Pills */}
              {investPrimaryTab === '项目' && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {(['全部', '福利区', 'VIP区', '珍品区', '精品区'] as const).map((zone) => {
                    const zoneMotif: ButtonMotifKind =
                      zone === 'VIP区'
                        ? 'vip'
                        : zone === '福利区'
                        ? 'ticket'
                        : zone === '珍品区'
                        ? 'medal'
                        : 'chart';
                    return (
                      <button
                        key={zone}
                        onClick={() => setInvestZone(zone)}
                        className={`relative overflow-hidden px-3 py-1 text-xs font-semibold rounded-full active:scale-[0.96] transition-all whitespace-nowrap cursor-pointer ${
                          investZone === zone
                            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                            : 'bg-white/90 text-slate-600 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD]'
                        }`}
                      >
                        <ButtonBgMotif
                          kind={zoneMotif}
                          tone={investZone === zone ? 'dark' : 'light'}
                          colorClass="text-[#1D4ED8]"
                          placement="right"
                        />
                        <span className="relative z-10">{zone}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Project Cards matching IMG_1302 & IMG_1303 */}
              <div className="space-y-3">
                {filteredProjects.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E5EAF1] py-12 text-center text-xs text-slate-400">
                    暂无数据
                  </div>
                ) : (
                  filteredProjects.map((proj) => {
                    if (proj.tabType === '能量豆') {
                      return (
                        <div
                          key={proj.id}
                          className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFD] to-[#EEF4FC] rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3"
                        >
                          <div className="flex items-center gap-3.5">
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="w-24 h-16 rounded-xl object-cover bg-slate-100 shrink-0"
                            />
                            <h3 className="text-sm font-bold text-slate-900">{proj.title}</h3>
                          </div>

                          <div className="grid grid-cols-3 gap-2 pt-2 text-center border-t border-slate-100">
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">
                                {proj.equityPriceUsd}
                              </div>
                              <div className="text-[11px] text-slate-400">认购价格</div>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">
                                {proj.unitShares}
                              </div>
                              <div className="text-[11px] text-slate-400">单份数量</div>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">
                                {proj.totalShares}
                              </div>
                              <div className="text-[11px] text-slate-400">总出售量(股)</div>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setSelectedProject(proj);
                              setInvestAmount(proj.equityPriceUsd?.replace(' USD', '') || '200');
                            }}
                            className="relative overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#1D4ED8] text-white text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.42)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                          >
                            <ButtonBgMotif kind="equity" tone="dark" placement="wide" />
                            <Zap className="relative z-10 w-3.5 h-3.5" />
                            <span className="relative z-10">立即购买</span>
                          </button>
                        </div>
                      );
                    }

                    if (proj.tabType === '拼团') {
                      return (
                        <div
                          key={proj.id}
                          className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFD] to-[#EEF4FC] rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3"
                        >
                          <div className="flex items-center gap-3.5">
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="w-24 h-16 rounded-xl object-cover bg-slate-100 shrink-0"
                            />
                            <div className="flex-1 min-w-0 space-y-1">
                              <h3 className="text-sm font-bold text-slate-900 truncate">{proj.title}</h3>
                              <p className="text-[11px] text-slate-500">分红模式：{proj.mode}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-1.5 bg-[#E8EDF5] rounded-full overflow-hidden">
                              <div className="h-full bg-[#1D4ED8] rounded-full" style={{ width: `${proj.progress}%` }} />
                            </div>
                            <span className="text-xs font-bold text-[#1D4ED8] font-mono tabular-nums">
                              {proj.progress}%
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2 pt-1 text-center border-t border-slate-100">
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.yieldRate}</div>
                              <div className="text-[11px] text-slate-400">项目收益</div>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.cycleDays}</div>
                              <div className="text-[11px] text-slate-400">投资周期</div>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.limitUsd}</div>
                              <div className="text-[11px] text-slate-400">限投金额(USD)</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              onClick={() => {
                                setSelectedProject(proj);
                                setInvestAmount('100');
                              }}
                              className="relative overflow-hidden py-2 rounded-full bg-white/95 border border-[#BFDBFE] hover:border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_10px_-4px_rgba(37,99,235,0.16)] active:scale-[0.98] transition-all cursor-pointer"
                            >
                              <ButtonBgMotif kind="team" colorClass="text-[#1D4ED8]" placement="wide" />
                              <Users className="relative z-10 w-3.5 h-3.5" />
                              <span className="relative z-10">参与拼团</span>
                            </button>
                            <button
                              onClick={() => {
                                setSelectedProject(proj);
                                setInvestAmount('100');
                              }}
                              className="relative overflow-hidden py-2 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_16px_-6px_rgba(79,70,229,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                            >
                              <ButtonBgMotif kind="invite" tone="dark" placement="wide" />
                              <UserPlus className="relative z-10 w-3.5 h-3.5" />
                              <span className="relative z-10">发起拼团</span>
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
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
                            <p className="text-[11px] text-slate-500">分红模式：{proj.mode}</p>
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
                            <div className="text-[11px] text-slate-400">项目收益</div>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.cycleDays}</div>
                            <div className="text-[11px] text-slate-400">投资周期</div>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 tabular-nums">{proj.limitUsd}</div>
                            <div className="text-[11px] text-slate-400">限投金额(USD)</div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedProject(proj);
                            setInvestAmount('500');
                          }}
                          className="relative z-10 overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                        >
                          <ButtonBgMotif kind="chart" tone="dark" placement="wide" />
                          <TrendingUp className="relative z-10 w-3.5 h-3.5" />
                          <span className="relative z-10">立即投资</span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 4: 我的 (数据总览显示 + 钱包资产 + 常用功能 + 安全中心 + 退出登录) */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'profile' && (
          <div className="px-4 pt-2 pb-4 space-y-3">
            {/* Top User Header */}
            <div className="flex items-center justify-between px-0.5 pt-1 pb-1">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE3EE] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.2)] flex items-center justify-center shrink-0">
                  <BrandLogo size="md" showText={false} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-900 leading-tight">{user.name}</span>
                    <button
                      onClick={() => setHideBalance(!hideBalance)}
                      className="w-6 h-6 rounded-full bg-white/85 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 hover:text-[#1D4ED8] active:scale-90 transition-all cursor-pointer"
                      title={hideBalance ? '显示资产' : '隐藏资产'}
                    >
                      {hideBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-2.5 mt-0.5 text-[11px] text-slate-500 font-mono tabular-nums whitespace-nowrap">
                    <span>{user.phone}</span>
                    <span>ID:92898576</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5 flex-nowrap">
                    <button
                      onClick={() =>
                        setInfoModal({
                          title: '说明',
                          body: '投资账号即可转账-----------------------，成为合伙人转账才有奖励，合伙人账号禁止接收转账，如果其他会员不便充值，您可以使用此功能帮助对方充值。\n合伙人之光：从客服指定的渠道累计充值到10000 CNY，奖励每笔转账金额的1%\n合伙人之翼：从客服指定的渠道累计充值到50000 CNY，奖励每笔转账金额的2%\n合伙人之心：从客服指定的渠道累计充值到150000 CNY，奖励每笔转账金额的3%\n合伙人之源：从客服指定的渠道累计充值到300000 CNY，奖励每笔转账金额的4%\n殿堂合伙人：从客服指定的渠道累计充值到500000 CNY，奖励每笔转账金额的5%\n\n注意：成为合伙人必须先联系客服提出申请，然后通过指定的渠道充值才能成为合伙人，不提前联系客服提出申请，直接在APP充值的金额不会成为合伙人！\n\n没有成为合伙人的会员转账无奖励，奖励金额只计算整数部分，小数点后面的奖励金额忽略不计，奖励可直接提现，合伙人会员转账次数每天20次，非合伙人会员转账次数每天3次。',
                        })
                      }
                      className="relative overflow-hidden inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-white via-[#F6F9FF] to-[#EFF6FF] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[10px] font-semibold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] whitespace-nowrap active:scale-[0.96] transition-all cursor-pointer"
                    >
                      <ButtonBgMotif kind="leader" colorClass="text-[#1D4ED8]" placement="right" />
                      <span className="relative z-10">成为经理人</span>
                      <HelpCircle className="relative z-10 w-3 h-3 text-[#1D4ED8]/70 shrink-0" />
                    </button>
                    <button
                      onClick={() =>
                        setInfoModal({
                          title: '说明',
                          body: '成为团队长的条件1111111111111：\n1 一级会员投资人数必须达到5位\n2 二级会员投资人数必须达到10位\n3 三级会员投资人数必须达到20位\n4 一级到三级所有会员的总投资金额必须达到50000 USD',
                        })
                      }
                      className="relative overflow-hidden inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-white via-[#F6F9FF] to-[#EFF6FF] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[10px] font-semibold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] whitespace-nowrap active:scale-[0.96] transition-all cursor-pointer"
                    >
                      <ButtonBgMotif kind="team" colorClass="text-[#1D4ED8]" placement="right" />
                      <span className="relative z-10">成为团队长</span>
                      <HelpCircle className="relative z-10 w-3 h-3 text-[#1D4ED8]/70 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setFinanceSubPage('messages')}
                className="relative overflow-hidden w-10 h-10 rounded-full bg-gradient-to-br from-white via-[#F4F8FF] to-[#E6EEFF] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.22)] flex items-center justify-center active:scale-90 transition-all cursor-pointer shrink-0"
                aria-label="站内信"
              >
                <ButtonBgMotif kind="mail" colorClass="text-[#1D4ED8]" placement="center" />
                <IconMail25D className="relative z-10 w-5 h-5" />
              </button>
            </div>

            {/* 2.5D Translucent Titanium Wallet Balance Card */}
            <div className="relative overflow-hidden rounded-3xl px-4.5 py-4 bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E6EEFF] border border-white ring-1 ring-[#DCE4F0]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(37,99,235,0.2)] space-y-2.5">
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
                    className="w-5 h-5 rounded-full bg-white/80 border border-white ring-1 ring-[#DCE4F0] flex items-center justify-center text-slate-500 hover:text-[#1D4ED8] active:scale-90 transition-all cursor-pointer"
                  >
                    {hideBalance ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </button>
                </div>
                <button
                  onClick={() => setFinanceSubPage('account')}
                  className="relative overflow-hidden inline-flex items-center gap-0.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-[11px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-5px_rgba(29,78,216,0.5)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="account" tone="dark" placement="right" />
                  <span className="relative z-10">账户详情</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
                </button>
              </div>

              <div className="relative z-10 flex items-baseline gap-1.5">
                {hideBalance ? (
                  <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-mono">*****</span>
                ) : (
                  (() => {
                    const [intPart, decPart] = walletUsd.toFixed(2).split('.');
                    return (
                      <div className="flex items-baseline gap-0.5 font-mono tabular-nums">
                        <span className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                          {intPart}
                        </span>
                        <span className="text-lg font-extrabold text-[#1D4ED8]">.{decPart}</span>
                      </div>
                    );
                  })()
                )}
                <span className="text-xs font-semibold text-slate-500">USD</span>
              </div>

              <div className="relative z-10">
                <button
                  onClick={() => setRateMode((r) => (r === '1:1' ? '6.62' : '1:1'))}
                  className="relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white ring-1 ring-[#DCE4F0] text-[11px] text-slate-700 font-semibold tabular-nums hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="transfer" colorClass="text-[#1D4ED8]" placement="wide" />
                  <span className="relative z-10">实时汇率: 1 USD = {rateMode} CNY</span>
                  <RefreshCw className="relative z-10 w-3 h-3 text-[#1D4ED8]" />
                </button>
              </div>

              <div className="relative z-10 flex items-start justify-between pt-2">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoModal({
                        title: '说明',
                        body: '累计收益包含从平台进入到投资余额和提现余额的奖励和收益，以及余额宝的收益合计！（下文仅列举部分规定，以平台实际规定为准）\n投资余额包含：\n1 自己注册实名的奖励\n2 直推一级会员实名认证的奖励\n3 签到的奖励\n4 直接提现（划转）到投资余额的奖励\n5 选择USDT充值的奖励（有此项奖励才会统计）等\n提现余额包含：\n1 投资项目获得的收益\n2 推荐下级会员投资成功获得的推广奖励\n3 推荐下级会员投资收益获得的管道收益\n4 转盘抽中的现金红包\n5 使用积分兑换的现金\n6 使用转账功能获得的相关奖励\n7 成为高级会员额外的叠加利率收益\n8 成为团队长的对应奖励等',
                      })
                    }
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 -ml-1.5 rounded-full hover:bg-white/70 text-[10.5px] text-slate-500 hover:text-[#1D4ED8] whitespace-nowrap active:scale-95 transition-all cursor-pointer"
                  >
                    <span>累计收益(USD)</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 shrink-0" />
                  </button>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                    {hideBalance ? '*****' : totalIncomeUsd.toFixed(2)}
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoModal({
                        title: '说明',
                        body: '1 金元宝有什么用途?\n金元宝可以在商城里面兑换您喜欢的商品，具体的兑换价格和规则请前往商城查看。\n2 如何获得金元宝?\n投资对应项目可以获得对应的金元宝，具体赠送数量请查看项目详情。',
                      })
                    }
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 -ml-1.5 rounded-full hover:bg-white/70 text-[10.5px] text-slate-500 hover:text-[#1D4ED8] whitespace-nowrap active:scale-95 transition-all cursor-pointer"
                  >
                    <span>我的金元宝</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 shrink-0" />
                  </button>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                    {hideBalance ? '*****' : Math.round(goldIngots)}
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoModal({
                        title: '说明',
                        body: '提现余额来源：\n1 投资项目获得的收益和奖励\n2 成功推荐下级会员投资收益获得的动态奖励\n3 转盘抽中的现金红包\n4 经理人发起转账获得的对应奖励\n5 投资项目到期返回的本金\n6 推荐下级投资获得的对应的“推广奖励”\n7 升级VIP会员后的额外收益加成\n8 使用加息券投资获得的额外收益\n9 成为团队长获得的奖励\n10 连续签到的额外奖励等',
                      })
                    }
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 -ml-1.5 rounded-full hover:bg-white/70 text-[10.5px] text-slate-500 hover:text-[#1D4ED8] whitespace-nowrap active:scale-95 transition-all cursor-pointer"
                  >
                    <span>提现余额(USD)</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 shrink-0" />
                  </button>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                    {hideBalance ? '*****' : withdrawableUsd.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Separate 4-Col Quick Finance Bar (IMG_1359): 充值 | 提现 | 转账 | 聚宝盆 */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white ring-1 ring-[#E2E8F2] px-2 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(37,99,235,0.18)] grid grid-cols-4 gap-1 text-center">
              <button
                onClick={() => setFinanceSubPage('recharge')}
                className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-emerald-50/60 active:scale-[0.95] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="deposit" colorClass="text-emerald-600" placement="center" />
                <div className="relative z-10 w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-emerald-50 to-emerald-100/85 border border-white ring-1 ring-emerald-200/80 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_12px_-4px_rgba(16,185,129,0.22)]">
                  <IconDeposit25D className="w-6 h-6" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">充值</span>
              </button>
              <button
                onClick={() => {
                  setWalletActionModal('withdraw');
                  setWalletInputAmt('100');
                }}
                className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-[#EFF6FF]/60 active:scale-[0.95] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="withdraw" colorClass="text-[#1D4ED8]" placement="center" />
                <div className="relative z-10 w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/80 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_12px_-4px_rgba(29,78,216,0.22)]">
                  <IconWithdraw25D className="w-6 h-6" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">提现</span>
              </button>
              <button
                onClick={() => setFinanceSubPage('transfer')}
                className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-indigo-50/55 active:scale-[0.95] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="transfer" colorClass="text-indigo-600" placement="center" />
                <div className="relative z-10 w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-indigo-50 to-indigo-100/85 border border-white ring-1 ring-indigo-200/80 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_12px_-4px_rgba(79,70,229,0.2)]">
                  <IconTransfer25D className="w-6 h-6" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">转账</span>
              </button>
              <button
                onClick={() => setFinanceSubPage('jubao')}
                className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1 rounded-2xl hover:bg-amber-50/55 active:scale-[0.95] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="treasure" colorClass="text-amber-600" placement="center" />
                <div className="relative z-10 w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-amber-50 to-amber-100/85 border border-white ring-1 ring-amber-200/80 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_12px_-4px_rgba(245,158,11,0.22)]">
                  <IconTreasurePot25D className="w-6 h-6" />
                </div>
                <span className="relative z-10 text-xs font-semibold text-slate-800">聚宝盆</span>
              </button>
            </div>

            {/* 个人数据总览 (管理入口在智臻源!) */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-14px_rgba(37,99,235,0.18)] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-bold text-slate-900">数据总览</h2>
                  <span className="text-[10px] text-slate-400">团队、投资、股权与VIP等级汇总</span>
                </div>
                <button
                  onClick={() => switchTabClean('hub')}
                  className="relative overflow-hidden inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-white border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="vip" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">进入智臻源</span>
                  <ChevronRight className="relative z-10 w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center bg-[#F6F9FD] rounded-2xl p-3 border border-[#E5EAF1]">
                <div>
                  <div className="text-sm font-extrabold text-slate-900 tabular-nums">{teamCount}人</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">我的团队</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#1D4ED8] tabular-nums">{activeInvestCount}笔</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">我的投资</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900 tabular-nums">{equityShares}股</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">股权余额</div>
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#7C3AED] tabular-nums pt-0.5">{vipLevel}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">当前等级</div>
                </div>
              </div>
            </div>

            {/* 订单与收藏速览 */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setMallSubPage('orders')}
                className="relative overflow-hidden bg-gradient-to-b from-white to-[#F9FBFE] rounded-2xl p-3.5 border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(29,78,216,0.18)] text-left active:scale-[0.97] transition-all cursor-pointer flex items-center gap-3"
              >
                <ButtonBgMotif kind="mall" colorClass="text-[#1D4ED8]" placement="wide" />
                <div className="relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE] flex items-center justify-center shrink-0 shadow-2xs">
                  <IconOrders25D className="w-4.5 h-4.5" />
                </div>
                <div className="relative z-10">
                  <div className="text-xs font-bold text-slate-900">我的订单</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">{orders.length} 笔待跟踪</div>
                </div>
              </button>

              <button
                onClick={() => setMallSubPage('favorites')}
                className="relative overflow-hidden bg-gradient-to-b from-white to-[#F9FBFE] rounded-2xl p-3.5 border border-white ring-1 ring-[#E2E8F2] hover:ring-rose-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(225,29,72,0.16)] text-left active:scale-[0.97] transition-all cursor-pointer flex items-center gap-3"
              >
                <ButtonBgMotif kind="heart" colorClass="text-rose-500" placement="wide" />
                <div className="relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br from-white via-rose-50 to-rose-100/80 border border-white ring-1 ring-rose-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                  <IconFavorites25D className="w-4.5 h-4.5" />
                </div>
                <div className="relative z-10">
                  <div className="text-xs font-bold text-slate-900">我的收藏</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">{favorites.length} 件心选</div>
                </div>
              </button>
            </div>

            {/* 常用功能 */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">常用功能</span>
              </div>
              <div className="grid grid-cols-4 gap-y-3 gap-x-1 text-center">
                {[
                  {
                    label: '账户详情',
                    motif: 'account' as ButtonMotifKind,
                    motifColor: 'text-[#1D4ED8]',
                    renderIcon: () => <IconAccountCard25D className="w-5 h-5" />,
                    chipCls: 'from-white via-[#EFF6FF] to-[#DBEAFE] ring-[#BFDBFE]/80',
                    onClick: () => setFinanceSubPage('account'),
                  },
                  {
                    label: '交易明细',
                    motif: 'records' as ButtonMotifKind,
                    motifColor: 'text-slate-600',
                    renderIcon: () => <IconTxHistory25D className="w-5 h-5" />,
                    chipCls: 'from-white via-slate-50 to-slate-200/80 ring-slate-200/90',
                    onClick: () => {
                      setFinanceTxTab('股权明细');
                      setFinanceSubPage('transactions');
                    },
                  },
                  {
                    label: '投资制度',
                    motif: 'system' as ButtonMotifKind,
                    motifColor: 'text-indigo-600',
                    renderIcon: () => <IconInvestSystem25D className="w-5 h-5" />,
                    chipCls: 'from-white via-indigo-50 to-violet-100/80 ring-indigo-200/80',
                    onClick: () =>
                      setInfoModal({
                        title: '投资制度',
                        body: '累积投资到对应的金额就会升级到对应的VIP等级；按天付收益，到期返本。',
                      }),
                  },
                  {
                    label: '计算器',
                    motif: 'calculator' as ButtonMotifKind,
                    motifColor: 'text-sky-600',
                    renderIcon: () => <IconCalculator25D className="w-5 h-5" />,
                    chipCls: 'from-white via-sky-50 to-cyan-100/80 ring-sky-200/80',
                    onClick: () => setIsCalcOpen(true),
                  },
                  {
                    label: '邀请好友',
                    motif: 'invite' as ButtonMotifKind,
                    motifColor: 'text-emerald-600',
                    renderIcon: () => <IconInviteFriends25D className="w-5 h-5" />,
                    chipCls: 'from-white via-emerald-50 to-teal-100/80 ring-emerald-200/80',
                    onClick: () => setFinanceSubPage('invite'),
                  },
                  {
                    label: '无忧易贷',
                    motif: 'treasure' as ButtonMotifKind,
                    motifColor: 'text-amber-600',
                    renderIcon: () => <IconEasyLoan25D className="w-5 h-5" />,
                    chipCls: 'from-white via-amber-50 to-yellow-100/80 ring-amber-200/80',
                    onClick: () =>
                      setInfoModal({
                        title: '无忧易贷',
                        body: '无忧易贷通道暂未开启，详情请查看官方公告或联系在线客服。',
                      }),
                  },
                  {
                    label: '任务奖励',
                    motif: 'checkin' as ButtonMotifKind,
                    motifColor: 'text-rose-500',
                    renderIcon: () => <IconTaskGift25D className="w-5 h-5" />,
                    chipCls: 'from-white via-rose-50 to-pink-100/75 ring-rose-200/80',
                    onClick: () => setIsCheckInOpen(true),
                  },
                  {
                    label: '加息券',
                    motif: 'ticket' as ButtonMotifKind,
                    motifColor: 'text-emerald-600',
                    renderIcon: () => <IconTicket25D variant="rate" className="w-5 h-5" />,
                    chipCls: 'from-white via-emerald-50 to-green-100/80 ring-emerald-200/80',
                    onClick: () => {
                      setFinanceTxTab('奖券明细');
                      setFinanceSubPage('transactions');
                    },
                  },
                  {
                    label: '代金券',
                    motif: 'ticket' as ButtonMotifKind,
                    motifColor: 'text-amber-600',
                    renderIcon: () => <IconTicket25D variant="cash" className="w-5 h-5" />,
                    chipCls: 'from-white via-orange-50 to-amber-100/80 ring-orange-200/80',
                    onClick: () => {
                      setFinanceTxTab('奖券明细');
                      setFinanceSubPage('transactions');
                    },
                  },
                  {
                    label: '知识学堂',
                    motif: 'academy' as ButtonMotifKind,
                    motifColor: 'text-sky-600',
                    renderIcon: () => <IconAcademyBook25D className="w-5 h-5" />,
                    chipCls: 'from-white via-[#EFF6FF] to-sky-100/80 ring-sky-200/80',
                    onClick: () => setFinanceSubPage('academy'),
                  },
                  {
                    label: '幸运转盘',
                    motif: 'lottery' as ButtonMotifKind,
                    motifColor: 'text-amber-600',
                    renderIcon: () => <IconLuckyWheel25D className="w-5 h-5" />,
                    chipCls: 'from-white via-amber-50 to-orange-100/80 ring-amber-200/80',
                    onClick: () => setFinanceSubPage('lottery'),
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={item.onClick}
                    className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1.5 rounded-2xl hover:bg-[#F4F7FB] active:scale-[0.94] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind={item.motif} colorClass={item.motifColor} placement="center" />
                    <div className={`relative z-10 w-10 h-10 rounded-2xl bg-gradient-to-br ${item.chipCls} border border-white ring-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-5px_rgba(37,99,235,0.2)] flex items-center justify-center`}>
                      {item.renderIcon()}
                    </div>
                    <span className="relative z-10 text-[11px] font-medium text-slate-700">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 安全中心 (IMG_1273: 严格保持 7 项) */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">安全中心</span>
              </div>
              <div className="grid grid-cols-4 gap-y-3 gap-x-1 text-center">
                {[
                  {
                    label: '登录密码',
                    kind: 'login' as const,
                    motif: 'shield' as ButtonMotifKind,
                    motifColor: 'text-emerald-600',
                    chipCls: 'from-white via-emerald-50 to-teal-100/80 ring-emerald-200/80',
                    onClick: () =>
                      setInfoModal({
                        title: '登录密码管理',
                        body: '当前已启用高强度字母+数字组合密码。如需修改，请通过绑定手机号接收验证码验证后重置。',
                      }),
                  },
                  {
                    label: '支付密码',
                    kind: 'pay' as const,
                    motif: 'shield' as ButtonMotifKind,
                    motifColor: 'text-[#1D4ED8]',
                    chipCls: 'from-white via-[#EFF6FF] to-[#DBEAFE] ring-[#BFDBFE]/80',
                    onClick: () =>
                      setInfoModal({
                        title: '6位数字支付密码',
                        body: '支付密码已开启，用于商城余额结算、资产提现及投资交易时的安全二次确认。',
                      }),
                  },
                  {
                    label: '实名认证',
                    kind: 'kyc' as const,
                    motif: 'medal' as ButtonMotifKind,
                    motifColor: 'text-emerald-600',
                    chipCls: 'from-white via-emerald-50 to-teal-100/80 ring-emerald-200/80',
                    onClick: () =>
                      setInfoModal({
                        title: '实名认证状态',
                        body: '实名认证已通过（身份核验等级：Lv.2 完整授权），支持全部合规提现与投资权益签署。',
                      }),
                  },
                  {
                    label: '提现管理',
                    kind: 'withdraw' as const,
                    motif: 'withdraw' as ButtonMotifKind,
                    motifColor: 'text-sky-600',
                    chipCls: 'from-white via-sky-50 to-cyan-100/80 ring-sky-200/80',
                    onClick: () => {
                      setWalletActionModal('withdraw');
                      setWalletInputAmt('200');
                    },
                  },
                  {
                    label: '收货地址',
                    kind: 'address' as const,
                    motif: 'mall' as ButtonMotifKind,
                    motifColor: 'text-rose-500',
                    chipCls: 'from-white via-rose-50 to-pink-100/75 ring-rose-200/80',
                    onClick: () => setMallSubPage('addressList'),
                  },
                  {
                    label: '查看密钥',
                    kind: 'key' as const,
                    motif: 'equity' as ButtonMotifKind,
                    motifColor: 'text-amber-600',
                    chipCls: 'from-white via-amber-50 to-orange-100/75 ring-amber-200/80',
                    onClick: () => {
                      navigator.clipboard?.writeText('ZZY-SEC-KEY-8849-A92F');
                      showToast('安全恢复密钥已复制：ZZY-SEC-KEY-8849-A92F');
                    },
                  },
                  {
                    label: '版本升级',
                    kind: 'upgrade' as const,
                    motif: 'system' as ButtonMotifKind,
                    motifColor: 'text-indigo-600',
                    chipCls: 'from-white via-indigo-50 to-violet-100/80 ring-indigo-200/80',
                    onClick: () => showToast('当前已是最新版本 (Build 2026.12)'),
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={item.onClick}
                    className="relative overflow-hidden flex flex-col items-center gap-1.5 py-1.5 rounded-2xl hover:bg-[#F4F7FB] active:scale-[0.94] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind={item.motif} colorClass={item.motifColor} placement="center" />
                    <div className={`relative z-10 w-10 h-10 rounded-2xl bg-gradient-to-br ${item.chipCls} border border-white ring-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-5px_rgba(37,99,235,0.18)] flex items-center justify-center`}>
                      <IconSecurityBadge25D kind={item.kind} className="w-5 h-5" />
                    </div>
                    <span className="relative z-10 text-[11px] font-medium text-slate-700">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 退出登录 */}
            <button
              onClick={onLogout}
              className="relative overflow-hidden w-full py-3 rounded-full bg-gradient-to-r from-white via-rose-50/45 to-white border border-white ring-1 ring-rose-200/90 hover:ring-rose-300 hover:bg-rose-50/70 text-xs font-bold text-rose-600 flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(225,29,72,0.2)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="logout" colorClass="text-rose-600" placement="wide" />
              <LogOut className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10">退出登录</span>
            </button>
          </div>
        )}
      </div>

      {/* Quick Sticky Mini-Cart Bar when browsing Tiered Mall Menu */}
      {activeTab === 'cart' && cartViewMode === 'menu' && cartCount > 0 && (
        <div className="absolute bottom-[70px] inset-x-3.5 z-25 bg-white/92 backdrop-blur-xl border border-white ring-1 ring-[#DCE4F0] rounded-full px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-8px_rgba(29,78,216,0.25)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] flex items-center justify-center">
              <IconCart25D className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-900 font-mono tabular-nums">
                {cartTotal.toFixed(2)} 金元宝
              </span>
              <span className="text-[10px] text-slate-500 ml-1.5 tabular-nums">已选 {selectedCartCount} 件</span>
            </div>
          </div>
          <button
            onClick={() => setCartViewMode('bag')}
            className="relative overflow-hidden px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.97] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="cart" tone="dark" placement="right" />
            <span className="relative z-10">去购物车结算</span>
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
        className="relative z-40 shrink-0 bg-white/92 backdrop-blur-xl border-t border-white ring-1 ring-[#E2E8F2] shadow-[0_-6px_20px_-10px_rgba(37,99,235,0.16)] grid grid-cols-4 items-center h-16 px-2 pb-1"
      >
        <button
          onClick={() => switchTabClean('home')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl active:scale-95 transition-all cursor-pointer ${
            activeTab === 'home' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <span
            className={`px-2.5 py-0.5 rounded-full transition-all ${
              activeTab === 'home'
                ? 'bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] shadow-2xs'
                : ''
            }`}
          >
            <NavHomeIcon25D active={activeTab === 'home'} className="w-5 h-5" />
          </span>
          <span className="text-[10px] font-semibold">首页</span>
        </button>

        <button
          onClick={() => switchTabClean('hub')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl active:scale-95 transition-all cursor-pointer ${
            activeTab === 'hub' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <span
            className={`px-2.5 py-0.5 rounded-full transition-all ${
              activeTab === 'hub'
                ? 'bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] shadow-2xs'
                : ''
            }`}
          >
            <BrandLogo size="sm" showText={false} className={activeTab === 'hub' ? 'opacity-100 scale-105' : 'opacity-70'} />
          </span>
          <span className="text-[10px] font-semibold">智臻源</span>
        </button>

        <button
          onClick={() => switchTabClean('cart', 'menu')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl active:scale-95 transition-all cursor-pointer ${
            activeTab === 'cart' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <span
            className={`relative px-2.5 py-0.5 rounded-full transition-all ${
              activeTab === 'cart'
                ? 'bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] shadow-2xs'
                : ''
            }`}
          >
            <NavCartIcon25D active={activeTab === 'cart'} className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white text-[9px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-semibold">购物车</span>
        </button>

        <button
          onClick={() => switchTabClean('profile')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl active:scale-95 transition-all cursor-pointer ${
            activeTab === 'profile' ? 'text-[#1D4ED8]' : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <span
            className={`px-2.5 py-0.5 rounded-full transition-all ${
              activeTab === 'profile'
                ? 'bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] shadow-2xs'
                : ''
            }`}
          >
            <NavProfileIcon25D active={activeTab === 'profile'} className="w-5 h-5" />
          </span>
          <span className="text-[10px] font-semibold">我的</span>
        </button>
      </nav>

      {/* ========================================================================= */}
      {/* 4. MODALS & DRAWERS                                                       */}
      {/* ========================================================================= */}

      {selectedProduct && (
        <div className="absolute inset-0 z-45 bg-[#F4F6F9] flex flex-col overflow-hidden">
          {/* Scrollable Detail Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-4 space-y-2.5">
            {/* Full-Bleed Hero Image Carousel with Floating Back Button */}
            <div className="relative w-full aspect-square bg-white overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-10 left-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-white ring-1 ring-[#DCE4F0] flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-4px_rgba(15,23,42,0.18)] active:scale-90 transition-all cursor-pointer"
                aria-label="返回"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/20 backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
              </div>
            </div>

            <div className="px-3 space-y-2.5">
              {/* Title & 金元宝 Price Card */}
              <div className="bg-white rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {selectedProduct.name}
                </h3>
                <div className="flex items-baseline gap-1 text-[#1D4ED8] font-mono tabular-nums">
                  <span className="text-2xl font-extrabold">
                    {(selectedProduct.skus[selectedSkuIdx]?.price || selectedProduct.price).toFixed(0)}
                  </span>
                  <span className="text-sm font-bold">金元宝</span>
                </div>
              </div>

              {/* 购买/兑换数量 Stepper Card */}
              <div className="bg-white rounded-2xl border border-[#E5EAF1] px-4 py-3 shadow-2xs flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">购买/兑换数量</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setDetailQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-full bg-[#F1F5FA] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-slate-700 hover:text-[#1D4ED8] flex items-center justify-center shadow-2xs active:scale-90 transition-all cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold font-mono tabular-nums text-slate-900">
                    {detailQuantity}
                  </span>
                  <button
                    onClick={() => setDetailQuantity((q) => q + 1)}
                    className="w-7 h-7 rounded-full bg-[#F1F5FA] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-slate-700 hover:text-[#1D4ED8] flex items-center justify-center shadow-2xs active:scale-90 transition-all cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* 规格选择 (compact card when SKUs exist) */}
              {selectedProduct.skus.length > 1 && (
                <div className="bg-white rounded-2xl border border-[#E5EAF1] p-3.5 shadow-2xs space-y-2">
                  <span className="block text-xs font-bold text-slate-800">规格选择</span>
                  <div className="space-y-1.5">
                    {selectedProduct.skus.map((sku, idx) => (
                      <button
                        key={sku.id}
                        onClick={() => setSelectedSkuIdx(idx)}
                        className={`w-full px-3 py-2 rounded-xl border text-left text-xs active:scale-[0.98] transition-all flex items-center justify-between cursor-pointer ${
                          selectedSkuIdx === idx
                            ? 'border-[#1D4ED8] bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE]/60 text-[#1D4ED8] font-bold shadow-2xs'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-[#93C5FD]'
                        }`}
                      >
                        <span>{sku.name}</span>
                        <span className="font-mono tabular-nums">{sku.price.toFixed(0)} 金元宝</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 兑换规则 Card (Exact copy from IMG_1357 & IMG_1358) */}
              <div className="bg-white rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-2">
                <h4 className="text-xs font-bold text-slate-900">兑换规则</h4>
                <div className="space-y-1 text-[11px] text-slate-600 leading-relaxed">
                  <p>1、金元宝兑换商品的订单审核时间为24小时内（包括投资自动赠送的商品以及抽奖中奖商品）</p>
                  <p>2、金元宝兑换商品的发货时间为72小时内（包括投资自动赠送的商品以及抽奖中奖商品）</p>
                  <p>3、订单的审核结果或者快递物流信息请在约定时间后查看“兑换记录”</p>
                  <p>4、如商品缺货导致兑换失败的积分会原路退回到您的金元宝余额中</p>
                  <p>5、订单审核成功的发货时间节假日顺延，请耐心等待物流信息更新</p>
                </div>
              </div>

              {/* 商品信息 Card (Exact layout from IMG_1358) */}
              <div className="bg-white rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-2">
                <h4 className="text-xs font-bold text-slate-900">商品信息</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">
                  {selectedProduct.description}
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Bar: 收藏 | 加购物车 | 立即兑换 */}
          <div className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] px-4 py-2.5 flex items-center gap-3">
            <button
              onClick={() => toggleFavorite(selectedProduct.id)}
              className="relative overflow-hidden flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl bg-[#F8FAFC] border border-white ring-1 ring-[#E2E8F2] text-slate-600 hover:text-rose-500 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <ButtonBgMotif kind="heart" colorClass="text-rose-500" placement="center" />
              <Heart
                className={`relative z-10 w-4 h-4 ${
                  favorites.includes(selectedProduct.id) ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
              <span className="relative z-10 text-[10px] font-semibold">收藏</span>
            </button>

            <button
              onClick={() => {
                handleAddToCart(selectedProduct, detailQuantity, selectedProduct.skus[selectedSkuIdx]);
              }}
              className="relative overflow-hidden flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl bg-[#F8FAFC] border border-white ring-1 ring-[#E2E8F2] text-slate-600 hover:text-[#1D4ED8] active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <ButtonBgMotif kind="cart" colorClass="text-[#1D4ED8]" placement="center" />
              <ShoppingCart className="relative z-10 w-4 h-4" />
              <span className="relative z-10 text-[10px] font-semibold">加购物车</span>
            </button>

            <button
              onClick={() => {
                const chosenSku = selectedProduct.skus[selectedSkuIdx] || selectedProduct.skus[0];
                setCheckoutItems([
                  {
                    id: `direct-${Date.now()}`,
                    product: selectedProduct,
                    sku: chosenSku,
                    quantity: detailQuantity,
                    selected: true,
                  },
                ]);
                setCheckoutSource('direct');
                setSelectedProduct(null);
                setMallSubPage('confirmOrder');
              }}
              className="relative overflow-hidden flex-1 py-3 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="treasure" tone="dark" placement="wide" />
              <IconGoldIngot25D className="relative z-10 w-4 h-4" />
              <span className="relative z-10">立即兑换</span>
            </button>
          </div>
        </div>
      )}

      {isPaySuccessOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="w-full max-w-xs bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-white ring-1 ring-[#DCE4F0] shadow-2xl text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">支付成功</h3>
            <p className="text-xs text-slate-500 mb-4">您的订单已生成并同步至物流中心。</p>
            <button
              onClick={() => {
                setIsPaySuccessOpen(false);
                setMallSubPage('orders');
              }}
              className="relative overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="mall" tone="dark" placement="wide" />
              <span className="relative z-10">查看订单</span>
            </button>
          </div>
        </div>
      )}

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white/95 backdrop-blur-xl rounded-3xl p-5 border border-white ring-1 ring-[#DCE4F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{selectedProject.title}</h3>
              <button onClick={() => setSelectedProject(null)} className="w-7 h-7 rounded-full bg-[#F1F5FA] hover:bg-slate-200 border border-white ring-1 ring-[#DCE4F0] text-slate-500 hover:text-slate-800 flex items-center justify-center active:scale-90 transition-all cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">项目收益</span>
                <span className="font-bold text-[#1D4ED8] tabular-nums">{selectedProject.yieldRate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">项目周期</span>
                <span className="font-semibold text-slate-800 tabular-nums">{selectedProject.cycleDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">投资金额</span>
                <span className="font-semibold text-slate-800 tabular-nums">{selectedProject.limitUsd}</span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">投资金额 (USD)</label>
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
                  showToast('请输入有效的投资金额');
                  return;
                }
                setWalletUsd((w) => w - amt);
                setActiveInvestCount((c) => c + 1);
                setSelectedProject(null);
                showToast(`已成功投资「${selectedProject.title}」$${amt} USD`);
              }}
              className="relative overflow-hidden w-full py-3 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="chart" tone="dark" placement="wide" />
              <TrendingUp className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10">确认投资</span>
            </button>
          </div>
        </div>
      )}

      {walletActionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white/95 backdrop-blur-xl rounded-3xl p-5 border border-white ring-1 ring-[#DCE4F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                {walletActionModal === 'deposit' ? '账户充值 (USD)' : '申请提现 (USD)'}
              </h3>
              <button onClick={() => setWalletActionModal(null)} className="w-7 h-7 rounded-full bg-[#F1F5FA] hover:bg-slate-200 border border-white ring-1 ring-[#DCE4F0] text-slate-500 hover:text-slate-800 flex items-center justify-center active:scale-90 transition-all cursor-pointer">
                <X className="w-3.5 h-3.5" />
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
              className="relative overflow-hidden w-full py-3 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind={walletActionModal === 'deposit' ? 'deposit' : 'withdraw'} tone="dark" placement="wide" />
              <ShieldCheck className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10">确认{walletActionModal === 'deposit' ? '充值' : '提现'}</span>
            </button>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs max-h-[78vh] bg-white/95 backdrop-blur-xl rounded-3xl p-5 border border-white ring-1 ring-[#DCE4F0] shadow-2xl flex flex-col gap-3">
            <div className="relative flex items-center justify-center shrink-0">
              <h3 className="text-sm font-bold text-slate-900">{infoModal.title}</h3>
              <button
                onClick={() => setInfoModal(null)}
                className="absolute right-0 w-7 h-7 rounded-full bg-[#F1F5FA] hover:bg-slate-200 border border-white ring-1 ring-[#DCE4F0] text-slate-500 hover:text-slate-800 flex items-center justify-center active:scale-90 transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar">
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{infoModal.body}</p>
            </div>
            <button
              onClick={() => setInfoModal(null)}
              className="relative overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.98] transition-all cursor-pointer shrink-0"
            >
              <ButtonBgMotif kind="system" tone="dark" placement="wide" />
              <span className="relative z-10">我知道了</span>
            </button>
          </div>
        </div>
      )}

      {isCalcOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white/95 backdrop-blur-xl rounded-3xl p-5 border border-white ring-1 ring-[#DCE4F0] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IconCalculator25D className="w-4.5 h-4.5" />
                <h3 className="text-sm font-bold text-slate-900">计算器</h3>
              </div>
              <button onClick={() => setIsCalcOpen(false)} className="w-7 h-7 rounded-full bg-[#F1F5FA] hover:bg-slate-200 border border-white ring-1 ring-[#DCE4F0] text-slate-500 hover:text-slate-800 flex items-center justify-center active:scale-90 transition-all cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">投资金额 (USD)</label>
                <input
                  type="number"
                  value={calcAmt}
                  onChange={(e) => setCalcAmt(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-full border border-[#E2E8F0] font-mono font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">收益率 (%)</label>
                  <input
                    type="number"
                    value={calcRate}
                    onChange={(e) => setCalcRate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-full border border-[#E2E8F0] font-mono font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">投资周期 (天)</label>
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
              className="relative overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="calculator" tone="dark" placement="wide" />
              <span className="relative z-10">完成测算</span>
            </button>
          </div>
        </div>
      )}

      {newsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
          <div className="relative w-full max-w-xs bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-white ring-1 ring-[#DCE4F0] shadow-2xl">
            <img src={newsModal.image} alt={newsModal.title} className="w-full h-36 object-cover" />
            <div className="p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{newsModal.title}</h3>
              <div className="text-[11px] text-slate-400 tabular-nums">{newsModal.date}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{newsModal.summary}</p>
              <button
                onClick={() => setNewsModal(null)}
                className="relative overflow-hidden w-full py-2.5 mt-2 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(29,78,216,0.45)] active:scale-[0.98] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="mail" tone="dark" placement="wide" />
                <span className="relative z-10">关闭阅读</span>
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

      <HubSubPagesModal
        page={hubSubPage}
        onClose={() => setHubSubPage(null)}
        onNavigateHub={(next) => setHubSubPage(next)}
        onOpenTransactions={(tab) => {
          setHubSubPage(null);
          setFinanceTxTab(tab || '奖券明细');
          setFinanceSubPage('transactions');
        }}
        onShowToast={showToast}
      />

      <FinanceSubPagesModal
        page={financeSubPage}
        initialTxTab={financeTxTab}
        walletUsd={walletUsd}
        withdrawableUsd={withdrawableUsd}
        totalIncomeUsd={totalIncomeUsd}
        goldIngots={goldIngots}
        usedGoldIngots={usedGoldIngots}
        onClose={() => setFinanceSubPage(null)}
        onNavigateFinance={(next, tab) => {
          if (tab) setFinanceTxTab(tab);
          setFinanceSubPage(next);
        }}
        onOpenWithdraw={() => {
          setFinanceSubPage(null);
          setWalletActionModal('withdraw');
          setWalletInputAmt('100');
        }}
        onOpenCalculator={() => {
          setIsCalcOpen(true);
        }}
        onDeductWallet={(amountUsd) =>
          setWalletUsd((prev) => Math.max(0, Number((prev - amountUsd).toFixed(2))))
        }
        onShowToast={showToast}
      />

      <MallSubPagesModal
        page={mallSubPage}
        onNavigate={(next) => setMallSubPage(next)}
        onClose={() => setMallSubPage(null)}
        products={MALL_PRODUCTS}
        onSelectProduct={(p) => {
          setSelectedProduct(p);
          setSelectedSkuIdx(0);
          setDetailQuantity(1);
        }}
        onAddToCart={(p) => handleAddToCart(p)}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        orders={orders}
        onShowToast={showToast}
        checkoutItems={checkoutItems}
        onConfirmOrderSubmit={(_addr) => {
          const newOrders: MallOrderRecord[] = checkoutItems.map((item, idx) => ({
            id: `SO-${Date.now().toString().slice(-8)}-${idx}`,
            product: item.product,
            skuName: item.sku.name,
            quantity: item.quantity,
            total: item.sku.price * item.quantity,
            status: '待发货',
          }));
          const totalCost = checkoutItems.reduce(
            (sum, item) => sum + item.sku.price * item.quantity,
            0
          );
          if (goldIngots >= totalCost) {
            const nextBal = Number((goldIngots - totalCost).toFixed(2));
            setGoldIngots(nextBal);
            setIngotLedger((prev) => [
              {
                id: `ingot-${Date.now()}`,
                title: '商城兑换商品扣除金元宝（个金元宝）',
                date: '2026-12-14 19:20:00',
                monthLabel: '2026年12月',
                amount: -totalCost,
                balanceAfter: nextBal,
                type: 'spent',
              },
              ...prev,
            ]);
          }
          setOrders((prev) => [...newOrders, ...prev]);
          if (checkoutSource === 'cart') {
            const ids = new Set(checkoutItems.map((i) => i.id));
            setCart((prev) => prev.filter((c) => !ids.has(c.id)));
          }
          setMallSubPage(null);
          setIsPaySuccessOpen(true);
        }}
        addresses={shippingAddresses}
        selectedAddressId={selectedAddressId}
        onSelectAddress={(id) => setSelectedAddressId(id)}
        onSaveAddress={(addr, editId) => {
          if (editId) {
            setShippingAddresses((prev) =>
              prev.map((a) => {
                if (a.id === editId) return { ...addr, id: editId };
                return addr.isDefault ? { ...a, isDefault: false } : a;
              })
            );
            setSelectedAddressId(editId);
            showToast('收货地址已更新');
          } else {
            const newId = `addr-${Date.now()}`;
            setShippingAddresses((prev) => [
              { ...addr, id: newId },
              ...prev.map((a) => (addr.isDefault ? { ...a, isDefault: false } : a)),
            ]);
            setSelectedAddressId(newId);
            showToast('已保存新建收货地址');
          }
        }}
        onDeleteAddress={(id) => {
          setShippingAddresses((prev) => {
            const next = prev.filter((a) => a.id !== id);
            if (selectedAddressId === id) {
              setSelectedAddressId(next[0]?.id ?? null);
            }
            return next;
          });
          showToast('收货地址已删除');
        }}
        onSetDefaultAddress={(id) => {
          setShippingAddresses((prev) =>
            prev.map((a) => ({ ...a, isDefault: a.id === id }))
          );
          setSelectedAddressId(id);
          showToast('已设为默认收货地址');
        }}
        goldIngots={goldIngots}
        ingotLedger={ingotLedger}
        onExchangeIngots={(ingots) => {
          const usd = Number((ingots / 5).toFixed(2));
          const nextBal = Number((goldIngots - ingots).toFixed(2));
          setGoldIngots(nextBal);
          setWalletUsd((w) => Number((w + usd).toFixed(2)));
          setIngotLedger((prev) => [
            {
              id: `ingot-${Date.now()}`,
              title: '金元宝兑换现金（个金元宝）',
              date: '2026-12-14 19:22:00',
              monthLabel: '2026年12月',
              amount: -ingots,
              balanceAfter: nextBal,
              type: 'spent',
            },
            ...prev,
          ]);
          showToast(`已将 ${ingots} 金元宝兑换为 ${usd.toFixed(2)} USD`);
        }}
      />
    </div>
  );
};
