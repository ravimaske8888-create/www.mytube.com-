import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VideoItem } from '../types';
import { filterVideos, formatViews } from '../utils/videoRules';
import { VideoOptionsMenu } from './VideoOptionsMenu';

interface HomeScreenProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
  onNavigateChannel?: (channelHandle: string) => void;
  onEditVideo?: (updated: VideoItem) => void;
  onDeleteVideo?: (videoId: string) => void;
  language: 'en' | 'hi';
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  videos,
  onSelectVideo,
  onNavigateChannel,
  onEditVideo,
  onDeleteVideo,
  language,
}) => {
  const displayedVideos = filterVideos(videos, 'video', '');

  return (
    <div className="relative overflow-hidden min-h-screen pb-24 pt-2 px-3 w-full bg-[#fafafa] dark:bg-[#0f0f10]">
      {/* Background Graphic Design Layer — Inspired directly by the mytube Infinity Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        {/* Logo Palette Ambient Glows: Pink top -> Violet mid -> Cyan bottom */}
        <div className="absolute -top-16 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-[#ff63a4]/28 via-[#a855f7]/16 to-transparent blur-3xl dark:from-[#ff63a4]/18 dark:via-[#a855f7]/10" />
        <div className="absolute top-[36%] -left-20 w-96 h-96 rounded-full bg-gradient-to-tr from-[#22d3ee]/24 via-[#8b5cf6]/16 to-transparent blur-3xl dark:from-[#22d3ee]/14 dark:via-[#8b5cf6]/10" />
        <div className="absolute bottom-8 right-6 w-80 h-80 rounded-full bg-gradient-to-tl from-[#22d3ee]/24 via-[#ec4899]/14 to-transparent blur-3xl dark:from-[#22d3ee]/14 dark:via-[#ec4899]/10" />

        {/* Glossy 3D Infinity Ribbon, Squircle Frame & Sparkle SVG Motif */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1000 1300"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          <defs>
            {/* Exact mytube logo gradient: Pink top -> Violet mid -> Cyan bottom */}
            <linearGradient id="mytubeLogoRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff65a3" />
              <stop offset="48%" stopColor="#9f4df5" />
              <stop offset="100%" stopColor="#1bc9ec" />
            </linearGradient>

            <linearGradient id="mytubeLogoRibbonSoft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff65a3" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="mytubeSquircleStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#18181b" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#9f4df5" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1bc9ec" stopOpacity="0.18" />
            </linearGradient>

            <filter id="mytubeLogoShadow" x="-15%" y="-20%" width="130%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#7c3aed" floodOpacity="0.16" />
            </filter>

            {/* Reusable Glossy mytube Infinity Loop (400x200) */}
            <g id="mytubeInfinityMark">
              {/* Under-strand (full back loop + bottom-left to top-right cross) */}
              <path
                d="M 110 42 C 55 42, 34 70, 34 100 C 34 130, 55 158, 110 158 C 154 158, 176 128, 200 100 C 224 72, 246 42, 290 42 C 345 42, 366 70, 366 100 C 366 130, 345 158, 290 158"
                stroke="url(#mytubeLogoRibbonGrad)"
                strokeWidth="30"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Soft depth shadow at the center crossover */}
              <path
                d="M 168 68 C 184 82, 216 118, 232 132"
                stroke="#3b0764"
                strokeOpacity="0.18"
                strokeWidth="34"
                strokeLinecap="round"
              />
              {/* Over-strand (top-left over center to bottom-right) */}
              <path
                d="M 110 42 C 154 42, 176 72, 200 100 C 224 128, 246 158, 290 158"
                stroke="url(#mytubeLogoRibbonGrad)"
                strokeWidth="30"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Glossy white specular highlight arcs matching /mytube-icon.png */}
              <path
                d="M 74 47 C 55 54, 44 70, 42 88"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 326 47 C 345 54, 356 70, 358 88"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 43 114 C 48 134, 64 149, 86 153"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 357 114 C 352 134, 336 149, 314 153"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 92 34 C 106 31, 122 32, 134 36"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 266 36 C 278 32, 294 31, 308 34"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>

            {/* 4-point logo sparkle star */}
            <path
              id="mytubeSparkle"
              d="M 0 -14 Q 2 -2 14 0 Q 2 2 0 14 Q -2 2 -14 0 Q -2 -2 0 -14 Z"
              fill="url(#mytubeLogoRibbonSoft)"
            />
          </defs>

          {/* Top Hero Glossy Infinity Mark (visible cleanly next to Home title on mobile & desktop) */}
          <g transform="translate(530, -8) rotate(-8 150 75) scale(0.78)" opacity="0.46" filter="url(#mytubeLogoShadow)">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Desktop Right Gutter: Signature mytube Squircle + Infinity Emblem (unclipped) */}
          <g transform="translate(765, 110) rotate(8 100 100) scale(0.56)" opacity="0.52" filter="url(#mytubeLogoShadow)">
            <rect
              x="16"
              y="16"
              width="368"
              height="290"
              rx="88"
              fill="#ffffff"
              fillOpacity="0.65"
              stroke="url(#mytubeSquircleStroke)"
              strokeWidth="16"
            />
            <g transform="translate(12, 62) scale(0.94)">
              <use href="#mytubeInfinityMark" />
            </g>
            <use href="#mytubeSparkle" transform="translate(330, 260) scale(1.1)" opacity="0.75" />
          </g>

          {/* Desktop Left Gutter: Sweeping Glossy Infinity Mark */}
          <g transform="translate(18, 220) rotate(-14 140 70) scale(0.66)" opacity="0.45" filter="url(#mytubeLogoShadow)">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Mobile & Desktop Mid-Feed Center/Side Infinity Ribbon peeking between cards */}
          <g transform="translate(215, 375) rotate(7 200 100) scale(0.88)" opacity="0.28">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Desktop Right Gutter Mid: Floating Squircle + Infinity */}
          <g transform="translate(770, 480) rotate(-10 110 110) scale(0.58)" opacity="0.44" filter="url(#mytubeLogoShadow)">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Mobile & Desktop Lower-Mid Left Infinity Accent */}
          <g transform="translate(15, 610) rotate(11 160 80) scale(0.7)" opacity="0.42" filter="url(#mytubeLogoShadow)">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Mobile & Desktop Lower-Feed Center/Right Infinity */}
          <g transform="translate(460, 745) rotate(-9 200 100) scale(0.92)" opacity="0.3">
            <use href="#mytubeInfinityMark" />
          </g>

          {/* Bottom Gutter Echo Squircle Badge */}
          <g transform="translate(755, 860) rotate(12 100 100) scale(0.52)" opacity="0.38">
            <rect
              x="0"
              y="0"
              width="240"
              height="240"
              rx="72"
              stroke="url(#mytubeSquircleStroke)"
              strokeWidth="14"
            />
            <use href="#mytubeSparkle" transform="translate(195, 45) scale(1.1)" />
          </g>

          {/* Floating Logo Sparkles (✦) */}
          <use href="#mytubeSparkle" transform="translate(495, 42) scale(0.75)" opacity="0.55" />
          <use href="#mytubeSparkle" transform="translate(730, 88) scale(0.65)" opacity="0.5" />
          <use href="#mytubeSparkle" transform="translate(160, 180) scale(0.85)" opacity="0.48" />
          <use href="#mytubeSparkle" transform="translate(835, 360) scale(0.9)" opacity="0.48" />
          <use href="#mytubeSparkle" transform="translate(185, 515) scale(0.75)" opacity="0.45" />
          <use href="#mytubeSparkle" transform="translate(275, 760) scale(0.7)" opacity="0.45" />
          <use href="#mytubeSparkle" transform="translate(830, 720) scale(0.85)" opacity="0.45" />
        </svg>
      </div>

      {/* Foreground Feed Content */}
      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white px-1 mb-3">
          Home
        </h1>

        {/* Video Feed */}
        <div className="space-y-6 mt-1">
          {displayedVideos.map((video) => {
            const avatarInitial = video.channelName ? video.channelName.charAt(0).toUpperCase() : 'M';

            return (
              <div
                key={video.id}
                onClick={() => onSelectVideo(video)}
                className="cursor-pointer group rounded-xl overflow-hidden bg-white/88 dark:bg-neutral-900/90 backdrop-blur-md border border-gray-200/75 dark:border-neutral-800/85 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Thumbnail Container matching exact pastel card with "mytube" */}
                <div className="relative w-full aspect-video bg-gradient-to-tr from-[#ffe4e6] via-[#f5f3ff] to-[#e0f2fe] flex items-center justify-center overflow-hidden">
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                  ) : (
                    /* Stylized screenshot mockup banner with soft gradient & brand mark */
                    <div className="flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-105 transition-transform duration-300">
                      <span
                        className="text-3xl sm:text-4xl font-bold tracking-tight opacity-90 drop-shadow-xs select-none"
                        style={{
                          background:
                            'linear-gradient(90deg, #ba1766 0%, #9c2486 20%, #663090 40%, #4949a0 60%, #367db6 80%, #20b1bf 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                          letterSpacing: '-0.03em',
                        }}
                      >
                        mytube
                      </span>
                      <span className="text-xs text-gray-400 mt-1 font-medium tracking-wide">
                        HD VIDEO PLAYBACK
                      </span>
                    </div>
                  )}

                  {/* Duration Badge */}
                  {video.duration && (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 text-[11px] font-semibold bg-black/80 text-white rounded backdrop-blur-xs">
                      {video.duration}
                    </span>
                  )}

                  {/* Play Hover Overlay */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-pink-500/90 text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Video Meta Row */}
                <div className="flex items-start gap-3 p-3 sm:p-4">
                  {/* Channel Avatar */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateChannel && onNavigateChannel(video.channelHandle);
                    }}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer hover:opacity-90 ${
                      video.channelColor
                        ? `bg-gradient-to-br ${video.channelColor}`
                        : 'bg-purple-600'
                    }`}
                  >
                    {avatarInitial}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100 line-clamp-2 leading-snug group-hover:text-pink-600 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-500 dark:text-gray-400 mt-1 truncate">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateChannel && onNavigateChannel(video.channelHandle);
                        }}
                        className="hover:underline hover:text-gray-900 dark:hover:text-white"
                      >
                        {video.channelName}
                      </span>{' '}
                      • {formatViews(video.views)} • {video.timestamp}
                    </p>
                  </div>

                  {/* 3-Dot Options Button (Edit, Delete, Quality) */}
                  <div onClick={(e) => e.stopPropagation()} className="flex-shrink-0 -mr-1">
                    <VideoOptionsMenu
                      video={video}
                      onEditVideo={onEditVideo}
                      onDeleteVideo={onDeleteVideo}
                      language={language}
                      menuAlign="right"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {displayedVideos.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p>No videos found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
