import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
  Heart,
  Check,
  Delete,
  Truck,
  FileText,
  Trash2,
  Edit3,
  Plus,
} from 'lucide-react';
import {
  Product,
  CartItem,
  ShippingAddress,
  OrderStatusFilter,
  AllCategoryFilter,
  IngotLedgerEntry,
  MallOrderRecord,
  MallSubPage,
} from '../types/mall';
import {
  IconGoldIngot25D,
  ButtonBgMotif,
  ButtonMotifKind,
} from './TitaniumIcons';

export interface MallSubPagesModalProps {
  page: MallSubPage;
  onNavigate: (next: MallSubPage) => void;
  onClose: () => void;

  // Catalog & Product Selection
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;

  // Favorites
  favorites: string[];
  onToggleFavorite: (productId: string) => void;

  // Orders
  orders: MallOrderRecord[];
  onShowToast: (msg: string) => void;

  // Confirm Order
  checkoutItems: CartItem[];
  onConfirmOrderSubmit: (address: ShippingAddress) => void;

  // Shipping Addresses
  addresses: ShippingAddress[];
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
  onSaveAddress: (addr: Omit<ShippingAddress, 'id'>, editId?: string) => void;
  onDeleteAddress: (id: string) => void;
  onSetDefaultAddress: (id: string) => void;

  // Gold Ingot Exchange & Ledger
  goldIngots: number;
  ingotLedger: IngotLedgerEntry[];
  onExchangeIngots: (ingots: number) => void;
}

const EmptyCrystalIllustration: React.FC<{ label: string }> = ({ label }) => (
  <div className="py-20 flex flex-col items-center justify-center text-center select-none">
    <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE]/80 border border-white ring-1 ring-[#BFDBFE]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_36px_-14px_rgba(37,99,235,0.28)] flex items-center justify-center mb-4">
      <div className="w-14 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#6366F1] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_8px_20px_-6px_rgba(29,78,216,0.55)] flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-5 h-5 bg-white/35 rounded-bl-xl" />
        <FileText className="w-7 h-7 text-white/90" />
      </div>
    </div>
    <p className="text-xs font-medium text-slate-400">{label}</p>
  </div>
);

