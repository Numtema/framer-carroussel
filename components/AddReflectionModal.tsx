'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send } from 'lucide-react';
import { Reflection } from '@/data/reflections';

interface AddReflectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReflection: (newReflection: Reflection) => void;
}

export function AddReflectionModal({
  isOpen,
  onClose,
  onAddReflection,
}: AddReflectionModalProps) {
  const [authorType, setAuthorType] = useState('Personal Reflection');
  const [title, setTitle] = useState('');
  const [quote, setQuote] = useState('');
  const [category, setCategory] = useState('Mindfulness');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !quote.trim()) return;

    const now = new Date();
    const formattedDate = `${now.toLocaleString('default', {
      month: 'long',
    })} ${now.getDate()}, ${now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const newReflection: Reflection = {
      id: `custom-${Date.now()}`,
      category,
      authorType: authorType.trim() || 'Personal Reflection',
      date: formattedDate,
      title: title.trim(),
      quote: quote.trim(),
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      bgImageUrl:
        'https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=600&auto=format&fit=crop&q=80',
      likes: 1,
      comments: 0,
      shares: 0,
      accentColor: '#9b688c',
      gradientTheme: 'from-purple-100/90 via-pink-50/70 to-purple-200/50',
      bgTheme: 'rgba(247, 235, 245, 0.85)',
    };

    onAddReflection(newReflection);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="relative w-full max-w-lg bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-purple-100/60 bg-gradient-to-r from-rose-50/50 via-white to-purple-50/50">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Add New Thought</h2>
                <p className="text-xs text-slate-500">
                  Compose a reflection to inspire and preserve
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Author or Note Type
              </label>
              <input
                type="text"
                value={authorType}
                onChange={(e) => setAuthorType(e.target.value)}
                placeholder="e.g. Morning Reflection, Mindful Note"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-200"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {['Mindfulness', 'Gratitude', 'Peace', 'Focus', 'Growth', 'Courage'].map(
                  (cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        category === cat
                          ? 'bg-rose-100 text-rose-800 border border-rose-300 font-semibold'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Headline / Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Breathe. Pause. Reset."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-200 font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Quote / Insight Content
              </label>
              <textarea
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                rows={4}
                placeholder="Share your contemplation, peaceful realization, or daily gratitude note..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-200 resize-none leading-relaxed"
                required
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white text-xs font-semibold shadow-md shadow-rose-500/20 hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
                Add to Carousel
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
