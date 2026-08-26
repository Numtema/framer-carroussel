'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react';
import { Reflection } from '@/data/reflections';
import { ReflectionCard } from './ReflectionCard';
import { soundManager } from '@/lib/sound';

interface ReflectionCarouselProps {
  reflections: Reflection[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  savedIds: Set<string>;
  likedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
  onShare: (reflection: Reflection) => void;
  onOpenExplore: () => void;
  onOpenAdd: () => void;
}

export function ReflectionCarousel({
  reflections,
  currentIndex,
  onIndexChange,
  savedIds,
  likedIds,
  onToggleSave,
  onToggleLike,
  onShare,
  onOpenExplore,
  onOpenAdd,
}: ReflectionCarouselProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1200);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track window resize for responsive 3D spacing
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = reflections.length;

  const goToNext = useCallback(() => {
    soundManager.playCardFlip();
    onIndexChange((currentIndex + 1) % total);
  }, [currentIndex, total, onIndexChange]);

  const goToPrev = useCallback(() => {
    soundManager.playCardFlip();
    onIndexChange((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onIndexChange]);

  const goToIndex = useCallback((index: number) => {
    soundManager.playCardFlip();
    onIndexChange(index);
  }, [onIndexChange]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  // Autoplay / ambient relaxation mode
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      goToNext();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying, goToNext]);

  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    soundManager.isMuted = nextState;
    if (!nextState) {
      soundManager.playChime(600);
    }
  };

