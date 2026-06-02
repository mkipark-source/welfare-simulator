import React from 'react';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import type { DocStatus } from '../types';

interface AdminPanelProps {
  docStatus: DocStatus;
  onSubmittingAndApproving: () => void;
  postOfficeRequested: boolean;
  onPostOfficeToggle: (checked: boolean) => void;
  dbUpdated: boolean;
  onUpdateDBToggle: (checked: boolean) => void;
  targetCount: { total: number; local: string };
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  docStatus,
  onSubmittingAndApproving,
  postOfficeRequested,
  onPostOfficeToggle,
  dbUpdated,
  onUpdateDBToggle,
  targetCount,
}) => {
  return (
    <div className="bg-[#e2e8f0] rounded-2xl border border-slate-300 shadow-xl overflow-hidden flex flex-col h-full select-none text-slate-800 font-sans">
      
      {/* On-nara System Window Title Bar */}
      <div className="bg-[#2d3748] text-white px-4 py-2 flex items-center justify-between shrink-0 border-b border-slate-900">
        <span className="font-bold text-xs tracking-tight text-slate-100 flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          문서관리카드
        </span>
        <div className="flex items-center gap-2.5 text-[11px] text-slate-300">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            문서보안
          </span>
          <span className="cursor-pointer hover:text-white">?</span>
          <span className="cursor-pointer hover:text-white">X</span>
        </div>
      </div>

      {/* On-nara Menu Tab Buttons (Web Office Style) */}
      <div className="bg-[#f7fafc] border-b border-slate-300 px-3 py-1.5 shrink-0 flex flex-wrap gap-1 border-t border-white/40">
        {['문서카드', '문서처리', '경로지정', '(안)추가', '(안)삭제', '공유지정', '로고/심볼', '임시저장'].map((tab) => (
          <button key={tab} className="bg-slate-200 hover:bg-slate-300 border border-slate-300 text-[10px] font-semibold px-2 py-0.5 rounded shadow-2xs text-slate-700">
            {tab}
          </button>
        ))}
        <div className="w-[1px] h-4 bg-slate-300 mx-1 align-middle self-center"></div>
        {['본문(검정변환)', '미리보기', '본문저장', '표준기안문', '서식참조', '캠페인정렬', '내려받기', '인쇄'].map((tab) => (
          <button key={tab} className="bg-white hover:bg-slate-100 border border-slate-300 text-[10px] font-medium px-2 py-0.5 rounded shadow-2xs text-slate-600">
            {tab}
          </button>
        ))}
      </div>

      {/* Hangul Editor Options Ribbon (Font, Size, Alignment etc.) */}
      <div className="bg-[#edf2f7] border-b border-slate-300 px-4 py-1.5 shrink-0 flex flex-wrap gap-3 items-center text-[10.5px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span>파일</span>
          <span>편집</span>
          <span>보기</span>
          <span>입력</span>
          <span>서식</span>
          <span>쪽</span>
          <span>표</span>
        </div>
        <div className="w-[1px] h-4 bg-slate-300 self-center"></div>
        <div className="flex items-center gap-2">
          <select className="bg-white border border-slate-300 rounded px-1.5 py-0.5 text-[10px] font-semibold">
            <option>대표</option>
          </select>
          <select className="bg-white border border-slate-300 rounded px-1.5 py-0.5 text-[10px] font-semibold font-mono">
            <option>돋움체</option>
          </select>
          <select className="bg-white border border-slate-300 rounded px-1.5 py-0.5 text-[10px]">
            <option>12.0 pt</option>
          </select>
        </div>
        <div className="w-[1px] h-4 bg-slate-300 self-center"></div>
        <div className="flex gap-0.5 font-bold">
          <span className="px-1.5 py-0.5 hover:bg-slate-200 rounded">가</span>
          <span className="px-1.5 py-0.5 hover:bg-slate-200 rounded underline">가</span>
          <span className="px-1.5 py-0.5 hover:bg-slate-200 rounded line-through text-slate-400">가</span>
        </div>
        <div className="w-[1px] h-4 bg-slate-300 self-center"></div>
        {/* Alignment Marks */}
        <div className="flex items-center gap-1 text-slate-400 font-serif">
          <span className="px-1 hover:bg-slate-200 rounded text-slate-700">☰</span>
          <span className="px-1 hover:bg-slate-200 rounded">☲</span>
          <span className="px-1 hover:bg-slate-200 rounded">☱</span>
        </div>
      </div>

      {/* On-nara Control and Checkbox Section */}
      <div className="bg-white border-b border-slate-300 p-4 shrink-0 flex flex-wrap gap-4 items-center justify-between shadow-xs">
        
        {/* 1. 기안상신 버튼 (Click once to approve & send) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onSubmittingAndApproving}
            disabled={docStatus === 'approved'}
            className={`py-2 px-5 rounded-md font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-98 ${
              docStatus === 'draft'
                ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed'
            }`}
          >
            {docStatus === 'draft' ? (
              <>
                <Send className="w-3.5 h-3.5" />
                기안 상신
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                결재 완료 (발송됨)
              </>
            )}
          </button>

          <span className="text-xs font-semibold text-slate-500">
            결재상태: {
              docStatus === 'approved' ? (
                <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">결재완료</span>
              ) : (
                <span className="text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded border border-slate-200">기안대기</span>
              )
            }
          </span>
        </div>

        {/* 2. Checkbox Controls: RAG DB & Post Office */}
        <div className="flex items-center gap-5 border-l border-slate-200 pl-5">
          {/* RAG DB Update Checkbox */}
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dbUpdated}
              onChange={(e) => onUpdateDBToggle(e.target.checked)}
              className="w-4.5 h-4.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 focus:ring-2 cursor-pointer"
            />
            <span className={dbUpdated ? 'text-blue-600' : 'text-slate-600'}>
              RAG 연동 DB 최신화
            </span>
          </label>

          {/* Post Office Registry Delivery Checkbox */}
          <label className={`flex items-center gap-2 text-xs font-bold select-none ${
            docStatus === 'approved' ? 'text-slate-700 cursor-pointer' : 'text-slate-300 cursor-not-allowed'
          }`}>
            <input
              type="checkbox"
              checked={postOfficeRequested}
              disabled={docStatus !== 'approved'}
              onChange={(e) => onPostOfficeToggle(e.target.checked)}
              className={`w-4.5 h-4.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500 focus:ring-2 ${
                docStatus === 'approved' ? 'cursor-pointer' : 'cursor-not-allowed bg-slate-100'
              }`}
            />
            <span className={postOfficeRequested ? 'text-rose-600 font-bold' : ''}>
              우체국 복지등기 연계
            </span>
          </label>
        </div>

      </div>

      {/* Editor Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#7f8c8d]/30 flex justify-center kakaotalk-scrollbar">
        {/* Government A4 Page */}
        <div className="bg-white w-[595px] min-h-[842px] shadow-2xl p-10 text-left text-slate-800 font-sans relative flex flex-col justify-between border border-slate-400/50 shrink-0">
          
          {/* Approved Official Stamp */}
          {docStatus === 'approved' && (
            <div className="absolute right-16 bottom-16 border-3 border-red-500 text-red-500 rounded-full w-16 h-16 flex items-center justify-center font-bold text-xs select-none rotate-12 bg-white/90 shadow-md z-20">
              연수구청장
            </div>
          )}

          <div>
            {/* Top Red Grid Approval Form Header (Same as User Image) */}
            <div className="border border-red-500/80 mb-6 text-[11px] text-red-500/90 font-semibold select-none z-10 relative">
              
              {/* Row 1: Logo & Agency Title */}
              <div className="grid grid-cols-12 border-b border-red-500/80">
                <div className="col-span-3 border-r border-red-500/80 p-2.5 flex items-center justify-center bg-red-50/10">
                  {/* Municipal Emblem Mockup */}
                  <div className="flex flex-col items-center justify-center gap-1 text-center">
                    <span className="text-[14px] text-red-600 font-black">✿</span>
                    <span className="text-[7px] text-red-500 font-extrabold uppercase">YEONSU-GU</span>
                  </div>
                </div>
                <div className="col-span-9 p-3 flex items-center justify-start text-[15px] font-black tracking-widest pl-5 text-red-600">
                  인 천 광 역 시 연 수 구
                </div>
              </div>

              {/* Row 2: Recipient (수신) */}
              <div className="grid grid-cols-12 border-b border-red-500/80">
                <div className="col-span-3 border-r border-red-500/80 px-3 py-1.5 font-bold text-center bg-red-50/10">
                  수신
                </div>
                <div className="col-span-9 px-3 py-1.5 text-slate-800 font-medium">
                  내부결재
                </div>
              </div>

              {/* Row 3: Via (경유) */}
              <div className="grid grid-cols-12 border-b border-red-500/80">
                <div className="col-span-3 border-r border-red-500/80 px-3 py-1.5 font-bold text-center bg-red-50/10">
                  (경유)
                </div>
                <div className="col-span-9 px-3 py-1.5">
                </div>
              </div>

              {/* Row 4: Subject (제목) */}
              <div className="grid grid-cols-12">
                <div className="col-span-3 border-r border-red-500/80 px-3 py-2 font-bold text-center bg-red-50/10">
                  제목
                </div>
                <div className="col-span-9 px-3 py-2 text-slate-900 font-extrabold text-[12px]">
                  2026년 어르신 품위유지비 지원사업 추진계획(안)
                </div>
              </div>

            </div>

            {/* Document Approval Details Table (Internal Signatures) */}
            <div className="flex justify-between items-start mb-6 text-[10px]">
              <table className="border-collapse border border-slate-300 w-[55%]">
                <tbody>
                  <tr>
                    <td className="border border-slate-300 bg-slate-50 px-2 py-1 font-bold w-20">문서 번호</td>
                    <td className="border border-slate-300 px-2 py-1 text-slate-600 font-medium">노인장애인과-2026-0062</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 bg-slate-50 px-2 py-1 font-bold">기안 일자</td>
                    <td className="border border-slate-300 px-2 py-1 text-slate-600">2026. 01. 03.</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 bg-slate-50 px-2 py-1 font-bold">기안 부서</td>
                    <td className="border border-slate-300 px-2 py-1 text-slate-600">인천광역시 연수구 노인장애인과</td>
                  </tr>
                </tbody>
              </table>

              {/* Signatures Panel */}
              <table className="border-collapse border border-slate-300 text-center w-[40%]">
                <thead>
                  <tr className="bg-slate-50 text-[9px] font-bold">
                    <td className="border border-slate-300 py-0.5 w-1/3">기안</td>
                    <td className="border border-slate-300 py-0.5 w-1/3">검토</td>
                    <td className="border border-slate-300 py-0.5 w-1/3">결재</td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="h-11 text-[9px]">
                    <td className="border border-slate-300 p-1 relative">
                      <span className="font-bold text-slate-600 block">주무관</span>
                      <span className="text-[8px] text-slate-400">김정민</span>
                      {docStatus === 'approved' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-[10px] text-blue-500 border border-blue-500 rounded-sm px-0.5 rotate-[-12deg] font-bold bg-white/90">상신</span>
                        </div>
                      )}
                    </td>
                    <td className="border border-slate-300 p-1 relative">
                      <span className="font-bold text-slate-600 block">과장</span>
                      <span className="text-[8px] text-slate-400">이순신</span>
                      {docStatus === 'approved' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-[10px] text-emerald-600 border border-emerald-600 rounded-sm px-0.5 rotate-[-12deg] font-bold bg-white/90">검토</span>
                        </div>
                      )}
                    </td>
                    <td className="border border-slate-300 p-1 relative">
                      <span className="font-bold text-slate-600 block">구청장</span>
                      <span className="text-[8px] text-slate-400">홍길동</span>
                      {docStatus === 'approved' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-[10px] text-red-500 border border-red-500 rounded-sm px-0.5 rotate-[-12deg] font-bold bg-white/90">결재</span>
                        </div>
                      )}
                    </td>
                  </tr>
                  <tr className="text-[8px] text-slate-400">
                    <td className="border border-slate-300">01/03</td>
                    <td className="border border-slate-300">01/03</td>
                    <td className="border border-slate-300">{docStatus === 'approved' ? '01/03' : '-'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Document Main Content (Formatted strictly according to user request) */}
            <div className="space-y-4 text-[10.5px] leading-relaxed text-slate-700 font-sans z-10 relative">
              
              <div>
                <h4 className="font-extrabold text-slate-900 text-[11px] mb-1">1. 관련 근거</h4>
                <p className="pl-3">
                  가. 「노인복지법」 제4조(보건복지증진의 책임) 및 제27조(재가노인복지증진)<br/>
                  나. 「인천광역시 연수구 어르신 품위유지비 지원에 관한 조례」
                </p>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 text-[11px] mb-1">2. 추진 목적</h4>
                <p className="pl-3">
                  가. 초고령 사회 진입에 대응하여 관내 거주 어르신의 건강하고 활기찬 노후생활 도모<br/>
                  나. 전용 품위유지비 지원을 통한 노인복지 증진 및 지역 경제(인천e음 가맹점) 활성화 기여
                </p>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 text-[11px] mb-1">3. 사업 개요 및 지급 기준</h4>
                <div className="pl-3 space-y-1.5">
                  <p><strong>가. 지원 대상</strong> (다음 요건을 모두 충족하는 자)</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[9.5px]">
                    <li>연령 기준: 만 70세 이상 어르신 (1956년 1월 1일 이전 출생자)</li>
                    <li>거주 요건: 지급기준일(2026. 01. 01.) 현재 연수구에 6개월 이상 계속하여 주민등록을 두고 거주 중인 자 (2025년 7월 1일 이전 전입자)</li>
                  </ul>
                  <p className="pt-1"><strong>나. 지원 내용 및 사용 규정</strong></p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[9.5px]">
                    <li>지원 금액: 1인당 60,000원 [2026년 상반기 분]</li>
                    <li>사 용 처: 관내 목욕탕, 찜질방, 미용실, 이용원 중 인천e음카드 가맹점에 한함</li>
                    <li>사용 기한: 발급일로부터 2026년 12월 31일(목)까지</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 text-[11px] mb-1">4. 신청 및 접수 계획</h4>
                <div className="pl-3 space-y-1.5">
                  <p><strong>가. 신청 기간 :</strong> 2026. 01. 12.(월) ~ 2026. 12. 30.(수)</p>
                  <p><strong>나. 신청 방법</strong> (온·오프라인 병행 운영)</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[9.5px]">
                    <li>방문 신청: 주소지 관할 행정복지센터 방문 접수</li>
                    <li>
                      모바일 신청: '국민비서 복지알리미' 시스템을 통해 적격 대상자에게 카카오톡 PUSH 알림 발송 → 알림톡 수신 후 모바일 본인 인증을 통해 즉시 신청·접수 완료
                    </li>
                  </ul>
                  <p className="pt-1"><strong>다. 구비 서류</strong></p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[9.5px]">
                    <li>본인 신청 시: 본인 신분증(주민등록증, 운전면허증 등) 및 기존 인천e음 카드 필참</li>
                    <li>대리 신청 시: 위임장, 위임자와 대리인의 신분증, 위임자의 인천e음 카드 필참</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 text-[11px] mb-1">5. 복지 사각지대 해소 및 관리 방안</h4>
                <p className="pl-3">
                  가. 시스템 미신청자 및 무연고 독거노인 등 복지 취약계층 상시 모니터링 실시<br/>
                  나. 미신청 사각지대 발생 시, 관할 행정복지센터 복지 담당자를 통해 '복지등기 우편서비스'를 즉시 연계하여 집배원의 현장 안부 확인 및 대면 접수 조치 추진
                </p>
              </div>

              <div className="pt-2 text-[9.5px] text-slate-500 font-medium">
                붙임 1. 2026년 연수구 어르신 품위유지비 지원사업 안내서 1부.<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2. 2026년_1차_어르신_품위유지비_지원_안내_리플릿 1부. 끝.
              </div>

            </div>
          </div>

          {/* Footer signature */}
          <div className="text-center pt-5 font-black text-slate-900 tracking-wider text-[12px] border-t border-slate-300 mt-6 relative z-10 shrink-0">
            인 천 광 역 시 연 수 구 청 장
          </div>

        </div>
      </div>

      {/* Target count status banner (Privacy-friendly) */}
      <div className="bg-[#edf2f7] border-t border-slate-300 p-4 shrink-0 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs">
          <p className="font-bold text-slate-800">연수구 AI 수혜 대상 필터링 분석 결과</p>
          <p className="text-slate-600 text-[11px] mt-0.5 leading-normal">
            AI 분석 결과 총 <strong className="text-blue-600 font-black">{targetCount.total.toLocaleString()}가구</strong> 대상으로 파악됩니다.<br/>
            [기안 상신] 시 자동으로 최종 결재 처리가 이루어지며 수혜 대상 적격 가구에 1차 모바일 카카오 알림톡이 즉시 발송됩니다.
          </p>
        </div>
      </div>

    </div>
  );
};