export const MallSubPagesModal: React.FC<MallSubPagesModalProps> = ({
  page,
  onNavigate,
  onClose,
  products,
  onSelectProduct,
  onAddToCart,
  favorites,
  onToggleFavorite,
  orders,
  onShowToast,
  checkoutItems,
  onConfirmOrderSubmit,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onSaveAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  goldIngots,
  ingotLedger,
  onExchangeIngots,
}) => {
  // Gold ingot exchange
  const [exchangeInput, setExchangeInput] = useState('');
  const [isPayPwdOpen, setIsPayPwdOpen] = useState(false);
  const [payPwdDigits, setPayPwdDigits] = useState<string[]>([]);
  const [ingotFilter, setIngotFilter] = useState<'全部' | '已获取' | '已消耗'>('全部');

  // All Categories
  const [catFilter, setCatFilter] = useState<AllCategoryFilter>('全部');

  // Orders filter
  const [orderFilter, setOrderFilter] = useState<OrderStatusFilter>('全部');

  // Address form state
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addrReceiver, setAddrReceiver] = useState('');
  const [addrPhoneCode, setAddrPhoneCode] = useState('+86');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrDetail, setAddrDetail] = useState('');
  const [addrDefault, setAddrDefault] = useState(true);
  const [returnPageAfterAddr, setReturnPageAfterAddr] = useState<MallSubPage>('addressList');

  useEffect(() => {
    if (page === 'ingotExchange') {
      setIsPayPwdOpen(false);
      setPayPwdDigits([]);
    }
  }, [page]);

  if (!page) return null;

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ||
    addresses.find((a) => a.isDefault) ||
    addresses[0] ||
    null;

  const openNewAddressForm = (fromPage: MallSubPage) => {
    setReturnPageAfterAddr(fromPage);
    setEditingAddressId(null);
    setAddrReceiver('');
    setAddrPhone('');
    setAddrDetail('');
    setAddrDefault(addresses.length === 0);
    onNavigate('addressForm');
  };

  const openEditAddressForm = (addr: ShippingAddress) => {
    setReturnPageAfterAddr('addressList');
    setEditingAddressId(addr.id);
    setAddrReceiver(addr.receiver);
    setAddrPhone(addr.phone);
    setAddrDetail(addr.detail);
    setAddrDefault(addr.isDefault);
    onNavigate('addressForm');
  };

  const parsedExchangeAmt = Math.max(0, parseFloat(exchangeInput) || 0);
  const estimatedUsd = parsedExchangeAmt / 5;

  const handleOpenExchangeConfirm = () => {
    if (parsedExchangeAmt <= 0) {
      onShowToast('请输入兑换金元宝数量');
      return;
    }
    if (parsedExchangeAmt > goldIngots) {
      onShowToast('可用金元宝数量不足');
      return;
    }
    setPayPwdDigits([]);
    setIsPayPwdOpen(true);
  };

  const handleDigitInput = (d: string) => {
    if (payPwdDigits.length >= 6) return;
    setPayPwdDigits((prev) => [...prev, d]);
  };

  const handleSubmitPayPwd = () => {
    if (payPwdDigits.length < 6) {
      onShowToast('请输入完整的6位支付密码');
      return;
    }
    onExchangeIngots(parsedExchangeAmt);
    setIsPayPwdOpen(false);
    setPayPwdDigits([]);
    setExchangeInput('');
  };

  const handleBack = () => {
    if (page === 'ingotRecords') {
      onNavigate('ingotExchange');
      return;
    }
    if (page === 'addressForm') {
      onNavigate(returnPageAfterAddr || 'addressList');
      return;
    }
    if (page === 'addressList' && checkoutItems.length > 0 && returnPageAfterAddr === 'confirmOrder') {
      onNavigate('confirmOrder');
      return;
    }
    onClose();
  };

  const titleMap: Record<Exclude<MallSubPage, null>, string> = {
    ingotExchange: '金元宝兑换现金',
    ingotRecords: '金元宝明细',
    allCategories: '全部分类',
    favorites: '我的收藏',
    orders: '我的订单',
    confirmOrder: '确认订单',
    addressList: '地址管理',
    addressForm: editingAddressId ? '修改收货地址' : '新建收货地址',
  };

  const filteredIngotLedger = ingotLedger.filter((item) => {
    if (ingotFilter === '已获取') return item.type === 'earned';
    if (ingotFilter === '已消耗') return item.type === 'spent';
    return true;
  });

  const filteredCategoryProducts = products.filter((p) => {
    if (catFilter === '全部') return true;
    return p.categoryLabel === catFilter;
  });

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === '全部') return true;
    return o.status === orderFilter;
  });

  const checkoutTotal = checkoutItems.reduce(
    (sum, item) => sum + item.sku.price * item.quantity,
    0
  );

  return (
    <div className="absolute inset-0 z-50 bg-[#F4F6F9] flex flex-col overflow-hidden text-slate-900 select-none">
      {/* Subtle 2.5D Titanium Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-20 -right-12 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(168,85,247,0.10) 55%, transparent 80%)',
          }}
        />
      </div>

      {/* Top Navigation */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-3.5 pb-2.5 bg-white/88 backdrop-blur-md border-b border-[#E5EAF1] shrink-0">
        <button
          type="button"
          onClick={handleBack}
          className="w-8 h-8 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(30,64,175,0.16)] flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] active:scale-[0.94] transition-all cursor-pointer"
          aria-label="返回"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-sm font-bold text-slate-900">{titleMap[page]}</span>

        {page === 'ingotExchange' ? (
          <button
            type="button"
            onClick={() => onNavigate('ingotRecords')}
            className="relative overflow-hidden px-3 py-1 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.45)] active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="records" tone="dark" placement="right" />
            <span className="relative z-10">金元宝明细</span>
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
        {/* ================================================================= */}
        {/* 1. 金元宝兑换现金 (IMG_1385 / IMG_1389)                           */}
        {/* ================================================================= */}
        {page === 'ingotExchange' && (
          <div className="space-y-3.5">
            {/* Available Ingots Balance Card */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#DCE7FF] via-[#F2F6FF] to-[#FFF4DB] border border-white ring-1 ring-[#BFDBFE]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.25)] flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-600">我的可用金元宝</div>
                <div className="text-3xl font-extrabold tracking-tight text-slate-900 font-mono tabular-nums">
                  {goldIngots.toFixed(2)}
                </div>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-md border border-white ring-1 ring-amber-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-6px_rgba(245,158,11,0.35)] flex items-center justify-center">
                <IconGoldIngot25D className="w-10 h-10" />
              </div>
            </div>

            {/* Exchange Amount Input Card */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#DCE4F0] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">兑换数量</span>
                <button
                  type="button"
                  onClick={() => setExchangeInput(String(Math.floor(goldIngots)))}
                  className="text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  全部兑换
                </button>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-[#F4F6F9] border border-[#E2E8F0] focus-within:border-[#2563EB] focus-within:bg-white transition-all">
                <input
                  type="number"
                  min={0}
                  value={exchangeInput}
                  onChange={(e) => setExchangeInput(e.target.value)}
                  placeholder="请输入金元宝数量"
                  className="w-full text-lg font-extrabold text-slate-900 placeholder:text-sm placeholder:font-medium placeholder:text-slate-400 bg-transparent focus:outline-none font-mono tabular-nums"
                />
              </div>
              <div className="text-xs text-slate-500 font-medium tabular-nums">
                预计可兑换{' '}
                <span className="font-bold text-[#1D4ED8] font-mono">
                  {Number.isInteger(estimatedUsd) ? estimatedUsd : estimatedUsd.toFixed(2)} USD
                </span>
              </div>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={handleOpenExchangeConfirm}
              className={`relative overflow-hidden w-full py-3.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                parsedExchangeAmt > 0
                  ? 'bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_22px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98]'
                  : 'bg-white/90 text-slate-500 border border-white ring-1 ring-[#DCE4F0] shadow-2xs'
              }`}
            >
              <ButtonBgMotif
                kind="treasure"
                tone={parsedExchangeAmt > 0 ? 'dark' : 'light'}
                colorClass="text-amber-600"
                placement="wide"
              />
              <span className="relative z-10">立即兑换</span>
            </button>

            {/* Rules Card */}
            <div className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-2xs space-y-1.5">
              <div className="text-xs font-bold text-slate-900">兑换规则</div>
              <p className="text-xs text-slate-500 tabular-nums">— 5金元宝=1USD</p>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 2. 金元宝明细 (IMG_1386 / IMG_1387 / IMG_1388)                     */}
        {/* ================================================================= */}
        {page === 'ingotRecords' && (
          <div className="space-y-3">
            {/* 3-Tab Filter */}
            <div className="grid grid-cols-3 p-1 bg-white/90 rounded-full border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              {(['全部', '已获取', '已消耗'] as const).map((tab) => {
                const active = ingotFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setIngotFilter(tab)}
                    className={`relative overflow-hidden py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ButtonBgMotif
                      kind={tab === '已消耗' ? 'withdraw' : 'treasure'}
                      tone={active ? 'dark' : 'light'}
                      colorClass="text-[#1D4ED8]"
                      placement="right"
                    />
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#DCE4F0] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
              <div className="text-xs font-bold text-slate-900">2026年12月</div>
              {filteredIngotLedger.length === 0 ? (
                <EmptyCrystalIllustration label="暂无记录" />
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredIngotLedger.map((entry) => (
                    <div key={entry.id} className="py-3 first:pt-1 last:pb-1 flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white shadow-2xs ${
                          entry.type === 'earned'
                            ? 'bg-gradient-to-br from-amber-50 to-amber-100 ring-1 ring-amber-200/80'
                            : 'bg-gradient-to-br from-indigo-50 to-violet-100 ring-1 ring-indigo-200/80'
                        }`}
                      >
                        <IconGoldIngot25D className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-900 leading-snug">
                          {entry.title}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                          {entry.date}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`text-sm font-extrabold font-mono tabular-nums ${
                            entry.amount > 0 ? 'text-emerald-600' : 'text-slate-700'
                          }`}
                        >
                          {entry.amount > 0 ? `+${entry.amount}` : entry.amount}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                          余额: {entry.balanceAfter}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 3. 全部分类 (IMG_1396)                                            */}
        {/* ================================================================= */}
        {page === 'allCategories' && (
          <div className="space-y-3">
            {/* 4 Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(['全部', '商品', '日化用品', '奖励商品'] as const).map((cat) => {
                const active = catFilter === cat;
                const motif: ButtonMotifKind =
                  cat === '奖励商品' ? 'treasure' : cat === '日化用品' ? 'vip' : 'mall';
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatFilter(cat)}
                    className={`relative overflow-hidden px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                        : 'bg-white/95 text-slate-600 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD]'
                    }`}
                  >
                    <ButtonBgMotif
                      kind={motif}
                      tone={active ? 'dark' : 'light'}
                      colorClass="text-[#1D4ED8]"
                      placement="right"
                    />
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {filteredCategoryProducts.length === 0 ? (
              <EmptyCrystalIllustration label="该分类暂无商品" />
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {filteredCategoryProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(p);
                    }}
                    className="bg-white/95 rounded-2xl p-2 border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-14px_rgba(37,99,235,0.2)] flex flex-col justify-between cursor-pointer transition-all"
                  >
                    <div>
                      <div className="aspect-square rounded-xl overflow-hidden bg-[#F8FAFC] mb-2">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <h3 className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug min-h-[2.25rem]">
                        {p.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between pt-1.5">
                      <span className="text-xs font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                        {p.price.toFixed(0)} 金元宝
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(p);
                        }}
                        className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white border border-white/60 flex items-center justify-center active:scale-90 transition-all cursor-pointer"
                        title="加购物车"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 4. 我的收藏 (IMG_1390 / IMG_1402)                                 */}
        {/* ================================================================= */}
        {page === 'favorites' && (
          <>
            {favoriteProducts.length === 0 ? (
              <EmptyCrystalIllustration label="暂无收藏商品" />
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {favoriteProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(p);
                    }}
                    className="bg-white/95 rounded-2xl p-2.5 border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-14px_rgba(37,99,235,0.2)] flex flex-col justify-between cursor-pointer transition-all"
                  >
                    <div>
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F8FAFC] mb-2">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(p.id);
                          }}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/90 border border-white ring-1 ring-rose-200 flex items-center justify-center text-rose-500 active:scale-90 transition-all cursor-pointer"
                          title="取消收藏"
                        >
                          <Heart className="w-3 h-3 fill-rose-500" />
                        </button>
                      </div>
                      <h3 className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug">
                        {p.name}
                      </h3>
                    </div>
                    <div className="text-xs font-extrabold text-[#1D4ED8] font-mono tabular-nums pt-1.5">
                      {p.price.toFixed(0)} 金元宝
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ================================================================= */}
        {/* 5. 我的订单 (IMG_1391)                                            */}
        {/* ================================================================= */}
        {page === 'orders' && (
          <div className="space-y-3">
            {/* 5 Status Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {(['全部', '待发货', '待收货', '交易完成', '交易失败'] as const).map((st) => {
                const active = orderFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderFilter(st)}
                    className={`relative overflow-hidden px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                        : 'bg-white/95 text-slate-600 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD]'
                    }`}
                  >
                    <ButtonBgMotif
                      kind="records"
                      tone={active ? 'dark' : 'light'}
                      colorClass="text-[#1D4ED8]"
                      placement="right"
                    />
                    <span className="relative z-10">{st}</span>
                  </button>
                );
              })}
            </div>

            {filteredOrders.length === 0 ? (
              <EmptyCrystalIllustration label="暂无数据" />
            ) : (
              <div className="space-y-2.5">
                {filteredOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3.5 rounded-2xl bg-white/95 border border-white ring-1 ring-[#E2E8F2] shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[11px] pb-2 border-b border-slate-100">
                      <span className="font-mono text-slate-500 tabular-nums">{ord.id}</span>
                      <span className="text-[#1D4ED8] font-bold">{ord.status}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <img
                        src={ord.product.image}
                        alt={ord.product.name}
                        className="w-12 h-12 rounded-xl object-cover bg-[#F8FAFC]"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-900 truncate">
                          {ord.product.name}
                        </h4>
                        <span className="text-[11px] text-slate-500">
                          {ord.skuName} × {ord.quantity}
                        </span>
                        <div className="text-xs font-bold text-slate-900 mt-0.5 font-mono tabular-nums">
                          实付: {ord.total.toFixed(0)} 金元宝
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onShowToast('顺丰单号 SF1893478902 已发出')}
                        className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-white ring-1 ring-[#DCE4F0] hover:ring-[#1D4ED8] text-[11px] font-semibold text-[#1D4ED8] active:scale-95 transition-all cursor-pointer"
                      >
                        <ButtonBgMotif kind="records" colorClass="text-[#1D4ED8]" placement="right" />
                        <Truck className="relative z-10 w-3 h-3" />
                        <span className="relative z-10">查看物流</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 6. 确认订单 (IMG_1399)                                            */}
        {/* ================================================================= */}
        {page === 'confirmOrder' && (
          <div className="space-y-3 pb-16">
            {/* Shipping Address Card */}
            <button
              type="button"
              onClick={() => {
                setReturnPageAfterAddr('confirmOrder');
                onNavigate('addressList');
              }}
              className="relative overflow-hidden w-full text-left bg-white/95 rounded-2xl border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-between gap-3 active:scale-[0.99] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="mall" colorClass="text-[#1D4ED8]" placement="wide" />
              <div className="relative z-10 space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>收货地址</span>
                </div>
                {activeAddress ? (
                  <>
                    <div className="text-sm font-bold text-slate-900">
                      {activeAddress.receiver} · {activeAddress.phone}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {activeAddress.detail}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-sm font-bold text-slate-900">添加收货地址</div>
                    <div className="text-xs text-slate-500">请选择商品配送地址</div>
                  </>
                )}
              </div>
              <ChevronRight className="relative z-10 w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {/* Order Items Card */}
            <div className="space-y-2">
              {checkoutItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#E2E8F2] p-3.5 flex items-center gap-3 shadow-2xs"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-18 h-18 rounded-xl object-cover bg-[#F8FAFC] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        x{item.quantity}
                      </span>
                      <span className="text-sm font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                        {(item.sku.price * item.quantity).toFixed(0)} 金元宝
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 7. 地址管理 (IMG_1400)                                            */}
        {/* ================================================================= */}
        {page === 'addressList' && (
          <div className="space-y-3 pb-16">
            {addresses.length === 0 ? (
              <EmptyCrystalIllustration label="暂无收货地址，请新建" />
            ) : (
              addresses.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => {
                    onSelectAddress(addr.id);
                    if (returnPageAfterAddr === 'confirmOrder' && checkoutItems.length > 0) {
                      onNavigate('confirmOrder');
                    }
                  }}
                  className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-2.5 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 font-mono tabular-nums">
                      {addr.receiver ? `${addr.receiver} · ` : ''}
                      {addr.phone}
                    </span>
                    {selectedAddressId === addr.id && (
                      <span className="text-[10px] font-bold text-[#1D4ED8]">当前选用</span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{addr.detail}</div>
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSetDefaultAddress(addr.id);
                      }}
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          addr.isDefault
                            ? 'bg-emerald-500 text-white'
                            : 'border border-slate-300 bg-white'
                        }`}
                      >
                        {addr.isDefault && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      <span className={addr.isDefault ? 'text-emerald-600' : 'text-slate-500'}>
                        {addr.isDefault ? '已设为默认' : '设为默认'}
                      </span>
                    </button>
                    <div className="flex items-center gap-4 text-slate-500">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteAddress(addr.id);
                        }}
                        className="inline-flex items-center gap-1 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>删除</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditAddressForm(addr);
                        }}
                        className="inline-flex items-center gap-1 hover:text-[#1D4ED8] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>修改</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 8. 新建/修改收货地址 (IMG_1401)                                   */}
        {/* ================================================================= */}
        {page === 'addressForm' && (
          <div className="space-y-3 pb-16">
            <div className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#DCE4F0] divide-y divide-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] px-4">
              <div className="py-3.5 flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-slate-800 shrink-0">收货人</span>
                <input
                  type="text"
                  value={addrReceiver}
                  onChange={(e) => setAddrReceiver(e.target.value)}
                  placeholder="请输入姓名"
                  className="flex-1 text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
              </div>

              <div className="py-3.5 flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-slate-800 shrink-0">手机号码</span>
                <button
                  type="button"
                  onClick={() => setAddrPhoneCode((c) => (c === '+86' ? '+852' : '+86'))}
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-slate-800 shrink-0 cursor-pointer"
                >
                  <span>{addrPhoneCode}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                <input
                  type="tel"
                  value={addrPhone}
                  onChange={(e) => setAddrPhone(e.target.value)}
                  placeholder="请输入手机号"
                  className="flex-1 text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none tabular-nums"
                />
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <span className="w-16 text-xs font-semibold text-slate-800 shrink-0 pt-0.5">
                  详细地址
                </span>
                <textarea
                  rows={3}
                  value={addrDetail}
                  onChange={(e) => setAddrDetail(e.target.value)}
                  placeholder="请详细输入省、市、区、街道、小区、门牌号等"
                  className="flex-1 text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl border border-white ring-1 ring-[#DCE4F0] px-4 py-3.5 flex items-center justify-between shadow-2xs">
              <span className="text-xs font-semibold text-slate-800">设置为默认地址</span>
              <button
                type="button"
                onClick={() => setAddrDefault((v) => !v)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                  addrDefault ? 'bg-[#1D4ED8]' : 'bg-slate-200'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    addrDefault ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action Bars */}
      {page === 'confirmOrder' && (
        <div className="relative z-20 shrink-0 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-slate-500">合计:</span>
            <span className="text-xl font-extrabold text-[#1D4ED8] font-mono tabular-nums">
              {checkoutTotal.toFixed(0)}
            </span>
            <span className="text-xs font-bold text-slate-700">金元宝</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!activeAddress) {
                onShowToast('请先添加收货地址');
                openNewAddressForm('confirmOrder');
                return;
              }
              onConfirmOrderSubmit(activeAddress);
            }}
            className="relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="treasure" tone="dark" placement="wide" />
            <span className="relative z-10">金元宝兑换</span>
          </button>
        </div>
      )}

      {page === 'addressList' && (
        <div className="relative z-20 shrink-0 p-4 bg-white/90 backdrop-blur-md border-t border-[#E5EAF1]">
          <button
            type="button"
            onClick={() => openNewAddressForm('addressList')}
            className="relative overflow-hidden w-full py-3 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="mall" tone="dark" placement="wide" />
            <span className="relative z-10">新建收货地址</span>
          </button>
        </div>
      )}

      {page === 'addressForm' && (
        <div className="relative z-20 shrink-0 p-4 bg-white/90 backdrop-blur-md border-t border-[#E5EAF1]">
          <button
            type="button"
            onClick={() => {
              if (!addrReceiver.trim() || !addrPhone.trim() || !addrDetail.trim()) {
                onShowToast('请完整填写收货人、手机号码与详细地址');
                return;
              }
              onSaveAddress(
                {
                  receiver: addrReceiver.trim(),
                  phone: addrPhone.trim(),
                  province: '',
                  city: '',
                  district: '',
                  detail: addrDetail.trim(),
                  isDefault: addrDefault,
                },
                editingAddressId || undefined
              );
              onNavigate(returnPageAfterAddr || 'addressList');
            }}
            className="relative overflow-hidden w-full py-3 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="shield" tone="dark" placement="wide" />
            <span className="relative z-10">保存地址</span>
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* 6-Digit Payment Password Numeric Keypad Sheet (IMG_1389)          */}
      {/* ================================================================= */}
      {isPayPwdOpen && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-xs"
          onClick={() => setIsPayPwdOpen(false)}
        >
          <div
            className="w-full bg-white/98 rounded-t-3xl border-t border-white ring-1 ring-[#DCE4F0] shadow-[0_-18px_40px_rgba(15,23,42,0.18)] pt-4 pb-6 px-4 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() => setIsPayPwdOpen(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                取消
              </button>
              <span className="text-sm font-bold text-slate-900">请输入支付密码</span>
              <button
                type="button"
                onClick={handleSubmitPayPwd}
                className="text-xs font-bold text-[#1D4ED8] hover:underline cursor-pointer"
              >
                完成
              </button>
            </div>

            {/* 6 Digit Boxes */}
            <div className="grid grid-cols-6 gap-2 px-1">
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const filled = idx < payPwdDigits.length;
                const active = idx === payPwdDigits.length;
                return (
                  <div
                    key={idx}
                    className={`h-11 rounded-xl flex items-center justify-center font-bold text-lg bg-[#F8FAFC] border transition-all ${
                      active
                        ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20 bg-white'
                        : 'border-[#DCE4F0]'
                    }`}
                  >
                    {filled ? '●' : active ? <span className="w-0.5 h-5 bg-[#1D4ED8] animate-pulse" /> : ''}
                  </div>
                );
              })}
            </div>

            {/* 3x4 Keypad */}
            <div className="grid grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigitInput(digit)}
                  className="py-3 rounded-xl bg-[#F4F6F9] hover:bg-[#EFF6FF] border border-white ring-1 ring-[#E2E8F2] text-base font-bold text-slate-900 font-mono tabular-nums active:scale-[0.96] transition-all cursor-pointer"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleDigitInput('0')}
                className="col-span-2 py-3 rounded-xl bg-[#F4F6F9] hover:bg-[#EFF6FF] border border-white ring-1 ring-[#E2E8F2] text-base font-bold text-slate-900 font-mono tabular-nums active:scale-[0.96] transition-all cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setPayPwdDigits((prev) => prev.slice(0, -1))}
                className="py-3 rounded-xl bg-[#F4F6F9] hover:bg-rose-50 border border-white ring-1 ring-[#E2E8F2] text-slate-700 hover:text-rose-600 flex items-center justify-center active:scale-[0.96] transition-all cursor-pointer"
                aria-label="退格"
              >
                <Delete className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
