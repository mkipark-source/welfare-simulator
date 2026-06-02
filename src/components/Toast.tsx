import React, { useEffect } from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'warning';
  visible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', visible, onClose }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  const bgStyles = {
    success: 'bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46]',
    info: 'bg-[#eff6ff] border-[#bfdbfe] text-[#1e40af]',
    warning: 'bg-[#fffbeb] border-[#fde68a] text-[#92400e]',
  };

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />,
    info: <Info className="w-5 h-5 text-[#2563eb] shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-[#d97706] shrink-0" />,
  };

  return (
    <div className="fixed top-6 right-6 z-50 animate-fade-in-down">
      <div className={`flex items-center gap-3 px-5 py-4 rounded-xl border shadow-lg max-w-md ${bgStyles[type]}`}>
        {icons[type]}
        <div className="flex-1 text-sm font-medium leading-relaxed">{message}</div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-black/5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
