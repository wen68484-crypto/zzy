import React from 'react';

interface TopNavProps {
  currentView: '3d' | 'cad';
  onViewChange: (view: '3d' | 'cad') => void;
  onOpenCompare: () => void;
  onOpenSpec: () => void;
  onExportPackage: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentView,
  onViewChange,
  onOpenCompare,
  onOpenSpec,
  onExportPackage,
}) => {
  return (
    <header className="relative z-40 flex items-center justify-between gap-8 px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md">
      {/* Zone 1: Brand Wordmark (Single text element) */}
      <div className="flex items-center gap-2 shrink-0">
        <a href="/" className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          科技标识工程打版平台
        </a>
      </div>

      {/* Zone 2: 4 clean single-line nav links */}
      <nav className="flex items-center gap-6 text-xs font-medium text-slate-400">
        <button
          onClick={() => onViewChange('3d')}
          className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === '3d' ? 'text-sky-400 font-semibold' : ''
          }`}
        >
          3D视界
        </button>
        <button
          onClick={() => onViewChange('cad')}
          className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'cad' ? 'text-sky-400 font-semibold' : ''
          }`}
        >
          CAD图纸
        </button>
        <button
          onClick={onOpenCompare}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer text-slate-300"
        >
          指示图核验
        </button>
        <button
          onClick={onOpenSpec}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer text-slate-300"
        >
          工艺规范
        </button>
      </nav>

      {/* Zone 3: 1 Primary Action */}
      <div className="flex items-center shrink-0">
        <button
          onClick={onExportPackage}
          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 shadow-sm"
        >
          导出打版包
        </button>
      </div>
    </header>
  );
};
