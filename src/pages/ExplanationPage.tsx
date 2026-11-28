import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useReports } from '../contexts/ReportContext';
import { Play, Sparkles, CheckCircle2, Eye, MapPin, ArrowRight, Video } from 'lucide-react';
import { motion } from 'framer-motion';

export const ExplanationPage: React.FC = () => {
  const { t } = useLanguage();
  const { openReportModal, setActiveTab } = useReports();
  const [isPlaying, setIsPlaying] = useState(false);

  // Configurable video URL (e.g. YouTube civic tech demo, or direct MP4/Vimeo)
  const videoUrl = '/videos/whatsapp-video-compressed.mp4';

  return (
    <div className="min-h-[calc(100vh-68px)] max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Heading */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spatial-blue/15 text-spatial-blue text-xs font-semibold border border-spatial-blue/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Platform Overview</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-spatial-text tracking-tight leading-tight">
          {t.explanation.title}
        </h1>

        <p className="text-sm sm:text-base text-spatial-muted leading-relaxed">
          {t.explanation.subtitle}
        </p>
      </div>

      {/* Instagram Reel Embed */}
      <div className="max-w-4xl mx-auto aspect-video">
        <blockquote
          className="instagram-media"
          data-instgrm-permalink="https://www.instagram.com/reel/DgSmoRbSCgj/"
          data-instgrm-version="14"
          style={{ background: '#FFF', border: 0, margin: 0, padding: 0, width: '100%' }}
        ></blockquote>
        <script async src="//www.instagram.com/embed.js"></script>
      </div>

      {/* 3-Step Explanation */}
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-spatial-text">
          {t.explanation.stepsTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="rounded-spatial-lg glass-panel p-6 border border-white/10 space-y-3 relative overflow-hidden group hover:border-spatial-blue/40 transition-colors">
            <span className="font-mono text-3xl font-extrabold text-spatial-blue/40 group-hover:text-spatial-blue transition-colors">
              {t.explanation.step1Num}
            </span>
            <h3 className="font-bold text-base sm:text-lg text-spatial-text">
              {t.explanation.step1Title}
            </h3>
            <p className="text-xs sm:text-sm text-spatial-muted leading-relaxed">
              {t.explanation.step1Desc}
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-spatial-lg glass-panel p-6 border border-white/10 space-y-3 relative overflow-hidden group hover:border-spatial-orange/40 transition-colors">
            <span className="font-mono text-3xl font-extrabold text-spatial-orange/40 group-hover:text-spatial-orange transition-colors">
              {t.explanation.step2Num}
            </span>
            <h3 className="font-bold text-base sm:text-lg text-spatial-text">
              {t.explanation.step2Title}
            </h3>
            <p className="text-xs sm:text-sm text-spatial-muted leading-relaxed">
              {t.explanation.step2Desc}
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-spatial-lg glass-panel p-6 border border-white/10 space-y-3 relative overflow-hidden group hover:border-spatial-green/40 transition-colors">
            <span className="font-mono text-3xl font-extrabold text-spatial-green/40 group-hover:text-spatial-green transition-colors">
              {t.explanation.step3Num}
            </span>
            <h3 className="font-bold text-base sm:text-lg text-spatial-text">
              {t.explanation.step3Title}
            </h3>
            <p className="text-xs sm:text-sm text-spatial-muted leading-relaxed">
              {t.explanation.step3Desc}
            </p>
          </div>
        </div>
      </div>

      {/* Quote Banner & CTA */}
      <div className="rounded-spatial-xl glass-panel p-6 sm:p-8 border border-white/10 text-center space-y-4 bg-gradient-to-b from-spatial-card/90 to-spatial-card/40">
        <blockquote className="text-base sm:text-lg font-medium italic text-spatial-text">
          {t.explanation.quoteText}
        </blockquote>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={openReportModal}
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm bg-spatial-blue hover:bg-blue-600 text-white shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <span>{t.nav.reportIssue}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium text-sm bg-white/5 hover:bg-white/10 text-spatial-text border border-white/10 transition-colors"
          >
            <span>{t.dashboard.backToMap}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
