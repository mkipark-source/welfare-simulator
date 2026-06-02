import { useState, useEffect } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { MobileSimulator } from './components/MobileSimulator';
import { KakaotalkView } from './components/KakaotalkView';
import { ChatbotView } from './components/ChatbotView';
import { Toast } from './components/Toast';
import type { Notification, NotificationType, MobileTab, DocStatus } from './types';
import { ShieldAlert, BookOpen, Activity, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import './App.css';

function App() {
  const [dbUpdated, setDbUpdated] = useState(false);
  const [docStatus, setDocStatus] = useState<DocStatus>('draft');
  const [postOfficeRequested, setPostOfficeRequested] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState<MobileTab>('kakaotalk');
  const [chatbotContext, setChatbotContext] = useState<NotificationType | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Responsive state for pure mobile view support
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Statistics data
  const targetCount = { total: 1240, local: '동춘동 외 142가구' };

  // Toast state
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'info' | 'warning'>('success');

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setToastVisible(true);
  };

  const handleUpdateDBToggle = (checked: boolean) => {
    setDbUpdated(checked);
    if (checked) {
      showToast('RAG 지식 DB 업데이트 완료 - 2026 어르신 품위유지비 지침 지식이 벡터 DB에 동기화되었습니다.', 'success');
    } else {
      showToast('RAG 지식 DB 동기화 해제 완료.', 'info');
    }
  };

  const handleSubmittingAndApproving = () => {
    setDocStatus('approved');
    showToast('기안 상신 및 최종 승인 완료 - 인천광역시 연수구 행정 지침이 시행되어 1차 복지 알림 발송이 개시됩니다.', 'success');
    
    // Auto trigger 1st push notification
    setTimeout(() => {
      sendNotificationLogic('1차');
    }, 400);
  };

  const handlePostOfficeToggle = (checked: boolean) => {
    setPostOfficeRequested(checked);
    if (checked) {
      showToast('우체국 복지등기 연계 접수 완료 - 주소지 행정복지센터와 우체국이 협업하여 집배원 방문 조사가 요청되었습니다.', 'success');
      
      // Auto trigger 3rd push notification
      setTimeout(() => {
        sendNotificationLogic('3차');
      }, 400);
    } else {
      setNotifications((prev) => prev.filter((n) => n.type !== '3차'));
      showToast('우체국 복지등기 연계가 취소되었습니다.', 'info');
    }
  };

  const sendNotificationLogic = (type: NotificationType) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
    let title = '';
    let text = '';

    if (type === '1차') {
      title = '[복지 알림] 어르신 품위유지비 지원 안내';
      text = `[복지 알림] 김*자 어르신, 2026년 상반기 연수구 어르신 품위유지비(60,000원) 지원 대상자이십니다.\n\n조례에 의거하여 지급되오니, 행정복지센터 방문 필요 없이 모바일 챗봇으로 1분 만에 쉽고 빠르게 신청하세요!`;
    } else if (type === '2차') {
      title = '[보호자 대리 신청 권고] 품위유지비 신청 안내';
      text = `[보호자 연계 알림] 인천광역시 연수구 김*자 어르신의 2026 어르신 품위유지비 수혜 혜택 대리 신청 권고입니다.\n\n대상자 어르신께서 24시간 동안 안내를 확인하지 않으셨습니다. 보호자(자녀)님께서 대신 간편 대리 신청을 완료해 주세요.`;
    } else if (type === '3차') {
      title = '[우체국 복지등기 연계] 집배원 방문 안부 점검';
      text = `[복지등기 알림] 김*자 어르신 품위유지비 미신청에 따른 우체국 복지등기 연계 안내입니다.\n\n대상자 및 보호자 장기 미신청으로 인하여 관할 행정복지센터와 우체국이 협업하여 집배원을 통한 실거주 안부 확인 및 대면 접수가 개시될 예정입니다.`;
    }

    const newNotification: Notification = {
      id: `notif-${Date.now()}-${type}`,
      type,
      title,
      text,
      timestamp: timeString,
    };

    setNotifications((prev) => {
      if (prev.some(n => n.type === type)) return prev;
      return [...prev, newNotification];
    });
    
    setUnreadCount((prev) => prev + 1);
    setActiveTab('kakaotalk');

    if (type === '1차') {
      setTimeout(() => {
        sendNotificationLogic('2차');
        showToast('가구 미확인 24시간 경과 상황 모사 - 2차 보호자 연계 안내 알림이 자동 수신되었습니다.', 'info');
      }, 3500);
    }
  };

  const handleSelectChatbot = (contextType: NotificationType) => {
    setChatbotContext(contextType);
    setActiveTab('chatbot');
    setUnreadCount(0);
  };

  const handleTabChange = (tab: MobileTab) => {
    setActiveTab(tab);
    if (tab === 'chatbot') {
      setUnreadCount(0);
    }
  };

  const handleApplySuccess = (message: string) => {
    showToast(message, 'success');
  };

  // ---------------------------------------------------------------------------
  // 📱 PURE MOBILE VIEW LAYOUT (Rendered when viewport width < 1024px)
  // ---------------------------------------------------------------------------
  if (isMobile) {
    return (
      <div className="h-screen w-full flex flex-col bg-slate-100 font-sans overflow-hidden">
        
        {/* Sticky Mobile Admin Panel Controls */}
        <div className="bg-[#1e293b] text-white p-3 shrink-0 shadow-md border-b border-slate-700 flex flex-col gap-2 z-50">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              연수구 행정망 모바일 모드
            </span>
            <span className="text-[10px] text-slate-300">
              대상: <strong className="text-white font-bold">{targetCount.total}가구</strong>
            </span>
          </div>

          <div className="flex gap-2 items-center">
            {/* 1. 기안 상신/결재완료 버튼 */}
            <button
              onClick={handleSubmittingAndApproving}
              disabled={docStatus === 'approved'}
              className={`flex-1 py-1.5 px-3 rounded-md font-black text-[11px] flex items-center justify-center gap-1 transition-all ${
                docStatus === 'draft'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                  : 'bg-emerald-600 text-white border border-emerald-500/30'
              }`}
            >
              {docStatus === 'draft' ? (
                <>
                  <Send className="w-3 h-3" />
                  기안 및 즉시 결재
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-white" />
                  결재 완료 (1차 발송됨)
                </>
              )}
            </button>

            {/* RAG DB Checkbox */}
            <label className="flex items-center gap-1 text-[10px] font-bold text-slate-300 cursor-pointer select-none bg-slate-800/80 px-2 py-1.5 rounded border border-slate-700">
              <input
                type="checkbox"
                checked={dbUpdated}
                onChange={(e) => handleUpdateDBToggle(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span className={dbUpdated ? 'text-blue-400 font-bold' : ''}>RAG DB</span>
            </label>

            {/* Post Office Checkbox */}
            <label className={`flex items-center gap-1 text-[10px] font-bold select-none bg-slate-800/80 px-2 py-1.5 rounded border border-slate-700 ${
              docStatus === 'approved' ? 'text-slate-300 cursor-pointer' : 'text-slate-500 cursor-not-allowed opacity-50'
            }`}>
              <input
                type="checkbox"
                checked={postOfficeRequested}
                disabled={docStatus !== 'approved'}
                onChange={(e) => handlePostOfficeToggle(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
              />
              <span className={postOfficeRequested ? 'text-rose-400 font-bold' : ''}>복지등기</span>
            </label>
          </div>
        </div>

        {/* Expose pure mobile simulator container without bezel */}
        <div className="flex-1 overflow-hidden relative flex flex-col bg-white">
          {activeTab === 'kakaotalk' ? (
            <KakaotalkView
              notifications={notifications}
              onSelectChatbot={handleSelectChatbot}
            />
          ) : (
            <ChatbotView
              contextType={chatbotContext}
              onApplySuccess={handleApplySuccess}
            />
          )}
        </div>

        {/* Device Bottom Tab Switcher (Styled for mobile browsers) */}
        <div className="h-14 bg-white border-t border-slate-200 shadow-lg flex shrink-0 items-center justify-around pb-1.5 z-40 select-none">
          <button
            onClick={() => handleTabChange('kakaotalk')}
            className={`flex-1 py-1 flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
              activeTab === 'kakaotalk' ? 'text-[#fee500] font-black' : 'text-slate-400 font-bold'
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${activeTab === 'kakaotalk' ? 'bg-[#fee500] text-[#3c1e1e]' : 'text-slate-400'}`}>
              <span className="text-lg">💬</span>
            </div>
            <span className="text-[10px]">카카오톡</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1/3 bg-red-500 text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => handleTabChange('chatbot')}
            className={`flex-1 py-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
              activeTab === 'chatbot' ? 'text-blue-600 font-black' : 'text-slate-400 font-bold'
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${activeTab === 'chatbot' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
              <MessageSquare className="w-4 h-4" />
            </div>
            <span className="text-[10px]">복지AI 챗봇</span>
          </button>
        </div>

        {/* Global Toast Message */}
        <Toast
          message={toastMessage}
          type={toastType}
          visible={toastVisible}
          onClose={() => setToastVisible(false)}
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 💻 DESKTOP 2-COLUMN BOARD LAYOUT (Viewport >= 1024px)
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 right-0 h-[380px] bg-gradient-to-b from-blue-900 to-indigo-950 -z-10 shadow-lg"></div>

      {/* Global Header */}
      <header className="max-w-7xl w-full mx-auto px-6 pt-8 pb-4 shrink-0 flex flex-col md:flex-row md:items-center md:justify-between text-white z-10 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              2026 디지털 포용국가 해커톤 출품작
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            능동형(Push) 복지 알림 & AI 챗봇 시뮬레이션
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl leading-relaxed">
            지자체 온나라 기안 결재 연동을 바탕으로 승인 즉시 1차(본인) 복지 알림을 자동 전송하고, 위기 징후 경과에 따라 2차(보호자), 3차(우체국 복지등기 대면 방문) 다단계 PUSH 안내 및 AI 민원 상담을 연계하는 스마트 복지 모델입니다.
          </p>
        </div>

        {/* Status board */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 text-xs space-y-1.5 shrink-0 min-w-[200px]">
          <div className="flex justify-between">
            <span className="text-slate-300">RAG 지식 DB:</span>
            <span className={`font-bold ${dbUpdated ? 'text-emerald-400' : 'text-amber-400'}`}>
              {dbUpdated ? '동기화(최신)' : '동기화 필요'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">온나라 결재상태:</span>
            <span className={`font-bold ${
              docStatus === 'approved' ? 'text-emerald-400' : 'text-slate-400'
            }`}>
              {docStatus === 'approved' ? '결재완료(시행)' : '기안대기'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">위기 대상자 규모:</span>
            <span className="font-bold text-red-400">{targetCount.total} 가구</span>
          </div>
        </div>
      </header>

      {/* Main Board Grid Layout */}
      <main className="max-w-7xl w-full mx-auto px-6 pb-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch z-10">
        
        {/* Left Column: Admin control and scenarios (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Admin On-nara Control Panel */}
          <div className="flex-1">
            <AdminPanel
              docStatus={docStatus}
              onSubmittingAndApproving={handleSubmittingAndApproving}
              postOfficeRequested={postOfficeRequested}
              onPostOfficeToggle={handlePostOfficeToggle}
              dbUpdated={dbUpdated}
              onUpdateDBToggle={handleUpdateDBToggle}
              targetCount={targetCount}
            />
          </div>

          {/* Scenario Guideline Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <BookOpen className="w-4.5 h-4.5 text-blue-600" />
              추천 시연 시나리오 (해커톤 발표 가이드)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-[11px] leading-relaxed">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="bg-slate-200 text-slate-800 font-bold px-1.5 py-0.5 rounded text-[9px] mb-1.5 inline-block">STEP 1</span>
                <p className="font-bold text-slate-800 text-xs mb-1">RAG 연동 최신화 체크</p>
                <p className="text-slate-500">
                  결재상태 우측의 [RAG 연동 DB 최신화] 체크박스를 켭니다. 2026 연수구 품위유지비 최신 시행령 지식 정보가 즉시 벡터 DB화됩니다.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="bg-slate-200 text-slate-800 font-bold px-1.5 py-0.5 rounded text-[9px] mb-1.5 inline-block">STEP 2</span>
                <p className="font-bold text-slate-800 text-xs mb-1">기안 상신 (자동 결재 및 카톡)</p>
                <p className="text-slate-500">
                  [기안 상신] 클릭 시 즉시 결재가 완료되며 우측 모바일에 1차 알림톡이 도달합니다. 3.5초 뒤 2차 보호자 알림톡이 연쇄 수신됩니다.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="bg-slate-200 text-slate-800 font-bold px-1.5 py-0.5 rounded text-[9px] mb-1.5 inline-block">STEP 3</span>
                <p className="font-bold text-slate-800 text-xs mb-1">우체국 복지등기 연계</p>
                <p className="text-slate-500">
                  [우체국 복지등기 연계] 체크박스를 활성화하면 모바일에 즉각 3차 복지등기 카톡이 오며, 챗봇을 통해 현장 대면 접수를 기동합니다.
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-[11px] text-amber-800 leading-normal font-medium">
                <strong>고증 내용 요약 :</strong> 인천광역시 연수구의 실제 '어르신 품위유지비 지원 조례' 문서 양식을 재현하였으며, 결재권자를 지자체 성격에 맞게 '인천광역시 연수구청장'으로 교체하였습니다. 기안기 화면의 결재 인디케이터도 구청장 사인 결재로 자동 연계되도록 수정했습니다.
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Device Simulator (5 Cols) */}
        <div className="lg:col-span-5 flex items-start justify-center lg:sticky lg:top-8">
          <MobileSimulator
            currentTab={activeTab}
            onTabChange={handleTabChange}
            chatBadgeCount={unreadCount}
          >
            {activeTab === 'kakaotalk' ? (
              <KakaotalkView
                notifications={notifications}
                onSelectChatbot={handleSelectChatbot}
              />
            ) : (
              <ChatbotView
                contextType={chatbotContext}
                onApplySuccess={handleApplySuccess}
              />
            )}
          </MobileSimulator>
        </div>

      </main>

      {/* Global Toast Message */}
      <Toast
        message={toastMessage}
        type={toastType}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />

      {/* Global Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500 shrink-0 mt-auto">
        <p>© 2026 복지행정 디지털 포용위원회. All Rights Reserved. (해커톤 발표용 모바일 시뮬레이터 프로토타입)</p>
      </footer>
    </div>
  );
}

export default App;
