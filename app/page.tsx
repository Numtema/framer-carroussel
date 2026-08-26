'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bookmark, Sparkles } from 'lucide-react';
import { REFLECTIONS_DATA, Reflection } from '@/data/reflections';
import { ReflectionCarousel } from '@/components/ReflectionCarousel';
import { ExploreModal } from '@/components/ExploreModal';
import { AddReflectionModal } from '@/components/AddReflectionModal';
import { ShareModal } from '@/components/ShareModal';
import { Toast, ToastMessage } from '@/components/Toast';

export default function Home() {
  const [reflections, setReflections] = useState<Reflection[]>(REFLECTIONS_DATA);
  const [activeIndex, setActiveIndex] = useState(2); // Morning Reflection default
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set(['morning-3']));
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [shareReflection, setShareReflection] = useState<Reflection | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, description?: string, type: ToastMessage['type'] = 'success') => {
    const newToast: ToastMessage = {
      id: String(Date.now()),
      type,
      title,
      description,
    };
    setToast(newToast);
    setTimeout(() => {
      setToast((current) => (current?.id === newToast.id ? null : current));
    }, 2800);
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Removed from Saved', 'Reflection unbookmarked', 'unsave');
      } else {
        next.add(id);
        showToast('Saved to Collection', 'Reflection saved for later', 'save');
      }
      return next;
    });
  };

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        showToast('Liked Reflection', 'Added to your favorites', 'like');
      }
      return next;
    });
  };

  const handleAddReflection = (newRef: Reflection) => {
    setReflections((prev) => [newRef, ...prev]);
    setActiveIndex(0);
    showToast('Reflection Added', 'Your thought is now live on the carousel', 'success');
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#f8f2f6] via-[#f3eaf1] to-[#eaddf0] flex flex-col justify-between py-6 sm:py-10 px-4 sm:px-6 md:px-8">
      {/* Dreamy Ambient Background Floral & Bokeh Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top-left blurred flower aura */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-rose-200/40 via-purple-200/30 to-transparent blur-3xl" />

        {/* Top-right subtle sky-pink glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-pink-200/30 via-indigo-100/20 to-transparent blur-3xl" />

        {/* Center ambient glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full bg-gradient-to-r from-rose-100/40 via-purple-100/40 to-sky-100/30 blur-3xl opacity-70" />

        {/* Subtle floral silhouette on the top left like the reference image */}
        <div className="absolute top-6 -left-8 w-48 h-64 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-300/20 via-purple-200/10 to-transparent blur-2xl transform -rotate-12 pointer-events-none" />

        {/* Soft clouds silhouette on the top right */}
        <div className="absolute top-10 -right-12 w-64 h-80 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-200/20 via-pink-200/15 to-transparent blur-2xl pointer-events-none" />
      </div>

      {/* Header Section: Title, Subtitle, CTA Pill */}
      <div className="relative z-10 text-center max-w-2xl mx-auto pt-2 sm:pt-4 mb-2 sm:mb-6">
        <motion.h1
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-[46px] font-medium tracking-tight text-slate-800 leading-tight"
        >
          Thoughts that{' '}
          <span className="font-serif-luxury italic font-normal text-[#9e5d7d] px-0.5">
            move
          </span>{' '}
          you forward.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 text-sm sm:text-[15px] text-slate-500 font-normal leading-relaxed max-w-lg mx-auto"
        >
          Curated reflections and insights to bring clarity, peace, and perspective.
        </motion.p>

        {/* Explore reflections pill button (matching image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 flex items-center justify-center gap-3"
        >
          <button
            onClick={() => setIsExploreOpen(true)}
            className="group flex items-center gap-2 px-5 py-2 rounded-full bg-[#fae8ed]/85 hover:bg-[#f6dbe3] backdrop-blur-md border border-pink-200/60 shadow-xs text-xs sm:text-sm font-medium text-slate-700 transition-all hover:scale-104 active:scale-96"
          >
            <span>Explore reflections</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {savedIds.size > 0 && (
            <button
              onClick={() => setIsExploreOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 text-xs font-medium text-purple-700 transition-all"
            >
              <Bookmark className="w-3.5 h-3.5 fill-purple-600" />
              <span>{savedIds.size} saved</span>
            </button>
          )}
        </motion.div>
      </div>

      {/* Main 3D Carousel */}
      <div className="relative z-20 w-full flex-1 flex flex-col items-center justify-center my-auto">
        <ReflectionCarousel
          reflections={reflections}
          currentIndex={activeIndex}
          onIndexChange={setActiveIndex}
          savedIds={savedIds}
          likedIds={likedIds}
          onToggleSave={handleToggleSave}
          onToggleLike={handleToggleLike}
          onShare={(reflection) => setShareReflection(reflection)}
          onOpenExplore={() => setIsExploreOpen(true)}
          onOpenAdd={() => setIsAddOpen(true)}
        />
      </div>

      {/* Modals & Feedback */}
      <ExploreModal
        isOpen={isExploreOpen}
        onClose={() => setIsExploreOpen(false)}
        reflections={reflections}
        onSelectReflection={(idx) => {
          setActiveIndex(idx);
        }}
        savedIds={savedIds}
        likedIds={likedIds}
      />

      <AddReflectionModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddReflection={handleAddReflection}
      />

      <ShareModal
        reflection={shareReflection}
        onClose={() => setShareReflection(null)}
        onShowToast={showToast}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </main>
  );
}
