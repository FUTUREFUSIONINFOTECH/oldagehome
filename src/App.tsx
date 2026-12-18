import React, { useState } from 'react';
import { Columns2, Globe, Mail, MessageCircle, Monitor, Palette, RotateCcw, Smartphone } from 'lucide-react';
import { APP_THEMES, ASSETS, CareSystemProvider, useCareSystem } from './context/CareSystemContext';
import { DesktopMonitorFrame } from './components/monitor/DesktopMonitorFrame';
import { MobilePhoneFrame } from './components/mobile/MobilePhoneFrame';

type StageLayout = 'split' | 'monitor' | 'mobile';

const ShowcaseWorkspace: React.FC = () => {
  const [layout, setLayout] = useState<StageLayout>('split');
  const { lastSyncEvent, resetDemo, appTheme, setAppThemeId } = useCareSystem();

  const themeVars = {
    '--brand-primary': appTheme.primary,
    '--brand-primary-hover': appTheme.primaryHover,
    '--brand-accent': appTheme.accent,
    '--brand-accent-hover': appTheme.accentHover,
    '--brand-secondary': appTheme.secondary,
    '--brand-canvas': appTheme.canvas,
    '--brand-soft': appTheme.soft,
    '--brand-accent-soft': appTheme.accentSoft,
  } as React.CSSProperties;

  return (
    <div
      style={themeVars}
      className="min-h-screen bg-[var(--brand-canvas)] text-[#1A1D1A] flex flex-col transition-colors duration-200"
    >
      {/* Top Bar Contract: Brand Logo + Name — Segmented Focus Switcher — 1 Primary Action */}
      <header className="bg-white border-b border-[#DCDFD9] px-6 py-2.5 flex items-center justify-between gap-8 sticky top-0 z-40">
        <div className="flex items-center gap-3 shrink-0">
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust"
            referrerPolicy="no-referrer"
            className="h-14 w-14 object-contain rounded-lg bg-white shrink-0"
          />
          <span className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
            <span style={{ color: appTheme.primary }}>KR Memorial</span>{' '}
            <span style={{ color: appTheme.accent }}>Trust</span>
          </span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EFF1EC] rounded-lg">
          <button
            onClick={() => setLayout('split')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              layout === 'split'
                ? 'bg-white text-[#1A1D1A] shadow-sm'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            Split View
          </button>
          <button
            onClick={() => setLayout('monitor')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              layout === 'monitor'
                ? 'bg-white text-[#1A1D1A] shadow-sm'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Website & Admin
          </button>
          <button
            onClick={() => setLayout('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              layout === 'mobile'
                ? 'bg-white text-[#1A1D1A] shadow-sm'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile Apps
          </button>
        </div>

        <button
          onClick={resetDemo}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D1D6CE] text-[#1A1D1A] bg-white rounded-lg hover:bg-[#FAFBF9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo
        </button>
      </header>

      {/* Workspace Toolbar: Live Sync Strip + Color Theme Picker */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-[#DCDFD9] px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#424B44]">
        <span className="truncate">
          Synchronized Demo · <span className="font-medium text-[#1A1D1A]">{lastSyncEvent}</span>
        </span>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-medium text-[#555E57]">
            <Palette className="w-3.5 h-3.5" style={{ color: appTheme.primary }} />
            Theme:
          </span>
          <div className="flex items-center gap-1.5">
            {APP_THEMES.map((theme) => {
              const active = theme.id === appTheme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setAppThemeId(theme.id)}
                  title={theme.label}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white border-[#1A1D1A] text-[#1A1D1A] shadow-xs'
                      : 'bg-white/60 border-[#DCDFD9] text-[#555E57] hover:bg-white'
                  }`}
                >
                  <span className="flex items-center -space-x-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: theme.primary }} />
                    <span className="w-2.5 h-2.5 rounded-full ring-1 ring-white" style={{ backgroundColor: theme.accent }} />
                  </span>
                  <span className="hidden sm:inline">{theme.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Dual-Frame Stage */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6">
        {layout === 'split' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <div className="xl:col-span-8">
              <DesktopMonitorFrame />
            </div>
            <div className="xl:col-span-4 flex justify-center">
              <MobilePhoneFrame />
            </div>
          </div>
        )}

        {layout === 'monitor' && (
          <div className="max-w-5xl mx-auto">
            <DesktopMonitorFrame />
          </div>
        )}

        {layout === 'mobile' && (
          <div className="max-w-md mx-auto">
            <MobilePhoneFrame />
          </div>
        )}
      </main>

      {/* Bottom Technology Partner & Contact Footer */}
      <footer className="bg-white border-t border-[#DCDFD9] px-6 py-5 mt-4">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <a
            href="https://futurefusioninfotech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 shrink-0 group"
          >
            <img
              src={ASSETS.partnerLogo}
              alt="Future Fusion Info Tech — connecting ideas..."
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain bg-white rounded-md px-2 py-1 border border-[#E6E9E3] group-hover:border-[#0B46D6]/40 transition-colors"
            />
          </a>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2.5 text-sm text-[#1A1D1A]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#555E57]">
              For Contact
            </span>

            <a
              href="mailto:futurefusioninfotech@gmail.com"
              className="flex items-center gap-2 font-medium text-[#1A1D1A] hover:text-[var(--brand-primary)] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" style={{ color: appTheme.primary }} />
              <span>E-Mail: futurefusioninfotech@gmail.com</span>
            </a>

            <a
              href="https://wa.me/919500553499"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-medium text-[#1A1D1A] hover:text-[var(--brand-primary)] transition-colors tabular-nums"
            >
              <MessageCircle className="w-4 h-4 shrink-0" style={{ color: appTheme.accent }} />
              <span>WhatsApp: 95005 53499</span>
            </a>

            <a
              href="https://futurefusioninfotech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-medium text-[#1A1D1A] hover:text-[var(--brand-primary)] transition-colors"
            >
              <Globe className="w-4 h-4 shrink-0" style={{ color: appTheme.primary }} />
              <span>Website: https://futurefusioninfotech.com/</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <CareSystemProvider>
      <ShowcaseWorkspace />
    </CareSystemProvider>
  );
}
