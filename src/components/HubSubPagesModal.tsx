import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lock,
  FileText,
  HelpCircle,
  X,
  Users,
  Gift,
  TrendingUp,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  IconVipGem25D,
  IconLeaderCrown25D,
  IconInvestChart25D,
  IconOrders25D,
  IconEquityPledge25D,
  IconEquityContract25D,
  IconEquityTrade25D,
  ButtonBgMotif,
  ButtonMotifKind,
} from './TitaniumIcons';

export type HubSubPage = 'vip' | 'leader' | 'team' | 'myInvest' | 'equity' | null;

interface HubSubPagesModalProps {
  page: HubSubPage;
  onClose: () => void;
  onNavigateHub: (next: HubSubPage) => void;
  onOpenTransactions: (tab?: '奖券明细' | '余额宝明细' | '签到明细' | '股权明细') => void;
  onShowToast: (msg: string) => void;
}

interface VipTierSpec {
  name: string;
  statusLabel: string;
  unlocked: boolean;
  perks: Array<{ label: string; value: string; hasHelp?: boolean }>;
  conditions: Array<{ label: string; value: string }>;
}

const VIP_TIERS: VipTierSpec[] = [
  {
    name: '普通会员',
    statusLabel: '已达成',
    unlocked: true,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 0 人' },
      { label: '条件二', value: '在投金额达到 400.00 USD' },
    ],
  },
  {
    name: 'VIP1',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '100 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '1 次', hasHelp: true },
      { label: '幸运转盘次数', value: '1 次' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 3 人' },
      { label: '条件二', value: '在投金额达到 4000.00 USD' },
    ],
  },
  {
    name: 'VIP2',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '200 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '3 次', hasHelp: true },
      { label: '幸运转盘次数', value: '3 次' },
      { label: '实物商品奖励', value: '迪奥烈艳蓝金惊艳唇膏' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 8 人' },
      { label: '条件二', value: '在投金额达到 10000.00 USD' },
    ],
  },
  {
    name: 'VIP3',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '500 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '5 次', hasHelp: true },
      { label: '幸运转盘次数', value: '3 次' },
      { label: '实物商品奖励', value: '海蓝之谜轻盈型精华乳霜 60ml' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 15 人' },
      { label: '条件二', value: '在投金额达到 15000.00 USD' },
    ],
  },
  {
    name: 'VIP4',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '800 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '7 次', hasHelp: true },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 25 人' },
      { label: '条件二', value: '在投金额达到 30000.00 USD' },
    ],
  },
  {
    name: 'VIP5',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '1200 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '9 次', hasHelp: true },
      { label: '金元宝奖励', value: '1288 金元宝' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 40 人' },
      { label: '条件二', value: '在投金额达到 60000.00 USD' },
    ],
  },
  {
    name: 'VIP6',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '2400 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '13 次', hasHelp: true },
      { label: '金元宝奖励', value: '2088 金元宝' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 60 人' },
      { label: '条件二', value: '在投金额达到 100000.00 USD' },
    ],
  },
  {
    name: 'VIP7',
    statusLabel: '待解锁',
    unlocked: false,
    perks: [
      { label: '推广奖励', value: '一级 15% 二级 10%' },
      { label: '升级后一次性奖励', value: '4500 USD' },
      { label: '管道收益', value: '一级 15% 二级 10%', hasHelp: true },
      { label: '每月补签次数', value: '15 次', hasHelp: true },
      { label: '金元宝奖励', value: '3988 金元宝' },
      { label: '实物商品奖励', value: '海蓝之谜璀璨泡沫洁面乳 125ml' },
    ],
    conditions: [
      { label: '条件一', value: '直推在投会员 120 人' },
      { label: '条件二', value: '在投金额达到 150000.00 USD' },
    ],
  },
];

