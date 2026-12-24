import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Check, RotateCcw, Plus, Search, X, Sparkles, Filter } from 'lucide-react';
import { Ingredient, Language } from '../types';
import { PRESET_COMBOS } from '../data/ingredientsData';
import { soundManager } from '../utils/audio';

interface FuturisticFridgeHubProps {
  ingredients: Ingredient[];
  selectedIds: string[];
  language: Language;
  onToggleIngredient: (id: string) => void;
  onApplyPreset?: (ids: string[]) => void;
  onClearAll?: () => void;
}

type CategoryFilter = 'all' | 'vegetables' | 'fridge' | 'condiments' | 'pantry';

export const FuturisticFridgeHub: React.FC<FuturisticFridgeHubProps> = ({
  ingredients,
  selectedIds,
  language,
  onToggleIngredient,
  onApplyPreset,
  onClearAll,
}) => {
  const isTn = language === 'tn';
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [filterOnlyChecked, setFilterOnlyChecked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  // Click outside to dismiss search suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Top essentials for 1-tap quick add
  const stapleIds = [
    'oeufs',
    'tomates',
    'felfel',
    'bsal',
    'harissa',
    'thon_conserve',
    'merguez',
    'jebna',
    'batata',
    'maadnous',
    'zit_zitouna',
    'khobz_bayet',
  ];

  const stapleItems = useMemo(() => {
    return stapleIds
      .map((id) => ingredients.find((ing) => ing.id === id))
      .filter((ing): ing is Ingredient => Boolean(ing));
  }, [ingredients]);

  // Real-time search suggestions
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return ingredients
      .filter((item) => {
        const frName = item.name.fr.toLowerCase();
        const tnName = item.name.tn.toLowerCase();
        const itemId = item.id.toLowerCase();
        return frName.includes(q) || tnName.includes(q) || itemId.includes(q);
      })
      .slice(0, 6);
  }, [searchQuery, ingredients]);

  // Filtered ingredients according to category and selection state
  const displayedIngredients = useMemo(() => {
    let list = ingredients;

    if (activeCategory !== 'all') {
      list = list.filter((i) => i.category === activeCategory);
    }

    if (filterOnlyChecked) {
      list = list.filter((i) => selectedSet.has(i.id));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((item) => {
        const frName = item.name.fr.toLowerCase();
        const tnName = item.name.tn.toLowerCase();
        return frName.includes(q) || tnName.includes(q);
      });
    }

    return list;
  }, [activeCategory, filterOnlyChecked, ingredients, searchQuery, selectedSet]);

  const handleToggle = (id: string) => {
    soundManager.playPop(520);
    onToggleIngredient(id);
  };

  const handleQuickAdd = (item: Ingredient) => {
    soundManager.playPop(580);
    onToggleIngredient(item.id);
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  return (
    <div className="rounded-2xl bg-[#181310] border border-stone-800 text-stone-100 shadow-lg overflow-hidden transition-all space-y-2.5 p-2.5 sm:p-3.5">
      {/* 1. Header Bar: Compact Title + Counter + Presets & Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-800/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#C8102E] text-white flex items-center justify-center text-sm shadow-xs font-black">
            🧊
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {isTn ? 'فريجيداري الذكي' : 'Mon Frigo'}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-[#C8102E]/20 text-rose-300 border border-rose-800/40">
                {selectedIds.length} {isTn ? 'موجودين' : 'au frais'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick presets and Clear all */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {onApplyPreset && (
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
              <span className="text-[10px] text-stone-400 font-bold hidden md:inline">
                {isTn ? 'أطباق سريعة:' : 'Paniers:'}
              </span>
              {PRESET_COMBOS.slice(0, 3).map((combo) => (
                <button
                  key={combo.id}
                  type="button"
                  onClick={() => {
                    soundManager.playPop(550);
                    onApplyPreset(combo.ingredientIds);
                  }}
                  className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition active:scale-95 cursor-pointer whitespace-nowrap"
                  title={combo.description[language]}
                >
                  {combo.name[language]}
                </button>
              ))}
            </div>
          )}

          {selectedIds.length > 0 && onClearAll && (
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(300);
                onClearAll();
              }}
              className="text-[10px] text-stone-400 hover:text-rose-400 font-bold transition flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-900 hover:bg-rose-950/30 border border-stone-800 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isTn ? 'تفريغ' : 'Vider'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Fast Search & 1-Tap Staples Row */}
      <div className="space-y-1.5">
        <div ref={searchContainerRef} className="relative">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchFocused(true);
              }}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchSuggestions.length > 0) {
                  e.preventDefault();
                  handleQuickAdd(searchSuggestions[0]);
                }
              }}
              placeholder={
                isTn
                  ? 'ابحث بالاسم (عظام، طماطم، هريسة، طن...)'
                  : 'Rechercher un ingrédient (œufs, tomate, thon, harissa...)'
              }
              className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-white placeholder-stone-500 text-xs focus:outline-hidden focus:border-amber-600 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 p-0.5 rounded text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && searchSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-[#1A1411] border border-stone-700 rounded-xl shadow-xl overflow-hidden z-50 divide-y divide-stone-800">
              {searchSuggestions.map((item) => {
                const isSelected = selectedSet.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className="w-full px-3 py-2 flex items-center justify-between hover:bg-stone-800/80 transition text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.emoji}</span>
                      <span className="text-xs font-bold text-white">{item.name[language]}</span>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold flex items-center gap-1 ${
                        isSelected
                          ? 'bg-[#C8102E] text-white'
                          : 'bg-stone-800 text-amber-300'
                      }`}
                    >
                      {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      <span>{isSelected ? (isTn ? 'موجود' : 'Coché') : isTn ? 'إضافة' : 'Ajouter'}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 1-Tap Staples Matrix (Horizontal Scrollable Strip) */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
          <span className="text-[10px] font-bold text-amber-400 flex-shrink-0 mr-0.5">
            ⚡ {isTn ? 'شائع:' : 'Rapide:'}
          </span>
          {stapleItems.map((item) => {
            const isSelected = selectedSet.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleToggle(item.id)}
                className={`px-2 py-1 rounded-md text-[11px] font-bold transition flex items-center gap-1 flex-shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#C8102E] text-white font-black shadow-xs'
                    : 'bg-[#201A16] text-stone-300 border border-stone-800 hover:border-stone-700'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.name[language].split('(')[0].trim()}</span>
                {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Category Filter Tabs */}
      <div className="flex items-center justify-between gap-1 overflow-x-auto scrollbar-none pt-0.5 pb-0.5 text-xs border-t border-stone-800/60">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === 'all'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            {isTn ? 'الكل' : 'Tous'} ({ingredients.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('vegetables')}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === 'vegetables'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            🥬 {isTn ? 'خضار' : 'Légumes'}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('fridge')}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === 'fridge'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            🥚 {isTn ? 'فريجيدار' : 'Frais'}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('condiments')}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === 'condiments'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            🥫 {isTn ? 'هريسة وتوابل' : 'Condiments'}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('pantry')}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === 'pantry'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            🥖 {isTn ? 'مؤونة' : 'Épicerie'}
          </button>
        </div>

        {/* Filter Only Checked */}
        <button
          type="button"
          onClick={() => setFilterOnlyChecked(!filterOnlyChecked)}
          className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 ml-1 ${
            filterOnlyChecked
              ? 'bg-[#C8102E] text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white'
          }`}
        >
          <Check className="w-3 h-3" />
          <span>{isTn ? 'الموجود فقط' : 'Cochés'}</span>
          <span className="text-[9px] px-1 py-0.2 rounded-full bg-black/40 font-mono">
            {selectedIds.length}
          </span>
        </button>
      </div>

      {/* 4. Streamlined Ingredient Chips Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
        {displayedIngredients.map((item) => {
          const isSelected = selectedSet.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToggle(item.id)}
              className={`px-2 py-1.5 rounded-lg border text-left transition relative cursor-pointer flex items-center justify-between gap-1 active:scale-95 ${
                isSelected
                  ? 'bg-[#C8102E] border-rose-600 text-white font-bold shadow-xs'
                  : 'bg-[#14100D] border-stone-800 text-stone-300 hover:border-stone-700 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-base flex-shrink-0">{item.emoji}</span>
                <span className="text-[11px] truncate leading-tight">
                  {item.name[language].split('(')[0].trim()}
                </span>
              </div>
              <span
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-black shrink-0 ${
                  isSelected
                    ? 'bg-white text-[#C8102E]'
                    : 'border border-stone-700 text-transparent'
                }`}
              >
                ✓
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
