import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

/* ============================================================================
 * 1. 2.5D 会员卡金属晶盾徽章 (银卡 / 金卡 / 钻石卡 / 王者卡 / 王者上卡)
 * ========================================================================== */
export const MemberCardEmblem25D: React.FC<{
  tier: '银卡' | '金卡' | '钻石卡' | '王者卡' | '王者上卡';
  className?: string;
}> = ({ tier, className = 'w-24 h-20' }) => {
  const uid = useId().replace(/:/g, '');
  const palettes = {
    银卡: {
      top: '#F8FAFC',
      mid: '#CBD5E1',
      bot: '#64748B',
      accent: '#E2E8F0',
      glow: '#94A3B8',
      gemTop: '#FFFFFF',
      gemBot: '#94A3B8',
    },
    金卡: {
      top: '#FEF9C3',
      mid: '#FBBF24',
      bot: '#B45309',
      accent: '#FDE68A',
      glow: '#F59E0B',
      gemTop: '#FFFBEB',
      gemBot: '#D97706',
    },
    钻石卡: {
      top: '#E0F2FE',
      mid: '#38BDF8',
      bot: '#1D4ED8',
      accent: '#BAE6FD',
      glow: '#2563EB',
      gemTop: '#FFFFFF',
      gemBot: '#0284C7',
    },
    王者卡: {
      top: '#E0E7FF',
      mid: '#6366F1',
      bot: '#1E1B4B',
      accent: '#C7D2FE',
      glow: '#4F46E5',
      gemTop: '#EEF2FF',
      gemBot: '#4338CA',
    },
    王者上卡: {
      top: '#DBEAFE',
      mid: '#3B82F6',
      bot: '#312E81',
      accent: '#93C5FD',
      glow: '#2563EB',
      gemTop: '#FFFFFF',
      gemBot: '#4F46E5',
    },
  }[tier];

  return (
    <svg viewBox="0 0 112 92" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-card`} x1="12" y1="8" x2="100" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palettes.top} />
          <stop offset="52%" stopColor={palettes.mid} />
          <stop offset="100%" stopColor={palettes.bot} />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="20" y1="12" x2="88" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id={`${uid}-gem`} x1="56" y1="22" x2="56" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palettes.gemTop} />
          <stop offset="100%" stopColor={palettes.gemBot} />
        </linearGradient>
      </defs>

      {/* Back tilted titanium layer */}
      <rect
        x="18"
        y="12"
        width="76"
        height="54"
        rx="14"
        transform="rotate(-7 56 39)"
        fill={palettes.accent}
        fillOpacity="0.55"
        stroke="#FFFFFF"
        strokeWidth="1.2"
      />
      {/* Main 2.5D card shield */}
      <rect
        x="16"
        y="18"
        width="80"
        height="54"
        rx="14"
        fill={`url(#${uid}-card)`}
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      {/* Diagonal crystal reflection */}
      <path
        d="M28 18H64L42 72H22C18.6863 72 16 69.3137 16 66V30C16 23.3726 21.3726 18 28 18Z"
        fill={`url(#${uid}-glass)`}
        fillOpacity="0.35"
      />
      {/* Tier emblem inside card */}
      {tier === '钻石卡' || tier === '王者上卡' ? (
        <>
          <polygon
            points="56,26 74,40 56,64 38,40"
            fill={`url(#${uid}-gem)`}
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
          <polygon points="56,26 65,40 56,64 47,40" fill="#FFFFFF" fillOpacity="0.32" />
          <line x1="38" y1="40" x2="74" y2="40" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" />
        </>
      ) : tier === '王者卡' ? (
        <>
          <path
            d="M36 55L40 34L49 43L56 30L63 43L72 34L76 55H36Z"
            fill={`url(#${uid}-gem)`}
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="38" y="57" width="36" height="4.5" rx="2.25" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="56" cy="27" r="2.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <polygon
            points="56,25 71,34 71,52 56,61 41,52 41,34"
            fill={`url(#${uid}-gem)`}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <path
            d="M50 43L54.5 47.5L63 38"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
};

/* ============================================================================
 * 2. 钻石卡权益视窗专用 2.5D 尊享棱镜插图
 * ========================================================================== */
export const DiamondPrivilegeCard25D: React.FC<{ className?: string }> = ({ className = 'w-36 h-44' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 144 176" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="144" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="50%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
        <linearGradient id={`${uid}-facet`} x1="36" y1="36" x2="108" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="140" height="172" rx="20" fill={`url(#${uid}-bg)`} stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="72" cy="78" r="46" fill="#FFFFFF" fillOpacity="0.55" />
      <polygon points="72,38 106,64 72,118 38,64" fill={`url(#${uid}-facet)`} stroke="#FFFFFF" strokeWidth="2" />
      <polygon points="72,38 89,64 72,118 55,64" fill="#FFFFFF" fillOpacity="0.32" />
      <line x1="38" y1="64" x2="106" y2="64" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.8" />
      <rect x="40" y="134" width="64" height="8" rx="4" fill="#1D4ED8" fillOpacity="0.18" />
      <rect x="52" y="148" width="40" height="6" rx="3" fill="#1D4ED8" fillOpacity="0.12" />
    </svg>
  );
};

/* ============================================================================
 * 3. 我的 · 四大金融快捷入口 (充值 / 提现 / 转账 / 聚宝盆) 2.5D 立体图标
 * ========================================================================== */
export const IconDeposit25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="6" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect x="4" y="10" width="24" height="17" rx="5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="7" y="13" width="18" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.32" />
      <circle cx="22.5" cy="19.5" r="2.5" fill="#FFFFFF" fillOpacity="0.9" />
      <path d="M16 4V14M16 14L12.5 10.5M16 14L19.5 10.5" stroke="#065F46" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconWithdraw25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="4" y="10" width="22" height="17" rx="5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="17" y="16" width="11" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="20.5" cy="19" r="1.3" fill="#1D4ED8" />
      <path d="M16 12L23 5M23 5H17.5M23 5V10.5" stroke="#1E40AF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconTransfer25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-a`} x1="3" y1="5" x2="18" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={`${uid}-b`} x1="14" y1="9" x2="29" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect x="4" y="6" width="13" height="16" rx="3.5" fill={`url(#${uid}-a)`} stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="15" y="10" width="13" height="16" rx="3.5" fill={`url(#${uid}-b)`} stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M10 15H22M22 15L19.5 12.5M22 15L19.5 17.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 21H10M10 21L12.5 18.5M10 21L12.5 23.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconTreasurePot25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="6" y1="8" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="7.5" r="3.5" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="1.1" />
      <path
        d="M11 10.5H21L24.5 15.5C26 17.8 26.2 21.5 24.4 24.2C22.8 26.4 19.8 27.5 16 27.5C12.2 27.5 9.2 26.4 7.6 24.2C5.8 21.5 6 17.8 7.5 15.5L11 10.5Z"
        fill={`url(#${uid}-g)`}
        stroke="#FFFFFF"
        strokeWidth="1.2"
      />
      <rect x="10.5" y="9.5" width="11" height="3" rx="1.5" fill="#FEF3C7" />
      <path d="M13 17.5H19M16 15V22.5M13.5 19.5H18.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
};

/* ============================================================================
 * 4. 首页 · 官方资料与安全合规 & 日常活动 2.5D 图标
 * ========================================================================== */
export const IconCompanyProfile25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="10" height="17" rx="2.5" fill={`url(#${uid}-g)`} />
      <rect x="13" y="9" width="7" height="12" rx="2" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1" />
      <rect x="7" y="7.5" width="2" height="2" rx="0.5" fill="#FFFFFF" />
      <rect x="7" y="11.5" width="2" height="2" rx="0.5" fill="#FFFFFF" />
      <rect x="7" y="15.5" width="2" height="2" rx="0.5" fill="#FFFFFF" />
    </svg>
  );
};

export const IconOfficialGlobe25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.9" />
      <line x1="3.8" y1="12" x2="20.2" y2="12" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.9" />
      <circle cx="17.5" cy="6.5" r="2.2" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="0.9" />
    </svg>
  );
};

