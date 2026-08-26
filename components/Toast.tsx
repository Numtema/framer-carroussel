'use client';

import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Heart, Bookmark, Sparkles, Share2 } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'like' | 'save' | 'unsave' | 'share' | 'success';
  title: string;
  description?: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'like':
        return <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />;
      case 'save':
      case 'unsave':
        return <Bookmark className="w-4 h-4 text-purple-600 fill-purple-600" />;
      case 'share':
        return <Share2 className="w-4 h-4 text-sky-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-white/90 backdrop-blur-md rounded-2xl border border-white/80 shadow-xl shadow-purple-900/10 text-slate-800 pointer-events-none"
      >
        <div className="p-2 rounded-xl bg-purple-50 flex items-center justify-center">
          {getIcon()}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{toast.title}</p>
          {toast.description && (
            <p className="text-xs text-slate-500">{toast.description}</p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
