import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';
import type { MobileTab } from '../types';

interface MobileSimulatorProps {
  currentTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
  children: React.ReactNode;
  chatBadgeCount: number;
}

export const MobileSimulator: React.FC<MobileSimulatorProps> = ({
  currentTab,
  onTabChange,
  children,
  chatBadgeCount,
}) => {
  const [time, setTime] = useState('14:05');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // 0 should be 12
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Device Body (iPhone 14/15 Size Mockup) */}
      <div className="relative w-[375px] h-[780px] bg-slate-900 rounded-[50px] p-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] border-4 border-slate-800 transition-all select-none">
        
        {/* Dynamic Island / Speaker Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-50 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 absolute right-4"></div>
        </div>

        {/* Screen Frame */}
        <div className="relative w-full h-full bg-[#f3f4f6] rounded-[42px] overflow-hidden flex flex-col border border-black/10">
          
          {/* Status Bar */}
          <div className="h-10 bg-transparent flex items-center justify-between px-6 pt-3 shrink-0 text-slate-800 text-[11px] font-bold z-40">
            <span>{time}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5 fill-current" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 fill-current" />
            </div>
          </div>

          {/* Screen Content Container */}
          <div className="flex-1 overflow-hidden relative flex flex-col bg-white">
            {children}
          </div>

          {/* Device Home Bar */}
          <div className="h-6 bg-transparent flex items-center justify-center shrink-0 z-40 pb-1">
            <div className="w-32 h-1 bg-slate-800 rounded-full"></div>
          </div>

        </div>

        {/* Side Buttons (Visual Only) */}
        <div className="absolute -left-1.5 top-28 w-1 h-12 bg-slate-800 rounded-r"></div>
        <div className="absolute -left-1.5 top-44 w-1 h-14 bg-slate-800 rounded-r"></div>
        <div className="absolute -left-1.5 top-60 w-1 h-14 bg-slate-800 rounded-r"></div>
        <div className="absolute -right-1.5 top-36 w-1 h-16 bg-slate-800 rounded-l"></div>
      </div>

      {/* Simulator Navigation Buttons below the phone for easy switching */}
      <div className="flex gap-2.5 mt-6 bg-slate-200/60 p-1.5 rounded-xl border border-slate-300/40">
        <button
          onClick={() => onTabChange('kakaotalk')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            currentTab === 'kakaotalk'
              ? 'bg-[#fee500] text-[#3c1e1e] shadow-sm'
              : 'text-slate-600 hover:bg-slate-300/50'
          }`}
        >
          <span className="relative">
            카카오톡
            {chatBadgeCount > 0 && (
              <span className="absolute -top-2.5 -right-3.5 bg-red-500 text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white font-bold">
                {chatBadgeCount}
              </span>
            )}
          </span>
        </button>
        <button
          onClick={() => onTabChange('chatbot')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            currentTab === 'chatbot'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-300/50'
          }`}
        >
          복지AI 챗봇
        </button>
      </div>
    </div>
  );
};
