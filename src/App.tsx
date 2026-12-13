import React, { useState } from 'react';
import { AuthFlowManager } from './components/AuthFlowManager';
import { MallScreen } from './components/MallScreen';
import { CaptchaModal } from './components/CaptchaModal';
import { ThreeScene } from './components/ThreeScene';
import { BlueprintView } from './components/BlueprintView';
import { ControlDock } from './components/ControlDock';
import { TopNav } from './components/TopNav';
import { CompareModal } from './components/CompareModal';
import { SpecModal } from './components/SpecModal';
import { BrandLogo } from './components/BrandLogo';
import { LogoConfig, DEFAULT_CONFIG } from './types/cad';
import {
  Smartphone,
  Monitor,
  LogOut,
} from 'lucide-react';
import {
  generateProductionSVG,
  exportMeshesToOBJ,
  downloadFile,
} from './utils/exportEngine';

export default function App() {
  const [appMode, setAppMode] = useState<'auth' | 'mall' | '3d_cad'>('mall');
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    phone: string;
    email: string;
  } | null>({
    name: '智臻源会员',
    phone: '188 0000 0000',
    email: '18800000000@gmail.com',
  });

  const [deviceFrame, setDeviceFrame] = useState<'iphone' | 'responsive'>('iphone');

  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const [captchaSuccessCallback, setCaptchaSuccessCallback] = useState<(() => void) | null>(null);

  const [logoConfig, setLogoConfig] = useState<LogoConfig>(DEFAULT_CONFIG);
  const [currentCadView, setCurrentCadView] = useState<'3d' | 'cad'>('3d');
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSpecOpen, setIsSpecOpen] = useState(false);
  const [captured3DImage] = useState<string>('');

  const handleOpenCaptcha = (onSuccess: () => void) => {
    setCaptchaSuccessCallback(() => onSuccess);
    setIsCaptchaOpen(true);
  };

  const handleCaptchaSuccess = () => {
    setIsCaptchaOpen(false);
    if (captchaSuccessCallback) {
      captchaSuccessCallback();
    }
  };

  const handleLoginSuccess = (user: { name: string; phone: string; email: string }) => {
    setCurrentUser(user);
    setAppMode('mall');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAppMode('auth');
  };

  const [sceneApi, setSceneApi] = useState<{
    captureImage: (transparent?: boolean) => string;
    getMeshes: () => any[];
    resetCamera: (preset?: string) => void;
  } | null>(null);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#EAEFF5] flex flex-col font-sans select-none text-slate-900">
      {/* Top Studio Switcher Header (Light Titanium Chrome) */}
      <header className="relative z-40 flex items-center justify-between gap-6 px-6 py-2.5 bg-white/95 border-b border-[#DCE3EE] text-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" />
          <span className="text-slate-300 hidden sm:inline">|</span>
          <div className="hidden sm:flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-full border border-[#E2E8F0]">
            <button
              onClick={() => setAppMode('auth')}
              className={`px-3 py-1 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                appMode === 'auth'
                  ? 'bg-white text-[#1D4ED8] font-semibold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              登录认证
            </button>
            <button
              onClick={() => {
                if (!currentUser) {
                  setCurrentUser({
                    name: '智臻源会员',
                    phone: '188 0000 0000',
                    email: '18800000000@gmail.com',
                  });
                }
                setAppMode('mall');
              }}
              className={`px-3 py-1 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                appMode === 'mall'
                  ? 'bg-white text-[#1D4ED8] font-semibold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              智臻源 App
            </button>
            <button
              onClick={() => setAppMode('3d_cad')}
              className={`px-3 py-1 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                appMode === '3d_cad'
                  ? 'bg-white text-[#1D4ED8] font-semibold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              3D标识打版
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {appMode !== '3d_cad' && (
            <div className="flex items-center bg-[#F1F5F9] p-1 rounded-full border border-[#E2E8F0]">
              <button
                onClick={() => setDeviceFrame('iphone')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  deviceFrame === 'iphone'
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="iPhone 16 Pro 视角"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone 视角</span>
              </button>
              <button
                onClick={() => setDeviceFrame('responsive')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  deviceFrame === 'responsive'
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="全屏自适应布局"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>全屏模式</span>
              </button>
            </div>
          )}

          {currentUser && appMode === 'mall' && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-3 py-1 bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-full border border-[#E2E8F0] hover:border-rose-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>退出</span>
            </button>
          )}
        </div>
      </header>

      {/* Main View Area */}
      <main className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center p-0 sm:p-4 bg-[#EAEFF5]">
        {appMode === '3d_cad' ? (
          <div className="relative w-full h-full flex flex-col bg-[#06080B] text-slate-100 rounded-none sm:rounded-2xl overflow-hidden">
            <TopNav
              currentView={currentCadView}
              onViewChange={setCurrentCadView}
              onOpenCompare={() => setIsCompareOpen(true)}
              onOpenSpec={() => setIsSpecOpen(true)}
              onExportPackage={() => {
                const svg = generateProductionSVG(logoConfig);
                downloadFile(svg, 'logo-cad.svg', 'image/svg+xml');
              }}
            />
            <div className="relative flex-1 w-full h-full">
              {currentCadView === '3d' ? (
                <>
                  <ThreeScene
                    config={logoConfig}
                    onSceneReady={(api) => setSceneApi(api)}
                  />
                  <ControlDock
                    config={logoConfig}
                    onChange={setLogoConfig}
                    onReset={() => setLogoConfig(DEFAULT_CONFIG)}
                    onCameraChange={(p) => sceneApi?.resetCamera(p)}
                    onExportSVG={(cutOnly) => {
                      const svg = generateProductionSVG(logoConfig, { includeCutlinesOnly: cutOnly });
                      downloadFile(svg, 'logo-cut.svg', 'image/svg+xml');
                    }}
                    onExportOBJ={() => {
                      if (sceneApi) {
                        const obj = exportMeshesToOBJ(sceneApi.getMeshes());
                        downloadFile(obj, 'logo.obj', 'text/plain');
                      }
                    }}
                    onExportPNG={(trans) => {
                      if (sceneApi) {
                        const url = sceneApi.captureImage(trans);
                        downloadFile(url, 'logo.png', 'image/png');
                      }
                    }}
                    onOpenSpecSheet={() => setIsSpecOpen(true)}
                  />
                </>
              ) : (
                <BlueprintView config={logoConfig} />
              )}
            </div>
            <CompareModal
              isOpen={isCompareOpen}
              onClose={() => setIsCompareOpen(false)}
              currentConfig={logoConfig}
              onApplyReferenceConfig={() => setLogoConfig(DEFAULT_CONFIG)}
              captured3DImage={captured3DImage}
            />
            <SpecModal
              isOpen={isSpecOpen}
              onClose={() => setIsSpecOpen(false)}
              config={logoConfig}
            />
          </div>
        ) : (
          <div
            className={`relative z-10 transition-all duration-300 w-full h-full flex items-center justify-center ${
              deviceFrame === 'iphone' ? 'max-w-[420px] max-h-[880px]' : 'max-w-none max-h-none'
            }`}
          >
            {deviceFrame === 'iphone' ? (
              /* Natural Brushed Titanium iPhone 16 Pro Frame */
              <div className="relative w-full h-full max-w-[410px] max-h-[850px] aspect-[9/19.5] rounded-[52px] bg-[#1E2430] p-3 shadow-[0_28px_70px_-15px_rgba(15,23,42,0.28),0_0_0_1px_rgba(148,163,184,0.35)] border-[3px] border-[#CBD5E1] flex flex-col overflow-hidden">
                {/* Dynamic Island Pill */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 z-40 w-24 h-6 rounded-full bg-slate-950 flex items-center justify-end px-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                </div>

                {/* Screen Content Container */}
                <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-[#F4F6F9] flex flex-col">
                  {appMode === 'auth' ? (
                    <AuthFlowManager
                      onLoginSuccess={handleLoginSuccess}
                      onOpenCaptcha={handleOpenCaptcha}
                    />
                  ) : (
                    <MallScreen
                      user={
                        currentUser || {
                          name: '智臻源会员',
                          phone: '188 0000 0000',
                          email: '18800000000@gmail.com',
                        }
                      }
                      onLogout={handleLogout}
                      onOpen3DStudio={() => setAppMode('3d_cad')}
                    />
                  )}
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 w-32 h-1 rounded-full bg-slate-900/25" />
              </div>
            ) : (
              <div className="w-full h-full bg-[#F4F6F9] text-slate-900 shadow-2xl flex flex-col">
                {appMode === 'auth' ? (
                  <AuthFlowManager
                    onLoginSuccess={handleLoginSuccess}
                    onOpenCaptcha={handleOpenCaptcha}
                  />
                ) : (
                  <MallScreen
                    user={
                      currentUser || {
                        name: '智臻源会员',
                        phone: '188 0000 0000',
                        email: '18800000000@gmail.com',
                      }
                    }
                    onLogout={handleLogout}
                    onOpen3DStudio={() => setAppMode('3d_cad')}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <CaptchaModal
        isOpen={isCaptchaOpen}
        onClose={() => setIsCaptchaOpen(false)}
        onSuccess={handleCaptchaSuccess}
      />
    </div>
  );
}
