import React from 'react';
import { useTrading } from '../context/TradingContext';
import { X, CheckCircle2, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications, dismissNotification } = useTrading();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 max-w-sm pointer-events-none">
      {notifications.map(notif => {
        let Icon = Info;
        let borderClass = 'border-sky-500/40 text-sky-300';
        let bgClass = 'bg-[#0f1527]';

        if (notif.type === 'success') {
          Icon = CheckCircle2;
          borderClass = 'border-emerald-500/40 text-emerald-300';
        } else if (notif.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-rose-500/40 text-rose-300';
        } else if (notif.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-amber-500/40 text-amber-300';
        }

        return (
          <div
            key={notif.id}
            className={`pointer-events-auto p-4 rounded-xl border shadow-2xl backdrop-blur-md flex items-start space-x-3 transition-all animate-slideUp ${bgClass} ${borderClass}`}
          >
            <Icon className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <div className="font-bold text-slate-100">{notif.title}</div>
              <div className="text-slate-300 mt-0.5 leading-relaxed">{notif.message}</div>
            </div>
            <button
              onClick={() => dismissNotification(notif.id)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