  // Helper to calculate circular relative distance
  const getOffset = (index: number) => {
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Responsive step values for 3D layout
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const stepX1 = isMobile ? 130 : isTablet ? 200 : 265;
  const stepX2 = isMobile ? 240 : isTablet ? 360 : 475;

  const currentReflection = reflections[currentIndex];
  const isCurrentSaved = currentReflection ? savedIds.has(currentReflection.id) : false;

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-7xl mx-auto flex flex-col items-center select-none"
    >
      {/* Top Header Actions / Ambient Controls Bar */}
      <div className="w-full flex items-center justify-between px-6 sm:px-12 mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 shadow-xs text-xs font-medium text-slate-600 hover:text-slate-900 transition-all"
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-rose-500" />
                <span className="hidden sm:inline">Chimes on</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border transition-all text-xs font-medium ${
              isPlaying
                ? 'bg-rose-100/90 text-rose-800 border-rose-200 shadow-xs'
                : 'bg-white/70 hover:bg-white text-slate-600 border-white/80'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-rose-600" />
                <span>Relaxing...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-slate-500" />
                <span className="hidden sm:inline">Autoplay</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAdd}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 shadow-xs text-xs font-medium text-slate-700 hover:text-slate-900 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Write Thought</span>
          </button>
        </div>
      </div>

      {/* Main 3D Carousel Stage */}
      <div className="relative w-full h-[520px] sm:h-[550px] flex items-center justify-center perspective-1200 overflow-hidden">
        {/* Floating Side Left Arrow */}
        <motion.button
          onClick={goToPrev}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous card"
          className="absolute left-3 sm:left-6 md:left-8 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/85 hover:bg-white backdrop-blur-xl border border-white shadow-xl shadow-purple-900/10 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </motion.button>

        {/* Floating Side Right Arrow */}
        <motion.button
          onClick={goToNext}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next card"
          className="absolute right-3 sm:right-6 md:right-8 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/85 hover:bg-white backdrop-blur-xl border border-white shadow-xl shadow-purple-900/10 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.2]" />
        </motion.button>

        {/* 3D Cards Container */}
        <div className="relative w-full h-full flex items-center justify-center preserve-3d">
          {reflections.map((reflection, index) => {
            const offset = getOffset(index);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            // Compute exact 3D positioning
            let x = 0;
            let z = 0;
            let rotateY = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 10;

            if (offset === 0) {
              x = 0;
              z = 80;
              rotateY = 0;
              scale = isMobile ? 0.95 : 1.02;
              opacity = 1;
              zIndex = 40;
            } else if (offset === 1) {
              x = stepX1;
              z = -50;
              rotateY = -30;
              scale = isMobile ? 0.78 : 0.88;
              opacity = 0.94;
              zIndex = 30;
            } else if (offset === -1) {
              x = -stepX1;
              z = -50;
              rotateY = 30;
              scale = isMobile ? 0.78 : 0.88;
              opacity = 0.94;
              zIndex = 30;
            } else if (offset === 2) {
              x = stepX2;
              z = -140;
              rotateY = -42;
              scale = isMobile ? 0.65 : 0.76;
              opacity = isMobile ? 0.6 : 0.84;
              zIndex = 20;
            } else if (offset === -2) {
              x = -stepX2;
              z = -140;
              rotateY = 42;
              scale = isMobile ? 0.65 : 0.76;
              opacity = isMobile ? 0.6 : 0.84;
              zIndex = 20;
            } else {
              x = offset > 0 ? stepX2 * 1.3 : -stepX2 * 1.3;
              z = -250;
              rotateY = offset > 0 ? -55 : 55;
              scale = 0.6;
              opacity = 0;
              zIndex = 5;
            }

            return (
              <motion.div
                key={reflection.id}
                initial={false}
                animate={{
                  x,
                  z,
                  rotateY,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                  mass: 0.9,
                }}
                className="absolute flex items-center justify-center preserve-3d"
                style={{
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
              >
                <ReflectionCard
                  reflection={reflection}
                  isActive={isCenter}
                  isSaved={savedIds.has(reflection.id)}
                  isLiked={likedIds.has(reflection.id)}
                  onToggleSave={onToggleSave}
                  onToggleLike={onToggleLike}
                  onShare={onShare}
                  onClick={() => {
                    if (!isCenter) {
                      goToIndex(index);
                    }
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Control Bar below active center card (matching image: <- | [Save] | -> ) */}
      <div className="relative -mt-6 sm:-mt-4 z-40 flex items-center gap-3">
        {/* Left Arrow Button */}
        <motion.button
          onClick={goToPrev}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous card"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white backdrop-blur-xl border border-white shadow-lg shadow-purple-900/10 flex items-center justify-center text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2]" />
        </motion.button>

        {/* Center Pill Button: Save */}
        <motion.button
          onClick={() => {
            if (currentReflection) {
              soundManager.playSave();
              onToggleSave(currentReflection.id);
            }
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full backdrop-blur-xl border font-semibold text-xs sm:text-sm shadow-xl shadow-rose-900/10 transition-all ${
            isCurrentSaved
              ? 'bg-gradient-to-r from-purple-200/90 via-pink-100/90 to-purple-200/90 border-purple-300/80 text-purple-900 shadow-purple-500/15'
              : 'bg-gradient-to-r from-[#fae7ec] via-[#f7e0eb] to-[#f4dbe7] border-white/90 text-slate-800 hover:brightness-102'
          }`}
        >
          <Bookmark
            className={`w-4 h-4 ${
              isCurrentSaved ? 'fill-purple-700 text-purple-700' : 'text-slate-700 fill-slate-700'
            }`}
          />
          <span>{isCurrentSaved ? 'Saved' : 'Save'}</span>
        </motion.button>

        {/* Right Arrow Button */}
        <motion.button
          onClick={goToNext}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next card"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white backdrop-blur-xl border border-white shadow-lg shadow-purple-900/10 flex items-center justify-center text-slate-700 transition-colors"
        >
          <ArrowRight className="w-5 h-5 stroke-[2]" />
        </motion.button>
      </div>

      {/* Glossy Floor Reflection Effect */}
      <div className="relative w-full h-24 sm:h-28 overflow-hidden pointer-events-none -mt-4 opacity-35">
        {/* Soft radial reflection light */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-[#edd9e8]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f4eef3] via-[#f4eef3]/90 to-transparent" />
      </div>

      {/* 8 Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-2 pb-8">
        {reflections.map((r, i) => {
          const isActive = i === currentIndex;
          return (
            <button
              key={r.id}
              onClick={() => goToIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative p-1 focus:outline-none"
            >
              <motion.div
                layout
                animate={{
                  width: isActive ? 20 : 6,
                  height: 6,
                  backgroundColor: isActive ? '#a86591' : 'rgba(160, 130, 150, 0.35)',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="rounded-full cursor-pointer hover:bg-rose-400 transition-colors"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
