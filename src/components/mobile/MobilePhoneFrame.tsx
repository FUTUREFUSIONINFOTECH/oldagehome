import React from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';
import { useCareSystem } from '../../context/CareSystemContext';
import { MobilePersona } from '../../types/care';
import { FamilyAppView } from './FamilyAppView';
import { ResidentAppView } from './ResidentAppView';
import { StaffAppView } from './StaffAppView';

export const MobilePhoneFrame: React.FC = () => {
  const { mobilePersona, setMobilePersona, sosAlerts } = useCareSystem();
  const activeSosCount = sosAlerts.filter((a) => a.status === 'Active').length;

  const personas: { id: MobilePersona; label: string }[] = [
    { id: 'family', label: 'Family' },
    { id: 'resident', label: 'Resident' },
    { id: 'staff', label: 'Staff' },
  ];

  return (
    <div className="flex flex-col items-center w-full">
      {/* Mobile Role Switcher above Phone Frame */}
      <div className="w-full max-w-[356px] flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-semibold text-[#1A1D1A]">Mobile App</span>
        <div className="flex items-center gap-1 p-1 bg-[#E5E7E2] rounded-lg">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setMobilePersona(p.id)}
              className={`relative px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mobilePersona === p.id
                  ? 'bg-white text-[var(--brand-primary)] shadow-sm'
                  : 'text-[#555E57] hover:text-[#1A1D1A]'
              }`}
            >
              {p.label}
              {p.id === 'staff' && activeSosCount > 0 && (
                <span className="ml-1 px-1 bg-[#DC2626] text-white text-[9px] font-mono rounded-full">
                  {activeSosCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sculpted Smartphone Chassis */}
      <div className="relative w-[346px] sm:w-[356px] h-[680px] rounded-[46px] bg-[#191B1A] p-[11px] shadow-[0_26px_54px_-14px_rgba(20,24,21,0.38)] border-[2px] border-[#353936]">
        {/* Side Hardware Buttons */}
        <div className="absolute -left-[4px] top-28 w-[3px] h-8 bg-[#353936] rounded-l-sm" />
        <div className="absolute -left-[4px] top-40 w-[3px] h-12 bg-[#353936] rounded-l-sm" />
        <div className="absolute -right-[4px] top-36 w-[3px] h-16 bg-[#353936] rounded-r-sm" />

        {/* Inner Glass Display */}
        <div className="relative w-full h-full bg-white rounded-[36px] overflow-hidden flex flex-col border border-[#2A2D2B]">
          {/* iOS / Android Status Bar + Dynamic Island */}
          <div className="h-10 px-6 bg-white flex items-center justify-between shrink-0 select-none z-40">
            <span className="text-[11px] font-semibold font-mono text-[#1A1D1A] tabular-nums">09:41</span>
            <div className="w-24 h-5 bg-[#121413] rounded-full flex items-center justify-end pr-2">
              <div className="w-2 h-2 rounded-full bg-[#252A27]" />
            </div>
            <div className="flex items-center gap-1.5 text-[#1A1D1A]">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Active Mobile App Screen */}
          <div className="flex-1 overflow-hidden relative">
            {mobilePersona === 'family' && <FamilyAppView />}
            {mobilePersona === 'resident' && <ResidentAppView />}
            {mobilePersona === 'staff' && <StaffAppView />}
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="h-5 bg-white flex items-center justify-center shrink-0">
            <div className="w-28 h-1 rounded-full bg-[#1A1D1A]/20" />
          </div>
        </div>
      </div>
    </div>
  );
};
