'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Heart, Sparkles, ArrowRight, Bookmark } from 'lucide-react';
import { Reflection } from '@/data/reflections';

interface ExploreModalProps {
  isOpen: boolean;
  onClose: () => void;
  reflections: Reflection[];
  onSelectReflection: (index: number) => void;
  savedIds: Set<string>;
  likedIds: Set<string>;
}

export function ExploreModal({
  isOpen,
  onClose,
  reflections,
  onSelectReflection,
  savedIds,
  likedIds,
}: ExploreModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'Gratitude', 'Mindfulness', 'Peace', 'Focus', 'Growth', 'Courage'];

  const filtered = reflections.filter((r) => {
    const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory;
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.authorType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="relative w-full max-w-4xl max-h-[88vh] bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-purple-100/60 bg-gradient-to-r from-rose-50/50 via-white to-purple-50/50">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Explore Reflections</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Browse our curated sanctuary of daily insights and mindfulness quotes
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Categories */}
          <div className="p-6 space-y-4 border-b border-purple-100/40 bg-white/80">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search reflections, quotes, thoughts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 focus:outline-none focus:ring-2 focus:ring-rose-200/70 text-sm text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-rose-100 text-rose-800 border border-rose-200 font-semibold shadow-xs'
                        : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80 border border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid of Cards */}
          <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-400">
                <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50 text-rose-400" />
                <p className="text-sm">No reflections found matching your query.</p>
              </div>
            ) : (
              filtered.map((item) => {
                const originalIndex = reflections.findIndex((r) => r.id === item.id);
                const isSaved = savedIds.has(item.id);
                const isLiked = likedIds.has(item.id);

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectReflection(originalIndex);
                      onClose();
                    }}
                    className="group cursor-pointer text-left p-4 rounded-2xl bg-gradient-to-b from-white to-slate-50/60 border border-slate-200/60 hover:border-rose-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Image
                            src={item.avatarUrl}
                            alt={item.authorType}
                            width={28}
                            height={28}
                            className="w-7 h-7 rounded-full object-cover border border-white shadow-xs"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="text-xs font-semibold text-slate-800">{item.authorType}</p>
                            <p className="text-[10px] text-slate-400">{item.date}</p>
                          </div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-medium">
                          {item.category}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-800 mt-2 mb-1 group-hover:text-rose-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              isLiked ? 'text-rose-500 fill-rose-500' : 'text-slate-400'
                            }`}
                          />
                          {item.likes + (isLiked ? 1 : 0)}
                        </span>
                        {isSaved && (
                          <span className="flex items-center gap-0.5 text-purple-600">
                            <Bookmark className="w-3.5 h-3.5 fill-purple-600" />
                            Saved
                          </span>
                        )}
                      </div>
                      <span className="flex items-center gap-1 text-rose-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        View in 3D <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
