'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Send, Bookmark, Share2 } from 'lucide-react';
import { Reflection } from '@/data/reflections';
import { soundManager } from '@/lib/sound';

interface ReflectionCardProps {
  reflection: Reflection;
  isActive: boolean;
  isSaved: boolean;
  isLiked: boolean;
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
  onShare: (reflection: Reflection) => void;
  onClick?: () => void;
}

export function ReflectionCard({
  reflection,
  isActive,
  isSaved,
  isLiked,
  onToggleSave,
  onToggleLike,
  onShare,
  onClick,
}: ReflectionCardProps) {
  const [commentHover, setCommentHover] = useState(false);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playLike();
    onToggleLike(reflection.id);
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSave();
    onToggleSave(reflection.id);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playChime(700);
    onShare(reflection);
  };

  return (
    <div
      onClick={onClick}
      className={`relative w-[300px] sm:w-[340px] md:w-[370px] h-[460px] sm:h-[500px] rounded-[32px] sm:rounded-[36px] overflow-hidden select-none transition-shadow duration-300 ${
        isActive ? 'cursor-default' : 'cursor-pointer'
      }`}
      style={{
        background: `linear-gradient(175deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 45%, ${reflection.bgTheme} 100%)`,
        boxShadow: isActive
          ? '0 25px 60px -15px rgba(180, 140, 170, 0.35), 0 0 0 1.5px rgba(255, 255, 255, 0.9) inset'
          : '0 15px 35px -10px rgba(160, 130, 150, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.7) inset',
      }}
    >
      {/* Specular sheen layer */}
      <div className="absolute inset-0 pointer-events-none rounded-[32px] sm:rounded-[36px] border border-white/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]" />

      {/* Decorative blurred backdrop image inside card */}
      <div className="absolute inset-x-0 bottom-0 top-1/3 pointer-events-none overflow-hidden opacity-35 sm:opacity-40">
        <Image
          src={reflection.bgImageUrl}
          alt={reflection.title}
          fill
          className="object-cover blur-[2px] scale-110"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, transparent 0%, rgba(255,255,255,0.9) 80%, rgba(255,255,255,1) 100%)`,
          }}
        />
      </div>

      {/* Card Content Layout */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-7">
        {/* Top Bar: Avatar, Author, Date, Share */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image
                src={reflection.avatarUrl}
                alt={reflection.authorType}
                width={44}
                height={44}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white"
                style={{ backgroundColor: reflection.accentColor }}
              />
            </div>
            <div>
              <h3 className="text-sm sm:text-[15px] font-semibold text-slate-800 tracking-tight leading-tight">
                {reflection.authorType}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-400 font-normal">
                {reflection.date}
              </p>
            </div>
          </div>

          <button
            onClick={handleShareClick}
            aria-label="Share thought"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 shadow-xs flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all hover:scale-105 active:scale-95"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Text: Quote Title + Quote Body */}
        <div className="my-auto pt-2 pb-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight leading-snug mb-2.5 font-sans">
            {reflection.title}
          </h2>
          <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
            {reflection.quote}
          </p>
        </div>

        {/* Bottom Bar: Interactive Reactions */}
        <div className="pt-4 border-t border-slate-200/40 flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-5 text-slate-500">
            {/* Heart / Likes */}
            <motion.button
              onClick={handleLikeClick}
              whileTap={{ scale: 0.8 }}
              className="flex items-center gap-1.5 text-xs font-medium group transition-colors"
            >
              <motion.div
                animate={isLiked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isLiked
                      ? 'text-rose-500 fill-rose-500'
                      : 'text-slate-400 group-hover:text-rose-400'
                  }`}
                />
              </motion.div>
              <span
                className={`text-xs ${
                  isLiked ? 'text-rose-600 font-semibold' : 'text-slate-500'
                }`}
              >
                {reflection.likes + (isLiked ? 1 : 0)}
              </span>
            </motion.button>

            {/* Comment Count */}
            <div
              onMouseEnter={() => setCommentHover(true)}
              onMouseLeave={() => setCommentHover(false)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-slate-400" />
              <span>{reflection.comments}</span>
            </div>

            {/* Share / Forward Count */}
            <button
              onClick={handleShareClick}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-slate-400" />
              <span>{reflection.shares}</span>
            </button>
          </div>

          {/* Individual card bookmark button (shown on non-center cards or as auxiliary) */}
          <motion.button
            onClick={handleSaveClick}
            whileTap={{ scale: 0.85 }}
            className={`p-1.5 sm:p-2 rounded-xl transition-all border ${
              isSaved
                ? 'bg-purple-100/90 text-purple-700 border-purple-200/80 shadow-xs'
                : 'bg-white/60 hover:bg-white text-slate-400 hover:text-purple-600 border-white/80'
            }`}
            aria-label="Bookmark reflection"
          >
            <Bookmark
              className={`w-4 h-4 ${
                isSaved ? 'fill-purple-600 text-purple-600' : 'text-slate-400'
              }`}
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