export const IconIndustryProspect25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect x="4" y="13" width="3.8" height="7" rx="1.4" fill="#A5B4FC" />
      <rect x="10" y="9" width="3.8" height="11" rx="1.4" fill={`url(#${uid}-g)`} />
      <rect x="16" y="4.5" width="3.8" height="15.5" rx="1.4" fill={`url(#${uid}-g)`} />
      <path d="M4.5 9.5L10.5 5.5L15 7.5L19.5 3.5" stroke="#312E81" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconSecurityShield25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path d="M12 2.5L19.5 5.8V11.5C19.5 16.3 16.3 19.9 12 21.5C7.7 19.9 4.5 16.3 4.5 11.5V5.8L12 2.5Z" fill={`url(#${uid}-g)`} />
      <path d="M8.8 12.2L11.2 14.6L15.6 9.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconCertificationMedal25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="3" x2="19" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path d="M8.5 14.5L7 21.5L12 19L17 21.5L15.5 14.5" fill="#F59E0B" fillOpacity="0.65" />
      <circle cx="12" cy="9.5" r="6.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1" />
      <path d="M12 6L13.1 8.4L15.7 8.8L13.8 10.6L14.3 13.2L12 11.9L9.7 13.2L10.2 10.6L8.3 8.8L10.9 8.4L12 6Z" fill="#FFFFFF" />
    </svg>
  );
};

export const IconAcademyBook25D: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5H11.5V19.5H5.5C4.4 19.5 3.5 18.6 3.5 17.5V6.5Z" fill={`url(#${uid}-g)`} />
      <path d="M12.5 4.5H18.5C19.6 4.5 20.5 5.4 20.5 6.5V17.5C20.5 18.6 19.6 19.5 18.5 19.5H12.5V4.5Z" fill="#93C5FD" />
      <line x1="6" y1="9" x2="9.5" y2="9" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="14.5" y1="9" x2="18" y2="9" stroke="#1E40AF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};

export const IconLuckyWheel25D: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M12 3.5V20.5M3.5 12H20.5M6 6L18 18M18 6L6 18" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="1.4" fill="#EA580C" />
    </svg>
  );
};

export const IconInviteFriends25D: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <circle cx="9.5" cy="8.5" r="3.5" fill={`url(#${uid}-g)`} />
      <path d="M3.5 18.5C3.5 15.5 6.1 13.5 9.5 13.5C12.9 13.5 15.5 15.5 15.5 18.5V19.5H3.5V18.5Z" fill={`url(#${uid}-g)`} />
      <circle cx="17.5" cy="9.5" r="2.5" fill="#5EEAD4" />
      <path d="M17.5 14V18M15.5 16H19.5" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

/* ============================================================================
 * 5. 商城 & 智臻源 & 我的 通用 2.5D 立体功能图标
 * ========================================================================== */
export const IconFavorites25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <path
        d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.4 4.3 11.4 5.1 12 6.2C12.6 5.1 13.6 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.5 12 20.5Z"
        fill={`url(#${uid}-g)`}
      />
      <path d="M7.5 8.2C7.8 7.1 8.7 6.5 9.8 6.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
};

export const IconOrders25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="5" y="3.5" width="14" height="17" rx="3" fill={`url(#${uid}-g)`} />
      <line x1="8.5" y1="8.5" x2="15.5" y2="8.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="8.5" y1="12" x2="15.5" y2="12" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.85" />
      <line x1="8.5" y1="15.5" x2="12.8" y2="15.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
    </svg>
  );
};

export const IconCart25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="6" x2="20" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M3 5H5.8L7.6 15.2C7.8 16.2 8.7 17 9.8 17H17.6C18.6 17 19.5 16.3 19.8 15.3L21 8.5H6.5" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.8 9H20.6L19.4 15.3C19.2 16 18.5 16.5 17.7 16.5H9.6C8.8 16.5 8.1 15.9 7.9 15.1L6.8 9Z" fill={`url(#${uid}-g)`} fillOpacity="0.9" />
      <circle cx="9.8" cy="19.8" r="1.5" fill="#1D4ED8" />
      <circle cx="17.5" cy="19.8" r="1.5" fill="#1D4ED8" />
    </svg>
  );
};

export const IconCheckInCalendar25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="5" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect x="4" y="5.5" width="16" height="15" rx="3.5" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
      <path d="M4 9C4 7.067 5.567 5.5 7.5 5.5H16.5C18.433 5.5 20 7.067 20 9V10H4V9Z" fill={`url(#${uid}-g)`} />
      <path d="M9 14.5L11.2 16.7L15.4 12.5" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconVipGem25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <polygon points="7,4.5 17,4.5 21,9.5 12,20.5 3,9.5" fill={`url(#${uid}-g)`} />
      <polygon points="7,4.5 12,9.5 12,20.5 3,9.5" fill="#FFFFFF" fillOpacity="0.24" />
      <line x1="3" y1="9.5" x2="21" y2="9.5" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.75" />
    </svg>
  );
};

export const IconTeamNetwork25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <circle cx="9.5" cy="8.5" r="3.4" fill={`url(#${uid}-g)`} />
      <path d="M3.5 18.5C3.5 15.3 6.2 13.5 9.5 13.5C12.8 13.5 15.5 15.3 15.5 18.5V19.5H3.5V18.5Z" fill={`url(#${uid}-g)`} />
      <circle cx="17" cy="9.5" r="2.5" fill="#93C5FD" />
      <path d="M16.5 14C19 14.3 20.5 16 20.5 18.5V19.5H16.8" fill="#93C5FD" />
    </svg>
  );
};

export const IconInvestChart25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="5" x2="20" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="4" y="13" width="3.5" height="6.5" rx="1.2" fill="#93C5FD" />
      <rect x="10" y="9.5" width="3.5" height="10" rx="1.2" fill={`url(#${uid}-g)`} />
      <rect x="16" y="5" width="3.5" height="14.5" rx="1.2" fill={`url(#${uid}-g)`} />
      <path d="M4.5 9L10.5 5.5L15 7.5L19.5 4" stroke="#1E3A8A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconEquityVault25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M12 3.5L20 8V10H4V8L12 3.5Z" fill={`url(#${uid}-g)`} />
      <rect x="5.5" y="11" width="3" height="6.5" rx="1" fill="#93C5FD" />
      <rect x="10.5" y="11" width="3" height="6.5" rx="1" fill={`url(#${uid}-g)`} />
      <rect x="15.5" y="11" width="3" height="6.5" rx="1" fill="#93C5FD" />
      <rect x="3.5" y="18.2" width="17" height="2.4" rx="1.2" fill={`url(#${uid}-g)`} />
    </svg>
  );
};

