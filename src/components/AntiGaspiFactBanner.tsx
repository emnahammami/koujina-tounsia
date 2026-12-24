import React, { useState } from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { CHEF_TIPS_DATA } from '../data/chefTipsData';
import { Language } from '../types';

interface AntiGaspiFactBannerProps {
  language: Language;
  onOpenAllTips: () => void;
}

export const AntiGaspiFactBanner: React.FC<AntiGaspiFactBannerProps> = ({
  language,
  onOpenAllTips,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const isTn = language === 'tn';

  const nextTip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % CHEF_TIPS_DATA.length);
  };

  const tip = CHEF_TIPS_DATA[currentIdx];

  return (
    <div className="flex items-center justify-between gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-amber-500/8 border border-amber-500/20 text-stone-700 text-xs sm:text-sm transition-all hover:bg-amber-500/12">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="text-base flex-shrink-0">{tip.emoji}</span>
        <p className={`truncate text-xs sm:text-sm ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
          <span className="font-bold text-amber-950 mr-1.5">
            {isTn ? 'حيلة أومي سيسي :' : 'Astuce Omi Sissi :'}
          </span>
          <span className="text-stone-800 font-medium">{tip.solution[language]}</span>
        </p>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0 text-xs">
        <button
          onClick={nextTip}
          className="text-stone-400 hover:text-amber-800 transition cursor-pointer font-medium p-1 hover:bg-amber-100/50 rounded-lg"
          title="Astuce suivante"
        >
          ↺
        </button>
        <span className="text-stone-200">|</span>
        <button
          onClick={onOpenAllTips}
          className={`font-semibold text-rose-700 hover:text-rose-900 transition cursor-pointer flex items-center gap-0.5 ${
            isTn ? "font-['Cairo',sans-serif]" : ''
          }`}
        >
          <span>{isTn ? 'كل الحيل' : 'Le guide'}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
