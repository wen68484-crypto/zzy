import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  Copy,
  FileText,
  X,
  Headphones,
  MessageCircle,
  CreditCard,
  ChevronDown,
  ShieldCheck,
  Send,
  Share2,
  Trophy,
  Coins,
  CheckCheck,
} from 'lucide-react';
import {
  MemberCardEmblem25D,
  DiamondPrivilegeCard25D,
  IconAccountCard25D,
  IconWalletVault25D,
  IconSwapTech25D,
  IconTxHistory25D,
  IconCalculator25D,
  IconAcademyBook25D,
  IconLuckyWheel25D,
  IconSmartphone25D,
  IconMail25D,
  IconBell25D,
  IconTreasurePot25D,
  IconCheckInCalendar25D,
  IconGoldIngot25D,
  ButtonBgMotif,
  ButtonMotifKind,
} from './TitaniumIcons';

export type FinanceSubPage =
  | 'account'
  | 'transactions'
  | 'jubao'
  | 'transfer'
  | 'recharge'
  | 'rechargeRecords'
  | 'academy'
  | 'lottery'
  | 'invite'
  | 'messages'
  | 'memberCard'
  | 'memberCardRecords'
  | null;

export type TransactionTab = '奖券明细' | '余额宝明细' | '签到明细' | '股权明细';

interface FinanceSubPagesModalProps {
  page: FinanceSubPage;
  initialTxTab?: TransactionTab;
  walletUsd: number;
  withdrawableUsd: number;
  totalIncomeUsd: number;
  goldIngots: number;
  usedGoldIngots: number;
  onClose: () => void;
  onNavigateFinance: (next: FinanceSubPage, txTab?: TransactionTab) => void;
  onOpenWithdraw: () => void;
  onOpenCalculator: () => void;
  onDeductWallet?: (amountUsd: number) => void;
  onShowToast: (msg: string) => void;
}

type MemberCardTier = '银卡' | '金卡' | '钻石卡' | '王者卡' | '王者上卡';

interface MemberCardRecordItem {
  id: string;
  title: string;
  amountUsd: string;
  purchaseTime: string;
  expireTime: string;
}