export const IconLeaderCrown25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="5" x2="20" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path d="M3.5 16.5L5.5 7.5L9.5 11.5L12 6L14.5 11.5L18.5 7.5L20.5 16.5H3.5Z" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1" strokeLinejoin="round" />
      <rect x="4.5" y="17.8" width="15" height="2.3" rx="1.15" fill="#FDE68A" />
    </svg>
  );
};

export const IconCalculator25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <rect x="5" y="3" width="14" height="18" rx="3.5" fill={`url(#${uid}-g)`} />
      <rect x="7.5" y="5.5" width="9" height="4" rx="1.2" fill="#E0F2FE" />
      <circle cx="8.5" cy="12.5" r="1.1" fill="#FFFFFF" />
      <circle cx="12" cy="12.5" r="1.1" fill="#FFFFFF" />
      <circle cx="15.5" cy="12.5" r="1.1" fill="#FFFFFF" />
      <circle cx="8.5" cy="16.2" r="1.1" fill="#FFFFFF" />
      <circle cx="12" cy="16.2" r="1.1" fill="#FFFFFF" />
      <rect x="14.4" y="15.1" width="2.2" height="3.2" rx="1" fill="#FDE68A" />
    </svg>
  );
};

export const IconMail25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="5" x2="21" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="3" y="5.5" width="18" height="13" rx="3" fill={`url(#${uid}-g)`} />
      <path d="M4.2 7L12 13L19.8 7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconTicket25D: React.FC<{ variant: 'rate' | 'cash'; className?: string }> = ({
  variant,
  className = 'w-4 h-4',
}) => {
  const uid = useId().replace(/:/g, '');
  const c1 = variant === 'rate' ? '#34D399' : '#FB923C';
  const c2 = variant === 'rate' ? '#059669' : '#EA580C';
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="6" x2="21" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <path
        d="M3.5 8.5C3.5 7.4 4.4 6.5 5.5 6.5H18.5C19.6 6.5 20.5 7.4 20.5 8.5V10.5C19.4 10.5 18.5 11.2 18.5 12C18.5 12.8 19.4 13.5 20.5 13.5V15.5C20.5 16.6 19.6 17.5 18.5 17.5H5.5C4.4 17.5 3.5 16.6 3.5 15.5V13.5C4.6 13.5 5.5 12.8 5.5 12C5.5 11.2 4.6 10.5 3.5 10.5V8.5Z"
        fill={`url(#${uid}-g)`}
      />
      <path
        d={variant === 'rate' ? 'M9 14.5L15 9.5M9.5 9.8H9.6M14.4 14.2H14.5' : 'M12 8.5V15.5M9.5 10.5H14.5M9.5 13H14.5'}
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const IconSecurityBadge25D: React.FC<{
  kind: 'login' | 'pay' | 'kyc' | 'withdraw' | 'address' | 'key' | 'upgrade';
  className?: string;
}> = ({ kind, className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  if (kind === 'login') {
    return <IconSecurityShield25D className={className} />;
  }
  if (kind === 'pay') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="5" y1="4" x2="19" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path d="M8 10V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
        <rect x="5" y="10" width="14" height="10.5" rx="3" fill={`url(#${uid}-g)`} />
        <circle cx="12" cy="15.2" r="1.6" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'kyc') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} />
        <path d="M8.5 12.2L11 14.7L15.8 9.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'withdraw') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect x="4" y="6.5" width="16" height="11.5" rx="3" fill={`url(#${uid}-g)`} />
        <rect x="4" y="9.5" width="16" height="2.4" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="15.5" cy="14.5" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'address') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <path d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z" fill={`url(#${uid}-g)`} />
        <circle cx="12" cy="9.8" r="2.6" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'key') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="4" y1="5" x2="20" y2="19" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <circle cx="8.5" cy="12" r="4.5" fill={`url(#${uid}-g)`} />
        <circle cx="8.5" cy="12" r="1.6" fill="#FFFFFF" />
        <path d="M12.8 12H20V14.8M17 12V14.2" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} />
      <path d="M12 16V8.5M12 8.5L8.8 11.7M12 8.5L15.2 11.7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/* ============================================================================
 * 6. 底部 4-Tab 专属图标 (首页 / 智臻源 / 购物车 / 我的)
 * ========================================================================== */
export const NavHomeIcon25D: React.FC<{ active: boolean; className?: string }> = ({
  active,
  className = 'w-5 h-5',
}) => {
  const uid = useId().replace(/:/g, '');
  if (!active) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 10.5L12 4L20 10.5V19C20 19.8 19.3 20.5 18.5 20.5H5.5C4.7 20.5 4 19.8 4 19V10.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.5 20.5V14.5H14.5V20.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M4 10.5L12 4L20 10.5V19C20 19.8 19.3 20.5 18.5 20.5H5.5C4.7 20.5 4 19.8 4 19V10.5Z" fill={`url(#${uid}-g)`} />
      <rect x="9.5" y="14" width="5" height="6.5" rx="1.2" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
};

export const NavProfileIcon25D: React.FC<{ active: boolean; className?: string }> = ({
  active,
  className = 'w-5 h-5',
}) => {
  const uid = useId().replace(/:/g, '');
  if (!active) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 19.5C5 16.2 8.1 14 12 14C15.9 14 19 16.2 19 19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="4" x2="19" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="8.2" r="4" fill={`url(#${uid}-g)`} />
      <path d="M4.5 19.5C4.5 15.9 7.8 13.5 12 13.5C16.2 13.5 19.5 15.9 19.5 19.5C19.5 20.1 19 20.5 18.4 20.5H5.6C5 20.5 4.5 20.1 4.5 19.5Z" fill={`url(#${uid}-g)`} />
    </svg>
  );
};

export const NavCartIcon25D: React.FC<{ active: boolean; className?: string }> = ({
  active,
  className = 'w-5 h-5',
}) => {
  const uid = useId().replace(/:/g, '');
  if (!active) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M3.5 5H6L7.8 14.8C8 15.8 8.9 16.5 9.9 16.5H17.5C18.5 16.5 19.3 15.8 19.6 14.9L20.8 8.5H6.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.8" cy="19.5" r="1.4" fill="currentColor" />
        <circle cx="17.2" cy="19.5" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  return <IconCart25D className={className} />;
};

/* ============================================================================
 * 7. 科技感 2.5D 钛金属晶透补充图标 (公告 / 金元宝 / 资产 / 股权 / 终端 / 设备)
 * ========================================================================== */
export const IconSpeaker25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="5" x2="17" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path
        d="M4 9.5C4 8.7 4.7 8 5.5 8H8.6L14.8 4.4C15.5 4 16.4 4.5 16.4 5.3V18.7C16.4 19.5 15.5 20 14.8 19.6L8.6 16H5.5C4.7 16 4 15.3 4 14.5V9.5Z"
        fill={`url(#${uid}-g)`}
      />
      <path d="M18.6 8.8C19.6 9.8 20.1 10.9 20.1 12C20.1 13.1 19.6 14.2 18.6 15.2" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20.6 6.6C22 8.1 22.7 10 22.7 12C22.7 14 22 15.9 20.6 17.4" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
    </svg>
  );
};

export const IconGoldIngot25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="7" x2="20" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <ellipse cx="12" cy="9.5" rx="4.2" ry="2.6" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1" />
      <path
        d="M3.2 10.5C4.8 10.5 6 12.2 12 12.2C18 12.2 19.2 10.5 20.8 10.5L18.6 16.5C17.8 18.2 15.2 19 12 19C8.8 19 6.2 18.2 5.4 16.5L3.2 10.5Z"
        fill={`url(#${uid}-g)`}
        stroke="#FFFFFF"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M7.5 14.8C9 15.5 15 15.5 16.5 14.8" stroke="#FFFBEB" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.8" />
    </svg>
  );
};

