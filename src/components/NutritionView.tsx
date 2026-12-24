import React, { useState, useMemo, useEffect } from 'react';
import { Apple, Activity, Clock, Flame, ChevronRight, Coins } from 'lucide-react';
import { Recipe, Language, UserNutritionProfile } from '../types';
import { RECIPES_DATA } from '../data/recipesData';
import { NutritionCalculatorCard } from './NutritionCalculatorCard';
import { Pagination } from './Pagination';
import { UI_TEXT } from '../utils/translations';
import { calculateNutritionNeeds } from '../utils/nutrition';
import { soundManager } from '../utils/audio';
import { getRecipeImage } from '../data/recipeImages';

interface NutritionViewProps {
  language: Language;
  nutritionProfile: UserNutritionProfile;
  onProfileChange: (profile: UserNutritionProfile) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

type NutritionFilter = 'all' | 'goal' | 'proteins' | 'fiber' | 'light';
type NutritionSort = 'proteins' | 'fiber' | 'calories_asc' | 'calories_desc';

export const NutritionView: React.FC<NutritionViewProps> = ({
  language,
  nutritionProfile,
  onProfileChange,
  onSelectRecipe,
}) => {
  const isTn = language === 'tn';
  const [filter, setFilter] = useState<NutritionFilter>('goal');
  const [sort, setSort] = useState<NutritionSort>('proteins');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(2);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, sort, nutritionProfile.goal]);

  const needs = calculateNutritionNeeds(nutritionProfile);

  const goalLabel =
    nutritionProfile.goal === 'gain_muscle'
      ? isTn ? 'بناء العضلات' : 'Prise de masse'
      : nutritionProfile.goal === 'lose_weight'
      ? isTn ? 'إنقاص الوزن' : 'Perte de poids'
      : isTn ? 'توازن صحي' : 'Maintien & Santé';

  const filteredAndSortedRecipes = useMemo(() => {
    let list = [...RECIPES_DATA];

    switch (filter) {
      case 'goal':
        if (nutritionProfile.goal === 'gain_muscle') {
          list = list.filter((r) => (r.nutritionPerServing?.proteins || 0) >= 15);
        } else if (nutritionProfile.goal === 'lose_weight') {
          list = list.filter((r) => (r.nutritionPerServing?.calories || 0) <= 420);
        }
        break;
      case 'proteins':
        list = list.filter((r) => (r.nutritionPerServing?.proteins || 0) >= 15);
        break;
      case 'fiber':
        list = list.filter((r) => (r.nutritionPerServing?.fiber || 0) >= 4.5);
        break;
      case 'light':
        list = list.filter((r) => (r.nutritionPerServing?.calories || 0) <= 350);
        break;
      case 'all':
      default:
        break;
    }

    list.sort((a, b) => {
      const nutA = a.nutritionPerServing || { calories: 0, proteins: 0, lipids: 0, carbs: 0, fiber: 0 };
      const nutB = b.nutritionPerServing || { calories: 0, proteins: 0, lipids: 0, carbs: 0, fiber: 0 };

      if (sort === 'proteins') return nutB.proteins - nutA.proteins;
      if (sort === 'fiber') return nutB.fiber - nutA.fiber;
      if (sort === 'calories_asc') return nutA.calories - nutB.calories;
      if (sort === 'calories_desc') return nutB.calories - nutA.calories;
      return 0;
    });

    return list;
  }, [filter, sort, nutritionProfile.goal]);

  const paginatedRecipes = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedRecipes.slice(start, start + pageSize);
  }, [filteredAndSortedRecipes, currentPage, pageSize]);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Calculator Card */}
      <NutritionCalculatorCard
        profile={nutritionProfile}
        language={language}
        onProfileChange={onProfileChange}
      />

      {/* 2. Recipe Proposals Feed */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md space-y-2.5 text-stone-100">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-800/80">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center text-sm">
              🥗
            </span>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-xs sm:text-sm font-black text-white">
                  {UI_TEXT.nutritionRecipesTitle[language]}
                </h3>
                <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {filteredAndSortedRecipes.length} {isTn ? 'أكلة' : 'recettes'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
            <Activity className="w-3 h-3 text-blue-400" />
            <span>{goalLabel}</span>
          </div>
        </div>

        {/* Filter Tabs Bar + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-0.5 text-xs">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(420);
                setFilter('goal');
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                filter === 'goal'
                  ? 'bg-blue-600 text-white font-black'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              <span>🎯</span> {UI_TEXT.filterNutritionGoal[language]}
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop(440);
                setFilter('all');
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                filter === 'all'
                  ? 'bg-amber-600 text-white font-black'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {isTn ? 'الكل' : 'Toutes'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop(460);
                setFilter('proteins');
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                filter === 'proteins'
                  ? 'bg-blue-600 text-white font-black'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {UI_TEXT.filterNutritionProtein[language]}
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop(480);
                setFilter('fiber');
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                filter === 'fiber'
                  ? 'bg-emerald-600 text-white font-black'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {UI_TEXT.filterNutritionFiber[language]}
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop(500);
                setFilter('light');
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                filter === 'light'
                  ? 'bg-[#C8102E] text-white font-black'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {UI_TEXT.filterNutritionLight[language]}
            </button>
          </div>

          <div className="flex items-center gap-1 shrink-0 ml-auto">
            <span className="text-[10px] text-stone-400 hidden sm:inline">{isTn ? 'ترتيب:' : 'Tri:'}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as NutritionSort)}
              className="px-2 py-1 rounded-md bg-[#14100D] border border-stone-800 text-stone-300 text-xs focus:outline-hidden cursor-pointer"
            >
              <option value="proteins">{isTn ? '🍗 أكثر بروتين' : '🍗 Protéines'}</option>
              <option value="fiber">{isTn ? '🌾 أكثر ألياف' : '🌾 Fibres'}</option>
              <option value="calories_asc">{isTn ? '🍃 أقل سعرات' : '🍃 Léger (kcal)'}</option>
              <option value="calories_desc">{isTn ? '🔥 طاقة عالية' : '🔥 Énergétique'}</option>
            </select>
          </div>
        </div>

        {/* Recipes Grid - Styled like Planning Calendar (4 Cards) */}
        <div id="nutrition-recipes-top" className="space-y-2 sm:space-y-2.5 pt-1 scroll-mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            {paginatedRecipes.map((recipe) => {
              const nut = recipe.nutritionPerServing;
              const cal = nut?.calories || 0;
              const prot = nut?.proteins || 0;
              const fib = nut?.fiber || 0;

              return (
                <div
                  key={recipe.id}
                  className="rounded-xl border border-stone-800 bg-[#181310] hover:border-amber-700/60 p-2 sm:p-2.5 transition-all flex flex-col justify-between gap-2 shadow-xs group"
                >
                  {/* Card Top: Macro Highlight Badge + Calories Tag */}
                  <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-stone-800/80">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-stone-900 text-stone-300 border border-stone-800">
                        {prot >= 18
                          ? isTn ? '🍗 غني بالبروتين' : '🍗 Riche en Protéines'
                          : fib >= 4.5
                          ? isTn ? '🌾 غني بالألياف' : '🌾 Riche en Fibres'
                          : cal <= 350
                          ? isTn ? '🍃 خفيف وصحي' : '🍃 Repas Léger'
                          : isTn ? '🥗 متوازن' : '🥗 Équilibré'}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono font-bold text-amber-300 flex items-center gap-0.5">
                      <Flame className="w-3 h-3 text-amber-400 inline" />
                      <span>{cal} kcal</span>
                    </span>
                  </div>

                  {/* Card Middle: Image Thumbnail + Dish Name + Metadata */}
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => {
                      soundManager.playPop(520);
                      onSelectRecipe(recipe);
                    }}
                  >
                    <img
                      src={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
                      alt={recipe.title[language]}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-black text-white group-hover:text-amber-300 transition truncate">
                        {recipe.title[language]}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-stone-400 mt-0.5">
                        <span className="flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5" />
                          {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m
                        </span>
                        <span>•</span>
                        <span>{'🌶️'.repeat(recipe.spiciness || 1)}</span>
                        {recipe.costPerServingDT && (
                          <>
                            <span>•</span>
                            <span className="font-mono text-stone-300">{recipe.costPerServingDT.toFixed(1)} DT</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Nutritional pills + Action details button */}
                  <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-stone-800/80">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold">
                      <span className="text-blue-300 bg-blue-950/40 px-1.5 py-0.5 rounded border border-blue-900/50">
                        {prot}g P
                      </span>
                      <span className="text-emerald-300 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/50">
                        {fib}g F
                      </span>
                      {nut?.lipids !== undefined && (
                        <span className="text-amber-300/80 bg-stone-900 px-1.5 py-0.5 rounded border border-stone-800 hidden sm:inline">
                          {nut.lipids}g L
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playPop(520);
                        onSelectRecipe(recipe);
                      }}
                      className="p-1 rounded-md text-stone-400 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 transition cursor-pointer flex items-center gap-0.5 text-[10px] px-1.5"
                      title={isTn ? 'تفاصيل الوصفة' : 'Voir les détails'}
                    >
                      <span className="font-bold">{isTn ? 'التفاصيل' : 'Détails'}</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {filteredAndSortedRecipes.length > pageSize && (
            <div className="pt-2 border-t border-stone-800 flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredAndSortedRecipes.length}
                pageSize={pageSize}
                onPageSizeChange={(newSize) => setPageSize(newSize)}
                pageSizeOptions={[2, 4, 6]}
                onPageChange={(page) => {
                  soundManager.playPop(440);
                  setCurrentPage(page);
                  const el = document.getElementById('nutrition-recipes-top');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                language={language}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
