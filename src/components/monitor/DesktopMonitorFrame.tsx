import React from 'react';
import { Globe, Lock, Shield } from 'lucide-react';
import { useCareSystem } from '../../context/CareSystemContext';
import { PublicWebsiteView } from './PublicWebsiteView';
import { AdminPanelView } from './AdminPanelView';

export const DesktopMonitorFrame: React.FC = () => {
  const { monitorPlatform, setMonitorPlatform, websitePage, adminSection, sosAlerts } = useCareSystem();
  const activeSosCount = sosAlerts.filter((a) => a.status === 'Active').length;

  const currentUrl =
    monitorPlatform === 'website'
      ? `krmemorialtrust.org/${websitePage === 'home' ? '' : websitePage}`
      : `admin.krmemorialtrust.org/${adminSection}`;

  return (
    <div className="flex flex-col items-center w-full">
      {/* Monitor External Switcher Header */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div>
          <span className="text-xs font-semibold text-[#1A1D1A]">Desktop Monitor Frame</span>
          <span className="text-xs text-[#555E57] ml-2">· Public Website & Web Admin Panel</span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#E5E7E2] rounded-lg">
          <button
            onClick={() => setMonitorPlatform('website')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              monitorPlatform === 'website'
                ? 'bg-white text-[var(--brand-primary)] shadow-sm'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Public Website
          </button>
          <button
            onClick={() => setMonitorPlatform('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              monitorPlatform === 'admin'
                ? 'bg-white text-[var(--brand-primary)] shadow-sm'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            Admin Panel
            {activeSosCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#DC2626] text-white text-[10px] font-mono rounded-full">
                {activeSosCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Physical Monitor Housing */}
      <div className="w-full rounded-[22px] bg-[#1A1C1B] p-3 shadow-[0_24px_50px_-14px_rgba(20,24,21,0.32)] border border-[#2D312E]">
        {/* Top Bezel Webcam */}
        <div className="flex justify-center pb-2">
          <div className="w-2 h-2 rounded-full bg-[#2E3330] border border-[#3C423E]" />
        </div>

        {/* Monitor Screen Viewport */}
        <div className="bg-white rounded-[12px] overflow-hidden border border-[#2A2E2B] flex flex-col h-[620px]">
          {/* Browser Chrome */}
          <div className="bg-[#F0F1EE] border-b border-[#DCDFD9] px-3.5 py-2 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9DBD6]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9DBD6]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9DBD6]" />
            </div>

            <div className="flex-1 max-w-md mx-auto bg-white border border-[#DCDFD9] rounded-md px-3 py-1 flex items-center justify-center gap-1.5 text-[11px] text-[#4E564F]">
              <Lock className="w-3 h-3 text-[var(--brand-primary)] shrink-0" />
              <span className="font-mono truncate">{currentUrl}</span>
            </div>

            <div className="text-[11px] text-[#555E57] font-medium whitespace-nowrap shrink-0 hidden sm:block">
              {monitorPlatform === 'website' ? '1280 × 800 Web' : 'Admin Workspace'}
            </div>
          </div>

          {/* Scrollable Web Viewport */}
          <div className="flex-1 overflow-y-auto viewport-scroll">
            {monitorPlatform === 'website' ? <PublicWebsiteView /> : <AdminPanelView />}
          </div>
        </div>

        {/* Bottom Monitor Chin */}
        <div className="pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#2E3330]" />
        </div>
      </div>

      {/* Matte Black Monitor Stand Neck & Base */}
      <div className="w-24 h-7 bg-gradient-to-b from-[#121413] via-[#1E201F] to-[#171918] border-x border-[#2D312E]" />
      <div className="w-52 h-2.5 rounded-t-md bg-gradient-to-b from-[#232625] to-[#111312] border border-[#2D312E] shadow-md" />
    </div>
  );
};
