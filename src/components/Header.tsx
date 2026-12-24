import React from 'react';
import { Sparkles, RotateCcw, Volume2, VolumeX, Lightbulb, Dice5, Radio } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../utils/translations';

interface HeaderProps {
  selectedCount: number;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onReset: () => void;
  onOpenTips: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRandomPick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCount,
  language,
  onLanguageChange,
  onReset,
  onOpenTips,
  soundEnabled,
  onToggleSound,
  onRandomPick,
}) => {
  const isTn = language === 'tn';

  return (
    <header className="border-b border-stone-800/90 bg-[#14100D]/95 backdrop-blur-xl sticky top-0 z-30 shadow-[0_2px_15px_rgba(0,0,0,0.5)]">
      {/* Authentic Tunisian Culinary Accent Stripe: Rouge Harissa & Or Huile d'Olive */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[#C8102E] via-amber-500 to-[#C8102E]" />

      <div className="max-w-6xl mx-auto px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-2">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand & Identity: Authentic Tunisian Gastronomy */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#C8102E] to-rose-950 flex items-center justify-center text-white text-base sm:text-lg flex-shrink-0 border border-rose-600/40 shadow-[0_0_10px_rgba(200,16,46,0.3)]">
              <span>🇹🇳</span>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-[#14100D]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className={`text-xs sm:text-sm md:text-base font-black tracking-tight text-white ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {isTn ? 'كوجينة تونسية • فريجو ودبارات' : 'KOUJINA // CUISINE TUNISIENNE'}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  {isTn ? 'مباشر' : 'EN DIRECT'}
                </span>
              </div>
              <p className={`text-[10px] sm:text-xs text-stone-400 line-clamp-1 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                {isTn ? 'منظومة الدبارات الذكية وتدبير الميزانية بدون تبذير' : 'L\'art de la table tunisienne & gestion intelligente sans gaspillage'}
              </p>
            </div>
          </div>

          {/* Authentic Culinary Controls Suite */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#201A16] border border-stone-800 text-[11px] font-semibold">
              <button
                id="lang-switch-fr-btn"
                onClick={() => onLanguageChange('fr')}
                className={`px-2 py-0.5 rounded-md transition cursor-pointer text-[10px] sm:text-[11px] font-bold ${
                  language === 'fr'
                    ? 'bg-[#C8102E] text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="Français"
              >
                FR
              </button>
              <button
                id="lang-switch-tn-btn"
                onClick={() => onLanguageChange('tn')}
                className={`px-2 py-0.5 rounded-md transition cursor-pointer text-[10px] sm:text-[11px] font-['Cairo',sans-serif] font-bold ${
                  language === 'tn'
                    ? 'bg-[#C8102E] text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="دارجة تونسية"
              >
                تونسي
              </button>
            </div>

            {/* Random Inspiration (Dabara bil 9or3a) */}
            <button
              id="header-random-pick-btn"
              onClick={onRandomPick}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-[#201A16] hover:bg-stone-800 text-amber-300 border border-amber-600/30 text-[10px] sm:text-xs font-bold transition cursor-pointer active:scale-95 shadow-xs"
              title={isTn ? 'دبارة بالقرعة' : 'Inspiration aléatoire'}
            >
              <Dice5 className="w-3 h-3 text-amber-400" />
              <span className="hidden sm:inline">{UI_TEXT.randomBtn[language]}</span>
            </button>

            {/* Omi Sissi Tips */}
            <button
              id="header-tips-btn"
              onClick={onOpenTips}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-[#201A16] hover:bg-stone-800 text-stone-300 border border-stone-800 text-[10px] sm:text-xs font-bold transition cursor-pointer active:scale-95"
              title={isTn ? 'حيل أومي سيسي' : 'Astuces anti-gaspillage'}
            >
              <Lightbulb className="w-3 h-3 text-amber-400" />
              <span className="hidden md:inline">{UI_TEXT.tipsBtn[language]}</span>
            </button>

            {/* Sound Toggle */}
            <button
              id="header-sound-toggle-btn"
              onClick={onToggleSound}
              className="p-1 sm:p-1.5 rounded-lg bg-[#201A16] border border-stone-800 text-stone-400 hover:text-amber-300 hover:border-amber-600/40 transition cursor-pointer"
              title={soundEnabled ? 'Désactiver le son' : 'Activer le son'}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-stone-500" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
