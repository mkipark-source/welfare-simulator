export type NotificationType = '1차' | '2차' | '3차';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  text: string;
  timestamp: string;
}

export interface ChatbotMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  actions?: ChatbotAction[];
}

export interface ChatbotAction {
  label: string;
  actionType: 'request_delivery' | 'online_apply' | 'call_center' | 'restart';
  primary?: boolean;
}

export type MobileTab = 'kakaotalk' | 'chatbot';

export type DocStatus = 'draft' | 'approved';
