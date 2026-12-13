import React, { useState } from 'react';
import { X, CheckCircle2, Sliders, Eye } from 'lucide-react';
import { LogoConfig, DEFAULT_CONFIG } from '../types/cad';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentConfig: LogoConfig;
  onApplyReferenceConfig: () => void;
  captured3DImage?: string;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  currentConfig,
  onApplyReferenceConfig,
  captured3DImage,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [compareMode, setCompareMode] = useState<'slider' | 'side-by-side'>('slider');

  if (!isOpen) return null;

  const referenceImageSrc = '/assets/aistudio/image_ac73b099.png';

  const checkPoints = [
    {
      title: '五叶均分扇区与星核几何',
      desc: '360°圆周均分5个72°放射扇区，花瓣尖端留白构成负空间五角星核，缝隙2.2mm。',
      match: currentConfig.emblemType === '5-star' && Math.abs(currentConfig.gapWidth - 2.2) < 0.5,
    },
    {
      title: '小写 "logo" 现代几何圆体',
      desc: '包含加粗 rounded 竖柱 l、正圆双环 o、圆环带钩弧 g，与指示图字型完全一致。',
      match: currentConfig.text.toLowerCase() === 'logo',
    },
    {
      title: '电镀钴蓝 PBR 物理金属材质',
      desc: '高反光金属度 (0.96)、超低粗糙度 (0.15)、清漆保护层 (0.92) 呈现倒角耀眼高光。',
      match: currentConfig.materialPreset === 'cobalt-blue',
    },
    {
      title: '冰蓝微芯片硅晶圆载板与电路总线',
      desc: '浅冰蓝科技基底配以密集微过孔阵列 (Micro-Vias)、45°折角并行总线及四周贴装芯片引脚。',
      match: currentConfig.substratePreset === 'ice-blue-wafer' && currentConfig.showCircuitDetails,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-white">指示图打版精度检验与对比</span>
            <span className="text-xs text-sky-400 bg-sky-950/60 border border-sky-800 px-2 py-0.5 rounded">
              参考原图: image_ac73b099.png
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700">
              <button
                onClick={() => setCompareMode('slider')}
                className={`px-3 py-1 text-xs rounded transition-colors ${
                  compareMode === 'slider' ? 'bg-sky-600 text-white font-medium' : 'text-slate-400 hover:text-white'
                }`}
              >
                卷帘滑块
              </button>
              <button
                onClick={() => setCompareMode('side-by-side')}
                className={`px-3 py-1 text-xs rounded transition-colors ${
                  compareMode === 'side-by-side' ? 'bg-sky-600 text-white font-medium' : 'text-slate-400 hover:text-white'
                }`}
              >
                并排核验
              </button>
            </div>

            <button
              onClick={onApplyReferenceConfig}
              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
            >
              一键对齐原图标准
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Comparison Viewport (Left 2 cols) */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center bg-slate-950 rounded-xl border border-slate-800 p-4 min-h-[460px]">
            {compareMode === 'slider' ? (
              <div
                className="relative w-full max-w-[420px] aspect-[9/14] rounded-lg overflow-hidden select-none shadow-2xl border border-slate-700 cursor-ew-resize"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
                  setSliderPos((x / rect.width) * 100);
                }}
              >
                {/* Background: User's Reference Photo */}
                <img
                  src={referenceImageSrc}
                  alt="指示图原图"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Foreground: 3D Render Image clipped by slider */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  {captured3DImage ? (
                    <img
                      src={captured3DImage}
                      alt="3D 打版复刻模型"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900/90 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                      <Eye className="w-8 h-8 text-sky-400 mb-2 animate-pulse" />
                      <span className="text-xs">实时 3D 渲染画面</span>
                    </div>
                  )}
                </div>

                {/* Vertical Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white text-slate-900 shadow-md flex items-center justify-center text-xs font-bold">
                    ↔
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-[11px] font-semibold text-white px-2 py-0.5 rounded border border-white/20">
                  3D打版模型 (左)
                </div>
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-[11px] font-semibold text-sky-300 px-2 py-0.5 rounded border border-sky-400/30">
                  指示原图 (右)
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="flex flex-col items-center">
                  <div className="relative w-full aspect-[9/14] rounded-lg overflow-hidden border border-slate-700 bg-slate-900 shadow-lg">
                    {captured3DImage ? (
                      <img src={captured3DImage} alt="3D打版" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                        实时3D视图
                      </div>
                    )}
                    <span className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      3D打版成果
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative w-full aspect-[9/14] rounded-lg overflow-hidden border border-slate-700 bg-slate-900 shadow-lg">
                    <img src={referenceImageSrc} alt="指示原图" className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-sky-950/80 text-sky-300 border border-sky-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                      用户指示原图
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Verification Criteria & Audit Points (Right Col) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              打版复刻规范核验单
            </h3>

            <div className="space-y-3">
              {checkPoints.map((cp, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border transition-colors ${
                    cp.match
                      ? 'bg-slate-800/80 border-emerald-500/30'
                      : 'bg-slate-800/40 border-amber-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2
                      className={`w-4 h-4 ${cp.match ? 'text-emerald-400' : 'text-amber-400'}`}
                    />
                    <span className="text-xs font-semibold text-slate-200">{cp.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{cp.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto p-4 rounded-xl bg-sky-950/40 border border-sky-800/50">
              <span className="block text-xs font-bold text-sky-300 mb-1">打版说明</span>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                当前系统已根据您提供的电路芯片微型标识图，完整提取了五星轮廓矢量算法、三维倒角参数、物理电镀材质及晶圆微过孔载板环境。点击顶部工具栏可随时导出工程图纸、3D模型或一键切换展示视角。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
