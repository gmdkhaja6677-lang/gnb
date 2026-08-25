import React, { useState } from 'react';
import { MessageSquare, X, Check, Copy, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { SmsNotification } from '../types';

interface SmsNotificationToastProps {
  sms: SmsNotification | null;
  onDismiss: () => void;
}

export const SmsNotificationToast: React.FC<SmsNotificationToastProps> = ({ sms, onDismiss }) => {
  const [copied, setCopied] = useState(false);

  if (!sms) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(sms.message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed top-5 right-5 z-[9999] max-w-md w-[calc(100vw-2.5rem)] animate-in slide-in-from-top-6 duration-300">
      <div className="bg-slate-900/95 backdrop-blur-xl border border-cyan-500/40 rounded-2xl shadow-2xl p-4 text-white overflow-hidden relative">
        {/* Glow accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-emerald-400 to-blue-500" />

        {/* Header bar resembling iOS / Android native SMS alert */}
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
            <div className="flex items-center space-x-1.5 font-bold">
              <span className="text-cyan-400 font-mono">{sms.senderHeader}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-normal">{sms.sentAt}</span>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center space-x-1">
              <ShieldCheck className="w-3 h-3" />
              <span>SMS DELIVERED</span>
            </span>
            <button
              onClick={onDismiss}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              title="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SMS Body Content */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
            <span>To: <strong className="text-white font-mono">{sms.recipientPhone}</strong> ({sms.recipientName})</span>
            <span className="bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 px-2 py-0.5 rounded font-mono text-[10px]">
              PNR: {sms.pnr}
            </span>
          </div>

          <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 leading-relaxed select-text">
            {sms.message}
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-400 flex items-center space-x-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Simulated Carrier SMS</span>
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium flex items-center space-x-1 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-400" />
                  <span>Copy SMS</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
