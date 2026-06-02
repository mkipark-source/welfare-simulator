import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, CheckCircle2, Phone, ClipboardCheck, Mail, MapPin } from 'lucide-react';
import type { NotificationType } from '../types';

interface ChatbotViewProps {
  contextType: NotificationType | null;
  onApplySuccess: (message: string) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  actions?: { label: string; actionType: string; primary?: boolean }[];
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({
  contextType,
  onApplySuccess,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [successInfo, setSuccessInfo] = useState({ title: '', desc: '', type: '' });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate initial message based on which notification triggered the chatbot
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage: Message = {
      id: 'init-user',
      sender: 'user',
      text: '어떻게 신청해?',
      time: timeString,
    };

    let botMessageText = '';
    let actions: Message['actions'] = [];

    // Customize dialog based on notification context
    if (contextType === '3차') {
      botMessageText = `우체국 복지등기 방문 안부 서비스를 신청하시는 단계입니다.\n\n혼자 계시는 김*자 어르신의 댁으로 우체국 집배원이 직접 방문하여 어르신 품위유지비 안내서 및 지원용품을 전달하고, 주거 및 건강 상태를 체크하여 행정복지센터 복지팀에 전달해 드립니다.\n\n아래의 [복지등기 방문 요청하기] 버튼을 눌러 신청을 접수해 주세요.`;
      actions = [
        { label: '복지등기 방문 요청하기', actionType: 'request_delivery', primary: true },
        { label: '행정복지센터 전화 상담', actionType: 'call_center' }
      ];
    } else if (contextType === '2차') {
      botMessageText = `김*자 어르신의 보호자 대리 신청 단계입니다. 어르신께서 직접 온라인 신청이 어려운 상황이므로, 가족 혹은 보호자분께서 대신 간편 대리 신청을 진행하실 수 있습니다.\n\n아래 '보호자 온라인 대리 신청' 버튼을 누르면 본인 확인 후 '어르신 품위유지비' 대리 접수가 완료됩니다.`;
      actions = [
        { label: '보호자 온라인 대리 신청', actionType: 'online_apply', primary: true },
        { label: '행정복지센터 복지과 문의', actionType: 'call_center' }
      ];
    } else {
      // Default / 1차 알림톡 진입
      botMessageText = `제가 도와드릴게요! 어르신의 주소지 관할 '행정복지센터'로 신분증과 기존 인천e음 카드를 지참하여 방문하시거나, 아래 '보호자 온라인 대리 신청' 버튼을 통해 대리인(가족)께서 손쉽게 대리 신청을 하실 수 있습니다.\n\n거동이 불편하셔서 방문이 어렵거나 돌볼 가족이 부재하여 혼자 계시다면, 우체국 집배원이 찾아뵙는 '복지등기 서비스'를 요청하여 행정복지센터 방문 담당자 접수를 시작해 드릴까요?`;
      actions = [
        { label: '복지등기 방문 요청하기', actionType: 'request_delivery', primary: true },
        { label: '보호자 온라인 대리 신청', actionType: 'online_apply' },
        { label: '행정복지센터 전화 연결', actionType: 'call_center' }
      ];
    }

    const botMessage: Message = {
      id: 'init-bot',
      sender: 'bot',
      text: botMessageText,
      time: timeString,
      actions: actions,
    };

    setMessages([userMessage, botMessage]);
  }, [contextType]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: inputValue,
      time: timeString,
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');

    // Simulated chatbot intelligence
    setTimeout(() => {
      let responseText = '';
      let actions: Message['actions'] = [];

      const query = inputValue.toLowerCase();
      if (query.includes('등기') || query.includes('방문') || query.includes('우체국')) {
        responseText = '우체국 복지등기 서비스는 독거 어르신의 안부를 안전하게 살피기 위한 행정 연계 서비스입니다. 아래 버튼을 통해 우체국 방문 동의 및 신청이 가능합니다.';
        actions = [{ label: '복지등기 방문 요청하기', actionType: 'request_delivery', primary: true }];
      } else if (query.includes('보호자') || query.includes('자녀') || query.includes('대리')) {
        responseText = '가족 혹은 지정 보호자분께서 복지서비스 온라인 대리 접수를 진행할 수 있는 전용 웹 링크를 지원합니다.';
        actions = [{ label: '보호자 온라인 대리 신청', actionType: 'online_apply', primary: true }];
      } else if (query.includes('전화') || query.includes('복지센터') || query.includes('공무원')) {
        responseText = '인천광역시 연수구 행정복지센터 복지계 대표번호(032-749-7114)로 연결하여 담당 공무원과 직접 유선 상담하실 수 있습니다.';
        actions = [{ label: '행정복지센터 연결', actionType: 'call_center', primary: true }];
      } else {
        responseText = '안내해 드린 어르신 품위유지비 지원사업 신청 방식 중 편리하신 형태를 아래 선택해주시거나 질문을 적어주세요. 신속하게 답변해 드리겠습니다!';
        actions = [
          { label: '복지등기 방문 요청하기', actionType: 'request_delivery', primary: true },
          { label: '보호자 온라인 대리 신청', actionType: 'online_apply' },
        ];
      }

      const newBotMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        sender: 'bot',
        text: responseText,
        time: timeString,
        actions,
      };

      setMessages((prev) => [...prev, newBotMsg]);
    }, 1000);
  };

  const handleActionClick = (actionType: string) => {
    setIsApplying(true);
    
    // Simulate API request processing
    setTimeout(() => {
      setIsApplying(false);
      setIsSuccessOpen(true);

      if (actionType === 'request_delivery') {
        setSuccessInfo({
          type: 'delivery',
          title: '우체국 복지등기 신청 완료',
          desc: '김*자 어르신의 자택으로 어르신 품위유지비 관련 복지등기 우편 및 안전 안부 점검이 접수되었습니다. 연수우체국 집배원이 방문할 예정입니다.',
        });
        onApplySuccess('우체국 복지등기 신청이 성공적으로 완료되었습니다.');
      } else if (actionType === 'online_apply') {
        setSuccessInfo({
          type: 'online',
          title: '보호자 대리 신청 접수 완료',
          desc: '어르신 품위유지비 지급 심사를 위한 모바일 대리 접수가 완료되었습니다. 관할 행정복지센터 복지 담당자가 3일 이내 개별 연락을 드립니다.',
        });
        onApplySuccess('보호자 온라인 대리 신청 접수가 성공적으로 완료되었습니다.');
      } else if (actionType === 'call_center') {
        setSuccessInfo({
          type: 'call',
          title: '유선 전화 연결 안내',
          desc: '등록된 모바일 기기에서 인천광역시 연수구 행정복지센터 복지 대표 창구로 유선 연결 통화를 요청했습니다. (연결 번호: 032-749-7114)',
        });
        onApplySuccess('행정복지센터 유선 연계 요청 완료.');
      }
    }, 1200); // 1.2s delay for realism
  };

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] text-slate-800 relative select-none">
      {/* Header */}
      <div className="h-12 bg-white flex items-center gap-3 px-4 border-b border-slate-100 shrink-0">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
          <Bot className="w-4.5 h-4.5" />
        </div>
        <div>
          <span className="font-bold text-sm text-slate-800">복지AI 누리 비서</span>
          <span className="text-[9px] text-emerald-500 font-semibold block flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            실시간 RAG 스마트 행정 지원 중
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 kakaotalk-scrollbar bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Bot className="w-4.5 h-4.5" />
              </div>
            )}

            <div className={`space-y-2 max-w-[260px] ${msg.sender === 'user' ? 'order-1' : 'order-2'}`}>
              <div
                className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-white text-slate-700 border border-slate-200/50 rounded-tl-none shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap font-medium">{msg.text}</p>
              </div>

              {/* Bot Actions */}
              {msg.sender === 'bot' && msg.actions && msg.actions.length > 0 && (
                <div className="flex flex-col gap-2.5 pt-2">
                  {msg.actions.map((act, i) => {
                    let title = act.label;
                    let desc = '';
                    let IconComponent = ClipboardCheck;

                    if (act.actionType === 'request_delivery') {
                      title = '우체국 복지등기 방문 요청 (추천)';
                      desc = '집배원이 댁으로 방문하여 안부를 확인하고 혜택 신청을 대면 접수합니다.';
                      IconComponent = Mail;
                    } else if (act.actionType === 'online_apply') {
                      title = '보호자 온라인 대리 신청';
                      desc = '보호자가 스마트폰 본인인증을 통해 비대면으로 간편하게 신청을 완료합니다.';
                      IconComponent = ClipboardCheck;
                    } else if (act.actionType === 'call_center') {
                      title = '아현동 주민센터 유선 전화 연결';
                      desc = '관할 주민센터 복지 상담 대표 창구로 전화 연결하여 즉시 질의합니다.';
                      IconComponent = Phone;
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => handleActionClick(act.actionType)}
                        disabled={isApplying}
                        className={`w-full p-3 rounded-2xl text-left border-2 transition-all flex gap-3 items-start shadow-xs ${
                          act.primary
                            ? 'bg-blue-600 border-blue-600 hover:bg-blue-700 hover:border-blue-700 text-white hover:shadow-md'
                            : 'bg-white border-slate-200 hover:border-blue-500 text-slate-700 hover:bg-slate-50/50 hover:shadow-md'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${act.primary ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          <IconComponent className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-extrabold text-[11px] leading-tight">{title}</p>
                          <p className={`text-[9px] mt-1 leading-normal ${act.primary ? 'text-blue-100' : 'text-slate-400 font-medium'}`}>
                            {desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <span className={`text-[9px] text-slate-400 block ${msg.sender === 'user' ? 'text-right pr-1' : 'pl-1'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      <form onSubmit={handleSendMessage} className="h-14 bg-white border-t border-slate-100 flex items-center gap-2 px-3 shrink-0">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="챗봇에게 질문을 작성하세요..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl h-9 px-3.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
            inputValue.trim()
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Processing overlay */}
      {isApplying && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex flex-col items-center justify-center z-50 rounded-[42px]">
          <div className="bg-white p-5 rounded-2xl shadow-xl flex flex-col items-center gap-3 max-w-[240px]">
            <div className="w-8 h-8 rounded-full border-3 border-blue-200 border-t-blue-600 animate-spin"></div>
            <p className="text-xs font-bold text-slate-800">정부 행정망과 연동 중</p>
            <p className="text-[10px] text-slate-500 text-center leading-normal">
              복지 수혜 대상 적합성 조회 및 우체국 복지등기 연동 트랜잭션을 처리하고 있습니다.
            </p>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {isSuccessOpen && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 rounded-[42px] animate-fade-in">
          <div className="bg-white rounded-2xl p-5 shadow-2xl w-full max-w-[280px] border border-slate-100 flex flex-col items-center text-center animate-scale-up">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="font-bold text-slate-800 text-sm mb-1.5">{successInfo.title}</h3>
            <p className="text-slate-600 text-[11px] leading-relaxed mb-4">{successInfo.desc}</p>

            {/* Delivery-specific card */}
            {successInfo.type === 'delivery' && (
              <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-100 text-left text-[10px] text-slate-500 space-y-1.5 mb-4">
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-1.5 mb-1 text-[11px] font-bold text-slate-700">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-red-600" />
                    매칭된 우편등기 정보
                  </span>
                  <span className="text-red-600">배송준비</span>
                </div>
                <div className="flex justify-between">
                  <span>접수 번호:</span>
                  <span className="font-semibold text-slate-700">REG-20260103-042</span>
                </div>
                <div className="flex justify-between">
                  <span>담당 우체국:</span>
                  <span className="font-semibold text-slate-700">인천연수우체국 (동춘팀)</span>
                </div>
                <div className="flex justify-between">
                  <span>지정 집배원:</span>
                  <span className="font-semibold text-slate-700">이정민 집배원 (공무원)</span>
                </div>
                <div className="flex justify-between">
                  <span>방문 예정일:</span>
                  <span className="font-semibold text-slate-700">내일(화) 오후 2시~4시 사이</span>
                </div>
                <div className="flex items-start gap-1 pt-1.5 border-t border-dashed border-slate-200 mt-1 text-[9px] text-amber-600 leading-normal font-semibold">
                  <MapPin className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                  <span>방문 시 어르신 안부 조사 체크리스트가 행정복지센터에 실시간 피드백됩니다.</span>
                </div>
              </div>
            )}

            {/* Online Apply Specific Card */}
            {successInfo.type === 'online' && (
              <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-100 text-left text-[10px] text-slate-500 space-y-1.5 mb-4">
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-1.5 mb-1 text-[11px] font-bold text-slate-700">
                  <span className="flex items-center gap-1">
                    <ClipboardCheck className="w-3.5 h-3.5 text-blue-600" />
                    대리 신청 심사 대기
                  </span>
                  <span className="text-blue-600">서류 접수</span>
                </div>
                <div className="flex justify-between">
                  <span>신청인 명의:</span>
                  <span className="font-semibold text-slate-700">김OO (보호자, 자녀)</span>
                </div>
                <div className="flex justify-between">
                  <span>수혜 대상자:</span>
                  <span className="font-semibold text-slate-700">김*자 어르신</span>
                </div>
                <div className="flex justify-between">
                  <span>관할 복지계:</span>
                  <span className="font-semibold text-slate-700">인천 연수구 행정복지센터</span>
                </div>
              </div>
            )}

            {successInfo.type === 'call' && (
              <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-100 text-left text-[10px] text-slate-500 space-y-1.5 mb-4">
                <div className="flex items-center gap-1.5 text-slate-700 font-bold mb-1">
                  <Phone className="w-3.5 h-3.5 text-green-600" />
                  <span>행정복지센터 복지 상담 안내</span>
                </div>
                <p className="leading-relaxed">
                  유선 상담을 통해 '어르신 품위유지비' 신청에 필요한 주소지 요건 및 기존 e음 카드 보유 여부에 대한 전화 면담이 실시됩니다.
                </p>
              </div>
            )}

            <button
              onClick={() => setIsSuccessOpen(false)}
              className="w-full bg-slate-800 text-white hover:bg-slate-900 py-2.5 rounded-xl text-xs font-bold transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
