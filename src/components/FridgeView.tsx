import React, { useState, useMemo, useEffect } from 'react';
import { Sparkles, Clock, Flame, CheckCircle2, RotateCcw } from 'lucide-react';
import { Recipe, Language } from '../types';
import { INGREDIENTS_DATA } from '../data/ingredientsData';
import { FuturisticFridgeHub } from './FuturisticFridgeHub';
import { RecipeCard } from './RecipeCard';
import { Pagination } from './Pagination';
import { RecipeMatchResult } from '../utils/matcher';
import { UI_TEXT } from '../utils/translations';
import { soundManager } from '../utils/audio';

interface FridgeViewProps {
  language: Language;
  selectedIngredientIds: string[];
  matchedResults: RecipeMatchResult[];
  perfectMatchesCount: number;
  onToggleIngredient: (id: string) => void;
  onApplyPreset: (ids: string[]) => void;
  onRemoveIngredient: (id: string) => void;
  onClearAll: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

type FridgeFilter = 'all' | 'perfect' | 'missing_one' | 'express' | 'stove';

export const FridgeView: React.FC<FridgeViewProps> = ({
  language,
  selectedIngredientIds,
  matchedResults,
  perfectMatchesCount,
  onToggleIngredient,
  onApplyPreset,
  onRemoveIngredient,
  onClearAll,
  onSelectRecipe,
}) => {
  const isTn = language === 'tn';
  const [filter, setFilter] = useState<FridgeFilter>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize] = useState<number>(6);

  // Reset to page 1 when filter or selected ingredients change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, selectedIngredientIds]);

  const filteredResults = useMemo(() => {
    let list = [...matchedResults];

    switch (filter) {
      case 'perfect':
        list = list.filter((r) => r.isPerfectMatch);
        break;
      case 'missing_one':
        list = list.filter((r) => r.missingRequiredIds.length === 1);
        break;
      case 'express':
        list = list.filter((r) => r.recipe.prepTimeMinutes + r.recipe.cookTimeMinutes <= 15);
        break;
      case 'stove':
        list = list.filter((r) => r.recipe.category === 'ojja_poelee');
        break;
      case 'all':
      default:
        break;
    }

    return list;
  }, [matchedResults, filter]);

  const paginatedResults = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredResults.slice(start, start + pageSize);
  }, [filteredResults, currentPage, pageSize]);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Le Frigo Interactif & Compact */}
      <FuturisticFridgeHub
        ingredients={INGREDIENTS_DATA}
        selectedIds={selectedIngredientIds}
        language={language}
        onToggleIngredient={onToggleIngredient}
        onApplyPreset={onApplyPreset}
        onClearAll={onClearAll}
      />

      {/* 2. Dbarat & Recettes Proposées */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md space-y-2.5 text-stone-100">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-800/80">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center text-sm">
              🍲
            </span>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-xs sm:text-sm font-black text-white">
                  {isTn ? 'الدبارات المتطابقة' : 'Recettes Suggérées'}
                </h3>
                <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {filteredResults.length} {isTn ? 'دبارة' : 'recettes'}
                </span>
              </div>
            </div>
          </div>

          {perfectMatchesCount > 0 && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>
                {perfectMatchesCount} {isTn ? '100% جاهزة !' : '100% prêtes !'}
              </span>
            </div>
          )}
        </div>

        {/* Filter Tabs Bar */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              soundManager.playPop(420);
              setFilter('all');
            }}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              filter === 'all'
                ? 'bg-[#C8102E] text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            {UI_TEXT.filterAll[language]} ({matchedResults.length})
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop(460);
              setFilter('perfect');
            }}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1 active:scale-95 ${
              filter === 'perfect'
                ? 'bg-[#15803D] text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-emerald-300'
            }`}
          >
            <span>🎯</span>
            <span>{UI_TEXT.filterPerfect[language]}</span>
            <span>({perfectMatchesCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop(480);
              setFilter('missing_one');
            }}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              filter === 'missing_one'
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-amber-300'
            }`}
          >
            <span>🤏</span>
            <span>{isTn ? 'ناقص مكوّن' : 'Manque 1 seul'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop(500);
              setFilter('express');
            }}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1 active:scale-95 ${
              filter === 'express'
                ? 'bg-[#C8102E] text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            <Clock className="w-3 h-3" />
            <span>{UI_TEXT.filterExpress[language]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop(520);
              setFilter('stove');
            }}
            className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1 active:scale-95 ${
              filter === 'stove'
                ? 'bg-[#C8102E] text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white'
            }`}
          >
            <Flame className="w-3 h-3 text-amber-400" />
            <span>{UI_TEXT.filterStove[language]}</span>
          </button>
        </div>

        {/* Recipes Grid */}
        {filteredResults.length > 0 ? (
          <div id="fridge-recipes-top" className="space-y-3 pt-1 scroll-mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {paginatedResults.map((result) => (
                <RecipeCard
                  key={result.recipe.id}
                  matchResult={result}
                  language={language}
                  onSelectRecipe={() => onSelectRecipe(result.recipe)}
                  mode="fridge"
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {filteredResults.length > pageSize && (
              <div className="pt-2 border-t border-stone-800 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredResults.length}
                  pageSize={pageSize}
                  onPageChange={(page) => {
                    soundManager.playPop(440);
                    setCurrentPage(page);
                    const el = document.getElementById('fridge-recipes-top');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  language={language}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="py-8 px-4 text-center rounded-xl bg-[#14100D] border border-dashed border-stone-800">
            <div className="w-10 h-10 mx-auto rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-center text-xl mb-2">
              🔍
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
              {isTn ? 'لا توجد دبارات مطابقة' : 'Aucune recette trouvée'}
            </h4>
            <p className="text-[11px] text-stone-400 max-w-sm mx-auto mb-3">
              {isTn
                ? 'جرب بدّل الفلتر أو زيد مكوّنات شائعة كيما العظام أو الطماطم.'
                : 'Changez de filtre ou cochez des ingrédients de base comme les œufs ou tomates.'}
            </p>
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(420);
                setFilter('all');
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#C8102E] text-white hover:bg-rose-700 transition cursor-pointer active:scale-95"
            >
              {isTn ? 'عرض كامل الدبارات' : 'Afficher toutes les recettes'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
