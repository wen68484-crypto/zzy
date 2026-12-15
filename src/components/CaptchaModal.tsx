import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, X, ArrowRight, Check } from 'lucide-react';
import { CAPTCHA_ROBOT_IMG } from '../data/mockProducts';

interface CaptchaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CaptchaModal: React.FC<CaptchaModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [sliderPos, setSliderPos] = useState(0); // 0 to 100%
  const [isDragging, setIsDragging] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [errorShake, setErrorShake] = useState(false);
  const [failAttemptsLeft, setFailAttemptsLeft] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const targetPct = 68;
  const tolerance = 5;

  useEffect(() => {
    if (isOpen) {
      setSliderPos(0);
      setIsVerified(false);
      setErrorShake(false);
      setFailAttemptsLeft(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isVerified) return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || isVerified || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const pct = (x / rect.width) * 100;
    setSliderPos(pct);
  };

  const handlePointerUp = () => {
    if (!isDragging || isVerified) return;
    setIsDragging(false);

    if (Math.abs(sliderPos - targetPct) <= tolerance) {
      setIsVerified(true);
      setFailAttemptsLeft(null);
      setTimeout(() => {
        onSuccess();
      }, 450);
    } else {
      setErrorShake(true);
      setFailAttemptsLeft((prev) => (prev === null ? 9 : Math.max(1, prev - 1)));
      setTimeout(() => {
        setSliderPos(0);
        setErrorShake(false);
      }, 400);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md select-none">
      <div
        className={`relative w-full max-w-sm bg-white/95 backdrop-blur-xl rounded-3xl p-5 shadow-[0_24px_60px_rgba(15,23,42,0.18)] border border-white ring-1 ring-[#DCE4F0] ${
          errorShake ? 'animate-shake' : ''
        }`}
      >
        {failAttemptsLeft !== null && (
          <div className="mb-3 rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 font-semibold leading-relaxed shadow-2xs">
            <div>拼图验证失败！{failAttemptsLeft}次以后锁定当前IP:</div>
            <div className="font-mono tabular-nums">38.179.90.29</div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-sm font-bold text-slate-900 tracking-tight">拖动下方滑块完成拼图</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setSliderPos(0);
                setFailAttemptsLeft(null);
              }}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              title="刷新"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              title="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Puzzle Image Area */}
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-[#E2E8F0] shadow-inner">
          <img
            src={CAPTCHA_ROBOT_IMG}
            alt="Captcha Puzzle"
            className="w-full h-full object-cover"
          />

          {/* Target Slot */}
          <div
            className="absolute top-[35%] w-12 h-12 rounded-lg bg-slate-900/45 border border-dashed border-white shadow-inner backdrop-blur-[1px]"
            style={{ left: `${targetPct}%` }}
          />

          {/* Movable Cutout Piece */}
          <div
            className="absolute top-[35%] w-12 h-12 rounded-lg shadow-xl border-2 border-white overflow-hidden pointer-events-none"
            style={{
              left: `${sliderPos}%`,
              boxShadow: isVerified
                ? '0 0 18px rgba(16, 185, 129, 0.7)'
                : '0 6px 20px rgba(15, 23, 42, 0.35)',
            }}
          >
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={CAPTCHA_ROBOT_IMG}
                alt="Cutout piece"
                className="absolute max-w-none"
                style={{
                  width: '320px',
                  height: '240px',
                  top: '-84px',
                  left: `-${(targetPct / 100) * 320}px`,
                }}
              />
            </div>
          </div>

          {isVerified && (
            <div className="absolute inset-0 bg-emerald-950/35 backdrop-blur-xs flex items-center justify-center">
              <div className="flex items-center gap-2 px-4 py-2 bg-white border border-emerald-200 rounded-full shadow-lg text-emerald-700 font-bold text-xs">
                <Check className="w-4 h-4" />
                <span>验证成功</span>
              </div>
            </div>
          )}
        </div>

        {/* Slider Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative mt-4 h-11 bg-[#F1F5F9] rounded-full border border-[#E2E8F0] p-0.5 flex items-center cursor-pointer touch-none"
        >
          <div
            className="absolute left-0 top-0 bottom-0 bg-[#DBEAFE] rounded-full transition-all"
            style={{ width: `${sliderPos}%` }}
          />

          <span className="absolute inset-0 flex items-center justify-center text-xs text-slate-500 font-medium pointer-events-none">
            {isVerified ? '验证已通过' : '向右拖动滑块填充拼图'}
          </span>

          <div
            className={`absolute top-0.5 bottom-0.5 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform ${
              isVerified
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1D4ED8] text-white active:scale-95'
            }`}
            style={{ left: `calc(${sliderPos}% * 0.88)` }}
          >
            {isVerified ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </div>
        </div>
      </div>
    </div>
  );
};
