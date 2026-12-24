import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { CHEF_TIPS_DATA } from '../data/chefTipsData';
import { Language } from '../types';
import { UI_TEXT } from '../utils/translations';

interface ChefTipsModalProps {
  language: Language;
  onClose: () => void;
}

export const ChefTipsModal: React.FC<ChefTipsModalProps> = ({ language, onClose }) => {
  const isTn = language === 'tn';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto">
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-amber-200 overflow-hidden relative my-auto animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative ceramic border */}
        <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-amber-500 to-sky-600" />

        {/* Header */}
        <div className="p-5 border-b border-amber-100 flex items-center justify-between bg-amber-50/70">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white flex items-center justify-center text-2xl shadow-xs">
              👵🇹🇳
            </div>
            <div>
              <h3 className={`text-lg font-bold text-stone-950 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                {UI_TEXT.modalOmiSissiTitle[language]}
              </h3>
              <p className={`text-xs text-stone-600 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                {UI_TEXT.modalOmiSissiSubtitle[language]}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-800 hover:bg-stone-200/50 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of tips */}
        <div className="p-5 overflow-y-auto space-y-4 divide-y divide-amber-100/60">
          {CHEF_TIPS_DATA.map((tip) => (
            <div key={tip.id} className="pt-4 first:pt-0">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0 mt-0.5">{tip.emoji}</span>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className={`text-sm font-bold text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                      {tip.title[language]}
                    </h4>
                    <span className={`text-[11px] text-rose-800 bg-rose-50 px-2 py-0.5 rounded-md font-semibold border border-rose-200 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                      {tip.wasteItem[language]}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm text-stone-600 leading-relaxed ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                    {tip.solution[language]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-amber-100 bg-amber-50/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-600">
          <span className={`font-medium text-amber-900 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
            {UI_TEXT.quoteAntiWaste[language]}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl font-bold bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer flex-shrink-0 shadow-xs"
          >
            {isTn ? 'فهمتك يعطيك الصحة !' : 'Compris, merci !'}
          </button>
        </div>
      </div>
    </div>
  );
};