export const IconAccountCard25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="5" x2="21" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="3" y="5.5" width="18" height="13" rx="3.2" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.1" />
      <rect x="3" y="9" width="18" height="2.6" fill="#FFFFFF" fillOpacity="0.35" />
      <rect x="5.5" y="13.5" width="4.5" height="2.8" rx="0.9" fill="#FEF08A" />
      <circle cx="16.8" cy="14.9" r="1.3" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
};

export const IconWalletVault25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="5" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="6.5" width="16" height="12.5" rx="3.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.1" />
      <rect x="13" y="10.5" width="7.5" height="4.8" rx="2.4" fill="#FFFFFF" fillOpacity="0.95" />
      <circle cx="15.5" cy="12.9" r="1.1" fill="#1D4ED8" />
      <path d="M6.5 6.5L15.5 4.2C16.4 4 17.3 4.6 17.5 5.5L17.7 6.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

export const IconTxHistory25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="5.8" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M12 7.8V12.2L15 14" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.2" cy="6" r="2.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
};

export const IconInvestSystem25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.1" />
      <polygon points="12,6.2 16.5,8.8 16.5,14.2 12,16.8 7.5,14.2 7.5,8.8" fill="#FFFFFF" fillOpacity="0.25" />
      <circle cx="12" cy="11.5" r="2.3" fill="#FFFFFF" />
    </svg>
  );
};

export const IconEasyLoan25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.5" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="6" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2.5 2" />
      <path d="M9.5 8.8L12 11.5L14.5 8.8M9 12.2H15M9 14.6H15M12 11.5V16.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconTaskGift25D: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="6" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.5" fill={`url(#${uid}-g)`} />
      <rect x="3.5" y="7.5" width="17" height="3.8" rx="1.5" fill="#FDA4AF" stroke="#FFFFFF" strokeWidth="0.9" />
      <rect x="10.8" y="7.5" width="2.4" height="12.5" fill="#FFFFFF" fillOpacity="0.9" />
      <path d="M12 7.5C9.5 7.5 8 6.4 8.5 5C9 3.8 11 4.5 12 7.5ZM12 7.5C14.5 7.5 16 6.4 15.5 5C15 3.8 13 4.5 12 7.5Z" stroke="#E11D48" strokeWidth="1.4" fill="#FFE4E6" />
    </svg>
  );
};

export const IconEquityPledge25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path d="M12 2.5L19.5 5.8V11.5C19.5 16.3 16.3 19.9 12 21.5C7.7 19.9 4.5 16.3 4.5 11.5V5.8L12 2.5Z" fill={`url(#${uid}-g)`} />
      <rect x="8.5" y="11" width="7" height="5.5" rx="1.5" fill="#FFFFFF" />
      <path d="M10 11V9.3C10 8.2 10.9 7.3 12 7.3C13.1 7.3 14 8.2 14 9.3V11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

export const IconEquityContract25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect x="5" y="3.5" width="14" height="17" rx="3" fill={`url(#${uid}-g)`} />
      <line x1="8.2" y1="8.5" x2="15.8" y2="8.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="8.2" y1="12" x2="14" y2="12" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.8" />
      <circle cx="14.5" cy="16" r="2.2" fill="#FDE68A" />
    </svg>
  );
};

export const IconEquityTrade25D: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.8" fill={`url(#${uid}-g)`} />
      <path d="M7.5 10H16L13.6 7.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 14H8L10.4 16.4" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const IconBell25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="5" y1="3" x2="19" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path d="M12 3.5C8.9 3.5 6.5 5.9 6.5 9V13.8L4.8 16.5H19.2L17.5 13.8V9C17.5 5.9 15.1 3.5 12 3.5Z" fill={`url(#${uid}-g)`} />
      <path d="M9.8 17.5C10.2 18.7 11 19.5 12 19.5C13 19.5 13.8 18.7 14.2 17.5" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const IconSmartphone25D: React.FC<{ os: 'android' | 'ios'; className?: string }> = ({
  os,
  className = 'w-5 h-5',
}) => {
  const uid = useId().replace(/:/g, '');
  const c1 = os === 'android' ? '#34D399' : '#60A5FA';
  const c2 = os === 'android' ? '#059669' : '#1D4ED8';
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.8" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="1" />
      <rect x="8.2" y="5" width="7.6" height="12.2" rx="1.4" fill="#FFFFFF" fillOpacity="0.28" />
      <circle cx="12" cy="19" r="0.9" fill="#FFFFFF" />
    </svg>
  );
};

