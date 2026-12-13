import React, { useState, useEffect } from 'react';
import {
  Search,
  Scan,
  Mic,
  Bell,
  Cpu,
  Layers,
  Zap,
  Activity,
  Compass,
  FileCheck,
  Clock,
  Flame,
  ChevronRight,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { Product } from '../types/mall';
import { HERO_BANNER_IMG } from '../data/mockProducts';

interface MallHomeProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigateCategory: (category: string) => void;
}

export const MallHome: React.FC<MallHomeProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onNavigateCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerIdx, setBannerIdx] = useState(0);

  // Countdown timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 2, minutes: 45, seconds: 18 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashSaleProducts = products.filter((p) => p.isFlashSale);
  const hotProducts = products;

  const quickCategories = [
    { id: 'processor', name: '核心处理器', icon: Cpu, color: 'text-blue-500 bg-blue-50' },
    { id: 'devboard', name: '开发单板', icon: Layers, color: 'text-emerald-500 bg-emerald-50' },
    { id: 'sensor', name: '工业传感', icon: Activity, color: 'text-amber-500 bg-amber-50' },
    { id: 'module', name: '算力模组', icon: Zap, color: 'text-purple-500 bg-purple-50' },
    { id: 'devboard', name: '极客周边', icon: Compass, color: 'text-sky-500 bg-sky-50' },
    { id: 'processor', name: '免费领样', icon: FileCheck, color: 'text-rose-500 bg-rose-50' },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24 bg-slate-50 text-slate-900 select-none">
      {/* 1. Mobile Search & Action Top Bar */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 pt-3 pb-2.5 border-b border-slate-100 flex items-center gap-3">
        {/* Brand Tag */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0062ff]" />
          <span className="text-sm font-extrabold text-[#0062ff] tracking-tight">Logo 芯城</span>
        </div>

        {/* Search Input Bar */}
        <div className="flex-1 flex items-center px-3 py-1.5 bg-slate-100/80 rounded-full border border-slate-200/60 focus-within:border-blue-500 focus-within:bg-white transition-all text-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜3nm处理器 / STM32主板 / 传感器..."
            className="w-full bg-transparent focus:outline-none text-slate-800 placeholder:text-slate-400"
          />
          <button className="text-slate-400 hover:text-slate-600 p-0.5" title="语音搜索">
            <Mic className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scan & Notification Actions */}
        <button className="text-slate-600 hover:text-slate-900 p-1" title="扫码对单">
          <Scan className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* 2. Hero Campaign Banner */}
        <div
          onClick={() => onSelectProduct(products[3] || products[0])}
          className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden shadow-md cursor-pointer group bg-slate-900"
        >
          <img
            src={HERO_BANNER_IMG}
            alt="旗舰芯片首发"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-4 text-white">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/80 backdrop-blur-xs text-[10px] font-semibold w-max mb-1">
              <Zap className="w-3 h-3 text-yellow-300" />
              <span>全球首发 · 4nm EUV 制程</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight leading-snug">
              Axon AI NPU-G90 边缘算力集群加速卡
            </h2>
            <div className="flex items-center justify-between mt-1 text-xs">
              <span className="text-sky-300 font-mono font-semibold">2.4 PFLOPS 稠密张量算力</span>
              <span className="flex items-center gap-1 text-[11px] text-white/90 group-hover:translate-x-0.5 transition-transform">
                <span>立即申领</span>
                <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* 3. Quick Categories Navigation */}
        <div className="grid grid-cols-6 gap-2 bg-white p-3.5 rounded-2xl shadow-xs border border-slate-100">
          {quickCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <button
                key={i}
                onClick={() => onNavigateCategory(cat.id)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs ${cat.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-slate-700 group-hover:text-blue-600 truncate max-w-[54px]">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* 4. Flash Sale / 限时秒杀 */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100">
          {/* Flash Sale Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-rose-600 font-bold text-sm">
                <Flame className="w-4 h-4 fill-rose-500" />
                <span>极客限时秒杀</span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[10px] text-white font-semibold">
                <span className="bg-rose-600 px-1.5 py-0.5 rounded">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-slate-400">:</span>
                <span className="bg-rose-600 px-1.5 py-0.5 rounded">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-slate-400">:</span>
                <span className="bg-rose-600 px-1.5 py-0.5 rounded">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>

            <button
              onClick={() => onNavigateCategory('processor')}
              className="flex items-center gap-0.5 text-xs text-slate-500 hover:text-slate-800 font-medium"
            >
              <span>查看全部</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Flash Sale Item Carousel / Grid */}
          <div className="grid grid-cols-2 gap-3 mt-3">
            {flashSaleProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="group flex flex-col p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer bg-slate-50/50"
              >
                <div className="relative aspect-square rounded-lg overflow-hidden bg-white mb-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute top-1.5 left-1.5 bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    秒杀省 ¥{p.originalPrice - p.price}
                  </span>
                </div>

                <h3 className="text-xs font-semibold text-slate-900 truncate">{p.name}</h3>

                {/* Stock Progress Bar */}
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-500">
                  <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"
                      style={{ width: `${p.flashSaleStockPct || 70}%` }}
                    />
                  </div>
                  <span>已抢{p.flashSaleStockPct || 70}%</span>
                </div>

                {/* Price & Add */}
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-baseline gap-1">
                    <span className="text-rose-600 font-bold text-sm font-mono">¥{p.price}</span>
                    <span className="text-slate-400 text-[10px] line-through font-mono">
                      ¥{p.originalPrice}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(p);
                    }}
                    className="w-6 h-6 rounded-full bg-[#0062ff] text-white flex items-center justify-center hover:bg-blue-700 transition-colors shadow-xs"
                    title="加购物车"
                  >
                    <ShoppingCart className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. 严选热销芯品 (Featured Products Grid) */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">严选技术芯品</span>
              <span className="text-[11px] text-slate-400">100% 正品原厂质保</span>
            </div>
            <span className="text-xs text-blue-600 font-medium">BOM 批量配单支持</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {hotProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="group flex gap-3 p-3 bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-md hover:border-blue-200 transition-all cursor-pointer"
              >
                <div className="relative w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-50">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono px-1 rounded">
                    {p.processNode}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                        {p.architecture}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate">{p.model}</span>
                    </div>
                    <h3 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                      {p.name}
                    </h3>
                  </div>

                  {/* Micro Specs */}
                  <div className="text-[10px] text-slate-500 truncate mt-1">
                    {p.specs.coreCount || p.specs.package || '标准工业封装'}
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-semibold text-slate-900 font-mono">¥</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        {p.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="px-2.5 py-1 bg-slate-900 hover:bg-[#0062ff] text-white text-[11px] font-medium rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span>加购</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
