import React, { useRef, useEffect } from 'react';
import { Search, Menu, ChevronLeft, Bell, ShieldCheck, MessageSquare } from 'lucide-react';
import type { Notification, NotificationType } from '../types';

interface KakaotalkViewProps {
  notifications: Notification[];
  onSelectChatbot: (contextType: NotificationType) => void;
}

export const KakaotalkView: React.FC<KakaotalkViewProps> = ({
  notifications,
  onSelectChatbot,
}) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when new notification arrives
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [notifications]);

  return (
    <div className="flex flex-col h-full bg-[#bacdde] select-none text-slate-800">
      {/* Kakaotalk Chat Header */}
      <div className="h-12 bg-white flex items-center justify-between px-3 border-b border-slate-200/50 shrink-0">
        <div className="flex items-center gap-2">
          <ChevronLeft className="w-5 h-5 text-slate-700 cursor-pointer" />
          <div>
            <span className="font-bold text-sm flex items-center gap-1">
              국민비서 복지알리미
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500 fill-current" />
            </span>
            <span className="text-[9px] text-slate-400 block -mt-0.5">대포폰 및 스미싱 예방 공식 채널</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-700" />
          <Menu className="w-4 h-4 text-slate-700" />
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-[#f2f2f2] px-4 py-2 border-b border-slate-200 text-[10px] text-slate-500 flex justify-between items-center shrink-0">
        <span>본 채널은 보건복지부가 운영하는 공식 알림 서비스입니다.</span>
        <span className="font-semibold text-slate-700">차단</span>
      </div>

      {/* Chat History Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 kakaotalk-scrollbar">
        {/* Channel greeting/welcome */}
        <div className="flex justify-center my-2">
          <div className="bg-black/10 text-white text-[9px] px-3 py-1 rounded-full">
            2026년 6월 2일 화요일
          </div>
        </div>

        {notifications.length === 0 ? (
          <div className="space-y-4">
            {/* Guide Bubble */}
            <div className="flex items-start gap-2">
              <div className="w-9 h-9 rounded-xl bg-blue-900 flex items-center justify-center text-white text-[11px] font-bold shrink-0">
                국비
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-semibold block">국민비서 복지알리미</span>
                <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[240px]">
                  <p className="text-xs leading-relaxed text-slate-700 font-medium">
                    안녕하세요! 어르신을 위한 <strong>'디지털 포용국가 능동형 복지 알림'</strong> 시뮬레이터입니다.
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 mt-2">
                    👈 왼쪽 <strong>[공무원 제어 패널]</strong>에서 알림을 발송하시면 이 대화방에 알림톡이 실시간 수신됩니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          notifications.map((notif) => {
            const isSecond = notif.type === '2차';
            const isThird = notif.type === '3차';

            return (
              <div key={notif.id} className="flex items-start gap-2 animate-fade-in">
                {/* Profile Icon */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${
                  isThird ? 'bg-red-700' : isSecond ? 'bg-blue-800' : 'bg-blue-950'
                }`}>
                  {isThird ? '우체국' : '복지부'}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[10px] text-slate-600 font-bold">
                      {isThird ? '우정사업본부 복지등기' : '보건복지부 복지알리미'}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 border border-yellow-300 text-[8px] px-1 rounded font-bold">
                      알림톡
                    </span>
                  </div>

                  {/* Template Style Alimtalk Box */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 overflow-hidden max-w-[260px]">
                    {/* Alimtalk Header Badge */}
                    <div className="bg-[#fee500]/10 px-3 py-2 border-b border-slate-100 flex items-center gap-1.5 text-[#3c1e1e] font-bold text-[11px]">
                      <Bell className="w-3.5 h-3.5 fill-current text-yellow-600" />
                      <span>{notif.title}</span>
                    </div>

                    {/* Alimtalk Content */}
                    <div className="p-3 text-xs leading-relaxed text-slate-700 space-y-2.5">
                      <p className="whitespace-pre-wrap font-medium">{notif.text}</p>
                      
                      {/* Meta information tags */}
                      <div className="bg-slate-50 p-2 rounded-lg text-[10px] text-slate-500 border border-slate-100/50 space-y-1">
                        <div className="flex justify-between">
                          <span>발송 기관:</span>
                          <span className="font-semibold text-slate-700">
                            {isThird ? '인천 연수구 행정복지센터' : '연수구청 노인장애인과'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>수신 대상:</span>
                          <span className="font-semibold text-slate-700">
                            {isSecond ? '김OO 보호자 (가족)' : '김OO 어르신 (본인)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Alimtalk Call-to-Action Button */}
                    <button
                      onClick={() => onSelectChatbot(notif.type)}
                      className="w-full bg-[#f6f6f6] hover:bg-[#e8e8e8] text-[#3c1e1e] border-t border-slate-100 py-3 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 active:bg-[#dddddd]"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#3c1e1e]" />
                      챗봇으로 쉽게 신청하기
                    </button>
                  </div>

                  {/* Timestamp outside bubble */}
                  <span className="text-[9px] text-slate-500 block pl-1">
                    오후 {notif.timestamp}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Kakaotalk Input Bar (Disabled visual placeholder) */}
      <div className="h-12 bg-white flex items-center gap-2 px-3 border-t border-slate-200 shrink-0">
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-lg">
          +
        </div>
        <div className="flex-1 bg-slate-100 rounded-full h-8 px-3 text-xs text-slate-400 flex items-center select-none border border-slate-200">
          알림톡은 회신할 수 없는 메시지입니다.
        </div>
        <div className="w-7 h-7 rounded-full bg-[#fee500]/50 text-slate-400 flex items-center justify-center text-xs">
          전송
        </div>
      </div>
    </div>
  );
};
