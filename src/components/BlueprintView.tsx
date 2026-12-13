import React, { useState } from 'react';
import { LogoConfig } from '../types/cad';
import { generateEmblemShapes, generateLogoTextShapes } from '../utils/logoMath';
import { generateProductionSVG, downloadFile } from '../utils/exportEngine';
import { Download, Layers, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface BlueprintViewProps {
  config: LogoConfig;
}

export const BlueprintView: React.FC<BlueprintViewProps> = ({ config }) => {
  const [zoom, setZoom] = useState(1);
  const [showCutlinesOnly, setShowCutlinesOnly] = useState(false);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showCenterlines, setShowCenterlines] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  const viewBoxSize = 220;
  const half = viewBoxSize / 2;

  const { svgPaths: emblemPaths } = generateEmblemShapes(config);
  const { svgPaths: textPaths, bounds: textBounds } = generateLogoTextShapes(
    config.text,
    config.fontSize,
    config.textOffsetY
  );

  const handleExportSVG = () => {
    const svgStr = generateProductionSVG(config, {
      includeDimensions: showDimensions,
      includeCutlinesOnly: showCutlinesOnly,
      viewBoxSize: 240,
    });
    downloadFile(svgStr, `logo-cad-blueprint-${Date.now()}.svg`, 'image/svg+xml');
  };

  const r = config.radius;
  const rIn = config.innerStarRadius;
  const rPt = config.starPointRadius;
  const gap = config.gapWidth;

  return (
    <div className="relative w-full h-full bg-[#0d141f] text-slate-200 overflow-hidden flex flex-col select-none">
      {/* Top CAD Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-900/90 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-sky-400">DWG-001</span>
            <span className="text-slate-500">|</span>
            <span className="text-xs font-medium text-slate-300">五叶星芒科技标识工程打版图纸 (1:1 CAD)</span>
          </div>
          <span className="hidden md:inline text-xs text-slate-500">公差级别: ISO 2768-m (±0.05mm)</span>
        </div>

        {/* Layer Switches & Zoom Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => setShowCutlinesOnly(!showCutlinesOnly)}
              className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap ${
                showCutlinesOnly ? 'bg-rose-500/20 text-rose-300 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              刀模线
            </button>
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap ${
                showDimensions ? 'bg-sky-500/20 text-sky-300 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              尺寸标注
            </button>
            <button
              onClick={() => setShowCenterlines(!showCenterlines)}
              className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap ${
                showCenterlines ? 'bg-emerald-500/20 text-emerald-300 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              中心轴
            </button>
          </div>

          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
              className="p-1 text-slate-400 hover:text-white"
              title="放大"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[11px] font-mono text-slate-400">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
              className="p-1 text-slate-400 hover:text-white"
              title="缩小"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="p-1 text-slate-400 hover:text-white"
              title="重置"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleExportSVG}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium rounded-lg shadow-sm transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>导出矢量 SVG</span>
          </button>
        </div>
      </div>

      {/* SVG Blueprint Canvas Area */}
      <div className="flex-1 relative flex items-center justify-center p-4 overflow-auto">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          className="transition-transform duration-150 ease-out shadow-2xl rounded-sm border border-slate-700/60 bg-[#090e17]"
        >
          <svg
            viewBox={`${-half} ${-half} ${viewBoxSize} ${viewBoxSize}`}
            className="w-[620px] h-[620px] max-w-[90vw] max-h-[80vh]"
          >
            <defs>
              {/* Millimeter Grid Pattern */}
              <pattern id="cad-grid-minor" width="4" height="4" patternUnits="userSpaceOnUse">
                <path d="M 4 0 L 0 0 0 4" fill="none" stroke="#142033" strokeWidth="0.3" />
              </pattern>
              <pattern id="cad-grid-major" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill="url(#cad-grid-minor)" />
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1d304a" strokeWidth="0.6" />
              </pattern>
            </defs>

            {/* Grid */}
            {showGrid && (
              <rect x={-half} y={-half} width={viewBoxSize} height={viewBoxSize} fill="url(#cad-grid-major)" />
            )}

            {/* Outer border & Title Block */}
            <rect
              x={-half + 4}
              y={-half + 4}
              width={viewBoxSize - 8}
              height={viewBoxSize - 8}
              fill="none"
              stroke="#223652"
              strokeWidth="0.6"
            />
            <rect
              x={-half + 6}
              y={-half + 6}
              width={viewBoxSize - 12}
              height={viewBoxSize - 12}
              fill="none"
              stroke="#1b2a40"
              strokeWidth="0.3"
            />

            {/* Centerlines */}
            {showCenterlines && (
              <g stroke="#38bdf8" strokeWidth="0.35" strokeDasharray="4,2">
                <line x1={-half + 12} y1={0} x2={half - 12} y2={0} opacity="0.6" />
                <line x1={0} y1={-half + 12} x2={0} y2={half - 12} opacity="0.6" />
                <circle cx={0} cy={0} r={1.5} fill="none" opacity="0.8" />
                {/* 5-axis radial guide lines (72 deg intervals) */}
                {[0, 1, 2, 3, 4].map((i) => {
                  const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5;
                  return (
                    <line
                      key={i}
                      x1={0}
                      y1={0}
                      x2={(r * 1.25 * Math.cos(angle)).toFixed(2)}
                      y2={(r * 1.25 * Math.sin(angle)).toFixed(2)}
                      stroke="#0284c7"
                      strokeWidth="0.25"
                      strokeDasharray="2,2"
                      opacity="0.4"
                    />
                  );
                })}
              </g>
            )}

            {/* Emblem Shapes */}
            <g id="blueprint-emblem">
              {emblemPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill={showCutlinesOnly ? 'none' : config.baseColor}
                  fillOpacity={showCutlinesOnly ? 0 : 0.85}
                  stroke={showCutlinesOnly ? '#f43f5e' : '#38bdf8'}
                  strokeWidth={showCutlinesOnly ? '0.45' : '0.4'}
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Typography Shapes */}
            <g id="blueprint-typography">
              {textPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill={showCutlinesOnly ? 'none' : config.baseColor}
                  fillOpacity={showCutlinesOnly ? 0 : 0.85}
                  stroke={showCutlinesOnly ? '#f43f5e' : '#38bdf8'}
                  strokeWidth={showCutlinesOnly ? '0.45' : '0.4'}
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Engineering Dimension Callouts */}
            {showDimensions && (
              <g className="font-mono text-[3.2px] fill-amber-300 stroke-amber-400">
                {/* Outer Diameter */}
                <line
                  x1={0}
                  y1={0}
                  x2={r * 1.15}
                  y2={-r * 1.15}
                  stroke="#fbbf24"
                  strokeWidth="0.3"
                  strokeDasharray="2,1"
                />
                <line
                  x1={r * 1.15}
                  y1={-r * 1.15}
                  x2={r * 1.15 + 16}
                  y2={-r * 1.15}
                  stroke="#fbbf24"
                  strokeWidth="0.3"
                />
                <circle cx={r * 1.15} cy={-r * 1.15} r="0.6" fill="#fbbf24" />
                <text x={r * 1.15 + 2} y={-r * 1.15 - 1.2} fill="#fef08a" stroke="none">
                  Ø {(r * 2).toFixed(1)} mm [R{r.toFixed(1)}]
                </text>

                {/* Inner Star Core */}
                <circle cx={0} cy={0} r={rIn} fill="none" stroke="#fbbf24" strokeWidth="0.25" strokeDasharray="1.5,1.5" />
                <line x1={0} y1={0} x2={-rIn - 10} y2={-rIn - 6} stroke="#fbbf24" strokeWidth="0.25" />
                <text x={-rIn - 24} y={-rIn - 7} fill="#fef08a" stroke="none">
                  R{rIn.toFixed(1)} mm (星核)
                </text>

                {/* Gap Width Dimension */}
                <text x={3} y={-r + 14} fill="#67e8f9" stroke="none" fontSize="2.8px">
                  间距: {gap.toFixed(2)} mm
                </text>

                {/* Sector Angle 72° */}
                <text x={18} y={-18} fill="#a7f3d0" stroke="none" fontSize="2.8px">
                  72.0° (均分5等份)
                </text>

                {/* Typography baseline & width */}
                <line
                  x1={textBounds.minX}
                  y1={-config.textOffsetY + 18}
                  x2={textBounds.maxX}
                  y2={-config.textOffsetY + 18}
                  stroke="#38bdf8"
                  strokeWidth="0.3"
                />
                <text
                  x={textBounds.minX + 2}
                  y={-config.textOffsetY + 22}
                  fill="#93c5fd"
                  stroke="none"
                  fontSize="2.8px"
                >
                  字宽: {textBounds.width.toFixed(1)} mm
                </text>
              </g>
            )}

            {/* Engineering Title Block / Specification Box */}
            <g transform={`translate(${-half + 10}, ${half - 32})`}>
              <rect x="0" y="0" width="100" height="24" fill="#0f1926" stroke="#25384f" strokeWidth="0.35" rx="1" />
              <text x="3" y="5" fill="#38bdf8" fontSize="3.2px" fontWeight="bold">
                标准数控打版加工技术要求
              </text>
              <text x="3" y="9.5" fill="#94a3b8" fontSize="2.5px">
                1. 材质: 6063航空铝合金 / 铜合金 CNC 高精雕刻
              </text>
              <text x="3" y="13.5" fill="#94a3b8" fontSize="2.5px">
                2. 表面工艺: PVD 真空磁控溅射电镀钴蓝 (膜厚 1.8-2.2μm)
              </text>
              <text x="3" y="17.5" fill="#94a3b8" fontSize="2.5px">
                3. 立体厚度: {config.extrusionHeight.toFixed(2)}mm | 45° 镜面微倒角: {config.bevelSize.toFixed(2)}mm
              </text>
              <text x="3" y="21.5" fill="#94a3b8" fontSize="2.5px">
                4. 基板贴装: 硅基芯片级载板，高精度视觉贴片定位 ±0.03mm
              </text>
            </g>

            {/* Fiducials in 4 corners */}
            {[-half + 16, half - 16].map((fx) =>
              [-half + 16, half - 16].map((fy) => (
                <g key={`${fx}-${fy}`} transform={`translate(${fx}, ${fy})`}>
                  <circle cx="0" cy="0" r="3" fill="none" stroke="#0284c7" strokeWidth="0.35" />
                  <circle cx="0" cy="0" r="0.6" fill="#0284c7" />
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#0284c7" strokeWidth="0.35" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#0284c7" strokeWidth="0.35" />
                </g>
              ))
            )}
          </svg>
        </div>
      </div>
    </div>
  );
};
