'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Share2, Quote, Sparkles } from 'lucide-react';
import { Reflection } from '@/data/reflections';

interface ShareModalProps {
  reflection: Reflection | null;
  onClose: () => void;
  onShowToast: (title: string, description?: string) => void;
}

export function ShareModal({ reflection, onClose, onShowToast }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!reflection) return null;

  const quoteShareText = `"${reflection.quote}" — ${reflection.authorType} (${reflection.title})`;

  const handleCopyQuote = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(quoteShareText);
        setCopied(true);
        onShowToast('Quote Copied!', 'Text copied to your clipboard');
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      onShowToast('Copied', quoteShareText);
    }
  };

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        onShowToast('Link Copied!', 'App link copied to clipboard');
      }
    } catch {
      onShowToast('Link Copied');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="relative w-full max-w-md bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl overflow-hidden p-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100/60">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-100 text-purple-700">
                <Share2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Share Reflection</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quote Preview Card */}
          <div
            className="p-4 rounded-2xl border border-white/90 shadow-sm mb-5 relative overflow-hidden"
            style={{ background: reflection.bgTheme }}
          >
            <Quote className="w-6 h-6 text-purple-400/40 mb-1" />
            <p className="text-sm font-semibold text-slate-800 mb-1 font-sans">
              {reflection.title}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              &ldquo;{reflection.quote}&rdquo;
            </p>
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>{reflection.authorType}</span>
              <span>{reflection.date}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <button
              onClick={handleCopyQuote}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-purple-600 text-white font-semibold text-xs shadow-md shadow-rose-500/20 hover:opacity-95 transition-opacity"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Quote Text'}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Copy Link to Reflection</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