export const IconSwapTech25D: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-g`} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill={`url(#${uid}-g)`} />
      <path d="M9 7.5V16.5M9 7.5L6.8 9.8M15 16.5V7.5M15 16.5L17.2 14.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/* ============================================================================
 * 16. 按钮背景半透明图案 (紧扣按钮文案内容，轻透 2.5D Apple Titanium 水印纹理)
 * ========================================================================== */
export type ButtonMotifKind =
  | 'announcement'
  | 'company'
  | 'globe'
  | 'chart'
  | 'shield'
  | 'medal'
  | 'academy'
  | 'lottery'
  | 'invite'
  | 'mall'
  | 'heart'
  | 'cart'
  | 'checkin'
  | 'vip'
  | 'team'
  | 'equity'
  | 'leader'
  | 'calculator'
  | 'system'
  | 'deposit'
  | 'withdraw'
  | 'transfer'
  | 'treasure'
  | 'records'
  | 'account'
  | 'mail'
  | 'ticket'
  | 'logout';

export const ButtonBgMotif: React.FC<{
  kind: ButtonMotifKind;
  tone?: 'light' | 'dark';
  colorClass?: string;
  placement?: 'right' | 'center' | 'wide';
}> = ({
  kind,
  tone = 'light',
  colorClass = 'text-[#1D4ED8]',
  placement = 'right',
}) => {
  const uid = useId().replace(/:/g, '');
  const isDark = tone === 'dark';

  const svgPosCls =
    placement === 'center'
      ? '-right-1 -bottom-1 w-14 h-14 -rotate-6'
      : placement === 'wide'
      ? 'right-1.5 top-1/2 -translate-y-1/2 w-16 h-16 -rotate-6'
      : '-right-0.5 top-1/2 -translate-y-1/2 w-12 h-12 -rotate-6';

  const ambientPosCls =
    placement === 'wide'
      ? '-right-4 -top-6 w-32 h-24'
      : placement === 'center'
      ? '-right-3 -bottom-3 w-20 h-20'
      : '-right-3 -top-3 w-16 h-16';

  const mainFill = `url(#${uid}-main)`;
  const deepFill = `url(#${uid}-deep)`;
  const hiFill = `url(#${uid}-hi)`;
  const cutFill = isDark ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.72)';

  const renderArtwork = () => {
    switch (kind) {
      case 'announcement':
        return (
          <>
            {/* 立体喇叭底座阴影与主体锥体 */}
            <path d="M2.5 11.2C2.5 10 3.4 9.1 4.6 9.1H7.5L15.8 5.2C16.7 4.8 17.6 5.4 17.6 6.4V17.6C17.6 18.6 16.7 19.2 15.8 18.8L7.5 14.9H4.6C3.4 14.9 2.5 14 2.5 12.8V11.2Z" fill={mainFill} />
            {/* 握把立体块 */}
            <path d="M5.4 14.6L7.6 14.9L8.8 19.3C9 20 8.5 20.6 7.8 20.6H6.7C6.1 20.6 5.6 20.2 5.4 19.6L5.4 14.6Z" fill={deepFill} />
            {/* 顶部高光切面 */}
            <path d="M7.5 9.1L15.8 5.2C16.7 4.8 17.6 5.4 17.6 6.4V9.8L7.5 11.6V9.1Z" fill={hiFill} />
            {/* 实心渐层声波扇形块（非细线） */}
            <path d="M19.2 8.2C20.9 10.2 20.9 13.8 19.2 15.8L18.1 14.7C19.3 13.2 19.3 10.8 18.1 9.3L19.2 8.2Z" fill={mainFill} />
            <path d="M21.4 6.2C23.8 9.4 23.8 14.6 21.4 17.8L20.1 16.6C22.1 14 22.1 10 20.1 7.4L21.4 6.2Z" fill={deepFill} />
          </>
        );
      case 'company':
        return (
          <>
            {/* 后排侧翼玻璃大厦 */}
            <rect x="2.8" y="8.5" width="7.2" height="12.5" rx="1.6" fill={deepFill} />
            <rect x="14.5" y="10.2" width="6.5" height="10.8" rx="1.5" fill={deepFill} />
            {/* 主立面建筑（双面 2.5D 光影） */}
            <path d="M8 5.2C8 4.2 8.8 3.4 9.8 3.4H14.8C15.8 3.4 16.6 4.2 16.6 5.2V21H8V5.2Z" fill={mainFill} />
            <path d="M8 5.2C8 4.2 8.8 3.4 9.8 3.4H12.3V21H8V5.2Z" fill={hiFill} />
            {/* 亮面玻璃窗格实体块 */}
            <rect x="9.6" y="6.2" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="13" y="6.2" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="9.6" y="9.6" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="13" y="9.6" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="9.6" y="13" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="13" y="13" width="2" height="2" rx="0.5" fill={cutFill} />
            <rect x="4.5" y="11" width="2.2" height="2" rx="0.5" fill={cutFill} />
            <rect x="4.5" y="14.2" width="2.2" height="2" rx="0.5" fill={cutFill} />
          </>
        );
      case 'globe':
        return (
          <>
            {/* 2.5D 磨砂球体 */}
            <circle cx="12" cy="12" r="8.6" fill={mainFill} />
            {/* 球体左上高光半球面 */}
            <path d="M5.2 14.5C4.2 10.2 6.8 5.5 11.4 4.2C14.8 3.3 17.5 4.8 18.8 7C14.8 6.4 9.8 9.2 7.2 15.2C6.4 15.1 5.6 14.9 5.2 14.5Z" fill={hiFill} />
            {/* 倾斜实心科技星环带 */}
            <path d="M2.2 14.8C1.2 12.6 4.9 9.2 10.6 7.5C16.3 5.8 21.6 6.2 22.6 8.4C23.4 10.2 20.5 12.9 15.8 14.6C19.2 12.6 20.8 10.6 20.2 9.4C19.4 7.8 15 7.7 10.5 9.1C6 10.5 3.1 12.9 3.9 14.5C4.4 15.5 6.4 16 9.3 15.8C5.6 16.8 2.9 16.4 2.2 14.8Z" fill={deepFill} />
            {/* 地球板块块面 */}
            <path d="M9.5 11.5C11 10.4 13.8 10.8 14.5 12.4C15.1 13.8 13.4 16.2 11.4 16C9.4 15.8 8.3 12.4 9.5 11.5Z" fill={cutFill} />
          </>
        );
      case 'chart':
        return (
          <>
            {/* 背景实体上升面积波浪 */}
            <path d="M3 19.5V14.2C6 12.4 8.5 13 11.5 10.4C14.5 7.8 17.2 6.8 21 4.2V19.5H3Z" fill={deepFill} />
            {/* 三根斜切顶面的 2.5D 玻璃立柱 */}
            <path d="M4.2 13.8L7.6 12.2V19.5H4.2V13.8Z" fill={mainFill} />
            <path d="M10.2 10.6L13.8 8.8V19.5H10.2V10.6Z" fill={mainFill} />
            <path d="M16.2 6.8L20 4.8V19.5H16.2V6.8Z" fill={hiFill} />
            {/* 底部玻璃基座 */}
            <rect x="2.8" y="19.2" width="18.4" height="1.8" rx="0.9" fill={cutFill} />
          </>
        );
      case 'shield':
        return (
          <>
            {/* 护盾主体左/右双色切面 */}
            <path d="M12 2.8L20 6V11.8C20 16.8 16.5 20 12 21.6C7.5 20 4 16.8 4 11.8V6L12 2.8Z" fill={deepFill} />
            <path d="M12 2.8L4 6V11.8C4 16.8 7.5 20 12 21.6V2.8Z" fill={mainFill} />
            <path d="M12 4.3L18.4 6.9V11.5C18.4 15.6 15.6 18.3 12 19.7C8.4 18.3 5.6 15.6 5.6 11.5V6.9L12 4.3Z" fill={hiFill} />
            {/* 实心浮雕勾选圆徽 */}
            <path d="M10.9 15.4L8.1 12.6C7.7 12.2 7.7 11.5 8.1 11.1C8.5 10.7 9.2 10.7 9.6 11.1L11.1 12.6L14.6 9.1C15 8.7 15.7 8.7 16.1 9.1C16.5 9.5 16.5 10.2 16.1 10.6L11.7 15.4C11.5 15.6 11.1 15.6 10.9 15.4Z" fill={cutFill} />
          </>
        );
      case 'medal':
        return (
          <>
            {/* 底层飘带双尾体 */}
            <path d="M7.5 13.8L5.2 21.2L9.4 19.2L11.5 21.2L11.8 14.5H7.5V13.8Z" fill={deepFill} />
            <path d="M16.5 13.8L18.8 21.2L14.6 19.2L12.5 21.2L12.2 14.5H16.5V13.8Z" fill={mainFill} />
            {/* 2.5D 外环与高光圆盘 */}
            <circle cx="12" cy="9.6" r="6.8" fill={mainFill} />
            <path d="M12 2.8C15.8 2.8 18.8 5.8 18.8 9.6C18.8 10.8 18.5 12 17.9 13C14.8 10.2 9.4 7.8 5.7 7C6.8 4.5 9.2 2.8 12 2.8Z" fill={hiFill} />
            {/* 浮雕实心五角星 */}
            <path d="M12 5.4L13.3 8.1L16.3 8.5L14.1 10.6L14.6 13.6L12 12.2L9.4 13.6L9.9 10.6L7.7 8.5L10.7 8.1L12 5.4Z" fill={cutFill} />
          </>
        );
      case 'academy':
        return (
          <>
            {/* 后方立体学位帽盖 */}
            <path d="M12 3.2L20.5 6.8L12 10.4L3.5 6.8L12 3.2Z" fill={hiFill} />
            {/* 书本左/右立体弧面页 */}
            <path d="M3.5 10.4C6.5 9.1 9.5 9.5 11.8 11.2V20.5C9.5 18.9 6.5 18.5 3.5 19.8V10.4Z" fill={mainFill} />
            <path d="M20.5 10.4C17.5 9.1 14.5 9.5 12.2 11.2V20.5C14.5 18.9 17.5 18.5 20.5 19.8V10.4Z" fill={deepFill} />
            {/* 页内条纹实心块 */}
            <rect x="5.2" y="12.6" width="4.5" height="1.4" rx="0.7" fill={cutFill} />
            <rect x="5.2" y="15.2" width="3.8" height="1.4" rx="0.7" fill={cutFill} />
            <rect x="14.3" y="12.6" width="4.5" height="1.4" rx="0.7" fill={cutFill} />
          </>
        );
      case 'lottery':
        return (
          <>
            {/* 实心分区扇面转盘（非蜘蛛网细线） */}
            <circle cx="12" cy="12" r="9.2" fill={deepFill} />
            <path d="M12 12L12 2.8A9.2 9.2 0 0 1 19.9 7.4Z" fill={hiFill} />
            <path d="M12 12L19.9 16.6A9.2 9.2 0 0 1 12 21.2Z" fill={mainFill} />
            <path d="M12 12L4.1 16.6A9.2 9.2 0 0 1 4.1 7.4Z" fill={hiFill} />
            {/* 中心立体宝石盘 */}
            <circle cx="12" cy="12" r="3.6" fill={cutFill} />
            <circle cx="12" cy="12" r="1.7" fill={mainFill} />
          </>
        );
      case 'invite':
        return (
          <>
            {/* 后层人物剪影 */}
            <circle cx="15.8" cy="8.5" r="2.7" fill={deepFill} />
            <path d="M11.6 17.8C11.6 15.1 13.5 13.2 15.8 13.2C18.1 13.2 20 15.1 20 17.8V19.2H11.6V17.8Z" fill={deepFill} />
            {/* 前层立体主角剪影 */}
            <circle cx="9.2" cy="8.2" r="3.4" fill={mainFill} />
            <path d="M3.5 18.6C3.5 15.2 6 12.8 9.2 12.8C12.4 12.8 14.9 15.2 14.9 18.6V19.8H3.5V18.6Z" fill={hiFill} />
            {/* 立体“+”邀请徽章 */}
            <circle cx="18.2" cy="17.2" r="3.4" fill={cutFill} />
            <rect x="17.5" y="15.2" width="1.4" height="4" rx="0.7" fill={mainFill} />
            <rect x="16.2" y="16.5" width="4" height="1.4" rx="0.7" fill={mainFill} />
          </>
        );
      case 'mall':
        return (
          <>
            {/* 2.5D 提手弧面 */}
            <path d="M8.4 8.5V6.6C8.4 4.6 10 3 12 3C14 3 15.6 4.6 15.6 6.6V8.5H13.6V6.6C13.6 5.7 12.9 5 12 5C11.1 5 10.4 5.7 10.4 6.6V8.5H8.4Z" fill={deepFill} />
            {/* 购物袋主袋体与右侧折叠阴影面 */}
            <path d="M4.8 8.2H16.6L15.6 20.4H3.8L4.8 8.2Z" fill={mainFill} />
            <path d="M16.6 8.2L19.8 9.6L18.8 19.6L15.6 20.4L16.6 8.2Z" fill={deepFill} />
            {/* 前面高光斜切与品牌徽记块 */}
            <path d="M4.8 8.2H16.6L11 15.4L4.2 14.4L4.8 8.2Z" fill={hiFill} />
            <rect x="7.4" y="11.2" width="5.6" height="2" rx="1" fill={cutFill} />
          </>
        );
      case 'heart':
        return (
          <>
            {/* 底层立体投影心形 */}
            <path d="M12.4 20.6C12.4 20.6 4.4 15.6 4.4 9.6C4.4 6.6 6.7 4.4 9.5 4.4C11.1 4.4 12.1 5.3 12.6 6.3C13.2 5.3 14.2 4.4 15.8 4.4C18.6 4.4 20.8 6.6 20.8 9.6C20.8 15.6 12.4 20.6 12.4 20.6Z" fill={deepFill} />
            {/* 2.5D 玻璃心主体 */}
            <path d="M11.6 19.8C11.6 19.8 3.6 14.8 3.6 8.8C3.6 5.8 5.9 3.6 8.7 3.6C10.3 3.6 11.3 4.5 11.8 5.5C12.4 4.5 13.4 3.6 15 3.6C17.8 3.6 20 5.8 20 8.8C20 14.8 11.6 19.8 11.6 19.8Z" fill={mainFill} />
            {/* 左上高光曲面 */}
            <path d="M5.4 8.6C5.4 6.6 6.9 5.2 8.7 5.2C10.2 5.2 11.3 6.2 11.8 7.5C9.6 8.3 7.6 10.6 7.3 13.4C6.1 11.9 5.4 10.3 5.4 8.6Z" fill={hiFill} />
          </>
        );
      case 'cart':
        return (
          <>
            {/* 推车内立体礼盒块 */}
            <rect x="9.6" y="4.5" width="5.4" height="5.2" rx="1.2" fill={hiFill} />
            <rect x="11.6" y="4.5" width="1.4" height="5.2" fill={cutFill} />
            {/* 2.5D 实心车篮筐体 */}
            <path d="M3 5.2C3 4.5 3.6 4 4.2 4H6.5C7.1 4 7.6 4.4 7.8 5L8.2 7H19.6C20.5 7 21.1 7.8 20.8 8.7L19 14.6C18.8 15.3 18.1 15.8 17.4 15.8H8.6C7.9 15.8 7.2 15.3 7.1 14.5L5.4 6.4H4.2C3.6 6.4 3 5.9 3 5.2Z" fill={mainFill} />
            <path d="M7.8 7H19.6L18.6 10.5H8.5L7.8 7Z" fill={hiFill} />
            {/* 实心双轮 */}
            <circle cx="9.6" cy="18.8" r="1.9" fill={deepFill} />
            <circle cx="17.2" cy="18.8" r="1.9" fill={deepFill} />
            <circle cx="9.6" cy="18.8" r="0.8" fill={cutFill} />
            <circle cx="17.2" cy="18.8" r="0.8" fill={cutFill} />
          </>
        );
      case 'checkin':
        return (
          <>
            {/* 2.5D 日历实体卡片 */}
            <rect x="3.8" y="5.2" width="16.4" height="15.2" rx="3.2" fill={mainFill} />
            {/* 顶部深色页眉带 */}
            <path d="M3.8 8.4C3.8 6.6 5.2 5.2 7 5.2H17C18.8 5.2 20.2 6.6 20.2 8.4V9.8H3.8V8.4Z" fill={deepFill} />
            {/* 两个圆角挂环耳 */}
            <rect x="7.4" y="3.2" width="2.2" height="3.6" rx="1.1" fill={hiFill} />
            <rect x="14.4" y="3.2" width="2.2" height="3.6" rx="1.1" fill={hiFill} />
            {/* 中央浮雕打卡印章 */}
            <circle cx="12" cy="15" r="3.6" fill={cutFill} />
            <path d="M11.4 16.9L9.6 15.1C9.3 14.8 9.3 14.3 9.6 14C9.9 13.7 10.4 13.7 10.7 14L11.6 14.9L13.7 12.8C14 12.5 14.5 12.5 14.8 12.8C15.1 13.1 15.1 13.6 14.8 13.9L12.1 16.9C11.9 17.1 11.6 17.1 11.4 16.9Z" fill={mainFill} />
          </>
        );
      case 'vip':
        return (
          <>
            {/* 多切面 2.5D 宝石折射面（零细线） */}
            <polygon points="7,4.5 17,4.5 21.2,9.8 12,20.2 2.8,9.8" fill={mainFill} />
            {/* 冠部顶台面 */}
            <polygon points="7,4.5 17,4.5 15.2,9.8 8.8,9.8" fill={hiFill} />
            {/* 左右肩部切面 */}
            <polygon points="7,4.5 8.8,9.8 2.8,9.8" fill={cutFill} />
            <polygon points="17,4.5 21.2,9.8 15.2,9.8" fill={deepFill} />
            {/* 下部亭部立体三切面 */}
            <polygon points="2.8,9.8 8.8,9.8 12,20.2" fill={deepFill} />
            <polygon points="8.8,9.8 15.2,9.8 12,20.2" fill={hiFill} />
            <polygon points="15.2,9.8 21.2,9.8 12,20.2" fill={mainFill} />
          </>
        );
      case 'team':
        return (
          <>
            {/* 背景光环底座 */}
            <ellipse cx="12" cy="17.5" rx="9" ry="3.4" fill={deepFill} />
            {/* 左侧与右侧团队成员实体 */}
            <circle cx="6.2" cy="10" r="2.5" fill={deepFill} />
            <path d="M2.6 17.4C2.6 15.1 4.2 13.5 6.2 13.5C8.2 13.5 9.8 15.1 9.8 17.4V18.4H2.6V17.4Z" fill={deepFill} />
            <circle cx="17.8" cy="10" r="2.5" fill={deepFill} />
            <path d="M14.2 17.4C14.2 15.1 15.8 13.5 17.8 13.5C19.8 13.5 21.4 15.1 21.4 17.4V18.4H14.2V17.4Z" fill={deepFill} />
            {/* 前排核心人物立体剪影 */}
            <circle cx="12" cy="7.6" r="3.3" fill={hiFill} />
            <path d="M6.6 18.6C6.6 15.2 9 12.6 12 12.6C15 12.6 17.4 15.2 17.4 18.6V19.8H6.6V18.6Z" fill={mainFill} />
          </>
        );
      case 'equity':
        return (
          <>
            {/* 2.5D 等距精密水晶六面体（顶/左/右明暗三面） */}
            <polygon points="12,2.8 20.2,7.5 12,12.2 3.8,7.5" fill={hiFill} />
            <polygon points="3.8,7.5 12,12.2 12,21.2 3.8,16.5" fill={mainFill} />
            <polygon points="12,12.2 20.2,7.5 20.2,16.5 12,21.2" fill={deepFill} />
            {/* 内部悬浮核心菱柱 */}
            <polygon points="12,8.4 15.2,10.2 12,12.1 8.8,10.2" fill={cutFill} />
          </>
        );
      case 'leader':
        return (
          <>
            {/* 2.5D 立体三峰皇冠 */}
            <path d="M3.8 16.2L2.8 7.6L8.2 11.4L12 4.8L15.8 11.4L21.2 7.6L20.2 16.2H3.8Z" fill={mainFill} />
            {/* 皇冠右侧阴影切面与中央亮面 */}
            <path d="M12 4.8L15.8 11.4L21.2 7.6L20.2 16.2H12V4.8Z" fill={deepFill} />
            <path d="M8.2 11.4L12 4.8L14.2 16.2H6.5L8.2 11.4Z" fill={hiFill} />
            {/* 底部皇冠厚实底座带 */}
            <rect x="4" y="17.2" width="16" height="2.8" rx="1.4" fill={cutFill} />
          </>
        );
      case 'calculator':
        return (
          <>
            {/* 2.5D 圆角算力机身 */}
            <rect x="4.8" y="2.8" width="14.4" height="18.4" rx="3.2" fill={mainFill} />
            {/* 顶部玻璃视窗屏 */}
            <rect x="7" y="5.2" width="10" height="4" rx="1.2" fill={hiFill} />
            {/* 6 个立体实体按键块 */}
            <rect x="7" y="11" width="2.8" height="2.6" rx="0.8" fill={cutFill} />
            <rect x="10.6" y="11" width="2.8" height="2.6" rx="0.8" fill={cutFill} />
            <rect x="14.2" y="11" width="2.8" height="2.6" rx="0.8" fill={deepFill} />
            <rect x="7" y="14.8" width="2.8" height="2.6" rx="0.8" fill={cutFill} />
            <rect x="10.6" y="14.8" width="2.8" height="2.6" rx="0.8" fill={cutFill} />
            <rect x="14.2" y="14.8" width="2.8" height="4.2" rx="0.8" fill={hiFill} />
          </>
        );
      case 'system':
        return (
          <>
            {/* 后层制度文档卡 */}
            <rect x="7.2" y="2.8" width="12.6" height="16.2" rx="2.6" fill={deepFill} />
            {/* 前层玻璃制度卡片 + 右上折角 */}
            <path d="M4.4 7.4C4.4 6 5.6 4.8 7 4.8H14L17.4 8.2V18.6C17.4 20 16.2 21.2 14.8 21.2H7C5.6 21.2 4.4 20 4.4 18.6V7.4Z" fill={mainFill} />
            <path d="M14 4.8L17.4 8.2H15C14.4 8.2 14 7.8 14 7.2V4.8Z" fill={hiFill} />
            {/* 实体制度条块 */}
            <rect x="7" y="9.4" width="7.8" height="1.8" rx="0.9" fill={cutFill} />
            <rect x="7" y="12.8" width="7.8" height="1.8" rx="0.9" fill={cutFill} />
            <rect x="7" y="16.2" width="5.2" height="1.8" rx="0.9" fill={cutFill} />
          </>
        );
      case 'deposit':
        return (
          <>
            {/* 立体圆盘底座 + 厚实向下聚拢箭头体 */}
            <circle cx="12" cy="12" r="9" fill={mainFill} />
            <path d="M5.2 15.2C4.2 11 6.8 6.4 11.4 5.2C14.4 4.4 17.2 5.4 18.6 7.2C14.6 7 10 9.6 7.4 15.6C6.6 15.5 5.8 15.4 5.2 15.2Z" fill={hiFill} />
            <path d="M10.4 6.6H13.6V12.2H16.4L12 17.4L7.6 12.2H10.4V6.6Z" fill={cutFill} />
          </>
        );
      case 'withdraw':
        return (
          <>
            {/* 立体圆盘底座 + 厚实向上拔升箭头体 */}
            <circle cx="12" cy="12" r="9" fill={mainFill} />
            <path d="M5.2 15.2C4.2 11 6.8 6.4 11.4 5.2C14.4 4.4 17.2 5.4 18.6 7.2C14.6 7 10 9.6 7.4 15.6C6.6 15.5 5.8 15.4 5.2 15.2Z" fill={hiFill} />
            <path d="M10.4 17.4H13.6V11.8H16.4L12 6.6L7.6 11.8H10.4V17.4Z" fill={cutFill} />
          </>
        );
      case 'transfer':
        return (
          <>
            {/* 双色立体能量盘 + 实心交错双箭头流 */}
            <circle cx="12" cy="12" r="9" fill={deepFill} />
            <path d="M6.2 8.2H14.5V6.2L18.8 9.6L14.5 13V11H6.2V8.2Z" fill={hiFill} />
            <path d="M17.8 15.8H9.5V17.8L5.2 14.4L9.5 11V13H17.8V15.8Z" fill={cutFill} />
          </>
        );
      case 'treasure':
        return (
          <>
            {/* 顶部叠放金币立体圆盘 */}
            <circle cx="9.6" cy="8.4" r="3.2" fill={hiFill} />
            <circle cx="14.4" cy="8.4" r="3.2" fill={mainFill} />
            {/* 2.5D 聚宝盆/元宝主碗体 */}
            <path d="M3.2 11.2C3.2 10.4 3.9 9.8 4.8 9.8H19.2C20.1 9.8 20.8 10.4 20.8 11.2C20.4 16.4 16.8 19.6 12 19.6C7.2 19.6 3.6 16.4 3.2 11.2Z" fill={mainFill} />
            <path d="M4.8 9.8H19.2C19.8 9.8 20.4 10.2 20.6 10.8C17.8 12.2 15 12.8 12 12.8C9 12.8 6.2 12.2 3.4 10.8C3.6 10.2 4.2 9.8 4.8 9.8Z" fill={cutFill} />
            <path d="M12 12.8C15 12.8 17.8 12.2 20.6 10.8C20.1 16.2 16.6 19.6 12 19.6V12.8Z" fill={deepFill} />
          </>
        );
      case 'records':
        return (
          <>
            {/* 2.5D 实体账本/票据卡片 */}
            <rect x="4.5" y="3.5" width="15" height="17" rx="2.8" fill={mainFill} />
            <rect x="4.5" y="3.5" width="15" height="5" rx="2.8" fill={hiFill} />
            {/* 三条实体数据块 */}
            <rect x="7.4" y="10.4" width="9.2" height="2" rx="1" fill={cutFill} />
            <rect x="7.4" y="13.8" width="9.2" height="2" rx="1" fill={cutFill} />
            <rect x="7.4" y="17.1" width="5.8" height="1.8" rx="0.9" fill={deepFill} />
          </>
        );
      case 'account':
        return (
          <>
            {/* 2.5D 钛金属银行卡斜切光泽 */}
            <rect x="2.8" y="5.5" width="18.4" height="13" rx="3" fill={mainFill} />
            <path d="M2.8 8.5C2.8 6.8 4.1 5.5 5.8 5.5H15.2L9.4 18.5H5.8C4.1 18.5 2.8 17.2 2.8 15.5V8.5Z" fill={hiFill} />
            {/* 磁条与实体金属芯片 */}
            <rect x="2.8" y="8.2" width="18.4" height="2.6" fill={deepFill} />
            <rect x="5.6" y="12.6" width="4.4" height="3.2" rx="0.9" fill={cutFill} />
            <rect x="13.4" y="14.2" width="5.2" height="1.6" rx="0.8" fill={cutFill} />
          </>
        );
      case 'mail':
        return (
          <>
            {/* 2.5D 实体信封主体与折叠翼 */}
            <rect x="3.2" y="5.8" width="17.6" height="12.4" rx="2.8" fill={mainFill} />
            <path d="M3.2 8.2C3.2 6.8 4.3 5.8 5.6 5.8H18.4C19.7 5.8 20.8 6.8 20.8 8.2L12 13.8L3.2 8.2Z" fill={hiFill} />
            <path d="M3.2 15.6L9.4 11.4L12 13.8L14.6 11.4L20.8 15.6C20.5 17.2 19.6 18.2 18.2 18.2H5.8C4.4 18.2 3.5 17.2 3.2 15.6Z" fill={deepFill} />
            <circle cx="12" cy="13.4" r="1.5" fill={cutFill} />
          </>
        );
      case 'ticket':
        return (
          <>
            {/* 2.5D 凹口礼券卡片（左右双区切面） */}
            <path d="M3 7.4C3 6.3 3.9 5.4 5 5.4H19C20.1 5.4 21 6.3 21 7.4V10.1C19.8 10.3 19 11.1 19 12C19 12.9 19.8 13.7 21 13.9V16.6C21 17.7 20.1 18.6 19 18.6H5C3.9 18.6 3 17.7 3 16.6V13.9C4.2 13.7 5 12.9 5 12C5 11.1 4.2 10.3 3 10.1V7.4Z" fill={mainFill} />
            {/* 左侧副券高光区 */}
            <path d="M3 7.4C3 6.3 3.9 5.4 5 5.4H9.4V18.6H5C3.9 18.6 3 17.7 3 16.6V13.9C4.2 13.7 5 12.9 5 12C5 11.1 4.2 10.3 3 10.1V7.4Z" fill={hiFill} />
            {/* 礼券星标块 */}
            <path d="M14.5 9.1L15.3 10.9L17.2 11.2L15.8 12.5L16.1 14.4L14.5 13.5L12.9 14.4L13.2 12.5L11.8 11.2L13.7 10.9L14.5 9.1Z" fill={cutFill} />
          </>
        );
      case 'logout':
        return (
          <>
            {/* 2.5D 门框与实心出口箭头块 */}
            <rect x="4" y="4.5" width="9.5" height="15" rx="2.6" fill={deepFill} />
            <rect x="6" y="6.8" width="5.5" height="10.4" rx="1.4" fill={mainFill} />
            <path d="M9.6 10.3H15.2V7.6L20.4 12L15.2 16.4V13.7H9.6V10.3Z" fill={hiFill} />
          </>
        );
    }
  };

  return (
    <span
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${isDark ? 'text-white' : colorClass}`}
      aria-hidden="true"
    >
      {/* 1. 柔和主题色晕染云团（营造轻透环境光感） */}
      <span
        className={`absolute ${ambientPosCls} rounded-full blur-md`}
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 72%)'
            : 'radial-gradient(circle, currentColor 0%, transparent 72%)',
          opacity: isDark ? 1 : 0.14,
        }}
      />

      {/* 2. 2.5D 玻璃斜切高光棱面（宽按钮/卡面营造 Apple Titanium 玻璃折射） */}
      {placement !== 'right' && (
        <span
          className="absolute inset-y-0 right-0 w-3/5 -skew-x-12 translate-x-4"
          style={{
            background: isDark
              ? 'linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.14) 55%, rgba(255,255,255,0.03) 100%)'
              : 'linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.52) 55%, rgba(255,255,255,0.12) 100%)',
          }}
        />
      )}

      {/* 3. 2.5D 立体渐变实体内容图案（多切面透明层叠，告别单纯线条） */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute ${svgPosCls}`}
      >
        <defs>
          <linearGradient id={`${uid}-main`} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="currentColor" stopOpacity={isDark ? 0.34 : 0.30} />
            <stop offset="100%" stopColor="currentColor" stopOpacity={isDark ? 0.14 : 0.12} />
          </linearGradient>
          <linearGradient id={`${uid}-deep`} x1="2" y1="4" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="currentColor" stopOpacity={isDark ? 0.24 : 0.22} />
            <stop offset="100%" stopColor="currentColor" stopOpacity={isDark ? 0.08 : 0.08} />
          </linearGradient>
          <linearGradient id={`${uid}-hi`} x1="3" y1="2" x2="19" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? 0.44 : 0.78} />
            <stop offset="55%" stopColor="currentColor" stopOpacity={isDark ? 0.24 : 0.22} />
            <stop offset="100%" stopColor="currentColor" stopOpacity={isDark ? 0.10 : 0.08} />
          </linearGradient>
        </defs>
        {renderArtwork()}
      </svg>
    </span>
  );
};



