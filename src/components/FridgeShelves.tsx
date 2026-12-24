import React, { useState } from 'react';
import { Search, Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Ingredient, IngredientCategory, Language } from '../types';
import { PRESET_COMBOS } from '../data/ingredientsData';
import { UI_TEXT } from '../utils/translations';

interface FridgeShelvesProps {
  ingredients: Ingredient[];
  selectedIds: string[];
  language: Language;
  onToggleIngredient: (id: string) => void;
  onApplyPreset: (ingredientIds: string[]) => void;
}

export const FridgeShelves: React.FC<FridgeShelvesProps> = ({
  ingredients,
  selectedIds,
  language,
  onToggleIngredient,
  onApplyPreset,
}) => {
  const [activeCategory, setActiveCategory] = useState<IngredientCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isTn = language === 'tn';
  const selectedSet = new Set(selectedIds);

  const categories: { id: IngredientCategory | 'all'; label: { fr: string; tn: string }; icon: string }[] = [
    { id: 'all', label: { fr: 'Tout', tn: 'الكل' }, icon: '🍽️' },
    { id: 'fridge', label: { fr: 'Frais', tn: 'فريجيدار' }, icon: '🥚' },
    { id: 'vegetables', label: { fr: 'Légumes', tn: 'خضرة السوق' }, icon: '🌶️' },
    { id: 'pantry', label: { fr: 'Placard', tn: 'بلاكار و حبوب' }, icon: '🥖' },
    { id: 'condiments', label: { fr: 'Épices & Harissa', tn: 'فاح و هريسة' }, icon: '🫒' },
  ];

  const filteredIngredients = ingredients.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesFrench = item.name.fr.toLowerCase().includes(query);
    const matchesTunisian = item.name.tn.toLowerCase().includes(query);
    return matchesCategory && (matchesFrench || matchesTunisian);
  });

  return (
    <section className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top bar: Title & Express Presets */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-stone-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className={`text-base sm:text-lg font-bold text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
              {UI_TEXT.shelfTitle[language]}
            </h2>
            <span className="text-xs text-stone-400">•</span>
            <span className="text-xs text-stone-500 font-medium">
              {isTn ? 'كليكي على اللي متوفر عندك' : 'Touchez ce que vous avez chez vous'}
            </span>
          </div>
        </div>

        {/* Express Combination Shortcuts */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider whitespace-nowrap mr-0.5">
            {UI_TEXT.expressPresetsLabel[language]}
          </span>
          {PRESET_COMBOS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-${preset.id}-btn`}
              onClick={() => onApplyPreset(preset.ingredientIds)}
              className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-stone-100/80 hover:bg-rose-50 hover:text-rose-800 hover:border-rose-200 text-stone-700 transition whitespace-nowrap cursor-pointer border border-stone-200/70 shadow-2xs active:scale-95"
              title={preset.description[language]}
            >
              {preset.name[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Category Pills */}
        <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}-btn`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-stone-100/70 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900'
                }`}
              >
                <span className="text-xs">{cat.icon}</span>
                <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>{cat.label[language]}</span>
              </button>
            );
          })}
        </div>

        {/* Minimal Search Bar */}
        <div className="relative w-full sm:w-56 flex-shrink-0">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="ingredient-search-input"
            type="text"
            placeholder={UI_TEXT.searchPlaceholder[language]}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-8.5 pr-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition ${
              isTn ? "font-['Cairo',sans-serif]" : ''
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700 p-0.5 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Grid of Ingredients - Sleek, Tactile Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 pt-1">
        {filteredIngredients.map((item) => {
          const isSelected = selectedSet.has(item.id);
          // Determine storage tag
          const isDoor = item.category === 'condiments' || item.id === 'harissa' || item.id === 'zit_zitouna';
          const isTop = item.category === 'fridge' && (item.id === 'oeufs' || item.id === 'lait' || item.id === 'fromage_rape' || item.id === 'yaourt');
          const isMiddle = item.category === 'fridge' && (item.id.includes('viande') || item.id.includes('escalope') || item.id.includes('poisson') || item.id.includes('merguez'));
          const isCrisper = item.category === 'vegetables';

          const tag = isCrisper ? (isTn ? 'قجر' : 'Bac') : isTop ? (isTn ? 'رف علوي' : 'Haut') : isMiddle ? (isTn ? 'رف وسط' : 'Milieu') : isDoor ? (isTn ? 'باب' : 'Porte') : (isTn ? 'بلاكار' : 'Placard');

          return (
            <button
              key={item.id}
              id={`ingredient-chip-${item.id}`}
              onClick={() => onToggleIngredient(item.id)}
              title={item.shelfLifeTip ? `💡 ${item.shelfLifeTip[language]}` : undefined}
              className={`group relative text-left p-2.5 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-1.5 select-none active:scale-[0.98] ${
                isSelected
                  ? 'bg-rose-50/90 border-rose-500 text-rose-950 shadow-sm ring-1 ring-rose-500/30'
                  : 'bg-stone-50/70 border-stone-200/80 hover:border-stone-300 hover:bg-white text-stone-800'
              }`}
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-2xl flex-shrink-0 transition-transform group-hover:scale-110">
                    {item.emoji}
                  </span>
                  <span
                    className={`text-xs font-bold truncate leading-tight ${
                      isSelected ? 'text-rose-950' : 'text-stone-800'
                    } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
                  >
                    {item.name[language]}
                  </span>
                </div>

                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center transition-all flex-shrink-0 ${
                    isSelected
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'border border-stone-300 bg-white group-hover:border-stone-400'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-stone-400 w-full pt-0.5">
                <span className="px-1.5 py-0.2 rounded-md bg-stone-100 text-stone-600 border border-stone-200/60 font-medium">
                  {tag}
                </span>
                {isSelected && (
                  <span className="text-rose-600 font-bold">
                    {isTn ? 'في الفريجيدار ✓' : 'Au frais ✓'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {filteredIngredients.length === 0 && (
        <div className="text-center py-6 text-stone-500">
          <p className="text-xs sm:text-sm">Aucun ingrédient pour "{searchQuery}".</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-1.5 text-xs font-bold text-rose-600 hover:underline cursor-pointer"
          >
            {isTn ? 'امسح الفلتر' : 'Réinitialiser les filtres'}
          </button>
        </div>
      )}
    </section>
  );
};