export const FinanceSubPagesModal: React.FC<FinanceSubPagesModalProps> = ({
  page,
  initialTxTab = '股权明细',
  walletUsd,
  withdrawableUsd,
  totalIncomeUsd,
  goldIngots,
  usedGoldIngots,
  onClose,
  onNavigateFinance,
  onOpenWithdraw,
  onOpenCalculator,
  onDeductWallet,
  onShowToast,
}) => {
  const [txTab, setTxTab] = useState<TransactionTab>(initialTxTab);
  const [academyTab, setAcademyTab] = useState<'知识学堂' | '交易所学堂' | '手机首页幻灯片'>('知识学堂');
  const [transferAmountUsd, setTransferAmountUsd] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [receiverAccount, setReceiverAccount] = useState('');
  const [usdtAmt, setUsdtAmt] = useState('1');
  const [isUsdtToCny, setIsUsdtToCny] = useState(true);
  const [isRechargeMethodOpen, setIsRechargeMethodOpen] = useState(false);
  const [selectedRechargeMethod, setSelectedRechargeMethod] = useState<string | null>(null);
  const [rechargeAmt, setRechargeAmt] = useState('');
  const [rechargeRecordFilter, setRechargeRecordFilter] = useState<'全部' | '成功' | '失败'>('全部');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedDateFilter, setSelectedDateFilter] = useState<string | null>(null);
  const [pickerYear, setPickerYear] = useState(2026);
  const [pickerMonth, setPickerMonth] = useState(12);
  const [pickerDay, setPickerDay] = useState(14);
  const [memberCardTab, setMemberCardTab] = useState<MemberCardTier>('金卡');
  const [memberCardStatusMap, setMemberCardStatusMap] = useState<
    Record<MemberCardTier, { activated: boolean; expireAt: string | null }>
  >({
    银卡: { activated: true, expireAt: '2027-01-01 09:47:55' },
    金卡: { activated: true, expireAt: '2027-01-14 01:53:20' },
    钻石卡: { activated: true, expireAt: '2027-01-14 01:53:20' },
    王者卡: { activated: false, expireAt: null },
    王者上卡: { activated: false, expireAt: null },
  });
  const [memberCardRecords, setMemberCardRecords] = useState<MemberCardRecordItem[]>([
    {
      id: 'card-rec-1',
      title: '购买了钻石卡',
      amountUsd: '30.00 USD',
      purchaseTime: '2026-12-15 01:53:20',
      expireTime: '2027-01-14 01:53:20',
    },
    {
      id: 'card-rec-2',
      title: '购买了金卡',
      amountUsd: '20.00 USD',
      purchaseTime: '2026-12-12 09:47:55',
      expireTime: '2027-01-01 09:47:55',
    },
    {
      id: 'card-rec-3',
      title: '购买了银卡',
      amountUsd: '8.00 USD',
      purchaseTime: '2026-12-11 01:21:46',
      expireTime: '2026-12-21 01:21:46',
    },
  ]);
  const [dialogInfo, setDialogInfo] = useState<{ title: string; body: string } | null>(null);

  React.useEffect(() => {
    setTxTab(initialTxTab);
  }, [initialTxTab]);

  React.useEffect(() => {
    setIsRechargeMethodOpen(false);
    setSelectedRechargeMethod(null);
    setRechargeAmt('');
    setRechargeRecordFilter('全部');
    setIsDatePickerOpen(false);
    setSelectedDateFilter(null);
  }, [page]);

  if (!page) return null;

  const parsedUsdt = parseFloat(usdtAmt) || 0;
  const convertedCny = (isUsdtToCny ? parsedUsdt * 6.61 : parsedUsdt / 6.61).toFixed(2);
  const transferCny = ((parseFloat(transferAmountUsd) || 0) * 6.62).toFixed(2);

  const rechargeMethods = [
    {
      id: 'cs',
      label: '在线客服充值',
      badgeBg: 'bg-slate-900 text-white',
      iconType: 'headset' as const,
      hint: '请联系专属在线客服获取最新收款通道与入账指引。',
    },
    {
      id: 'wechat',
      label: '微信在线充值',
      badgeBg: 'bg-[#07C160] text-white',
      iconType: 'wechat' as const,
      hint: '支持微信快捷支付充值，实时匹配通道自动核验入账。',
    },
    {
      id: 'usdt-auto',
      label: 'USDT在线充值(自动到账)',
      badgeBg: 'bg-[#10B981] text-white',
      iconType: 'usdt' as const,
      hint: '仅支持 TRC20 网络，最低 50 USDT，链上确认后自动到账。',
    },
    {
      id: 'usdt-manual',
      label: 'USDT充值凭证提交(人工充值)',
      badgeBg: 'bg-[#F97316] text-white',
      iconType: 'usdt' as const,
      hint: '转账前请先联系客服确认最新 TRC20 收款地址，并上传转账凭证。',
    },
    {
      id: 'alipay',
      label: '支付宝在线充值',
      badgeBg: 'bg-[#1677FF] text-white',
      iconType: 'alipay' as const,
      hint: '支持支付宝在线充值，请按订单页面提示金额足额付款。',
    },
    {
      id: 'unionpay',
      label: '银联充值凭证提交(人工充值)',
      badgeBg: 'bg-[#F97316] text-white',
      iconType: 'unionpay' as const,
      hint: '银联人工充值最低 100 起，付款后请提交转账回执凭证审核。',
    },
  ];
  const activeRechargeMethod = rechargeMethods.find((m) => m.label === selectedRechargeMethod) || null;

  return (
    <div className="absolute inset-0 z-50 bg-[#F4F6F9] flex flex-col overflow-hidden text-slate-900 select-none">
      {/* Subtle 2.5D Background Aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-20 right-[-30px] w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(168,85,247,0.10) 55%, transparent 80%)',
          }}
        />
        <img
          src="/assets/official_logo.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-10 w-52 h-52 object-contain opacity-12"
        />
      </div>

      {/* Top Navigation */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-3.5 pb-2.5 bg-white/85 backdrop-blur-md border-b border-[#E5EAF1] shrink-0">
        <button
          onClick={() => {
            if (page === 'rechargeRecords') {
              onNavigateFinance('recharge');
              return;
            }
            if (page === 'memberCardRecords') {
              onNavigateFinance('memberCard');
              return;
            }
            onClose();
          }}
          className="w-8 h-8 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(30,64,175,0.16)] flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] active:scale-[0.94] transition-all cursor-pointer"
          aria-label="返回"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-sm font-bold text-slate-900">
          {page === 'account' && '账户详情'}
          {page === 'transactions' && '交易明细'}
          {page === 'jubao' && '聚宝盆'}
          {page === 'transfer' && '转账'}
          {page === 'recharge' && '在线充值'}
          {page === 'rechargeRecords' && '充值记录'}
          {page === 'academy' && '知识学堂'}
          {page === 'lottery' && '幸运抽大奖'}
          {page === 'invite' && '邀请好友加入智臻源'}
          {page === 'messages' && '站内信'}
          {page === 'memberCard' && '会员卡购买'}
          {page === 'memberCardRecords' && '购卡记录'}
        </span>

        {page === 'account' && (
          <button
            onClick={() => onNavigateFinance('transactions', '奖券明细')}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="records" tone="dark" placement="right" />
            <FileText className="relative z-10 w-3 h-3" />
            <span className="relative z-10">交易记录</span>
          </button>
        )}
        {page === 'transactions' && (
          <button
            onClick={() => onShowToast('当前显示全部日期明细')}
            className="w-8 h-8 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(37,99,235,0.18)] flex items-center justify-center text-[#1D4ED8] active:scale-[0.94] transition-all cursor-pointer"
            title="日期筛选"
          >
            <IconCheckInCalendar25D className="w-4 h-4" />
          </button>
        )}
        {page === 'transfer' && (
          <button
            onClick={() => setDialogInfo({ title: '转账记录', body: '暂无历史转账记录。' })}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="records" tone="dark" placement="right" />
            <FileText className="relative z-10 w-3 h-3" />
            <span className="relative z-10">转账记录</span>
          </button>
        )}
        {page === 'recharge' && (
          <button
            onClick={() => onNavigateFinance('rechargeRecords')}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="records" tone="dark" placement="right" />
            <FileText className="relative z-10 w-3 h-3" />
            <span className="relative z-10">充值记录</span>
          </button>
        )}
        {page === 'lottery' && (
          <button
            onClick={() => setDialogInfo({ title: '中奖记录', body: '暂无中奖记录。' })}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-500 to-orange-500 border border-white/35 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(245,158,11,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="lottery" tone="dark" placement="right" />
            <Trophy className="relative z-10 w-3 h-3" />
            <span className="relative z-10">中奖记录</span>
          </button>
        )}
        {page === 'messages' && (
          <button
            onClick={() => onShowToast('已全部设为已读')}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="mail" tone="dark" placement="right" />
            <CheckCheck className="relative z-10 w-3 h-3" />
            <span className="relative z-10">全部已读</span>
          </button>
        )}
        {page === 'memberCard' && (
          <button
            onClick={() => onNavigateFinance('memberCardRecords')}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="vip" tone="dark" placement="right" />
            <CreditCard className="relative z-10 w-3 h-3" />
            <span className="relative z-10">购卡记录</span>
          </button>
        )}
        {(page === 'jubao' ||
          page === 'academy' ||
          page === 'invite' ||
          page === 'rechargeRecords' ||
          page === 'memberCardRecords') && <div className="w-8" />}
      </div>

      {/* Scrollable Body */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
        {/* =============================================================== */}
        {/* 1. 账户详情 (IMG_1280 / IMG_1308)                                */}
        {/* =============================================================== */}
        {page === 'account' && (
          <>
            <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] grid grid-cols-2 gap-3 overflow-hidden">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(29,78,216,0.22)] flex items-center justify-center shrink-0">
                  <IconAccountCard25D className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">可用余额(USD)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
                    {walletUsd.toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(29,78,216,0.22)] flex items-center justify-center shrink-0">
                  <IconWalletVault25D className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">提现余额(USD)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
                    {withdrawableUsd.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onOpenWithdraw}
                className="relative overflow-hidden py-2.5 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-xs font-bold text-[#1D4ED8] flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.2)] active:scale-[0.97] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="withdraw" colorClass="text-[#1D4ED8]" placement="wide" />
                <ArrowUpRight className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">提现</span>
              </button>
              <button
                onClick={() => onNavigateFinance('recharge')}
                className="relative overflow-hidden py-2.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-[#0284C7] border border-white/30 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(16,185,129,0.48)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="deposit" tone="dark" placement="wide" />
                <ArrowDownLeft className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">充值</span>
              </button>
            </div>

            <div className="text-center text-sm font-bold text-slate-900">账户明细</div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: '累计投资(USD)', value: '0.00', motif: 'chart' as ButtonMotifKind },
                { label: '在投投资(USD)', value: '0.00', motif: 'chart' as ButtonMotifKind },
                { label: '正在提现(USD)', value: '0.00', motif: 'withdraw' as ButtonMotifKind },
                { label: '综合提现(USD)', value: '0.00', motif: 'withdraw' as ButtonMotifKind, hasArrow: true, onClick: () => onNavigateFinance('transactions', '奖券明细') },
                { label: '待收分红(USD)', value: '0.00', motif: 'records' as ButtonMotifKind },
                { label: '已收分红(USD)', value: '0.00', motif: 'medal' as ButtonMotifKind },
                { label: '可用金元宝(个)', value: String(Math.round(goldIngots)), motif: 'treasure' as ButtonMotifKind, isIngot: true },
                { label: '已用金元宝(个)', value: String(usedGoldIngots), motif: 'treasure' as ButtonMotifKind, isIngot: true },
                { label: '综合充值(USD)', value: '50000.00', motif: 'deposit' as ButtonMotifKind, hasArrow: true, onClick: () => onNavigateFinance('recharge') },
                { label: '累计收益(USD)', value: totalIncomeUsd.toFixed(2), motif: 'chart' as ButtonMotifKind },
                { label: '余额宝余额(USD)', value: '0.00', motif: 'treasure' as ButtonMotifKind },
                { label: '余额宝收益(USD)', value: '0.00', motif: 'treasure' as ButtonMotifKind, hasArrow: true, onClick: () => onNavigateFinance('jubao') },
              ].map((cell) => (
                <button
                  key={cell.label}
                  onClick={cell.onClick}
                  className="group relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-2xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-3.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-10px_rgba(30,64,175,0.12)] flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind={cell.motif} colorClass="text-[#1D4ED8]" placement="right" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                        {cell.value}
                      </span>
                      {cell.isIngot && <IconGoldIngot25D className="w-4 h-4 shrink-0" />}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-1">{cell.label}</div>
                  </div>
                  {cell.hasArrow && (
                    <span className="relative z-10 w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/70 flex items-center justify-center text-[#1D4ED8] group-hover:bg-[#DBEAFE] transition-colors shrink-0">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Full-width cards matching IMG_1363 */}
            <div className="space-y-2.5">
              <button
                onClick={() => onNavigateFinance('transactions', '奖券明细')}
                className="group relative overflow-hidden w-full bg-white/90 backdrop-blur-sm rounded-2xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-3.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-10px_rgba(30,64,175,0.12)] flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="chart" colorClass="text-[#1D4ED8]" placement="wide" />
                <div className="relative z-10">
                  <div className="text-base font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                    {Math.max(0, totalIncomeUsd - withdrawableUsd).toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">奖励与收益到投资余额(USD)</div>
                </div>
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/70 flex items-center justify-center text-[#1D4ED8] group-hover:bg-[#DBEAFE] transition-colors shrink-0">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                onClick={() => onNavigateFinance('transactions', '奖券明细')}
                className="group relative overflow-hidden w-full bg-white/90 backdrop-blur-sm rounded-2xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-3.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-10px_rgba(30,64,175,0.12)] flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="withdraw" colorClass="text-[#1D4ED8]" placement="wide" />
                <div className="relative z-10">
                  <div className="text-base font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                    {withdrawableUsd.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">奖励与收益到提现余额(USD)</div>
                </div>
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/70 flex items-center justify-center text-[#1D4ED8] group-hover:bg-[#DBEAFE] transition-colors shrink-0">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            {/* Bottom explanatory text block verbatim from IMG_1363 */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-white ring-1 ring-[#E5EAF1] p-4 shadow-2xs text-[11px] text-slate-600 leading-relaxed space-y-1">
              <p>累计收益包含从平台进入到投资余额和提现余额的奖励和收益，以及余额宝的收益合计！（下文仅列举部分规定，以平台实际规定为准）</p>
              <p className="font-semibold text-slate-800 pt-1">投资余额包含：</p>
              <p>1 自己注册实名的奖励</p>
              <p>2 直推一级会员实名认证的奖励</p>
              <p>3 签到的奖励</p>
              <p>4 直接提现（划转）到投资余额的奖励</p>
              <p>5 选择USDT充值的奖励（有此项奖励才会统计）等</p>
              <p className="font-semibold text-slate-800 pt-1">提现余额包含：</p>
              <p>1 投资项目获得的收益</p>
              <p>2 推荐下级会员投资成功获得的推广奖励</p>
              <p>3 推荐下级会员投资收益获得的管道收益</p>
              <p>4 转盘抽中的现金红包</p>
              <p>5 使用积分兑换的现金</p>
              <p>6 使用转账功能获得的相关奖励</p>
              <p>7 成为高级会员额外的叠加利率收益</p>
              <p>8 成为团队长的对应奖励等</p>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 2. 交易明细 (IMG_1300)                                           */}
        {/* =============================================================== */}
        {page === 'transactions' && (
          <>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {(['奖券明细', '余额宝明细', '签到明细', '股权明细'] as const).map((tab) => {
                const tabMotif: ButtonMotifKind =
                  tab === '奖券明细'
                    ? 'ticket'
                    : tab === '余额宝明细'
                    ? 'treasure'
                    : tab === '签到明细'
                    ? 'checkin'
                    : 'equity';
                return (
                  <button
                    key={tab}
                    onClick={() => setTxTab(tab)}
                    className={`relative overflow-hidden px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all active:scale-[0.96] cursor-pointer ${
                      txTab === tab
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-5px_rgba(29,78,216,0.45)]'
                        : 'bg-white/95 text-slate-600 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]'
                    }`}
                  >
                    <ButtonBgMotif
                      kind={tabMotif}
                      tone={txTab === tab ? 'dark' : 'light'}
                      colorClass="text-[#1D4ED8]"
                      placement="right"
                    />
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] py-20 flex flex-col items-center justify-center gap-3 text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(30,64,175,0.14)]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-8px_rgba(37,99,235,0.24)] flex items-center justify-center">
                <IconTxHistory25D className="w-8 h-8" />
              </div>
              <span className="text-xs font-medium">暂无相关记录</span>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 3. 聚宝盆 (IMG_1301 / IMG_1304)                                  */}
        {/* =============================================================== */}
        {page === 'jubao' && (
          <>
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-600">聚宝盆余额(USD)</div>
                  <div className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums mt-1">0</div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/95 border border-white ring-1 ring-amber-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-8px_rgba(217,119,6,0.3)] flex items-center justify-center">
                  <IconTreasurePot25D className="w-7 h-7" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/80">
                <div>
                  <div className="text-[10px] text-slate-500">提现余额(USD)</div>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">0</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">累计收益(USD)</div>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">0</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">聚宝盆日复利利率</div>
                  <div className="text-sm font-bold text-[#1D4ED8] font-mono tabular-nums mt-0.5">0%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => onShowToast('当前聚宝盆余额为 0 USD')}
                  className="relative overflow-hidden py-2.5 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-xs font-bold text-[#1D4ED8] inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.2)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="withdraw" colorClass="text-[#1D4ED8]" placement="wide" />
                  <ArrowUpRight className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">转出</span>
                </button>
                <button
                  onClick={() => setDialogInfo({ title: '转入聚宝盆', body: '可用余额可用于转入聚宝盆，按日复利自动计息。' })}
                  className="relative overflow-hidden py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-500 to-orange-500 border border-white/35 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-6px_rgba(245,158,11,0.48)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="treasure" tone="dark" placement="wide" />
                  <Coins className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">转入</span>
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-[#EFF6FF] via-[#E8EFFF] to-[#DCE7FF] border border-white ring-1 ring-[#DCE4F0]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-10px_rgba(37,99,235,0.18)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/95 border border-white ring-1 ring-[#DCE4F0] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-6px_rgba(37,99,235,0.25)]">
                  <IconCalculator25D className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-slate-900">复利计算器</span>
              </div>
              <button
                onClick={onOpenCalculator}
                className="relative overflow-hidden px-3.5 py-1.5 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.22)] active:scale-[0.97] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="calculator" colorClass="text-[#1D4ED8]" placement="right" />
                <IconCalculator25D className="relative z-10 w-4 h-4" />
                <span className="relative z-10">计算未来收益</span>
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900">资金明细</h3>
              <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] py-14 flex flex-col items-center justify-center gap-3 text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/60 flex items-center justify-center">
                  <IconTxHistory25D className="w-7 h-7" />
                </div>
                <span className="text-xs font-medium">暂无记录</span>
              </div>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 4. 转账 (IMG_1305)                                               */}
        {/* =============================================================== */}
        {page === 'transfer' && (
          <>
            <div className="rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/25 text-white px-4 py-3 flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_20px_-8px_rgba(29,78,216,0.45)]">
              <span className="text-xs font-semibold tabular-nums">我的收款账号：92898576</span>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('92898576');
                  onShowToast('已复制收款账号：92898576');
                }}
                className="p-1.5 rounded-full bg-white/20 border border-white/35 hover:bg-white/30 active:scale-[0.94] transition-all cursor-pointer"
                title="复制账号"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">转账金额</span>
                <span className="text-[11px] text-slate-400">请输入对方收到的金额</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <input
                  type="number"
                  value={transferAmountUsd}
                  onChange={(e) => setTransferAmountUsd(e.target.value)}
                  placeholder="请输入金额"
                  className="w-full text-lg font-bold text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-300 font-mono tabular-nums"
                />
                <span className="text-xs font-bold text-slate-600 ml-2">USD</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                <span>实际转出 {transferCny} CNY</span>
                <span>1 USD = 6.62 CNY</span>
              </div>
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">收款人信息</span>
                <button
                  onClick={() => onShowToast('暂无历史收款人')}
                  className="relative overflow-hidden px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-[11px] font-semibold text-[#1D4ED8] active:scale-[0.96] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="team" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">历史收款人</span>
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-600">收款人姓名</label>
                <input
                  type="text"
                  value={receiverName}
                  onChange={(e) => setReceiverName(e.target.value)}
                  placeholder="请输入会员姓名"
                  className="w-full px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-600">收款人收款账号</label>
                <input
                  type="text"
                  value={receiverAccount}
                  onChange={(e) => setReceiverAccount(e.target.value)}
                  placeholder="请输入会员的收款账号"
                  className="w-full px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-600">收款方式</label>
                <button
                  onClick={() => onShowToast('默认接收方式：可用余额')}
                  className="relative overflow-hidden w-full px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-xs text-slate-600 flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="account" colorClass="text-[#1D4ED8]" placement="wide" />
                  <span className="relative z-10">请选择接收方式</span>
                  <ChevronRight className="relative z-10 w-4 h-4 text-[#1D4ED8]" />
                </button>
              </div>
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">转出方式</span>
                <span className="text-[10px] text-slate-500 tabular-nums">
                  提现余额 {withdrawableUsd.toFixed(2)} USD，可用余额 {walletUsd.toFixed(2)} USD
                </span>
              </div>
              <button
                onClick={() => onShowToast('可选择提现余额或可用余额转出')}
                className="relative overflow-hidden w-full px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-xs text-slate-600 flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="transfer" colorClass="text-[#1D4ED8]" placement="wide" />
                <span className="relative z-10">请选择接收方式</span>
                <ChevronRight className="relative z-10 w-4 h-4 text-[#1D4ED8]" />
              </button>
            </div>

            <button
              onClick={() => {
                if (!transferAmountUsd || !receiverName || !receiverAccount) {
                  onShowToast('请完整填写转账金额与收款人信息');
                  return;
                }
                onShowToast('转账申请已提交');
              }}
              className="relative overflow-hidden w-full py-3 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] border border-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(79,70,229,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="transfer" tone="dark" placement="wide" />
              <Send className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10">申请转账</span>
            </button>
          </>
        )}

        {/* =============================================================== */}
        {/* 5. 在线充值 (IMG_1306)                                           */}
        {/* =============================================================== */}
        {page === 'recharge' && (
          <>
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(29,78,216,0.22)] flex items-center justify-center shrink-0">
                  <IconAccountCard25D className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">可用余额(USD)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
                    {walletUsd.toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(29,78,216,0.22)] flex items-center justify-center shrink-0">
                  <IconWalletVault25D className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">提现余额(USD)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
                    {withdrawableUsd.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* 外币换算工具 */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">外币换算工具</span>
                <span className="text-[11px] text-[#1D4ED8]">输入后即可自动换算</span>
              </div>

              <div className="relative space-y-2">
                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <input
                    type="number"
                    value={usdtAmt}
                    onChange={(e) => setUsdtAmt(e.target.value)}
                    className="w-full text-sm font-bold text-slate-900 bg-transparent focus:outline-none font-mono tabular-nums"
                  />
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      isUsdtToCny ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    <span className="font-extrabold">{isUsdtToCny ? '₮' : '¥'}</span>
                    <span>{isUsdtToCny ? 'USDT' : 'CNY'}</span>
                  </span>
                </div>

                <div className="flex justify-center -my-1">
                  <button
                    type="button"
                    onClick={() => setIsUsdtToCny((prev) => !prev)}
                    className="w-8 h-8 rounded-full bg-white border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(37,99,235,0.28)] active:scale-[0.92] transition-all cursor-pointer"
                    aria-label="切换换算方向"
                  >
                    <IconSwapTech25D className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-sm font-bold text-slate-900 font-mono tabular-nums">{convertedCny}</span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      isUsdtToCny ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    <span className="font-extrabold">{isUsdtToCny ? '¥' : '₮'}</span>
                    <span>{isUsdtToCny ? 'CNY' : 'USDT'}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-900">选择充值方式</div>
              <button
                type="button"
                onClick={() => setIsRechargeMethodOpen(true)}
                className="relative overflow-hidden w-full px-4 py-3 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(30,64,175,0.16)] text-xs font-semibold text-slate-800 flex items-center justify-between active:scale-[0.99] cursor-pointer transition-all"
              >
                <ButtonBgMotif kind="deposit" colorClass="text-emerald-600" placement="wide" />
                <span className={`relative z-10 ${activeRechargeMethod ? 'text-slate-900' : 'text-slate-500'}`}>
                  {activeRechargeMethod ? activeRechargeMethod.label : '请选择充值方式'}
                </span>
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/70 flex items-center justify-center text-[#1D4ED8]">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            {activeRechargeMethod && (
              <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#DCE4F0] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{activeRechargeMethod.label}</span>
                  <button
                    type="button"
                    onClick={() => setIsRechargeMethodOpen(true)}
                    className="relative overflow-hidden px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-[11px] font-semibold text-[#1D4ED8] active:scale-[0.96] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="transfer" colorClass="text-[#1D4ED8]" placement="right" />
                    <span className="relative z-10">切换方式</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{activeRechargeMethod.hint}</p>
                {activeRechargeMethod.id !== 'cs' && (
                  <div className="flex items-center justify-between px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0]">
                    <input
                      type="number"
                      value={rechargeAmt}
                      onChange={(e) => setRechargeAmt(e.target.value)}
                      placeholder={
                        activeRechargeMethod.id.startsWith('usdt')
                          ? '请输入充值金额 (最低 50 USDT)'
                          : '请输入充值金额 (最低 100 CNY)'
                      }
                      className="w-full text-xs font-semibold text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400 font-mono tabular-nums"
                    />
                    <span className="text-[11px] font-bold text-slate-500 ml-2 shrink-0">
                      {activeRechargeMethod.id.startsWith('usdt') ? 'USDT' : 'CNY'}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (activeRechargeMethod.id === 'cs') {
                      onShowToast('正在为您接入在线充值专席客服');
                      return;
                    }
                    if (!rechargeAmt || parseFloat(rechargeAmt) <= 0) {
                      onShowToast('请输入有效的充值金额');
                      return;
                    }
                    onShowToast(`已生成「${activeRechargeMethod.label}」充值订单`);
                  }}
                  className="relative overflow-hidden w-full py-2.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-[#0284C7] border border-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(16,185,129,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind={activeRechargeMethod.id === 'cs' ? 'mail' : 'deposit'} tone="dark" placement="wide" />
                  {activeRechargeMethod.id === 'cs' ? (
                    <Headphones className="relative z-10 w-3.5 h-3.5" />
                  ) : (
                    <ShieldCheck className="relative z-10 w-3.5 h-3.5" />
                  )}
                  <span className="relative z-10">{activeRechargeMethod.id === 'cs' ? '联系在线客服充值' : '立即提交充值'}</span>
                </button>
              </div>
            )}

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E5EAF1] p-4 shadow-2xs space-y-2 text-[11px] text-slate-600 leading-relaxed">
              <div className="font-bold text-slate-800">温馨提示：</div>
              <p>1：充值时间为09:00-22:00</p>
              <p>2：平台仅支持TRC链（波场链）的USDT充值，每次充值金额最低为50 USDT，银联充值（人工充值）最低100起</p>
              <p>3：每次进行USDT充值（人工充值）必须先联系客服获取最新的收款钱包地址付款，否则充值订单不予审核。请知悉！</p>
              <p>4：提现余额可通过平台直接划转到投资余额继续投资，并且可获得划转金额1%的奖励（奖励金额只计算整数部分，小数点后的奖励金额不计算），划转到投资余额等同于充值，如需划转请移步到提现页面选择提现到投资余额即可。</p>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 5b. 充值记录 (IMG_1368)                                          */}
        {/* =============================================================== */}
        {page === 'rechargeRecords' && (() => {
          const records = [
            {
              id: '1214165346172',
              title: 'USDT充值凭证提交(人工充值)',
              status: '成功' as const,
              actualAmountUsd: '50000',
              rechargeAmount: '50000 USDT',
              fee: '0 USD',
              time: '2026-12-14 16:53:46',
              orderNo: '1214165346172',
            },
          ];
          const filteredRecords = records.filter((r) => {
            const matchesStatus =
              rechargeRecordFilter === '全部' ? true : r.status === rechargeRecordFilter;
            const matchesDate = selectedDateFilter ? r.time.startsWith(selectedDateFilter) : true;
            return matchesStatus && matchesDate;
          });

          return (
            <>
              {/* 累计充值摘要卡 */}
              <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white p-5 shadow-[0_12px_28px_-12px_rgba(37,99,235,0.18)] space-y-2">
                <div className="text-xs text-slate-500 font-medium">累计成功充值(USD)</div>
                <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums tracking-tight">
                  50000.00
                </div>
                <div className="pt-1 text-xs text-slate-500 flex items-center gap-1.5 tabular-nums">
                  <span>充值失败金额(USD)</span>
                  <span className="font-bold text-slate-800 font-mono">0.00</span>
                </div>
              </div>

              {/* 充值明细标题与筛选 */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-bold text-slate-900">充值明细</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedDateFilter) {
                        setSelectedDateFilter(null);
                        setRechargeRecordFilter('全部');
                        return;
                      }
                      setRechargeRecordFilter((prev) =>
                        prev === '全部' ? '成功' : prev === '成功' ? '失败' : '全部',
                      );
                    }}
                    className="relative overflow-hidden px-3 py-1 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-xs font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(37,99,235,0.2)] active:scale-[0.96] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="records" colorClass="text-[#1D4ED8]" placement="right" />
                    <span className="relative z-10">{rechargeRecordFilter}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedDateFilter) {
                        const [y, m, d] = selectedDateFilter.split('-').map(Number);
                        if (y && m && d) {
                          setPickerYear(y);
                          setPickerMonth(m);
                          setPickerDay(d);
                        }
                      } else {
                        setPickerYear(2026);
                        setPickerMonth(12);
                        setPickerDay(14);
                      }
                      setIsDatePickerOpen(true);
                    }}
                    className={`relative overflow-hidden px-3 py-1 rounded-full bg-white/95 border border-white text-xs font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center gap-1 active:scale-[0.96] transition-all cursor-pointer ${
                      selectedDateFilter
                        ? 'ring-1 ring-[#1D4ED8] text-[#1D4ED8] font-semibold'
                        : 'ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-slate-600'
                    }`}
                  >
                    <ButtonBgMotif kind="checkin" colorClass="text-[#1D4ED8]" placement="right" />
                    <span className="relative z-10">{selectedDateFilter || '按日期筛选'}</span>
                    <ChevronDown className="relative z-10 w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* 记录列表 */}
              {filteredRecords.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E5EAF1] py-10 text-center text-xs text-slate-400 shadow-2xs">
                  暂无符合条件的充值记录
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-white rounded-3xl border border-[#DCE4F0] p-4 shadow-[0_8px_24px_-12px_rgba(37,99,235,0.12)] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          <div className="text-sm font-bold text-slate-900 leading-snug">
                            {rec.title}
                          </div>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                            {rec.status}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-base font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                            +{rec.actualAmountUsd} USD
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">实际到账金额</div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 divide-y divide-slate-100 text-xs">
                        <div className="py-2 flex items-center justify-between">
                          <span className="text-slate-500">充值金额</span>
                          <span className="font-semibold text-slate-900 font-mono tabular-nums">
                            {rec.rechargeAmount}
                          </span>
                        </div>
                        <div className="py-2 flex items-center justify-between">
                          <span className="text-slate-500">手续费</span>
                          <span className="font-semibold text-slate-900 font-mono tabular-nums">
                            {rec.fee}
                          </span>
                        </div>
                        <div className="py-2 flex items-center justify-between">
                          <span className="text-slate-500">充值时间</span>
                          <span className="font-semibold text-slate-900 font-mono tabular-nums">
                            {rec.time}
                          </span>
                        </div>
                        <div className="pt-2 flex items-center justify-between">
                          <span className="text-slate-500">订单编号</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(rec.orderNo);
                              onShowToast('已复制订单编号');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] font-semibold text-slate-900 font-mono tabular-nums hover:text-[#1D4ED8] active:scale-[0.96] transition-all cursor-pointer"
                            title="点击复制订单编号"
                          >
                            <span>{rec.orderNo}</span>
                            <Copy className="w-3 h-3 text-slate-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          );
        })()}

        {/* =============================================================== */}
        {/* 6. 知识学堂 (IMG_1309)                                           */}
        {/* =============================================================== */}
        {page === 'academy' && (
          <>
            <div className="grid grid-cols-3 p-1 bg-white/90 backdrop-blur-sm border border-white ring-1 ring-[#E2E8F2] rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              {(['知识学堂', '交易所学堂', '手机首页幻灯片'] as const).map((tab) => {
                const tabMotif: ButtonMotifKind =
                  tab === '知识学堂' ? 'academy' : tab === '交易所学堂' ? 'chart' : 'mall';
                return (
                  <button
                    key={tab}
                    onClick={() => setAcademyTab(tab)}
                    className={`relative overflow-hidden py-2 text-[11px] font-semibold rounded-xl transition-all active:scale-[0.97] cursor-pointer ${
                      academyTab === tab
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <ButtonBgMotif
                      kind={tabMotif}
                      tone={academyTab === tab ? 'dark' : 'light'}
                      colorClass="text-[#1D4ED8]"
                      placement="right"
                    />
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            {academyTab === '知识学堂' ? (
              <div className="space-y-2.5">
                {[
                  '新闻 94号',
                  'ABC APP使用教程(视频)',
                  '测试学堂1号',
                  '欧易交易所高级实名认证教程',
                ].map((title) => (
                  <button
                    key={title}
                    onClick={() => setDialogInfo({ title, body: `${title} — 正在加载课程详情内容。` })}
                    className="group relative overflow-hidden w-full bg-white/95 rounded-2xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-10px_rgba(30,64,175,0.12)] space-y-2.5 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <ButtonBgMotif kind="academy" colorClass="text-[#1D4ED8]" placement="wide" />
                    <div className="relative z-10 flex items-center gap-2.5 text-sm font-bold text-slate-900">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#DCE4F0] flex items-center justify-center shrink-0">
                        <IconAcademyBook25D className="w-4 h-4" />
                      </span>
                      <span>{title}</span>
                    </div>
                    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold text-[#1D4ED8]">
                      <span>查看详情</span>
                      <span className="w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/70 flex items-center justify-center text-[#1D4ED8] group-hover:bg-[#DBEAFE] transition-colors">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] py-16 text-center text-xs text-slate-400">
                暂无更多{academyTab}内容
              </div>
            )}
          </>
        )}

        {/* =============================================================== */}
        {/* 7. 幸运抽大奖 (IMG_1310)                                         */}
        {/* =============================================================== */}
        {page === 'lottery' && (
          <>
            <div className="text-center space-y-2">
              <div className="inline-block px-4 py-1 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-xs font-semibold text-[#1D4ED8]">
                今日剩余抽奖次数：0
              </div>
            </div>

            {/* 12-Cell Prize Grid + Central GO */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.22)] space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '拖地机器人 30...', cell: 'p1' },
                  { label: '10USDT', cell: 'p2' },
                  { label: '米家毛球修剪器', cell: 'p3' },
                  { label: '50USDT', cell: 'p4' },
                  { label: '20USDT', cell: 'p5' },
                  { label: 'GO', cell: 'go' },
                  { label: '智能电饭煲微压', cell: 'p6' },
                  { label: '米家体脂秤', cell: 'p7' },
                  { label: '代金券30USDT', cell: 'p8' },
                  { label: '10积分', cell: 'p9' },
                  { label: '五常大米', cell: 'p10' },
                  { label: '现金红包100USDT', cell: 'p11' },
                  { label: '离子速干吹风机', cell: 'p12' },
                ].map((item) => {
                  if (item.cell === 'go') {
                    return (
                      <button
                        key="go"
                        onClick={() => onShowToast('今日剩余抽奖次数为 0，升级 VIP 或使用金元宝可获取次数')}
                        className="relative overflow-hidden col-span-2 row-span-2 rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0284C7] border border-white/50 ring-2 ring-[#93C5FD]/60 text-white font-extrabold text-xl shadow-[inset_0_2px_0_rgba(255,255,255,0.55),0_12px_24px_-8px_rgba(29,78,216,0.55)] flex flex-col items-center justify-center gap-0.5 cursor-pointer hover:brightness-105 active:scale-[0.95] transition-all"
                      >
                        <ButtonBgMotif kind="lottery" tone="dark" placement="wide" />
                        <IconLuckyWheel25D className="relative z-10 w-6 h-6" />
                        <span className="relative z-10 tracking-wider">GO</span>
                      </button>
                    );
                  }
                  return (
                    <div
                      key={item.cell}
                      className="relative bg-white/95 rounded-xl border border-white ring-1 ring-[#E2E8F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] p-1.5 flex flex-col items-center justify-center text-center min-h-[60px]"
                    >
                      <span className="text-[10px] font-semibold text-slate-800 leading-tight line-clamp-2">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-xs font-bold text-slate-800 tabular-nums">
                  <IconGoldIngot25D className="w-4 h-4" />
                  <span>可用金元宝：{Math.round(goldIngots)}</span>
                </span>
              </div>
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-2xs space-y-2">
              <h3 className="text-sm font-bold text-center text-[#1D4ED8]">抽奖规则</h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                抽奖规则test：-------------
                <br />
                注意：如转盘中有实物奖品，必须先设置收货地址并且指定一个默认收货地址，才能进行抽奖活动！如抽中实物奖品，请前往“积分商城”...
              </p>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 8. 邀请好友加入智臻源 (IMG_1311)                                 */}
        {/* =============================================================== */}
        {page === 'invite' && (
          <div className="space-y-3 pt-2">
            <div className="text-center space-y-1 pb-2">
              <h2 className="text-xl font-extrabold text-slate-900">邀请好友 加入智臻源</h2>
            </div>

            {/* Android Card */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-12px_rgba(16,185,129,0.18)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-emerald-50 to-emerald-100/80 border border-white ring-1 ring-emerald-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-center shrink-0">
                    <IconSmartphone25D os="android" className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Android 安卓手机用户</div>
                    <div className="text-[11px] text-slate-500">小米、VIVO、OPPO等品牌手机</div>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setDialogInfo({
                      title: '常见问题',
                      body: '安卓用户可通过浏览器下载官方安装包，安装时如提示安全校验请点击允许继续安装。',
                    })
                  }
                  className="relative overflow-hidden px-3 py-1 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-[11px] font-semibold text-slate-700 hover:text-[#1D4ED8] active:scale-[0.96] transition-all cursor-pointer shrink-0"
                >
                  <ButtonBgMotif kind="system" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">常见问题</span>
                </button>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('https://www.yilongai.org/invite?code=ZZY2026');
                  onShowToast('已复制安卓好友邀请链接');
                }}
                className="relative overflow-hidden w-full py-2.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-[#0284C7] border border-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_16px_-6px_rgba(16,185,129,0.42)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="invite" tone="dark" placement="wide" />
                <Share2 className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">邀请好友</span>
              </button>
            </div>

            {/* iOS Card */}
            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-12px_rgba(29,78,216,0.18)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-[#F1F5F9] to-[#E2E8F0] border border-white ring-1 ring-[#CBD5E1]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-center shrink-0">
                    <IconSmartphone25D os="ios" className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">IOS 苹果手机用户</div>
                    <div className="text-[11px] text-slate-500">苹果iPhone、iPad等设备</div>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setDialogInfo({
                      title: '常见问题',
                      body: '苹果 iPhone、iPad 用户请使用 Safari 浏览器打开邀请链接并按指引添加桌面或完成描述文件信任。',
                    })
                  }
                  className="relative overflow-hidden px-3 py-1 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-[11px] font-semibold text-slate-700 hover:text-[#1D4ED8] active:scale-[0.96] transition-all cursor-pointer shrink-0"
                >
                  <ButtonBgMotif kind="system" colorClass="text-[#1D4ED8]" placement="right" />
                  <span className="relative z-10">常见问题</span>
                </button>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('https://www.yilongai.org/invite?code=ZZY2026');
                  onShowToast('已复制 IOS 好友邀请链接');
                }}
                className="relative overflow-hidden w-full py-2.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_16px_-6px_rgba(29,78,216,0.42)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="invite" tone="dark" placement="wide" />
                <Share2 className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">邀请好友</span>
              </button>
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* 9. 站内信 (IMG_1366)                                            */}
        {/* =============================================================== */}
        {page === 'messages' && (
          <div className="space-y-4">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(37,99,235,0.16)] flex flex-col items-center justify-center text-center space-y-3 overflow-hidden">
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-8px_rgba(29,78,216,0.25)] flex items-center justify-center">
                  <IconMail25D className="w-8 h-8" />
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border border-white ring-1 ring-amber-200 shadow-xs flex items-center justify-center">
                  <IconBell25D className="w-4 h-4" />
                </div>
              </div>

              <div className="px-4 py-1.5 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-xs font-bold text-[#1D4ED8] tabular-nums">
                当前有 0 条未读
              </div>
            </div>

            <div className="py-10 text-center text-xs text-slate-400">
              暂无站内信
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* 10. 会员卡购买 (IMG_1370 / IMG_1372 / IMG_1373 / IMG_1374)         */}
        {/* =============================================================== */}
        {page === 'memberCard' && (() => {
          const tiers: MemberCardTier[] = ['银卡', '金卡', '钻石卡', '王者卡', '王者上卡'];
          const cardConfigs: Record<
            MemberCardTier,
            {
              priceUsd: number;
              priceLabel: string;
              benefits: string[];
              showImagePlaceholder?: boolean;
              stageTint: string;
              payBtnCls: string;
            }
          > = {
            银卡: {
              priceUsd: 8,
              priceLabel: '8.00 USD 立即支付',
              benefits: [
                '1. 有效期10天',
                '2. 固定签到红包10USDT',
                '3. 固定红包11USDT',
                '4. 积分赠送22分',
                '5. 随机红包赠送10-50',
              ],
              stageTint: 'from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1]',
              payBtnCls:
                'from-slate-600 via-slate-700 to-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_-8px_rgba(51,65,85,0.5)]',
            },
            金卡: {
              priceUsd: 20,
              priceLabel: '20.00 USD 立即支付',
              benefits: [
                '1. 有效期10天',
                '2. 固定签到天数10',
                '3. 固定红包20USDT',
                '4. 积分赠送70分',
                '5. 随机红包赠送60-70',
                '6. 签到金额22USDT',
                '7. 代金券10USDT,加息券0.08%',
              ],
              stageTint: 'from-[#FEF9C3] via-[#FDE68A] to-[#F59E0B]',
              payBtnCls:
                'from-amber-500 via-amber-600 to-orange-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_24px_-8px_rgba(217,119,6,0.5)]',
            },
            钻石卡: {
              priceUsd: 30,
              priceLabel: '30.00 USD 立即支付',
              benefits: [],
              showImagePlaceholder: true,
              stageTint: 'from-[#E0F2FE] via-[#BFDBFE] to-[#60A5FA]',
              payBtnCls:
                'from-[#0284C7] via-[#2563EB] to-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_-8px_rgba(29,78,216,0.52)]',
            },
            王者卡: {
              priceUsd: 100,
              priceLabel: '100.00 USD 立即支付',
              benefits: ['啊手动阀手动阀撒旦发'],
              stageTint: 'from-[#E0E7FF] via-[#C7D2FE] to-[#6366F1]',
              payBtnCls:
                'from-[#4F46E5] via-[#2563EB] to-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_-8px_rgba(79,70,229,0.52)]',
            },
            王者上卡: {
              priceUsd: 150,
              priceLabel: '150.00 USD 立即支付',
              benefits: ['啊撒旦发射点发射点发撒打发'],
              stageTint: 'from-[#EFF6FF] via-[#DBEAFE] to-[#93C5FD]',
              payBtnCls:
                'from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_-8px_rgba(29,78,216,0.5)]',
            },
          };

          const activeSpec = cardConfigs[memberCardTab];
          const activeStatus = memberCardStatusMap[memberCardTab];

          const handlePayMemberCard = () => {
            if (memberCardTab === '王者上卡') {
              onShowToast('暂未开放该等级会员卡购买');
              return;
            }
            if (walletUsd < activeSpec.priceUsd) {
              onShowToast('可用余额不足，请先充值');
              return;
            }
            const now = new Date();
            const exp = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000);
            const pad = (n: number) => String(n).padStart(2, '0');
            const fmt = (d: Date) =>
              `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
            const purchaseTime = fmt(now);
            const expireTime = fmt(exp);

            onDeductWallet?.(activeSpec.priceUsd);
            setMemberCardStatusMap((prev) => ({
              ...prev,
              [memberCardTab]: { activated: true, expireAt: expireTime },
            }));
            setMemberCardRecords((prev) => [
              {
                id: `card-rec-${Date.now()}`,
                title: `购买了${memberCardTab}`,
                amountUsd: `${activeSpec.priceUsd.toFixed(2)} USD`,
                purchaseTime,
                expireTime,
              },
              ...prev,
            ]);
            onShowToast(`已成功支付 ${activeSpec.priceUsd.toFixed(2)} USD，${memberCardTab}权益已更新`);
          };

          return (
            <div className="flex flex-col min-h-full space-y-4 pb-2">
              {/* 5 Tier Tabs: 银卡 | 金卡 | 钻石卡 | 王者卡 | 王者上卡 */}
              <div className="grid grid-cols-5 gap-1 p-1 rounded-full bg-white/90 backdrop-blur-sm border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                {tiers.map((tier) => {
                  const isActive = memberCardTab === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setMemberCardTab(tier)}
                      className={`relative overflow-hidden py-1.5 rounded-full text-[11px] font-bold transition-all active:scale-[0.96] cursor-pointer truncate px-1 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ButtonBgMotif
                        kind={tier === '王者卡' || tier === '王者上卡' ? 'leader' : 'vip'}
                        tone={isActive ? 'dark' : 'light'}
                        colorClass="text-[#1D4ED8]"
                        placement="right"
                      />
                      <span className="relative z-10">{tier}</span>
                    </button>
                  );
                })}
              </div>

              {/* 2.5D Frosted Pedestal & Activation Status */}
              <div className="relative rounded-3xl bg-gradient-to-b from-white via-[#F5F8FD] to-[#E9F0FC] border border-white ring-1 ring-[#DCE4F0]/80 px-4 pt-5 pb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(37,99,235,0.2)] flex flex-col items-center text-center space-y-3 overflow-hidden">
                {/* Subtle radiating titanium beams */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.22), transparent 68%)',
                  }}
                />

                {/* 2.5D Emblem Card Artwork */}
                <div
                  className={`relative z-10 w-26 h-20 rounded-2xl bg-gradient-to-br ${activeSpec.stageTint} border border-white/95 ring-1 ring-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_26px_-8px_rgba(30,64,175,0.28)] flex flex-col items-center justify-center`}
                >
                  <MemberCardEmblem25D tier={memberCardTab} className="w-20 h-16" />
                </div>

                {/* Activation Status Badge */}
                <div className="relative z-10 flex flex-col items-center space-y-1.5">
                  <span
                    className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-bold border shadow-2xs ${
                      activeStatus.activated
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}
                  >
                    {activeStatus.activated ? '已开通' : '未开通'}
                  </span>
                  {activeStatus.activated && activeStatus.expireAt && (
                    <div className="text-[11px] font-medium text-slate-500 font-mono tabular-nums">
                      有效期至{activeStatus.expireAt}
                    </div>
                  )}
                </div>

                {/* Decorative 2.5D Pedestal Diamond Base */}
                <div className="relative z-10 w-44 h-2 rounded-full bg-gradient-to-r from-transparent via-[#93C5FD]/60 to-transparent" />
              </div>

              {/* Winged Privileges Panel */}
              <div className="relative flex-1 bg-white/95 rounded-3xl border border-white ring-1 ring-[#DCE4F0] px-5 pt-7 pb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-14px_rgba(37,99,235,0.16)] flex flex-col justify-between min-h-[260px]">
                {/* Top Winged Crest Accent */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                  <div className="flex flex-col gap-0.5 items-end opacity-80">
                    <span className="w-4 h-1 rounded-full bg-gradient-to-r from-transparent to-[#60A5FA]" />
                    <span className="w-3 h-1 rounded-full bg-gradient-to-r from-transparent to-[#93C5FD]" />
                  </div>
                  <div className="px-6 py-1.5 rounded-b-2xl rounded-t-md bg-gradient-to-r from-[#EFF6FF] via-white to-[#DBEAFE] border border-[#BFDBFE] shadow-sm">
                    <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
                  </div>
                  <div className="flex flex-col gap-0.5 items-start opacity-80">
                    <span className="w-4 h-1 rounded-full bg-gradient-to-l from-transparent to-[#60A5FA]" />
                    <span className="w-3 h-1 rounded-full bg-gradient-to-l from-transparent to-[#93C5FD]" />
                  </div>
                </div>

                {/* Verbatim Benefits or 2.5D Privilege Card */}
                <div className="pt-2 flex-1">
                  {activeSpec.showImagePlaceholder ? (
                    <div className="w-36 h-44 rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E2E8F0] border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(37,99,235,0.22)] flex items-center justify-center overflow-hidden">
                      <DiamondPrivilegeCard25D className="w-36 h-44" />
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-[13px] font-medium text-slate-800 leading-relaxed">
                      {activeSpec.benefits.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Payment CTA */}
                <button
                  type="button"
                  onClick={handlePayMemberCard}
                  className={`relative overflow-hidden mt-6 w-full py-3 rounded-full bg-gradient-to-r border border-white/30 ${activeSpec.payBtnCls} text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer tabular-nums`}
                >
                  <ButtonBgMotif kind="vip" tone="dark" placement="wide" />
                  <ShieldCheck className="relative z-10 w-4 h-4" />
                  <span className="relative z-10">{activeSpec.priceLabel}</span>
                </button>
              </div>
            </div>
          );
        })()}

        {/* =============================================================== */}
        {/* 11. 购卡记录 (IMG_1376)                                          */}
        {/* =============================================================== */}
        {page === 'memberCardRecords' && (
          <div className="space-y-3">
            {memberCardRecords.map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-3xl border border-[#DCE4F0] p-4 shadow-[0_8px_24px_-12px_rgba(37,99,235,0.12)] space-y-3"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <span className="text-sm font-bold text-slate-900">{rec.title}</span>
                  <span className="text-sm font-extrabold text-[#1D4ED8] font-mono tabular-nums">
                    {rec.amountUsd}
                  </span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">购卡时间</span>
                    <span className="font-medium text-slate-800 font-mono tabular-nums">
                      {rec.purchaseTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">到期时间</span>
                    <span className="font-medium text-slate-800 font-mono tabular-nums">
                      {rec.expireTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recharge Method Picker Sheet (IMG_1367) */}
      {page === 'recharge' && isRechargeMethodOpen && (
        <div
          className="absolute inset-0 z-40 flex items-end justify-center bg-slate-900/45 backdrop-blur-xs"
          onClick={() => setIsRechargeMethodOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl border-t border-[#E5EAF1] shadow-[0_-16px_40px_rgba(15,23,42,0.16)] px-5 pt-4 pb-6 space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">选择充值方式</h3>
              <button
                type="button"
                onClick={() => setIsRechargeMethodOpen(false)}
                className="absolute right-0 w-7 h-7 rounded-full bg-[#F4F6F9] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 active:scale-[0.94] transition-all cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              {rechargeMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    setSelectedRechargeMethod(method.label);
                    setIsRechargeMethodOpen(false);
                  }}
                  className="group relative overflow-hidden w-full py-3 px-3 flex items-center justify-between bg-[#F8FAFC]/80 hover:bg-[#EFF6FF] border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.98] transition-all cursor-pointer rounded-2xl"
                >
                  <ButtonBgMotif kind={method.id === 'cs' ? 'mail' : 'deposit'} colorClass="text-[#1D4ED8]" placement="wide" />
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-full border border-white/60 flex items-center justify-center text-xs font-extrabold shrink-0 shadow-xs ${method.badgeBg}`}
                    >
                      {method.iconType === 'headset' && <Headphones className="w-4 h-4" />}
                      {method.iconType === 'wechat' && <MessageCircle className="w-4 h-4" />}
                      {method.iconType === 'usdt' && <span>₮</span>}
                      {method.iconType === 'alipay' && <span>支</span>}
                      {method.iconType === 'unionpay' && <CreditCard className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-[13px] font-semibold text-slate-900">{method.label}</span>
                  </div>
                  <span className="relative z-10 w-6 h-6 rounded-full bg-white border border-[#DCE4F0] flex items-center justify-center text-slate-400 group-hover:text-[#1D4ED8] shrink-0">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Date Wheel Picker Sheet for 充值记录 (IMG_1369) */}
      {page === 'rechargeRecords' && isDatePickerOpen && (() => {
        const years = [2024, 2025, 2026, 2027, 2028];
        const months = Array.from({ length: 12 }, (_, i) => i + 1);
        const daysInMonth = new Date(pickerYear, pickerMonth, 0).getDate();
        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
        const offsets = [-2, -1, 0, 1, 2];

        const updateMonth = (nextMonth: number) => {
          const clampedMonth = Math.max(1, Math.min(12, nextMonth));
          const maxDays = new Date(pickerYear, clampedMonth, 0).getDate();
          setPickerMonth(clampedMonth);
          if (pickerDay > maxDays) setPickerDay(maxDays);
        };

        const updateYear = (nextYear: number) => {
          const clampedYear = Math.max(2024, Math.min(2028, nextYear));
          const maxDays = new Date(clampedYear, pickerMonth, 0).getDate();
          setPickerYear(clampedYear);
          if (pickerDay > maxDays) setPickerDay(maxDays);
        };

        return (
          <div
            className="absolute inset-0 z-40 flex items-end justify-center bg-slate-900/45 backdrop-blur-xs"
            onClick={() => setIsDatePickerOpen(false)}
          >
            <div
              className="w-full bg-white rounded-t-3xl border-t border-[#E5EAF1] shadow-[0_-16px_40px_rgba(15,23,42,0.16)] pb-5 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Action Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsDatePickerOpen(false)}
                  className="px-3.5 py-1 rounded-full bg-[#F8FAFC] border border-white ring-1 ring-[#DCE4F0] text-xs font-semibold text-slate-600 hover:text-slate-900 active:scale-[0.96] transition-all cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const formatted = `${pickerYear}-${String(pickerMonth).padStart(2, '0')}-${String(pickerDay).padStart(2, '0')}`;
                    setSelectedDateFilter(formatted);
                    setIsDatePickerOpen(false);
                  }}
                  className="px-4 py-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_10px_-4px_rgba(29,78,216,0.45)] active:scale-[0.96] transition-all cursor-pointer"
                >
                  确认
                </button>
              </div>

              {/* 3-Column Wheel Body */}
              <div className="relative px-4 py-3">
                {/* Center Selection Highlight Band */}
                <div className="pointer-events-none absolute left-4 right-4 top-1/2 -translate-y-1/2 h-10 rounded-xl border-y border-[#DCE4F0] bg-[#EFF6FF]/70" />

                <div className="relative grid grid-cols-3 text-center select-none">
                  {/* Year Column */}
                  <div
                    className="flex flex-col"
                    onWheel={(e) => {
                      e.preventDefault();
                      updateYear(pickerYear + (e.deltaY > 0 ? 1 : -1));
                    }}
                  >
                    {offsets.map((offset) => {
                      const idx = years.indexOf(pickerYear) + offset;
                      const val = years[idx];
                      return (
                        <button
                          key={`y-${offset}`}
                          type="button"
                          disabled={!val}
                          onClick={() => val && updateYear(val)}
                          className={`h-10 flex items-center justify-center text-sm tabular-nums transition-colors ${
                            !val
                              ? 'opacity-0 cursor-default'
                              : offset === 0
                                ? 'font-bold text-slate-900 cursor-pointer'
                                : Math.abs(offset) === 1
                                  ? 'font-medium text-slate-500 cursor-pointer hover:text-slate-700'
                                  : 'font-normal text-slate-300 cursor-pointer hover:text-slate-500'
                          }`}
                        >
                          {val ? `${val}年` : ''}
                        </button>
                      );
                    })}
                  </div>

                  {/* Month Column */}
                  <div
                    className="flex flex-col"
                    onWheel={(e) => {
                      e.preventDefault();
                      updateMonth(pickerMonth + (e.deltaY > 0 ? 1 : -1));
                    }}
                  >
                    {offsets.map((offset) => {
                      const idx = months.indexOf(pickerMonth) + offset;
                      const val = months[idx];
                      return (
                        <button
                          key={`m-${offset}`}
                          type="button"
                          disabled={!val}
                          onClick={() => val && updateMonth(val)}
                          className={`h-10 flex items-center justify-center text-sm tabular-nums transition-colors ${
                            !val
                              ? 'opacity-0 cursor-default'
                              : offset === 0
                                ? 'font-bold text-slate-900 cursor-pointer'
                                : Math.abs(offset) === 1
                                  ? 'font-medium text-slate-500 cursor-pointer hover:text-slate-700'
                                  : 'font-normal text-slate-300 cursor-pointer hover:text-slate-500'
                          }`}
                        >
                          {val ? `${val}月` : ''}
                        </button>
                      );
                    })}
                  </div>

                  {/* Day Column */}
                  <div
                    className="flex flex-col"
                    onWheel={(e) => {
                      e.preventDefault();
                      const next = Math.max(1, Math.min(daysInMonth, pickerDay + (e.deltaY > 0 ? 1 : -1)));
                      setPickerDay(next);
                    }}
                  >
                    {offsets.map((offset) => {
                      const idx = days.indexOf(pickerDay) + offset;
                      const val = days[idx];
                      return (
                        <button
                          key={`d-${offset}`}
                          type="button"
                          disabled={!val}
                          onClick={() => val && setPickerDay(val)}
                          className={`h-10 flex items-center justify-center text-sm tabular-nums transition-colors ${
                            !val
                              ? 'opacity-0 cursor-default'
                              : offset === 0
                                ? 'font-bold text-slate-900 cursor-pointer'
                                : Math.abs(offset) === 1
                                  ? 'font-medium text-slate-500 cursor-pointer hover:text-slate-700'
                                  : 'font-normal text-slate-300 cursor-pointer hover:text-slate-500'
                          }`}
                        >
                          {val ? `${val}日` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Sub-dialog */}
      {dialogInfo && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{dialogInfo.title}</h3>
              <button
                onClick={() => setDialogInfo(null)}
                className="w-7 h-7 rounded-full bg-[#F4F6F9] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 hover:text-slate-700 active:scale-[0.94] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{dialogInfo.body}</p>
            <button
              onClick={() => setDialogInfo(null)}
              className="relative overflow-hidden w-full py-2.5 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_16px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="system" tone="dark" placement="wide" />
              <span className="relative z-10">我知道了</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