export const HubSubPagesModal: React.FC<HubSubPagesModalProps> = ({
  page,
  onClose,
  onNavigateHub,
  onOpenTransactions,
  onShowToast,
}) => {
  const [vipIndex, setVipIndex] = useState(0);
  const [showVipRuleModal, setShowVipRuleModal] = useState(false);
  const [showAllTiersModal, setShowAllTiersModal] = useState(false);
  const [investFilterTab, setInvestFilterTab] = useState<'全部' | '投资中' | '已完成'>('全部');
  const [subDialog, setSubDialog] = useState<{ title: string; body: string } | null>(null);

  if (!page) return null;

  const activeTier = VIP_TIERS[vipIndex];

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
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(30,64,175,0.16)] flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] active:scale-[0.94] transition-all cursor-pointer"
          aria-label="返回"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-sm font-bold text-slate-900">
          {page === 'vip' && activeTier.name}
          {page === 'leader' && '成为团队长'}
          {page === 'team' && '我的团队'}
          {page === 'myInvest' && '我的投资'}
          {page === 'equity' && '股权中心'}
        </span>

        {page === 'equity' ? (
          <button
            onClick={() => onOpenTransactions('股权明细')}
            className="relative overflow-hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.96] transition-all cursor-pointer"
          >
            <ButtonBgMotif kind="equity" tone="dark" placement="right" />
            <FileText className="relative z-10 w-3 h-3" />
            <span className="relative z-10">明细</span>
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Scrollable Sub-Page Body */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
        {/* =============================================================== */}
        {/* 1. VIP 中心 (IMG_1277 ~ IMG_1296, IMG_1281)                       */}
        {/* =============================================================== */}
        {page === 'vip' && (
          <>
            {/* Tier Switcher & 2.5D Crest Stage */}
            <div className="relative flex flex-col items-center justify-center py-2">
              <span className="px-3 py-0.5 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] text-[11px] font-semibold text-[#1D4ED8] mb-2">
                {activeTier.statusLabel}
              </span>

              <div className="w-full flex items-center justify-between px-2">
                <button
                  onClick={() => setVipIndex((i) => Math.max(0, i - 1))}
                  disabled={vipIndex === 0}
                  className="w-9 h-9 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(30,64,175,0.2)] flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] active:scale-[0.92] transition-all disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_30px_-10px_rgba(29,78,216,0.28)] flex flex-col items-center justify-center">
                  <div className={activeTier.unlocked ? '' : 'opacity-45 grayscale'}>
                    <IconVipGem25D className="w-12 h-12" />
                  </div>
                  {!activeTier.unlocked && (
                    <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-white border border-white ring-1 ring-[#DCE4F0] shadow-sm flex items-center justify-center text-slate-600">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setVipIndex((i) => Math.min(VIP_TIERS.length - 1, i + 1))}
                  disabled={vipIndex === VIP_TIERS.length - 1}
                  className="w-9 h-9 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(30,64,175,0.2)] flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] active:scale-[0.92] transition-all disabled:opacity-30 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current Level Summary Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">您的当前等级</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1D4ED8]">
                  <IconVipGem25D className="w-4 h-4" />
                  <span>普通会员</span>
                </span>
              </div>

              <div className="flex items-start justify-between pt-2 border-t border-white/80">
                <span className="text-xs font-medium text-slate-600">在投金额</span>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums">0.00 USD</div>
                  <div className="text-[10px] text-slate-500">距离升级还需交易 4000.00 USD</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/80">
                <span className="text-xs font-medium text-slate-600">直推在投人数</span>
                <span className="text-xs font-bold text-slate-900 tabular-nums">0 / 3 人</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  onClick={() => onOpenTransactions('奖券明细')}
                  className="relative overflow-hidden py-2 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] border border-white/30 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-6px_rgba(29,78,216,0.45)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="records" tone="dark" placement="right" />
                  <FileText className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">交易记录</span>
                </button>
                <button
                  onClick={() => setShowVipRuleModal(true)}
                  className="relative overflow-hidden py-2 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-[#1D4ED8] text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="chart" colorClass="text-[#1D4ED8]" placement="right" />
                  <TrendingUp className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">升级机制</span>
                </button>
                <button
                  onClick={() => onNavigateHub('team')}
                  className="relative overflow-hidden py-2 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] border border-white/30 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-6px_rgba(79,70,229,0.45)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="team" tone="dark" placement="right" />
                  <Users className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">我的团队</span>
                </button>
              </div>
            </div>

            {/* 当前会员权益 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">当前会员权益</h3>
                <span className="text-[11px] text-slate-400">奖励到提现余额</span>
              </div>
              <div className="space-y-2">
                {activeTier.perks.map((perk, idx) => (
                  <div
                    key={perk.label}
                    className="bg-white rounded-2xl border border-[#E5EAF1] px-3.5 py-2.5 flex items-center justify-between shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-bold flex items-center justify-center tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-800">{perk.label}</span>
                      {perk.hasHelp && <HelpCircle className="w-3.5 h-3.5 text-slate-400" />}
                    </div>
                    <span className="text-xs font-semibold text-[#1D4ED8] text-right">{perk.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 升级条件 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">升级条件</h3>
                <span className="text-[11px] text-slate-400">全部满足才可升级</span>
              </div>
              <div className="space-y-2">
                {activeTier.conditions.map((cond, idx) => (
                  <div
                    key={cond.label}
                    className="bg-white rounded-2xl border border-[#E5EAF1] px-3.5 py-2.5 flex items-center justify-between shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-bold flex items-center justify-center tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-800">{cond.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#1D4ED8] tabular-nums">{cond.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowAllTiersModal(true)}
              className="relative overflow-hidden w-full py-3 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] border border-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ButtonBgMotif kind="vip" tone="dark" placement="wide" />
              <IconVipGem25D className="relative z-10 w-4 h-4" />
              <span className="relative z-10">查看全部等级制度</span>
            </button>
          </>
        )}

        {/* =============================================================== */}
        {/* 2. 成为团队长 (IMG_1276)                                         */}
        {/* =============================================================== */}
        {page === 'leader' && (
          <>
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">您的当前等级</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1D4ED8]">
                  <IconLeaderCrown25D className="w-5 h-5" />
                  <span>成为团队长</span>
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white/85 border border-white ring-1 ring-[#DCE4F0] text-[11px] text-slate-600 leading-relaxed">
                提示：如果各项数据都显示已达标，等级却没更新，请点击下方「我的团队」即可更新等级状态
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => onNavigateHub('team')}
                  className="relative overflow-hidden py-2 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] border border-white/30 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-6px_rgba(29,78,216,0.45)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="team" tone="dark" placement="right" />
                  <Users className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">我的团队</span>
                </button>
                <button
                  onClick={() =>
                    setSubDialog({
                      title: '规则说明',
                      body: '直推一级在投人数达到 6 人、团队总在投人数达到 15 人、一级总在投金额达到 20000.00 USD、团队总在投金额达到 48000.00 USD，全部达标即可晋升团队长。',
                    })
                  }
                  className="relative overflow-hidden py-2 rounded-full bg-white/95 border border-white ring-1 ring-[#BFDBFE] hover:ring-[#1D4ED8] text-[#1D4ED8] text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="system" colorClass="text-[#1D4ED8]" placement="right" />
                  <FileText className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">规则说明</span>
                </button>
                <button
                  onClick={() =>
                    setSubDialog({
                      title: '查看奖励',
                      body: '成为团队长后，可享团队新增业绩加权激励、一级/二级推广奖励加成及专属团队节点分红。',
                    })
                  }
                  className="relative overflow-hidden py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 border border-white/35 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-6px_rgba(245,158,11,0.45)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind="medal" tone="dark" placement="right" />
                  <Gift className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">查看奖励</span>
                </button>
              </div>
            </div>

            <div className="text-center text-sm font-bold text-slate-900 py-1">升级评估</div>

            <div className="space-y-3">
              {[
                {
                  title: '直推一级在投人数',
                  target: '达到 6 人',
                  curLabel: '当前统计(人):',
                  curVal: '0',
                  gapLabel: '升级差距(人):',
                  gapVal: '6',
                },
                {
                  title: '团队总在投人数',
                  target: '达到 15 人',
                  curLabel: '当前统计(人):',
                  curVal: '0',
                  gapLabel: '升级差距(人):',
                  gapVal: '15',
                },
                {
                  title: '一级总在投金额',
                  target: '达到 20000.00 USD',
                  curLabel: '当前统计(USD):',
                  curVal: '0.00',
                  gapLabel: '升级差距(USD):',
                  gapVal: '20000',
                },
                {
                  title: '团队总在投金额',
                  target: '达到 48000.00 USD',
                  curLabel: '当前统计(USD):',
                  curVal: '0.00',
                  gapLabel: '升级差距(USD):',
                  gapVal: '48000',
                },
              ].map((metric) => (
                <div
                  key={metric.title}
                  className="bg-white rounded-2xl border border-[#E5EAF1] p-4 shadow-2xs space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{metric.title}</span>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {metric.target}
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#E8EDF5] rounded-full overflow-hidden">
                    <div className="w-0 h-full bg-[#1D4ED8] rounded-full" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] text-slate-500 space-y-0.5 tabular-nums">
                      <div>
                        {metric.curLabel} <span className="font-semibold text-slate-800">{metric.curVal}</span>
                      </div>
                      <div>
                        {metric.gapLabel} <span className="font-semibold text-slate-800">{metric.gapVal}</span>
                      </div>
                    </div>
                    <span className="text-lg font-extrabold text-[#1D4ED8] tabular-nums">0%</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 3. 我的团队 (IMG_1282, IMG_1283, IMG_1297)                       */}
        {/* =============================================================== */}
        {page === 'team' && (
          <>
            {/* Top Member Info Banner */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#EFF6FF] border border-[#DCE4F0] flex items-center justify-center">
                    <BrandLogo size="sm" showText={false} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums">郭*怡 198****1470</div>
                    <div className="text-[11px] text-slate-400 tabular-nums">2026年12月10日注册</div>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setSubDialog({
                      title: '团队成员',
                      body: '一层下级：0 人\n二层下级：0 人\n三层下级：0 人\n团队总注册人数：1 人',
                    })
                  }
                  className="relative overflow-hidden px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] border border-white/30 text-white text-xs font-semibold inline-flex items-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_14px_-5px_rgba(29,78,216,0.48)] active:scale-[0.96] transition-all cursor-pointer shrink-0"
                >
                  <ButtonBgMotif kind="team" tone="dark" placement="right" />
                  <Users className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">团队成员</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-100">
                <div>
                  <div className="text-base font-extrabold text-slate-900 tabular-nums">0</div>
                  <div className="text-[11px] text-slate-500">一层下级</div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-slate-900 tabular-nums">0</div>
                  <div className="text-[11px] text-slate-500">二层下级</div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-slate-900 tabular-nums">0</div>
                  <div className="text-[11px] text-slate-500">三层下级</div>
                </div>
              </div>
            </div>

            {/* 本人投资数据 */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#1D4ED8]" />
                <h3 className="text-sm font-bold text-slate-900">本人投资数据</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '当月综合充值(USD)', value: '0.00' },
                  { label: '总计综合充值(USD)', value: '0.00' },
                  { label: '当月综合提现(USD)', value: '0.00' },
                  { label: '总计综合提现(USD)', value: '0.00' },
                  { label: '当月实际投资(USD)', value: '0.00' },
                  { label: '总计实际投资(USD)', value: '0.00' },
                ].map((item) => (
                  <div key={item.label} className="pb-2 border-b border-slate-100">
                    <div className="text-[11px] text-slate-500">{item.label}</div>
                    <div className="text-sm font-extrabold text-[#1D4ED8] font-mono tabular-nums mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 我的下级数据统计 */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#1D4ED8]" />
                <h3 className="text-sm font-bold text-slate-900">我的下级数据统计</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '一级累计投资人数', value: '0' },
                  { label: '一级累计投资金额(USD)', value: '0.00' },
                  { label: '一级在投人数', value: '0' },
                  { label: '一级在投金额(USD)', value: '0.00' },
                  { label: '三级在投人数', value: '0' },
                  { label: '三级在投金额(USD)', value: '0.00' },
                  { label: '三级累计投资人数', value: '0' },
                  { label: '三级累计投资金额(USD)', value: '0.00' },
                  { label: '三级内在投人数', value: '0' },
                  { label: '三级内在投金额(USD)', value: '0.00' },
                  { label: '三级内累计投资人数', value: '0' },
                  { label: '三级内累计投资金额(USD)', value: '0.00' },
                  { label: '三级内总计投资(USD)', value: '0.00' },
                  { label: '三级内总计提现(USD)', value: '0.00' },
                ].map((item) => (
                  <div key={item.label} className="pb-2 border-b border-slate-100">
                    <div className="text-[11px] text-slate-500">{item.label}</div>
                    <div className="text-sm font-extrabold text-[#1D4ED8] font-mono tabular-nums mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 我的团队数据统计 */}
            <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#1D4ED8]" />
                <h3 className="text-sm font-bold text-slate-900">我的团队数据统计</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '团队总注册人数', value: '1' },
                  { label: '团队累计投资人数', value: '0' },
                  { label: '团队正在投资人数', value: '0' },
                  { label: '团队当月投资(USD)', value: '0.00' },
                  { label: '团队正在投资金额(USD)', value: '0.00' },
                  { label: '团队累计投资金额(USD)', value: '0.00' },
                  { label: '团队当月人民币充值(CNY)', value: '0.00' },
                  { label: '团队总计人民币充值(CNY)', value: '0.00' },
                ].map((item) => (
                  <div key={item.label} className="pb-2 border-b border-slate-100">
                    <div className="text-[11px] text-slate-500">{item.label}</div>
                    <div className="text-sm font-extrabold text-[#1D4ED8] font-mono tabular-nums mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 4. 我的投资 (IMG_1298)                                           */}
        {/* =============================================================== */}
        {page === 'myInvest' && (
          <>
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white p-5 shadow-[0_12px_28px_-12px_rgba(37,99,235,0.18)] space-y-2">
              <div className="text-xs font-medium text-slate-600">已收利息(USD)</div>
              <div className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">0.00</div>
              <div className="text-xs text-slate-500 font-mono tabular-nums pt-1">
                待收利息(USD) 0.00
              </div>
            </div>

            <div className="grid grid-cols-3 p-1 bg-white/90 backdrop-blur-sm border border-white ring-1 ring-[#E2E8F2] rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              {(['全部', '投资中', '已完成'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setInvestFilterTab(tab)}
                  className={`relative overflow-hidden py-2 text-xs font-semibold rounded-xl transition-all active:scale-[0.97] cursor-pointer ${
                    investFilterTab === tab
                      ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_-4px_rgba(29,78,216,0.45)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ButtonBgMotif
                    kind={tab === '已完成' ? 'medal' : 'chart'}
                    tone={investFilterTab === tab ? 'dark' : 'light'}
                    colorClass="text-[#1D4ED8]"
                    placement="right"
                  />
                  <span className="relative z-10">{tab}</span>
                </button>
              ))}
            </div>

            <div className="bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] py-16 flex flex-col items-center justify-center gap-3 text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-8px_rgba(37,99,235,0.24)] flex items-center justify-center">
                <IconInvestChart25D className="w-8 h-8" />
              </div>
              <span className="text-xs font-medium">暂无数据</span>
            </div>
          </>
        )}

        {/* =============================================================== */}
        {/* 5. 股权中心 (IMG_1299)                                           */}
        {/* =============================================================== */}
        {page === 'equity' && (
          <>
            {/* Top Equity Overview */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFF] border border-white ring-1 ring-[#DCE4F0]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-12px_rgba(37,99,235,0.18)] text-center space-y-4">
              <div>
                <div className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4">
                  今日股权价格(USD)
                </div>
                <div className="text-3xl font-extrabold text-[#1D4ED8] font-mono tabular-nums mt-1.5">
                  3
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-slate-200/80 pt-3 border-t border-white/80">
                <div>
                  <div className="text-[11px] text-slate-500">股权余额(股)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">0</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">已质押数量(股)</div>
                  <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">0</div>
                </div>
              </div>
            </div>

            {/* 2x2 Equity Action Cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  title: '购买',
                  motif: 'mall' as ButtonMotifKind,
                  motifColor: 'text-[#1D4ED8]',
                  iconEl: <IconOrders25D className="w-6 h-6" />,
                  tileCls: 'from-white via-[#EFF6FF] to-[#DBEAFE] border-white ring-[#BFDBFE]/70',
                  onClick: () =>
                    setSubDialog({
                      title: '购买',
                      body: '今日股权价格：3 USD / 股。请在「智臻源」-「能量豆」专区选择对应股权认购份额进行购买。',
                    }),
                },
                {
                  title: '股权质押',
                  motif: 'shield' as ButtonMotifKind,
                  motifColor: 'text-emerald-600',
                  iconEl: <IconEquityPledge25D className="w-6 h-6" />,
                  tileCls: 'from-white via-emerald-50 to-teal-100/80 border-white ring-emerald-200/70',
                  onClick: () =>
                    setSubDialog({
                      title: '股权质押',
                      body: '当前股权余额(股)：0，已质押数量(股)：0。持有股权后可办理质押获取流动性支持。',
                    }),
                },
                {
                  title: '股权合约',
                  motif: 'system' as ButtonMotifKind,
                  motifColor: 'text-indigo-600',
                  iconEl: <IconEquityContract25D className="w-6 h-6" />,
                  tileCls: 'from-white via-indigo-50 to-violet-100/80 border-white ring-indigo-200/70',
                  onClick: () =>
                    setSubDialog({
                      title: '股权合约',
                      body: '暂无已签署的股权合约记录。',
                    }),
                },
                {
                  title: '股权交易',
                  motif: 'transfer' as ButtonMotifKind,
                  motifColor: 'text-sky-600',
                  iconEl: <IconEquityTrade25D className="w-6 h-6" />,
                  tileCls: 'from-white via-sky-50 to-cyan-100/80 border-white ring-sky-200/70',
                  onClick: () => onShowToast('当前股权余额为 0 股，暂不可发起股权交易'),
                },
              ].map((card) => (
                <button
                  key={card.title}
                  onClick={card.onClick}
                  className="relative overflow-hidden bg-white/95 rounded-3xl border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] p-5 flex flex-col items-center justify-center gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-12px_rgba(30,64,175,0.16)] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <ButtonBgMotif kind={card.motif} colorClass={card.motifColor} placement="wide" />
                  <span className="relative z-10 text-sm font-bold text-slate-900">{card.title}</span>
                  <div className={`relative z-10 w-13 h-13 rounded-2xl bg-gradient-to-br ${card.tileCls} border ring-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(37,99,235,0.2)] flex items-center justify-center`}>
                    {card.iconEl}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* 说明 Modal (IMG_1281 Exact Copy) */}
      {showVipRuleModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-7" />
              <h3 className="text-sm font-bold text-slate-900">说明</h3>
              <button
                onClick={() => setShowVipRuleModal(false)}
                className="w-7 h-7 rounded-full bg-[#F4F6F9] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 hover:text-slate-700 active:scale-[0.94] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-700 leading-relaxed space-y-1.5">
              <p className="font-semibold">1 什么是VIP------------?</p>
              <p>VIP是针对高级会员设立等级标识。</p>
              <p className="font-semibold">2 VIP有哪些等级?</p>
              <p>VIP会员有五个等级，VIP1 VIP2 VIP3 VIP4 VIP5 VIP6 VIP7</p>
              <p className="font-semibold">3 如何升级VIP?</p>
              <p>累积投资到对应的金额就会升级到对应的VIP等级，具体请查看首页的平台制度。</p>
              <p className="font-semibold">4 VIP有什么用?</p>
              <p>VIP会员可以增加自己的投资收益、加快提现到账速度，享有每日免费的现金抽奖次数以及参与相关的活动奖励等等。</p>
            </div>
          </div>
        </div>
      )}

      {/* 查看全部等级制度 Modal */}
      {showAllTiersModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-xs max-h-[82%] bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">全部等级制度</h3>
              <button
                onClick={() => setShowAllTiersModal(false)}
                className="w-7 h-7 rounded-full bg-[#F4F6F9] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 hover:text-slate-700 active:scale-[0.94] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2.5">
              {VIP_TIERS.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setVipIndex(i);
                    setShowAllTiersModal(false);
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-white ring-1 ring-[#E2E8F2] hover:ring-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] space-y-1 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{t.name}</span>
                    <span className="text-[11px] font-semibold text-[#1D4ED8]">{t.statusLabel}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {t.conditions.map((c) => c.value).join(' · ')}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Generic Sub-Dialog */}
      {subDialog && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{subDialog.title}</h3>
              <button
                onClick={() => setSubDialog(null)}
                className="w-7 h-7 rounded-full bg-[#F4F6F9] border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-500 hover:text-slate-700 active:scale-[0.94] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{subDialog.body}</p>
            <button
              onClick={() => setSubDialog(null)}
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
