import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, X, Sparkles, History } from 'lucide-react';
import { IconCheckInCalendar25D, ButtonBgMotif } from './TitaniumIcons';

interface DaySlot {
  day: string;
  status: 'missed' | 'makeup' | 'signed';
}

interface DailyCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRewardIngots: (amount: number, toast: string) => void;
  onRewardCash: (usd: number, toast: string) => void;
}

const INITIAL_DAYS: DaySlot[] = [
  { day: '周一', status: 'missed' },
  { day: '周二', status: 'missed' },
  { day: '周三', status: 'missed' },
  { day: '周四', status: 'makeup' },
  { day: '周五', status: 'signed' },
  { day: '周六', status: 'signed' },
  { day: '周日', status: 'signed' },
];

const REWARD_TIERS = [
  { tier: '普通会员', usd: 6, current: false },
  { tier: 'VIP1', usd: 10, current: true },
  { tier: 'VIP2', usd: 15, current: false },
  { tier: 'VIP3', usd: 30, current: false },
  { tier: 'VIP4', usd: 50, current: false },
];

export const DailyCheckInModal: React.FC<DailyCheckInModalProps> = ({
  isOpen,
  onClose,
  onRewardIngots,
  onRewardCash,
}) => {
  const [days, setDays] = useState<DaySlot[]>(INITIAL_DAYS);
  const [hasCheckedToday, setHasCheckedToday] = useState(true);
  const [showRecords, setShowRecords] = useState(false);
  const [records, setRecords] = useState<Array<{ date: string; label: string; reward: string }>>([
    { date: '2026-12-13', label: '周日 · 每日签到', reward: '+5.00 金元宝' },
    { date: '2026-12-12', label: '周六 · 每日签到', reward: '+5.00 金元宝' },
    { date: '2026-12-11', label: '周五 · 每日签到', reward: '+5.00 金元宝' },
  ]);

  if (!isOpen) return null;

  const signedCount = days.filter((d) => d.status === 'signed').length;

  const handleMakeup = (idx: number) => {
    const target = days[idx];
    if (target.status !== 'makeup') return;
    const next = days.map((d, i) => (i === idx ? { ...d, status: 'signed' as const } : d));
    setDays(next);
    setRecords((prev) => [
      { date: '2026-12-10', label: `${target.day} · 补签成功`, reward: '+5.00 金元宝' },
      ...prev,
    ]);
    onRewardIngots(5, `${target.day}补签成功！+5.00 金元宝已入账`);
    const newStreak = next.filter((d) => d.status === 'signed').length;
    if (newStreak === 7) {
      onRewardCash(10, '连续签到 7 天达成！$10.00 USD 奖励已发至可用余额');
    }
  };

  const handleSignToday = () => {
    if (hasCheckedToday) {
      // Allow testing next missed day if user clicks while already signed, or show gentle feedback
      const nextMissedIdx = days.findIndex((d) => d.status === 'missed');
      if (nextMissedIdx !== -1) {
        const next = days.map((d, i) => (i === nextMissedIdx ? { ...d, status: 'signed' as const } : d));
        setDays(next);
        setRecords((prev) => [
          { date: '2026-12-13', label: `${days[nextMissedIdx].day} · 补签打卡`, reward: '+5.00 金元宝' },
          ...prev,
        ]);
        const newStreak = next.filter((d) => d.status === 'signed').length;
        if (newStreak === 7) {
          onRewardCash(10, '连续签到 7 天达成！$10.00 USD 已发至可用余额');
        } else {
          onRewardIngots(5, `连续签到进度 ${newStreak}/7 天，+5.00 金元宝已到账`);
        }
      }
      return;
    }

    setHasCheckedToday(true);
    onRewardIngots(5, '今日签到成功！+5.00 金元宝已到账');
  };

  return (
    <div className="absolute inset-x-0 top-0 bottom-16 z-35 bg-[#F4F6F9] flex flex-col overflow-hidden">
      {/* Subtle Light Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-60 rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(124, 58, 237, 0.12) 55%, transparent 80%)',
        }}
      />

      {/* Top Navigation Row */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2 shrink-0">
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] flex items-center justify-center text-slate-700 hover:text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(30,64,175,0.16)] active:scale-[0.94] transition-all cursor-pointer"
          aria-label="返回"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => setShowRecords((s) => !s)}
          className="relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-white ring-1 ring-[#DCE4F0] hover:ring-[#93C5FD] text-[11px] font-semibold text-slate-700 hover:text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-4px_rgba(30,64,175,0.14)] active:scale-[0.96] transition-all cursor-pointer"
        >
          <ButtonBgMotif kind={showRecords ? 'checkin' : 'records'} colorClass="text-[#1D4ED8]" placement="right" />
          <History className="relative z-10 w-3 h-3 text-[#1D4ED8]" />
          <span className="relative z-10">{showRecords ? '返回签到' : '签到记录'}</span>
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 pb-5 space-y-3.5">
        {showRecords ? (
          <div className="bg-white rounded-3xl border border-[#E5EAF1] p-4 shadow-2xs space-y-3 mt-1">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">历史签到记录</h2>
              <span className="text-[11px] text-[#1D4ED8] font-semibold tabular-nums">
                累计连续 {signedCount} 天
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {records.map((r, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-800">{r.label}</div>
                    <div className="text-[10px] text-slate-400 tabular-nums mt-0.5">{r.date}</div>
                  </div>
                  <span className="font-bold text-[#1D4ED8] tabular-nums">{r.reward}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* 2.5D Open Translucent Hero Stage */}
            <div className="relative h-32 flex flex-col items-center justify-center overflow-visible">
              {/* Tilted Semi-Transparent Official Logo Behind Title */}
              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -7, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: 'perspective(900px) rotateX(14deg) rotateY(-18deg)',
                }}
                className="pointer-events-none absolute right-5 top-0 w-28 h-28 object-contain opacity-28 drop-shadow-[0_14px_24px_rgba(37,99,235,0.2)]"
              />

              {/* Floating 2.5D Frosted Calendar Emblem */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex flex-col items-center text-center space-y-1.5"
              >
                <div className="relative w-13 h-13 rounded-2xl bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-white ring-1 ring-[#BFDBFE]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-8px_rgba(29,78,216,0.28)] flex items-center justify-center">
                  <IconCheckInCalendar25D className="w-7 h-7" />
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent">
                  每日签到
                </h1>
                <p className="text-[11px] font-medium text-slate-500">
                  每天领金元宝 · 满 7 天领现金奖励
                </p>
              </motion.div>
            </div>

            {/* 7-Day Check-In Card (2.5D Light Titanium Frosted Card) */}
            <div className="relative overflow-hidden rounded-3xl p-4 bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FF] to-[#E8F0FE] border border-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.16)] space-y-3.5">
              <div className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer-sweep" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="text-base font-extrabold text-slate-900 tracking-tight tabular-nums">
                    已连续签到 <span className="text-[#1D4ED8]">{signedCount}</span>
                    <span className="text-slate-400"> / 7</span> 天
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    每连续签到7天可获得现金奖励
                  </p>
                </div>
                <div className="w-9 h-9 rounded-2xl bg-white/80 border border-white flex items-center justify-center text-[#1D4ED8] shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              {/* 7-Column Week Grid */}
              <div className="relative z-10 grid grid-cols-7 gap-1.5 text-center">
                {days.map((item, idx) => {
                  const isSigned = item.status === 'signed';
                  const isMakeup = item.status === 'makeup';
                  return (
                    <div key={item.day} className="flex flex-col items-center gap-1">
                      <button
                        type="button"
                        onClick={() => isMakeup && handleMakeup(idx)}
                        disabled={!isMakeup}
                        className={`relative overflow-hidden w-full py-2 rounded-2xl border border-white flex flex-col items-center gap-1.5 transition-all ${
                          isSigned
                            ? 'bg-white/95 ring-1 ring-[#BFDBFE] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(37,99,235,0.22)]'
                            : isMakeup
                            ? 'bg-[#EFF6FF] ring-1 ring-[#60A5FA] hover:ring-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-6px_rgba(29,78,216,0.3)] active:scale-[0.94] cursor-pointer'
                            : 'bg-white/65 ring-1 ring-slate-200/70 opacity-75'
                        }`}
                      >
                        {(isSigned || isMakeup) && (
                          <ButtonBgMotif
                            kind="checkin"
                            colorClass={isSigned ? 'text-emerald-600' : 'text-[#1D4ED8]'}
                            placement="center"
                          />
                        )}
                        <span
                          className={`relative z-10 text-[10px] font-semibold px-1 py-0.5 rounded-md ${
                            isSigned
                              ? 'text-[#1D4ED8]'
                              : isMakeup
                              ? 'text-[#1D4ED8]'
                              : 'text-slate-500'
                          }`}
                        >
                          {item.day}
                        </span>
                        <span
                          className={`relative z-10 w-5 h-5 rounded-full flex items-center justify-center ${
                            isSigned
                              ? 'bg-emerald-500 text-white shadow-2xs'
                              : isMakeup
                              ? 'bg-[#1D4ED8]/15 text-[#1D4ED8]'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          {isSigned ? <Check className="w-3 h-3 stroke-[3]" /> : <X className="w-3 h-3 stroke-[2.5]" />}
                        </span>
                      </button>
                      <span
                        className={`text-[10px] font-medium ${
                          isSigned
                            ? 'text-emerald-700'
                            : isMakeup
                            ? 'text-[#1D4ED8] font-bold'
                            : 'text-slate-400'
                        }`}
                      >
                        {isSigned ? '已签' : isMakeup ? '补签' : '未签到'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Primary Action CTA */}
              <button
                onClick={handleSignToday}
                className={`relative z-10 overflow-hidden w-full py-3 rounded-full border border-white/35 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer ${
                  signedCount === 7
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(16,185,129,0.45)]'
                    : hasCheckedToday
                    ? 'bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105'
                    : 'bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_-6px_rgba(29,78,216,0.48)] hover:brightness-105'
                }`}
              >
                <ButtonBgMotif kind={signedCount === 7 ? 'medal' : 'checkin'} tone="dark" placement="wide" />
                {signedCount === 7 ? (
                  <Check className="relative z-10 w-3.5 h-3.5 stroke-[2.5]" />
                ) : (
                  <Sparkles className="relative z-10 w-3.5 h-3.5" />
                )}
                <span className="relative z-10">
                  {signedCount === 7
                    ? '本周已达成 7/7 天满签'
                    : hasCheckedToday
                    ? '已签到'
                    : '立即签到'}
                </span>
              </button>
            </div>

            {/* 连续签到7天奖励 Table */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-bold text-slate-900">连续签到7天奖励</h2>
                <span className="text-[11px] text-slate-400">奖励发至可用余额</span>
              </div>

              <div className="bg-white rounded-3xl border border-[#E5EAF1] overflow-hidden shadow-2xs">
                <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>会员等级</span>
                  <span>奖励金额</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {REWARD_TIERS.map((row) => (
                    <div
                      key={row.tier}
                      className="px-4 py-3 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-800">{row.tier}</span>
                      </div>
                      <span className="font-bold text-[#1D4ED8] font-mono tabular-nums">
                        {row.usd} <span className="text-[10px] font-semibold text-slate-500">USD</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
