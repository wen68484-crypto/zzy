import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  Smartphone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Globe,
  ChevronDown,
  CreditCard,
  QrCode,
  Copy,
  Check,
  X,
  ShieldCheck,
} from 'lucide-react';
import { LIGHT_HERO_COMMERCE_IMG } from '../data/mockProducts';
import { BrandLogo } from './BrandLogo';
import { ButtonBgMotif } from './TitaniumIcons';

export type AuthScreenType =
  | 'login'
  | 'register'
  | 'reset_phone_key'
  | 'reset_email_send'
  | 'reset_email_pin'
  | 'reset_new_password'
  | 'reset_success';

interface AuthFlowManagerProps {
  onLoginSuccess: (user: { name: string; phone: string; email: string }) => void;
  onOpenCaptcha: (onSuccess: () => void) => void;
}

export const AuthFlowManager: React.FC<AuthFlowManagerProps> = ({
  onLoginSuccess,
  onOpenCaptcha,
}) => {
  const [currentScreen, setCurrentScreen] = useState<AuthScreenType>('login');

  const [loginTab, setLoginTab] = useState<'phone' | 'email'>('phone');
  const [registerTab, setRegisterTab] = useState<'phone' | 'email'>('phone');
  const [countryCode, setCountryCode] = useState('+86');
  const [phone, setPhone] = useState('188 0000 0000');
  const [phoneRepeat, setPhoneRepeat] = useState('188 0000 0000');
  const [email, setEmail] = useState('18800000000@gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [passwordRepeat, setPasswordRepeat] = useState('••••••••••••');
  const [inviteCode, setInviteCode] = useState('ZZY-VIP-2026');
  const [secretKey, setSecretKey] = useState('A7B9-C3D2-E5F8');
  const [pinDigits] = useState(['6', '6', '6', '6', '6', '6']);
  const [countdown, setCountdown] = useState(59);

  const [showPwd1, setShowPwd1] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState<'terms' | 'privacy' | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [language, setLanguage] = useState<'zh_cn' | 'zh_tw' | 'en'>('zh_cn');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [formTip, setFormTip] = useState('');

  const showTip = (msg: string) => {
    setFormTip(msg);
    setTimeout(() => setFormTip(''), 2200);
  };

  const handleCopyTempPassword = () => {
    navigator.clipboard?.writeText('n4byasms');
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const handleLoginClick = () => {
    if (!agreeTerms) {
      showTip('请先阅读并勾选用户服务协议和隐私政策');
      return;
    }
    onOpenCaptcha(() => {
      onLoginSuccess({
        name: '智臻源会员',
        phone: loginTab === 'phone' ? phone : '188 0000 0000',
        email: loginTab === 'email' ? email : '18800000000@gmail.com',
      });
    });
  };

  return (
    <div className="relative w-full h-full bg-[#F4F6F9] flex flex-col justify-between overflow-y-auto no-scrollbar select-none font-sans text-slate-900">
      {/* Ambient 2.5D Translucent Background Aura (Soft, Non-Glaring) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 18, -10, 0], y: [0, -14, 10, 0], scale: [1, 1.06, 0.98, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-16 w-80 h-80 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(168, 85, 247, 0.12) 50%, transparent 78%)',
          }}
        />
        <motion.div
          animate={{ x: [0, -16, 12, 0], y: [0, 14, -8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 -left-20 w-72 h-72 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(14, 165, 233, 0.08) 55%, transparent 80%)',
          }}
        />
      </div>

      {formTip && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-full shadow-lg whitespace-nowrap">
          {formTip}
        </div>
      )}

      {/* 1. iOS Status Bar */}
      <div className="relative z-20 flex items-center justify-between px-7 pt-3.5 pb-1 text-slate-900 font-semibold text-sm tabular-nums">
        <span>19:14</span>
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

      {/* Top Row */}
      <div className="relative z-20 flex items-center justify-between px-6 pt-2 pb-1">
        {currentScreen !== 'login' ? (
          <button
            onClick={() => {
              if (currentScreen === 'reset_email_pin') setCurrentScreen('reset_email_send');
              else if (currentScreen === 'reset_new_password') setCurrentScreen('reset_email_pin');
              else setCurrentScreen('login');
            }}
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs flex items-center justify-center text-slate-700 hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        ) : (
          <BrandLogo size="md" />
        )}

        {currentScreen === 'login' && (
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-xs font-medium text-slate-700 hover:bg-white shadow-2xs transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#1D4ED8]" />
              <span>{language === 'zh_cn' ? '简体' : language === 'zh_tw' ? '繁體' : 'EN'}</span>
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-1.5 w-28 bg-white border border-[#E2E8F0] rounded-2xl shadow-xl py-1 text-xs z-30 text-slate-700 overflow-hidden">
                <button
                  onClick={() => {
                    setLanguage('zh_cn');
                    setShowLangMenu(false);
                  }}
                  className="w-full text-left px-3.5 py-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  简体中文
                </button>
                <button
                  onClick={() => {
                    setLanguage('zh_tw');
                    setShowLangMenu(false);
                  }}
                  className="w-full text-left px-3.5 py-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  繁體中文
                </button>
                <button
                  onClick={() => {
                    setLanguage('en');
                    setShowLangMenu(false);
                  }}
                  className="w-full text-left px-3.5 py-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  English
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. Main Content Body */}
      <div className="relative z-10 flex-1 px-5 pt-1 pb-6 flex flex-col items-center max-w-sm mx-auto w-full">
        {currentScreen === 'login' && (
          <div className="w-full flex flex-col items-center">
            {/* Open 2.5D Translucent Layered Visual + Overlapping Typography (No rigid boxed photo!) */}
            <div className="relative w-full h-[215px] flex flex-col justify-end pb-7 px-2 overflow-visible">
              {/* Feathered, borderless semi-transparent architectural backdrop */}
              <div
                className="pointer-events-none absolute -inset-x-4 -top-4 bottom-0 overflow-hidden"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 90% 85% at 62% 45%, rgba(0,0,0,0.85) 20%, transparent 78%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 90% 85% at 62% 45%, rgba(0,0,0,0.85) 20%, transparent 78%)',
                }}
              >
                <img
                  src={LIGHT_HERO_COMMERCE_IMG}
                  alt="智臻源 2.5D 智能商业生态"
                  className="w-full h-full object-cover opacity-55 animate-float-slow"
                />
              </div>

              {/* Floating Semi-Transparent 2.5D Official Logo Watermark Overlapping Right & Text */}
              <motion.img
                src="/assets/official_logo.png"
                alt=""
                aria-hidden="true"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-4, 4, -4],
                  scale: [1, 1.04, 1],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: 'perspective(900px) rotateX(12deg) rotateY(-18deg)',
                }}
                className="pointer-events-none absolute right-1 top-2 w-44 h-44 object-contain opacity-38 drop-shadow-[0_24px_32px_rgba(37,99,235,0.28)]"
              />

              {/* Overlapping Gradient Typography + Frosted Glass Chip */}
              <div className="relative z-10 max-w-[82%] space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/65 backdrop-blur-md border border-white/80 text-[10px] font-semibold text-[#1D4ED8] shadow-2xs">
                  <ShieldCheck className="w-3 h-3" />
                  <span>YILONG AI · 智臻源数字生态</span>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-slate-900 via-[#1D4ED8] to-[#7C3AED] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)]">
                  智臻未来
                  <br />
                  资产协同
                </h1>
              </div>
            </div>

            {/* Frosted Translucent Glass Form Container overlapping the mist of the 2.5D stage */}
            <div className="relative z-20 -mt-3 w-full rounded-3xl bg-white/78 backdrop-blur-xl border border-white shadow-[0_18px_45px_-18px_rgba(15,23,42,0.14)] p-4">
              {/* Segmented Tab */}
              <div className="w-full p-1 bg-[#E8EDF5]/85 rounded-full flex items-center border border-white/80">
                <button
                  onClick={() => setLoginTab('phone')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center cursor-pointer ${
                    loginTab === 'phone'
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  手机号登录
                </button>
                <button
                  onClick={() => setLoginTab('email')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center cursor-pointer ${
                    loginTab === 'email'
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  邮箱账号登录
                </button>
              </div>

              {/* Inputs */}
              <div className="w-full mt-3.5 space-y-2.5">
                {loginTab === 'phone' ? (
                  <div className="flex items-center px-4 py-3 bg-white/90 border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/12 transition-all">
                    <Smartphone className="w-4 h-4 text-[#1D4ED8] shrink-0 mr-2.5" />
                    <button
                      type="button"
                      onClick={() => setCountryCode((c) => (c === '+86' ? '+852' : '+86'))}
                      className="flex items-center gap-1 pr-2.5 mr-2.5 border-r border-slate-200 text-xs font-semibold text-slate-800 tabular-nums cursor-pointer"
                    >
                      <span>{countryCode}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="请输入手机号"
                      className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium tabular-nums"
                    />
                  </div>
                ) : (
                  <div className="flex items-center px-4 py-3 bg-white/90 border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/12 transition-all">
                    <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0 mr-2.5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="请输入邮箱号"
                      className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
                    />
                  </div>
                )}

                <div className="flex items-center px-4 py-3 bg-white/90 border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/12 transition-all">
                  <Lock className="w-4 h-4 text-[#1D4ED8] shrink-0 mr-2.5" />
                  <input
                    type={showPwd1 ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入密码"
                    className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd1(!showPwd1)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 transition-colors cursor-pointer"
                  >
                    {showPwd1 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Terms Row */}
                <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-slate-500">
                  <button
                    type="button"
                    onClick={() => setAgreeTerms(!agreeTerms)}
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                      agreeTerms
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {agreeTerms && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </button>
                  <span>
                    阅读并同意
                    <button
                      type="button"
                      onClick={() => setPolicyModal('terms')}
                      className="text-slate-800 font-medium underline underline-offset-2 mx-0.5 hover:text-[#1D4ED8] cursor-pointer"
                    >
                      用户服务协议
                    </button>
                    和
                    <button
                      type="button"
                      onClick={() => setPolicyModal('privacy')}
                      className="text-slate-800 font-medium underline underline-offset-2 mx-0.5 hover:text-[#1D4ED8] cursor-pointer"
                    >
                      隐私政策
                    </button>
                  </span>
                </div>

                {/* Submit Button with subtle gradient shimmer + 2.5D motif */}
                <button
                  onClick={handleLoginClick}
                  className={`relative overflow-hidden w-full py-3.5 mt-1 text-sm font-semibold rounded-full transition-all cursor-pointer ${
                    agreeTerms
                      ? 'bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] hover:brightness-105 active:scale-[0.985] text-white shadow-[0_10px_24px_-6px_rgba(29,78,216,0.45)]'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <ButtonBgMotif kind="shield" tone={agreeTerms ? 'dark' : 'light'} colorClass="text-slate-500" placement="wide" />
                  {agreeTerms && (
                    <span className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer-sweep" />
                  )}
                  <span className="relative z-10">登录</span>
                </button>
              </div>
            </div>

            {/* Bottom Links */}
            <div className="w-full mt-4 px-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>没有账户?</span>
                <button
                  onClick={() => setCurrentScreen('register')}
                  className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                >
                  创建账户
                </button>
              </div>
              <button
                onClick={() => setIsForgotModalOpen(true)}
                className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
              >
                忘记密码?
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'register' && (
          <div className="w-full flex flex-col items-center pt-2">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center">欢迎创建你的账户</h1>
            <h2 className="text-xs font-medium text-slate-500 mt-1">欢迎加入智臻源数字生态</h2>

            <div className="w-full mt-4 p-1 bg-[#E8EDF5] rounded-full flex items-center border border-slate-200/70">
              <button
                onClick={() => setRegisterTab('phone')}
                className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center cursor-pointer ${
                  registerTab === 'phone'
                    ? 'bg-white text-[#1D4ED8] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                手机号注册
              </button>
              <button
                onClick={() => setRegisterTab('email')}
                className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all text-center cursor-pointer ${
                  registerTab === 'email'
                    ? 'bg-white text-[#1D4ED8] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                邮箱账号注册
              </button>
            </div>

            <div className="w-full mt-4 space-y-2.5">
              {registerTab === 'phone' ? (
                <>
                  <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                    <Smartphone className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                    <div className="flex items-center gap-1 pr-2 mr-2 border-r border-slate-200 text-xs font-semibold text-slate-700 tabular-nums">
                      <span>+86</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="请输入手机号码"
                      className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                    <Smartphone className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                    <div className="flex items-center gap-1 pr-2 mr-2 border-r border-slate-200 text-xs font-semibold text-slate-700 tabular-nums">
                      <span>+86</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      value={phoneRepeat}
                      onChange={(e) => setPhoneRepeat(e.target.value)}
                      placeholder="请再次输入手机号码"
                      className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none tabular-nums"
                    />
                  </div>
                </>
              ) : (
                <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                  <Mail className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="请输入邮箱号"
                    className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                  />
                </div>
              )}

              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                <Lock className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <input
                  type={showPwd1 ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd1(!showPwd1)}
                  className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  {showPwd1 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                <Lock className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <input
                  type={showPwd2 ? 'text' : 'password'}
                  value={passwordRepeat}
                  onChange={(e) => setPasswordRepeat(e.target.value)}
                  placeholder="请重输密码"
                  className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd2(!showPwd2)}
                  className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  {showPwd2 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full focus-within:border-[#2563EB] transition-all">
                <QrCode className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <input
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="请输入邀请码(必填)"
                  className="w-full text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-mono"
                />
              </div>

              <button
                onClick={() => {
                  if (!agreeTerms) {
                    showTip('请先勾选同意用户协议和隐私政策');
                    return;
                  }
                  onOpenCaptcha(() => {
                    onLoginSuccess({
                      name: '新注册会员',
                      phone,
                      email,
                    });
                  });
                }}
                className="relative overflow-hidden w-full py-3.5 mt-1 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-sm font-semibold rounded-full shadow-[0_10px_24px_-6px_rgba(29,78,216,0.4)] transition-all cursor-pointer"
              >
                <ButtonBgMotif kind="invite" tone="dark" placement="wide" />
                <span className="relative z-10">创建账号</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-slate-500">
                <input
                  type="checkbox"
                  id="reg-terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded accent-[#1D4ED8]"
                />
                <label htmlFor="reg-terms" className="cursor-pointer">
                  <span>阅读并同意 </span>
                  <span
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyModal('terms');
                    }}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    用户服务协议
                  </span>
                  <span> 和 </span>
                  <span
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyModal('privacy');
                    }}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    隐私政策
                  </span>
                </label>
              </div>

              <div className="pt-1 text-xs text-slate-500 flex items-center justify-center gap-1.5">
                <span>已有账户?</span>
                <button
                  onClick={() => setCurrentScreen('login')}
                  className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                >
                  去登录
                </button>
              </div>
            </div>
          </div>
        )}

        {currentScreen === 'reset_phone_key' && (
          <div className="w-full flex flex-col items-center pt-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center mb-1.5">
              忘记密码?
            </h1>
            <p className="text-xs text-slate-500 text-center mb-6">
              通过手机号和密钥验证身份后重置密码
            </p>
            <div className="w-full space-y-3.5">
              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full">
                <Smartphone className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <div className="flex items-center gap-1 pr-2 mr-2 border-r border-slate-200 text-xs font-semibold text-slate-700 tabular-nums">
                  <span>+86</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="请输入手机号码"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none tabular-nums"
                />
              </div>
              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full">
                <Smartphone className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <div className="flex items-center gap-1 pr-2 mr-2 border-r border-slate-200 text-xs font-semibold text-slate-700 tabular-nums">
                  <span>+86</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
                <input
                  type="tel"
                  value={phoneRepeat}
                  onChange={(e) => setPhoneRepeat(e.target.value)}
                  placeholder="请再次输入手机号码"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none tabular-nums"
                />
              </div>
              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full">
                <CreditCard className="w-4 h-4 text-[#1D4ED8] mr-2 shrink-0" />
                <input
                  type="text"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="请输入12位密钥"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none font-mono"
                />
              </div>
              <button
                onClick={() => setCurrentScreen('reset_success')}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-sm font-semibold rounded-full cursor-pointer"
              >
                重置登录密码
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'reset_email_send' && (
          <div className="w-full flex flex-col items-center pt-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center mb-6">
              邮箱重置密码
            </h1>
            <div className="w-full space-y-4">
              <div className="flex items-center px-4 py-3 bg-white border border-[#E2E8F0] rounded-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="请输入邮箱号"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
              <button
                onClick={() => setCurrentScreen('reset_email_pin')}
                className="w-full py-3.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-sm font-semibold rounded-full cursor-pointer"
              >
                发送验证码
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'reset_email_pin' && (
          <div className="w-full flex flex-col items-center pt-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center mb-1">
              邮箱验证码
            </h1>
            <p className="text-xs text-slate-500 text-center mb-5">
              验证码已发送到 <span className="font-semibold text-slate-800">{email}</span>
            </p>
            <div className="flex items-center justify-between gap-2 w-full mb-3">
              {pinDigits.map((digit, i) => (
                <div
                  key={i}
                  className="w-11 h-13 rounded-xl border border-[#CBD5E1] bg-white shadow-2xs flex items-center justify-center font-bold text-xl text-[#1D4ED8] font-mono tabular-nums"
                >
                  {digit}
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-500 text-center mb-4 tabular-nums">
              <span>您可在 {countdown} 秒后重新发送验证码 · </span>
              <button onClick={() => setCountdown(59)} className="text-[#1D4ED8] hover:underline cursor-pointer">
                重新发送
              </button>
            </div>
            <button
              onClick={() => setCurrentScreen('reset_new_password')}
              className="w-full py-3 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              验证并设置新密码
            </button>
          </div>
        )}

        {currentScreen === 'reset_new_password' && (
          <div className="w-full flex flex-col items-center pt-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center mb-5">重置密码</h1>
            <div className="w-full space-y-3">
              <div className="flex items-center px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-full">
                <input
                  type={showPwd1 ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入新登录密码"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none"
                />
                <button onClick={() => setShowPwd1(!showPwd1)} className="text-slate-400 cursor-pointer">
                  {showPwd1 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex items-center px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-full">
                <input
                  type={showPwd2 ? 'text' : 'password'}
                  value={passwordRepeat}
                  onChange={(e) => setPasswordRepeat(e.target.value)}
                  placeholder="确认新登录密码"
                  className="w-full text-xs text-slate-900 bg-transparent focus:outline-none"
                />
                <button onClick={() => setShowPwd2(!showPwd2)} className="text-slate-400 cursor-pointer">
                  {showPwd2 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button
                onClick={() => setCurrentScreen('reset_success')}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-sm font-semibold rounded-full cursor-pointer"
              >
                下一步
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'reset_success' && (
          <div className="w-full flex flex-col items-center pt-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center mb-6">重置密码</h1>
            <div className="w-16 h-16 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#1D4ED8] mb-3">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">重置成功</h2>
            <div className="w-full p-4 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col items-center mb-4">
              <span className="text-xs text-slate-500 mb-1.5">您的临时登录密码</span>
              <span className="font-mono text-2xl font-bold text-slate-900 tracking-wider mb-3">n4byasms</span>
              <button
                onClick={handleCopyTempPassword}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] rounded-full text-xs font-semibold cursor-pointer"
              >
                {copiedSuccess ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSuccess ? '已复制' : '复制'}</span>
              </button>
            </div>
            <button
              onClick={() => {
                setPassword('n4byasms');
                setCurrentScreen('login');
              }}
              className="w-full py-3.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white text-sm font-semibold rounded-full cursor-pointer"
            >
              复制并前往登录
            </button>
          </div>
        )}
      </div>

      {/* Modal: Forgot Password Options Dialog */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md select-none">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-6 shadow-2xl border border-[#E2E8F0] flex flex-col items-center text-center">
            <button
              onClick={() => setIsForgotModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-slate-900 mb-1.5 mt-1">忘记登录密码</h3>
            <p className="text-xs text-slate-500 mb-6">请选择修改登录密码方式</p>
            <div className="w-full space-y-3">
              <button
                onClick={() => {
                  setIsForgotModalOpen(false);
                  setCurrentScreen('reset_phone_key');
                }}
                className="w-full py-3 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
              >
                使用密钥重置
              </button>
              <button
                onClick={() => {
                  setIsForgotModalOpen(false);
                  setCurrentScreen('reset_email_send');
                }}
                className="w-full py-3 bg-[#F4F6F9] border border-[#E2E8F0] text-slate-700 text-xs font-semibold rounded-full cursor-pointer"
              >
                邮箱验证码重置
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Policy Viewer */}
      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md select-none">
          <div className="relative w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl border border-[#E2E8F0]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                {policyModal === 'terms' ? '用户服务协议' : '隐私政策'}
              </h3>
              <button
                onClick={() => setPolicyModal(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-3 text-xs text-slate-600 leading-relaxed space-y-2 max-h-60 overflow-y-auto">
              <p>
                欢迎使用智臻源数字商城及资产服务平台。我们严格遵循国际安全加密标准，保护您的个人账户信息、订单履约记录及数字资产安全。
              </p>
            </div>
            <button
              onClick={() => {
                setAgreeTerms(true);
                setPolicyModal(null);
              }}
              className="w-full py-2.5 bg-[#1D4ED8] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              阅读并同意
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
