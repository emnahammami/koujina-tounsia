import React from 'react';
import { X, Trash2, Sparkles, ChefHat } from 'lucide-react';
import { Ingredient, Language } from '../types';
import { UI_TEXT } from '../utils/translations';

interface SelectedPantryBarProps {
  selectedIngredients: Ingredient[];
  language: Language;
  onRemoveIngredient: (id: string) => void;
  onClearAll: () => void;
}

export const SelectedPantryBar: React.FC<SelectedPantryBarProps> = ({
  selectedIngredients,
  language,
  onRemoveIngredient,
  onClearAll,
}) => {
  const isTn = language === 'tn';

  if (selectedIngredients.length === 0) {
    return (
      <div className="bg-white/80 border border-dashed border-stone-300/90 rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 text-stone-600 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="text-xl flex-shrink-0 animate-pulse">🧊</span>
          <div>
            <span className={`font-semibold text-stone-800 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {UI_TEXT.emptyFridgeBannerTitle[language]}
            </span>
            <span className={`hidden sm:inline text-stone-500 ml-1.5 text-xs ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              — {UI_TEXT.emptyFridgeBannerDesc[language]}
            </span>
          </div>
        </div>
        <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200/60 whitespace-nowrap">
          {isTn ? 'اختر 3 مكونات' : '3-4 ingrédients conseillés'}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs border border-rose-200/80 transition-all">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-rose-600 text-white flex items-center justify-center font-black text-xs shadow-2xs">
            {selectedIngredients.length}
          </div>
          <div>
            <span className={`font-bold text-xs sm:text-sm text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {UI_TEXT.selectedCountLabel(selectedIngredients.length, language)}
            </span>
            <span className="hidden sm:inline text-xs text-stone-400 ml-2">
              {UI_TEXT.optimalComboHint[language]}
            </span>
          </div>
        </div>

        <button
          id="clear-selected-bar-btn"
          onClick={onClearAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-stone-400 hover:text-rose-600 transition cursor-pointer p-1"
          title="Effacer tout"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className={`hidden sm:inline ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>{UI_TEXT.clearBtn[language]}</span>
        </button>
      </div>

      {/* Selected chips list with responsive wrap */}
      <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2.5 border-t border-stone-100">
        {selectedIngredients.map((ing) => (
          <div
            key={ing.id}
            className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-xl bg-stone-50 border border-stone-200/80 hover:border-rose-300 text-stone-800 text-xs transition group shadow-2xs"
          >
            <span className="text-sm">{ing.emoji}</span>
            <span className={`font-semibold text-xs text-stone-800 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {ing.name[language]}
            </span>
            <button
              onClick={() => onRemoveIngredient(ing.id)}
              className="p-0.5 rounded-md text-stone-400 hover:text-rose-600 hover:bg-stone-200/60 transition cursor-pointer"
              title={`Retirer ${ing.name[language]}`}
              aria-label={`Retirer ${ing.name[language]}`}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
