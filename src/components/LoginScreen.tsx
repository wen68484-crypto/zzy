import React, { useState } from 'react';
import {
  Smartphone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Globe,
  ChevronDown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { LOGIN_BG_IMG } from '../data/mockProducts';

interface LoginScreenProps {
  onLoginSuccess: (user: { name: string; phone: string; email: string }) => void;
  onEnterAsGuest?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onEnterAsGuest }) => {
  const [loginMode, setLoginMode] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('138 0000 8888');
  const [email, setEmail] = useState('developer@logosurvey.tech');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+86');
  const [language, setLanguage] = useState<'zh_cn' | 'zh_tw' | 'en'>('zh_cn');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewState, setViewState] = useState<'login' | 'register' | 'forgot'>('login');

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        name: '陈工 (极客智造实验室)',
        phone: loginMode === 'phone' ? phone : '138 0000 8888',
        email: loginMode === 'email' ? email : 'developer@logosurvey.tech',
      });
    }, 600);
  };

  return (
    <div className="relative w-full h-full min-h-[780px] bg-white flex flex-col justify-between overflow-hidden select-none font-sans text-slate-900">
      {/* 1. iOS Status Bar (9:41) */}
      <div className="relative z-20 flex items-center justify-between px-7 pt-3.5 pb-2 text-slate-900 font-semibold text-sm">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          {/* Signal */}
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 h-1 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-1.5 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-2 bg-slate-900 rounded-xs" />
            <span className="w-0.5 h-2.5 bg-slate-900 rounded-xs" />
          </div>
          {/* Wifi */}
          <svg className="w-3.5 h-3.5 fill-slate-900" viewBox="0 0 24 24">
            <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21L24 8.98C20.93 5.9 16.69 4 12 4Z" />
          </svg>
          {/* Battery */}
          <div className="w-5 h-2.5 rounded-sm border border-slate-900 p-0.5 flex items-center">
            <div className="w-full h-full bg-slate-900 rounded-xs" />
          </div>
        </div>
      </div>

      {/* Top Language Switcher (Top Right, matching screenshot) */}
      <div className="relative z-20 flex justify-end px-6 pt-2">
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/90 border border-slate-200/80 rounded-full shadow-xs text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span>
              {language === 'zh_cn' ? '简体' : language === 'zh_tw' ? '繁體' : 'EN'}
            </span>
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-1.5 w-28 bg-white border border-slate-100 rounded-xl shadow-xl py-1 text-xs z-30">
              <button
                onClick={() => {
                  setLanguage('zh_cn');
                  setShowLangMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-800"
              >
                简体中文
              </button>
              <button
                onClick={() => {
                  setLanguage('zh_tw');
                  setShowLangMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-800"
              >
                繁體中文
              </button>
              <button
                onClick={() => {
                  setLanguage('en');
                  setShowLangMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-800"
              >
                English
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Login Content Card */}
      <div className="relative z-10 px-6 pt-2 pb-4 flex flex-col items-center max-w-sm mx-auto w-full">
        {/* Brand Logo & Wordmark (Matching screenshot) */}
        <div className="flex items-center justify-center gap-2.5 mb-5 mt-1">
          {/* 5-petal star circular cyan logo emblem */}
          <svg className="w-11 h-11" viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14d2b8" />
                <stop offset="100%" stopColor="#0088ff" />
              </linearGradient>
            </defs>
            {/* 5 radial petals leaving negative star in center */}
            {[0, 1, 2, 3, 4].map((i) => {
              const startA = -Math.PI / 2 + (i * Math.PI * 2) / 5;
              const stepA = (Math.PI * 2) / 5;
              const gap = 0.12;
              const a1 = startA - stepA / 2 + gap;
              const a2 = startA + stepA / 2 - gap;
              const rOut = 46;
              const rIn = 16;
              const rTip = 26;

              const x1 = 50 + rOut * Math.cos(a1);
              const y1 = 50 + rOut * Math.sin(a1);
              const x2 = 50 + rOut * Math.cos(a2);
              const y2 = 50 + rOut * Math.sin(a2);

              const tx2 = 50 + rTip * Math.cos(a2 - 0.05);
              const ty2 = 50 + rTip * Math.sin(a2 - 0.05);

              const ix = 50 + rIn * Math.cos(startA);
              const iy = 50 + rIn * Math.sin(startA);

              const tx1 = 50 + rTip * Math.cos(a1 + 0.05);
              const ty1 = 50 + rTip * Math.sin(a1 + 0.05);

              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} A ${rOut} ${rOut} 0 0 1 ${x2} ${y2} L ${tx2} ${ty2} L ${ix} ${iy} L ${tx1} ${ty1} Z`}
                  fill="url(#cyanGrad)"
                />
              );
            })}
          </svg>

          {/* "Logo" Wordmark */}
          <span className="text-3xl font-extrabold tracking-tight text-[#0062ff] font-sans">
            Logo
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-center">
          {viewState === 'login' ? '登入你的账户' : viewState === 'register' ? '创建你的账户' : '重置你的密码'}
        </h1>

        {/* Subtitle / Switch to Register */}
        <div className="mt-1.5 text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
          {viewState === 'login' ? (
            <>
              <span>没有账户?</span>
              <button
                onClick={() => setViewState('register')}
                className="text-slate-900 font-semibold underline underline-offset-2 hover:text-[#0062ff] transition-colors"
              >
                创建账户
              </button>
            </>
          ) : (
            <>
              <span>已有账户?</span>
              <button
                onClick={() => setViewState('login')}
                className="text-slate-900 font-semibold underline underline-offset-2 hover:text-[#0062ff] transition-colors"
              >
                立即登录
              </button>
            </>
          )}
        </div>

        {/* Segmented Tab Switch: 手机号登录 / 邮箱账号登录 */}
        <div className="w-full mt-5 p-1 bg-slate-100 rounded-full flex items-center border border-slate-200/50">
          <button
            onClick={() => setLoginMode('phone')}
            className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center ${
              loginMode === 'phone'
                ? 'bg-[#0062ff] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            手机号登录
          </button>
          <button
            onClick={() => setLoginMode('email')}
            className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center ${
              loginMode === 'email'
                ? 'bg-[#0062ff] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            邮箱账号登录
          </button>
        </div>

        {/* Input Form Fields */}
        <form onSubmit={handleSubmit} className="w-full mt-4 space-y-3">
          {/* Input 1: Phone or Email */}
          {loginMode === 'phone' ? (
            <div className="flex items-center px-3.5 py-3 bg-white border border-slate-200 rounded-full shadow-xs focus-within:border-[#0062ff] focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <Smartphone className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
              <div className="flex items-center gap-1 pr-2.5 mr-2.5 border-r border-slate-200 text-xs font-semibold text-slate-800 shrink-0">
                <span>{countryCode}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="请输入手机号码"
                className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
              />
            </div>
          ) : (
            <div className="flex items-center px-3.5 py-3 bg-white border border-slate-200 rounded-full shadow-xs focus-within:border-[#0062ff] focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <Mail className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入邮箱账号"
                className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
              />
            </div>
          )}

          {/* Input 2: Password with Eye Toggle */}
          <div className="flex items-center px-3.5 py-3 bg-white border border-slate-200 rounded-full shadow-xs focus-within:border-[#0062ff] focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <Lock className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-slate-700 transition-colors p-0.5"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary Submit Button (Royal Blue Pill) */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 mt-1 bg-[#0062ff] hover:bg-[#0052db] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>{viewState === 'login' ? '登录' : viewState === 'register' ? '立即注册' : '重置密码'}</span>
            )}
          </button>
        </form>

        {/* Footer Link: 忘记密码? 重置密码 */}
        <div className="mt-3 text-xs text-slate-500 text-center flex items-center justify-center gap-1">
          <span>忘记密码?</span>
          <button
            onClick={() => setViewState(viewState === 'forgot' ? 'login' : 'forgot')}
            className="text-slate-800 font-semibold underline underline-offset-2 hover:text-[#0062ff] transition-colors"
          >
            {viewState === 'forgot' ? '返回登录' : '重置密码'}
          </button>
        </div>

        {/* One-Click Fast Demo Pass for Instant Testing */}
        <button
          onClick={() => handleSubmit()}
          className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#0062ff] text-[11px] font-semibold rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
        >
          <Sparkles className="w-3 h-3 text-[#0062ff]" />
          <span>免密极速进入商城体验</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* 3. Bottom High-Tech Glowing Microchip Artwork (Matching Screenshot) */}
      <div className="relative w-full h-[260px] sm:h-[320px] mt-auto overflow-hidden">
        {/* Soft top gradient scrim fading from white into circuit background */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Glowing Microchip Image */}
        <img
          src={LOGIN_BG_IMG}
          alt="Semiconductor Microchip Circuit Board"
          className="w-full h-full object-cover object-bottom filter contrast-105"
        />

        {/* Subtle glowing circuit vignette overlay */}
        <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay pointer-events-none" />
      </div>
    </div>
  );
};
