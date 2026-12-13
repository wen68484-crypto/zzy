import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Sliders,
  Palette,
  Cpu,
  Download,
  RotateCcw,
  Sparkles,
  FileCode,
  Box,
  Image as ImageIcon,
} from 'lucide-react';
import { LogoConfig, DEFAULT_CONFIG } from '../types/cad';

interface ControlDockProps {
  config: LogoConfig;
  onChange: (newConfig: LogoConfig) => void;
  onReset: () => void;
  onCameraChange: (preset: string) => void;
  onExportSVG: (cutlinesOnly?: boolean) => void;
  onExportOBJ: () => void;
  onExportPNG: (transparent?: boolean) => void;
  onOpenSpecSheet: () => void;
}

export const ControlDock: React.FC<ControlDockProps> = ({
  config,
  onChange,
  onReset,
  onCameraChange,
  onExportSVG,
  onExportOBJ,
  onExportPNG,
  onOpenSpecSheet,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'geometry' | 'material' | 'substrate' | 'export'>('geometry');

  const update = (partial: Partial<LogoConfig>) => {
    onChange({ ...config, ...partial });
  };

  const materialPresets = [
    { id: 'cobalt-blue', name: '电镀钴蓝 (原图)', color: '#004ee0', specular: '#60b8ff', metalness: 0.96, roughness: 0.15 },
    { id: 'cyber-cyan', name: '阳极青蓝', color: '#00a8d6', specular: '#70f0ff', metalness: 0.94, roughness: 0.16 },
    { id: 'titanium-gold', name: '钛金香槟', color: '#c99e42', specular: '#ffe49e', metalness: 0.95, roughness: 0.18 },
    { id: 'mirror-chrome', name: '镜面镀铬', color: '#dbe4ee', specular: '#ffffff', metalness: 0.98, roughness: 0.08 },
    { id: 'obsidian-black', name: '曜石玄黑', color: '#161b22', specular: '#8094a8', metalness: 0.92, roughness: 0.22 },
    { id: 'rose-copper', name: '玫瑰紫铜', color: '#b85c40', specular: '#ffb098', metalness: 0.92, roughness: 0.2 },
  ];

  const substratePresets = [
    { id: 'ice-blue-wafer', name: '浅冰蓝硅基板 (原图)', desc: '高纯度晶圆基底' },
    { id: 'dark-silicon', name: '深空灰晶硅', desc: '工业哑光微芯片' },
    { id: 'emerald-pcb', name: '经典翠绿沉金', desc: 'FR4 沉金玻纤板' },
    { id: 'clean-white', name: '极简钛白洁净室', desc: '纯净微电子实验室' },
  ];

  return (
    <aside
      aria-label="3D打版参数控制中心"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-4xl px-4 pointer-events-none transition-all duration-300"
    >
      <div className="pointer-events-auto bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden text-slate-200">
        {/* Toggle Collapse Bar */}
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-sky-400">打版工作台</span>
            <span className="text-slate-600">/</span>
            <span className="text-xs text-slate-400">参数化工程打版控制区</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onReset}
              className="flex items-center gap-1 px-2.5 py-1 text-xs text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              title="恢复原图标配参数"
            >
              <RotateCcw className="w-3 h-3" />
              <span>恢复原图</span>
            </button>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="flex items-center gap-1 px-2.5 py-1 text-xs text-sky-400 hover:text-sky-300 rounded hover:bg-slate-800 transition-colors font-medium"
            >
              {isCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>展开控制面板</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>收起面板</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        {!isCollapsed && (
          <div className="flex items-center border-b border-slate-800 px-4 bg-slate-900/60">
            <button
              onClick={() => setActiveTab('geometry')}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'geometry'
                  ? 'border-sky-500 text-sky-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>几何打版</span>
            </button>

            <button
              onClick={() => setActiveTab('material')}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'material'
                  ? 'border-sky-500 text-sky-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>材质工艺</span>
            </button>

            <button
              onClick={() => setActiveTab('substrate')}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'substrate'
                  ? 'border-sky-500 text-sky-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>基板与视角</span>
            </button>

            <button
              onClick={() => setActiveTab('export')}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'export'
                  ? 'border-sky-500 text-sky-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>生产导出</span>
            </button>
          </div>
        )}

        {/* Tab Content Panels */}
        {!isCollapsed && (
          <div className="p-4 max-h-[36vh] overflow-y-auto">
            {/* 1. Geometry Tab */}
            {activeTab === 'geometry' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                {/* Emblem Type & Radius */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">扇区构型</label>
                    <select
                      value={config.emblemType}
                      onChange={(e) => update({ emblemType: e.target.value as any })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500"
                    >
                      <option value="5-star">五叶星芒环 (1:1指示图标配)</option>
                      <option value="6-star">六叶雪花轮</option>
                      <option value="4-star">四叶量子十字</option>
                      <option value="3-turbine">三叶动力涡轮</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>外圆外径 (R)</span>
                      <span className="font-mono text-sky-400">{config.radius} mm</span>
                    </div>
                    <input
                      type="range"
                      min={22}
                      max={48}
                      step={1}
                      value={config.radius}
                      onChange={(e) => update({ radius: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>

                {/* Star Core & Gap Width */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>星核尖端距离</span>
                      <span className="font-mono text-sky-400">{config.starPointRadius} mm</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={26}
                      step={0.5}
                      value={config.starPointRadius}
                      onChange={(e) => update({ starPointRadius: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>扇区放射间距</span>
                      <span className="font-mono text-sky-400">{config.gapWidth.toFixed(1)} mm</span>
                    </div>
                    <input
                      type="range"
                      min={0.8}
                      max={4.5}
                      step={0.2}
                      value={config.gapWidth}
                      onChange={(e) => update({ gapWidth: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>

                {/* Extrusion & Bevel */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>3D 挤出厚度</span>
                      <span className="font-mono text-sky-400">{config.extrusionHeight.toFixed(1)} mm</span>
                    </div>
                    <input
                      type="range"
                      min={0.8}
                      max={5.0}
                      step={0.2}
                      value={config.extrusionHeight}
                      onChange={(e) => update({ extrusionHeight: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>45° 高光倒角</span>
                      <span className="font-mono text-sky-400">{config.bevelSize.toFixed(2)} mm</span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={0.8}
                      step={0.05}
                      value={config.bevelSize}
                      onChange={(e) =>
                        update({
                          bevelSize: parseFloat(e.target.value),
                          bevelThickness: parseFloat(e.target.value),
                        })
                      }
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>

                {/* Typography Customization */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">标识字样</label>
                    <input
                      type="text"
                      value={config.text}
                      onChange={(e) => update({ text: e.target.value })}
                      placeholder="logo"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>字号大小</span>
                      <span className="font-mono text-sky-400">{config.fontSize} pt</span>
                    </div>
                    <input
                      type="range"
                      min={16}
                      max={40}
                      step={1}
                      value={config.fontSize}
                      onChange={(e) => update({ fontSize: parseInt(e.target.value, 10) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. Material Tab */}
            {activeTab === 'material' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-2 font-medium">工艺电镀预设</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {materialPresets.map((mat) => (
                      <button
                        key={mat.id}
                        onClick={() =>
                          update({
                            materialPreset: mat.id as any,
                            baseColor: mat.color,
                            specularColor: mat.specular,
                            metalness: mat.metalness,
                            roughness: mat.roughness,
                          })
                        }
                        className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-colors ${
                          config.materialPreset === mat.id
                            ? 'bg-slate-800 border-sky-500 text-white shadow-sm'
                            : 'bg-slate-800/40 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/20 shrink-0 shadow-sm"
                          style={{ backgroundColor: mat.color }}
                        />
                        <span className="truncate font-medium">{mat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>金属质感度 (Metalness)</span>
                      <span className="font-mono text-sky-400">{Math.round(config.metalness * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1.0}
                      step={0.02}
                      value={config.metalness}
                      onChange={(e) => update({ metalness: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>微观粗糙度 (Roughness)</span>
                      <span className="font-mono text-sky-400">{Math.round(config.roughness * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.05}
                      max={0.5}
                      step={0.01}
                      value={config.roughness}
                      onChange={(e) => update({ roughness: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>晶圆高光清漆层 (Clearcoat)</span>
                      <span className="font-mono text-sky-400">{Math.round(config.clearcoat * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.0}
                      max={1.0}
                      step={0.05}
                      value={config.clearcoat}
                      onChange={(e) => update({ clearcoat: parseFloat(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. Substrate & Viewport Tab */}
            {activeTab === 'substrate' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-2 font-medium">微电子基底载板</label>
                  <div className="grid grid-cols-2 gap-2">
                    {substratePresets.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => update({ substratePreset: sub.id as any })}
                        className={`p-2.5 rounded-xl border text-left transition-colors ${
                          config.substratePreset === sub.id
                            ? 'bg-slate-800 border-sky-500 text-white'
                            : 'bg-slate-800/40 border-slate-700/60 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="font-semibold">{sub.name}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{sub.desc}</div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between p-2 rounded-lg bg-slate-800/50 border border-slate-700/60">
                    <span className="text-slate-300">四周芯片引脚与过孔阵列</span>
                    <button
                      onClick={() => update({ showCircuitDetails: !config.showCircuitDetails })}
                      className={`px-3 py-1 text-xs rounded font-medium transition-colors ${
                        config.showCircuitDetails ? 'bg-sky-600 text-white' : 'bg-slate-700 text-slate-400'
                      }`}
                    >
                      {config.showCircuitDetails ? '显示中' : '已隐藏'}
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-slate-400 mb-2 font-medium">快速机位视角</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onCameraChange('reference-isometric')}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left"
                    >
                      <div className="font-semibold text-slate-200">指示图经典俯斜视</div>
                      <div className="text-[10px] text-slate-400">1:1 对齐原图高光角度</div>
                    </button>
                    <button
                      onClick={() => onCameraChange('top-blueprint')}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left"
                    >
                      <div className="font-semibold text-slate-200">垂直打版正俯视</div>
                      <div className="text-[10px] text-slate-400">正交检查几何对齐度</div>
                    </button>
                    <button
                      onClick={() => onCameraChange('front-elevation')}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left"
                    >
                      <div className="font-semibold text-slate-200">平视立体高度</div>
                      <div className="text-[10px] text-slate-400">核验挤出与45°倒角</div>
                    </button>
                    <button
                      onClick={() => onCameraChange('cinematic-macro')}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left"
                    >
                      <div className="font-semibold text-slate-200">微距特写光影</div>
                      <div className="text-[10px] text-slate-400">观察金属电镀折射</div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Export Tab */}
            {activeTab === 'export' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                      <FileCode className="w-4 h-4 text-rose-400" />
                      <span>工程矢量 SVG (带尺寸)</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">
                      含轮廓外径、星核直径、扇区间距等公差标注线。
                    </p>
                  </div>
                  <button
                    onClick={() => onExportSVG(false)}
                    className="w-full py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition-colors"
                  >
                    下载完整 CAD SVG
                  </button>
                </div>

                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                      <FileCode className="w-4 h-4 text-emerald-400" />
                      <span>纯净刀模裁切线</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">
                      仅包含五星与文字闭合外轮廓，供激光切割或CNC机床。
                    </p>
                  </div>
                  <button
                    onClick={() => onExportSVG(true)}
                    className="w-full py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition-colors"
                  >
                    下载刀模 SVG
                  </button>
                </div>

                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                      <Box className="w-4 h-4 text-sky-400" />
                      <span>3D 模型文件 (OBJ)</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">
                      标准化 Wavefront OBJ，可直接导入 SolidWorks、Blender 与 3D 打印。
                    </p>
                  </div>
                  <button
                    onClick={onExportOBJ}
                    className="w-full py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded font-medium transition-colors"
                  >
                    导出 3D OBJ
                  </button>
                </div>

                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>高清渲染效果图</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">
                      实时导出芯片载板光影大图或透明通道徽标。
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onExportPNG(false)}
                      className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition-colors"
                    >
                      场景图
                    </button>
                    <button
                      onClick={() => onExportPNG(true)}
                      className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition-colors"
                    >
                      透明PNG
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
