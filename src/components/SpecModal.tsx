import React from 'react';
import { X, Download, FileText, Check } from 'lucide-react';
import { LogoConfig } from '../types/cad';
import { downloadFile } from '../utils/exportEngine';

interface SpecModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: LogoConfig;
}

export const SpecModal: React.FC<SpecModalProps> = ({ isOpen, onClose, config }) => {
  if (!isOpen) return null;

  const handleDownloadSpec = () => {
    const textContent = `=============================================================================
                    3D 科技芯片金属标识工程打版技术规格书
=============================================================================
项目编号: PRJ-CHIP-LOGO-2026-V1
参考指示图: image_ac73b099.png
生成时间: ${new Date().toLocaleString()}

1. 几何形态与数控加工参数 (Geometry & CNC Specifications)
-----------------------------------------------------------------------------
- 标识构型: ${config.emblemType} (五叶放射均分星芒环)
- 轮廓外径: Ø ${(config.radius * 2).toFixed(2)} mm (公称半径 R ${config.radius.toFixed(2)} mm)
- 中心负空间星核半径: R ${config.innerStarRadius.toFixed(2)} mm
- 扇区星尖顶点延伸: R ${config.starPointRadius.toFixed(2)} mm
- 扇区放射切割间距: ${config.gapWidth.toFixed(2)} mm (等宽狭缝)
- 3D 浮雕挤出高度: ${config.extrusionHeight.toFixed(2)} mm (Z-Height)
- 边缘微倒角: ${config.bevelSize.toFixed(2)} mm × 45° 镜面微倒角 (Chamfer)
- 下方文字: "${config.text}" (字体大小: ${config.fontSize} pt, 垂直偏置: ${config.textOffsetY} mm)
- 机械公差等级: ISO 2768-m (±0.05 mm)

2. 材料与表面物理化学电镀规范 (Materials & PVD Finishing)
-----------------------------------------------------------------------------
- 基体材料: 6063-T6 航空级铝合金 / H62 铜合金
- 加工方式: 5轴五联动 CNC 超精细微铣削 + 镜面化学抛光 (Ra ≤ 0.08 μm)
- 电镀工艺: PVD 真空磁控溅射离子镀 (Physical Vapor Deposition)
- 镀层配方: 钴蓝钛硅纳米多层膜 (TiSiN / Co-Blue Gradient Layer)
- 膜层厚度: 1.8 μm - 2.4 μm
- 表面硬度: HV ≥ 2200
- 结合力测试: 划痕试验 ≥ 45 N, 耐中性盐雾测试 (NSS) ≥ 96h 无腐蚀
- 表面清漆: 纳米级聚硅氧烷抗指纹防油疏水涂层 (AF Coating, 水接触角 > 115°)

3. 硅晶圆微电子载板与贴装规范 (Substrate & Assembly)
-----------------------------------------------------------------------------
- 载板材质: 8英寸/12英寸单晶硅片 / FR4 高频阻燃覆铜板
- 载板表面: 浅冰蓝防焊阻焊绿油/白油哑光涂层 + 沉金工艺 (ENIG 2-3 μ" Au)
- 导电总线: 45° 倾角平行微带线，线宽 0.25 mm，线距 0.25 mm
- 散热接地: 矩阵微过孔群 (Micro-Vias Ø 0.3 mm，沉铜填孔)
- 贴装工艺: 高精度视觉定位贴片 (Placement Accuracy ± 0.02 mm)
- 粘接介质: 车规级耐温导热环氧胶 (Thermal Conductivity ≥ 2.5 W/m·K)

4. 质量检验控制指标 (QC Invariants)
-----------------------------------------------------------------------------
[√] 外观检验: 表面无凹痕、毛刺、针孔、色差 (ΔE ≤ 0.8)
[√] 倒角高光: 45° 棱线连续均匀，强光下无漫射散射斑
[√] 尺寸符合性: 三坐标测量机 (CMM) 抽检合格率 ≥ 99.8%
=============================================================================`;

    downloadFile(textContent, `tech-specs-${Date.now()}.txt`, 'text/plain');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-sky-400" />
            <h2 className="text-base font-bold text-white">工程打版生产加工技术规范书</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadSpec}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载规范文本</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          {/* Section 1 */}
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
            <h3 className="text-sm font-bold text-sky-300 mb-3 flex items-center gap-2">
              <span>01.</span>
              <span>几何尺寸与数控加工参数</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-[11px]">
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">轮廓外径 (Ø)</span>
                <span className="text-white font-bold text-sm">{(config.radius * 2).toFixed(1)} mm</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">星核半径 (R)</span>
                <span className="text-white font-bold text-sm">{config.innerStarRadius.toFixed(1)} mm</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">放射间距 (Gap)</span>
                <span className="text-white font-bold text-sm">{config.gapWidth.toFixed(2)} mm</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">立体挤出高度 (Z)</span>
                <span className="text-white font-bold text-sm">{config.extrusionHeight.toFixed(2)} mm</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">镜面微倒角</span>
                <span className="text-white font-bold text-sm">{config.bevelSize.toFixed(2)} mm × 45°</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">加工公差</span>
                <span className="text-white font-bold text-sm">± 0.05 mm</span>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
            <h3 className="text-sm font-bold text-sky-300 mb-3 flex items-center gap-2">
              <span>02.</span>
              <span>电镀表面处理规范 (PVD 磁控溅射)</span>
            </h3>
            <div className="space-y-2 text-slate-300 leading-relaxed">
              <p>
                <strong>颜色配方:</strong> 电镀钴蓝 (Cobalt Royal Blue) 纳米多层物理气相沉积镀层，呈现深邃宝石蓝底色与强光电光青蓝反射。
              </p>
              <p>
                <strong>镀层膜厚:</strong> 1.8 μm ~ 2.4 μm，显微硬度 ≥ 2200 HV，具备极佳抗刮擦耐磨损性能。
              </p>
              <p>
                <strong>光学清漆:</strong> 表面旋涂真空增透防指纹保护膜，疏水疏油，水滴接触角 &gt; 115°。
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
            <h3 className="text-sm font-bold text-sky-300 mb-3 flex items-center gap-2">
              <span>03.</span>
              <span>芯片级基板与集成总线环境</span>
            </h3>
            <div className="space-y-2 text-slate-300 leading-relaxed">
              <p>
                <strong>载体基底:</strong> 浅冰蓝高阻硅基半导体载板，表面集成多层金属互连布线。
              </p>
              <p>
                <strong>微过孔阵列:</strong> 直径 0.3mm 阵列微过孔群，提供芯片接地与高频电磁屏蔽。
              </p>
              <p>
                <strong>外围贴装元器件:</strong> 四周布局 SOIC-16 / SOP 贴片集成电路及 0603/0805 贴片阻容元件。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
