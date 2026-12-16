import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ShoppingBag, Sparkles } from 'lucide-react';

interface FloatingRobotWidgetProps {
  onQuickJumpMall?: () => void;
}

export const FloatingRobotWidget: React.FC<FloatingRobotWidgetProps> = ({
  onQuickJumpMall,
}) => {
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const [showTipBubble, setShowTipBubble] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [quickInput, setQuickInput] = useState('');
  const [miniMessages, setMiniMessages] = useState<
    Array<{ from: 'bot' | 'user'; text: string; time: string }>
  >([
    {
      from: 'bot',
      text: 'Hi！我是智臻源「小臻管家」，找好物、兑金币、查订单或咨询项目都能随时问我~',
      time: '在线',
    },
  ]);

  const sendQuick = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setMiniMessages((prev) => [...prev, { from: 'user', text: clean, time: timeStr }]);
    setQuickInput('');

    setTimeout(() => {
      let reply = '收到！专属人工客服已为您接入，请描述您的订单号或商品问题，我将第一时间为您处理。';
      if (clean.includes('金币') || clean.includes('元宝')) {
        reply = '金币可在「首页」1:1 兑换账户现金余额，每日签到还能额外领 +5.00 金币！';
      } else if (clean.includes('推荐') || clean.includes('好物')) {
        reply = '本月热销推荐：AURA 浓缩修护眼部精华霜（配银质导入棒）与 LUNA 精华修护面霜，金卡会员享 95 折！';
      } else if (clean.includes('物流') || clean.includes('售后')) {
        reply = '每日 16:00 前订单当天顺丰发出，支持 7 天无理由退换与正品溯源保障。';
      } else if (clean.includes('投资') || clean.includes('团队') || clean.includes('股权')) {
        reply = '「智臻源」已整合项目、拼团、能量豆、VIP中心、我的团队、我的投资、股权中心与成为团队长。';
      }
      setMiniMessages((prev) => [...prev, { from: 'bot', text: reply, time: timeStr }]);
    }, 380);
  };

  return (
    <>
      {/* Floating Mall Assistant Chat Bubble */}
      <AnimatePresence>
        {isBubbleOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="absolute bottom-24 right-3.5 z-40 w-[285px] bg-white/95 backdrop-blur-xl border border-[#DCE4F0] rounded-3xl shadow-[0_20px_50px_-12px_rgba(29,78,216,0.28)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FFFFFF] border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white border border-[#DCE4F0] flex items-center justify-center shadow-2xs">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#1D4ED8]" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-900">小臻购物管家</span>
                    <Sparkles className="w-3 h-3 text-[#1D4ED8]" />
                  </div>
                  <span className="block text-[10px] text-emerald-600 font-medium">专属客服 · 7×24 在线</span>
                </div>
              </div>
              <button
                onClick={() => setIsBubbleOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-3 space-y-2.5 max-h-52 overflow-y-auto no-scrollbar">
              {miniMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.from === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-[11px] leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white rounded-br-xs'
                        : 'bg-[#F4F6F9] text-slate-700 rounded-bl-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-0.5 px-1 tabular-nums">{m.time}</span>
                </div>
              ))}
            </div>

            {/* Quick Mall Chips */}
            <div className="px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['严选好物推荐', '金币怎么兑?', '物流与售后', '转人工专席'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendQuick(chip)}
                  className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[10px] font-semibold whitespace-nowrap hover:bg-blue-100 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 pb-3 space-y-2">
              <div className="flex items-center gap-1.5 bg-[#F4F6F9] border border-slate-200/80 rounded-full p-1">
                <input
                  type="text"
                  value={quickInput}
                  onChange={(e) => setQuickInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendQuick(quickInput)}
                  placeholder="咨询商品、订单或优惠..."
                  className="flex-1 px-2.5 text-[11px] text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                />
                <button
                  onClick={() => sendQuick(quickInput)}
                  className="w-7 h-7 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
              {onQuickJumpMall && (
                <button
                  onClick={() => {
                    setIsBubbleOpen(false);
                    onQuickJumpMall();
                  }}
                  className="w-full py-1.5 rounded-full bg-white border border-[#DCE4F0] text-[11px] font-semibold text-slate-700 hover:text-[#1D4ED8] hover:border-[#BFDBFE] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3 h-3 text-[#1D4ED8]" />
                  <span>打开分级商城选单</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Distinctive Floating 2.5D Mall Cyber-Mascot Bubble */}
      <div className="absolute bottom-20 right-3.5 z-30 flex items-end gap-2">
        {showTipBubble && !isBubbleOpen && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-3 flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-2xl rounded-br-xs bg-white/92 backdrop-blur-md border border-[#DCE4F0] shadow-[0_8px_24px_-8px_rgba(29,78,216,0.22)] text-[11px] font-semibold text-slate-700"
          >
            <button
              onClick={() => setIsBubbleOpen(true)}
              className="hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap flex items-center gap-1"
            >
              <span className="text-[#1D4ED8]">✦</span>
              <span>挑好物 · 问客服</span>
            </button>
            <button
              onClick={() => setShowTipBubble(false)}
              className="p-0.5 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer"
              aria-label="关闭提示"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </motion.div>
        )}

        <motion.button
          type="button"
          drag
          dragMomentum={false}
          dragConstraints={{ top: -380, bottom: 0, left: -260, right: 0 }}
          onClick={() => setIsBubbleOpen((o) => !o)}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          title="点击唤醒小臻购物管家"
          aria-label="小臻购物管家客服机器人"
          className="relative w-[74px] h-[86px] bg-transparent border-0 p-0 flex items-center justify-center cursor-pointer focus:outline-none overflow-visible"
        >
          {/* Floating Ground Shadow */}
          <motion.div
            animate={{ scaleX: [1, 0.84, 1], opacity: [0.32, 0.18, 0.32] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-0.5 left-1/2 -translate-x-1/2 w-11 h-2.5 rounded-full bg-[#1D4ED8]/30 blur-[3px]"
          />

          {/* Full 2.5D Shaped Robot Mascot Silhouette (No outer circle!) */}
          <svg
            className="w-[74px] h-[84px] drop-shadow-[0_10px_18px_rgba(29,78,216,0.28)] overflow-visible"
            viewBox="0 0 80 92"
            fill="none"
          >
            <defs>
              <linearGradient id="botHeadShell" x1="18" y1="12" x2="62" y2="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#EEF3FC" />
                <stop offset="100%" stopColor="#CBD8EE" />
              </linearGradient>
              <linearGradient id="botBodyShell" x1="22" y1="48" x2="58" y2="82" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E6EEFA" />
                <stop offset="100%" stopColor="#BFD0EC" />
              </linearGradient>
              <linearGradient id="botVisorGrad" x1="22" y1="22" x2="58" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <linearGradient id="botAccentBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
              <linearGradient id="botBagGrad" x1="56" y1="54" x2="74" y2="74" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="botThruster" x1="28" y1="78" x2="52" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* Top Glowing Signal Antenna */}
            <path d="M40 13 L40 6" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
            <motion.circle
              cx="40"
              cy="4.5"
              r="3.2"
              fill="#38BDF8"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Hover Propulsion Flame / Thruster Glow Under Body */}
            <motion.ellipse
              cx="40"
              cy="80"
              rx="10"
              ry="3.5"
              fill="url(#botThruster)"
              animate={{ rx: [9, 12, 9], opacity: [0.65, 0.95, 0.65] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Left Waving Robot Arm */}
            <motion.g
              animate={{ rotate: isHovered || isBubbleOpen ? [-16, 14, -16] : [-6, 8, -6] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '22px', originY: '56px' }}
            >
              <path
                d="M23 55 C14 53, 9 46, 11 39"
                stroke="url(#botBodyShell)"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M23 55 C14 53, 9 46, 11 39"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
              <circle cx="11" cy="38.5" r="4" fill="url(#botAccentBlue)" stroke="#FFFFFF" strokeWidth="1.2" />
            </motion.g>

            {/* Right Arm + Mini Shopping Bag */}
            <g>
              <path
                d="M57 55 C63 57, 65 62, 62 66"
                stroke="url(#botBodyShell)"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* Cute Shopping Bag held in right hand */}
              <path
                d="M59 59 C59 55, 67 55, 67 59"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <rect
                x="55.5"
                y="59"
                width="15"
                height="15"
                rx="4"
                fill="url(#botBagGrad)"
                stroke="#FFFFFF"
                strokeWidth="1.3"
              />
              <text
                x="63"
                y="69.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                购
              </text>
            </g>

            {/* Torso / Rounded Lower Body Capsule */}
            <path
              d="M23 48 C23 45, 57 45, 57 48 L55 71 C54 77, 48 79, 40 79 C32 79, 26 77, 25 71 Z"
              fill="url(#botBodyShell)"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            {/* Neck Joint Ring */}
            <rect x="33" y="45" width="14" height="4" rx="2" fill="#94A3B8" fillOpacity="0.45" />

            {/* Chest Energy Core Badge (Gold Ingot / Brand Accent) */}
            <rect x="31" y="53" width="18" height="14" rx="5" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.2" />
            <circle cx="40" cy="60" r="4.5" fill="url(#botAccentBlue)" />
            <text
              x="40"
              y="62.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="6.5"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
            >
              ¥
            </text>

            {/* Headset / Cyber Ear Pods */}
            <rect x="13" y="24" width="6.5" height="14" rx="3.2" fill="url(#botAccentBlue)" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="60.5" y="24" width="6.5" height="14" rx="3.2" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.2" />

            {/* Sculpted 2.5D Robot Head */}
            <rect
              x="18"
              y="12"
              width="44"
              height="35"
              rx="16"
              fill="url(#botHeadShell)"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            {/* Top Specular Gloss Highlight */}
            <path
              d="M27 16.5 C34 14.5, 46 14.5, 53 16.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* Panoramic Dark Cyber Visor */}
            <rect x="23" y="20" width="34" height="19" rx="9.5" fill="url(#botVisorGrad)" />

            {/* Cute Blush Cheeks */}
            <circle cx="27.5" cy="33" r="2.1" fill="#F472B6" fillOpacity="0.55" />
            <circle cx="52.5" cy="33" r="2.1" fill="#F472B6" fillOpacity="0.55" />

            {/* Expressive Animated Eyes */}
            {isHovered || isBubbleOpen ? (
              <>
                <path d="M29 30 Q32.5 26 36 30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M44 30 Q47.5 26 51 30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <motion.ellipse
                  cx="33"
                  cy="29.5"
                  rx="2.7"
                  ry="3.8"
                  fill="#38BDF8"
                  animate={{ ry: [3.8, 3.8, 0.4, 3.8] }}
                  transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
                />
                <motion.ellipse
                  cx="47"
                  cy="29.5"
                  rx="2.7"
                  ry="3.8"
                  fill="#38BDF8"
                  animate={{ ry: [3.8, 3.8, 0.4, 3.8] }}
                  transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
                />
              </>
            )}

            {/* Friendly Smile */}
            <path d="M36.5 34.5 Q40 37.5 43.5 34.5" stroke="#7DD3FC" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          </svg>
        </motion.button>
      </div>
    </>
  );
};
