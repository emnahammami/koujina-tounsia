import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Check,
  Shuffle,
  RotateCcw,
  Clock,
  ChevronRight,
  ShoppingCart,
  X,
  Sparkles,
} from 'lucide-react';
import { Recipe, Language, BudgetSettings } from '../types';
import { MealPlanSummary, PlannedMeal } from '../utils/mealPlanGenerator';
import { getCurrentCalendarPeriodLabel } from '../utils/calendarUtils';
import { RECIPES_DATA } from '../data/recipesData';
import { getRecipeImage } from '../data/recipeImages';
import { Pagination } from './Pagination';
import { soundManager } from '../utils/audio';

interface PlanningCalendarViewProps {
  language: Language;
  budgetSettings: BudgetSettings;
  mealPlanSummary: MealPlanSummary;
  selectedIngredientIds: string[];
  onSelectRecipe: (recipe: Recipe) => void;
  onShufflePlan: () => void;
  onReplaceMeal: (mealIndex: number, newRecipe: Recipe) => void;
  onToggleCookedDone?: (recipe: Recipe, mealIndex?: number) => void;
  onResetCycle?: () => void;
  onNavigateToCourses?: () => void;
}

type FilterMode = 'all' | 'remaining' | 'cooked';

export const PlanningCalendarView: React.FC<PlanningCalendarViewProps> = ({
  language,
  budgetSettings,
  mealPlanSummary,
  selectedIngredientIds,
  onSelectRecipe,
  onShufflePlan,
  onReplaceMeal,
  onToggleCookedDone,
  onResetCycle,
  onNavigateToCourses,
}) => {
  const isTn = language === 'tn';
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(4);
  const [swappingMealIndex, setSwappingMealIndex] = useState<number | null>(null);
  const [showMarketListModal, setShowMarketListModal] = useState<boolean>(false);

  const periodLabel = getCurrentCalendarPeriodLabel(budgetSettings.period);

  const cookedMealsList = useMemo(
    () => mealPlanSummary.meals.filter((m) => m.isCooked),
    [mealPlanSummary.meals]
  );
  const remainingMealsList = useMemo(
    () => mealPlanSummary.meals.filter((m) => !m.isCooked),
    [mealPlanSummary.meals]
  );

  const visibleMeals = useMemo(() => {
    if (filterMode === 'cooked') return cookedMealsList;
    if (filterMode === 'remaining') return remainingMealsList;
    return mealPlanSummary.meals;
  }, [filterMode, cookedMealsList, remainingMealsList, mealPlanSummary.meals]);

  // Reset page when filter or meals change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterMode, budgetSettings.period, mealPlanSummary.meals]);

  const paginatedMeals = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return visibleMeals.slice(start, start + pageSize);
  }, [visibleMeals, currentPage, pageSize]);

  const percentCooked = Math.round(
    (cookedMealsList.length / (mealPlanSummary.initialMealCount || 1)) * 100
  );

  const handleApplySwap = (newRecipe: Recipe) => {
    if (swappingMealIndex !== null) {
      soundManager.playPop(550);
      onReplaceMeal(swappingMealIndex, newRecipe);
      setSwappingMealIndex(null);
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Header Bar: Compact Title & Period + Action Controls */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#C8102E] text-white flex items-center justify-center text-sm font-black shadow-xs">
            📅
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {periodLabel[language]}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-[#C8102E]/20 text-rose-300 border border-rose-800/40">
                {cookedMealsList.length}/{mealPlanSummary.initialMealCount} {isTn ? 'وجبات مطبوخة' : 'cuisinés'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {/* Market List Button */}
          <button
            type="button"
            onClick={() => {
              soundManager.playPop(480);
              setShowMarketListModal(true);
            }}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition flex items-center gap-1 cursor-pointer active:scale-95"
            title="Consulter la liste des ingrédients du marché"
          >
            <ShoppingCart className="w-3 h-3" />
            <span>{isTn ? 'قائمة السوق' : 'Liste Marché'}</span>
          </button>

          {/* Shuffle Button */}
          <button
            type="button"
            onClick={() => {
              soundManager.playPop(520);
              onShufflePlan();
            }}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition flex items-center gap-1 cursor-pointer active:scale-95"
            title="Varier les plats"
          >
            <Shuffle className="w-3 h-3 text-amber-400" />
            <span>{isTn ? 'خلّط' : 'Varier'}</span>
          </button>

          {/* Reset cycle if cooked */}
          {onResetCycle && cookedMealsList.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(300);
                onResetCycle();
              }}
              className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-rose-950/30 text-stone-400 hover:text-rose-400 border border-stone-800 transition flex items-center gap-1 cursor-pointer"
              title="Réinitialiser le cycle"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isTn ? 'إعادة' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Compact Budget & Progress Strip (Single Row) */}
      <div className="bg-[#181310] rounded-xl border border-stone-800 p-2 sm:p-2.5 shadow-sm text-stone-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs flex-wrap">
          <div>
            <span className="text-[10px] text-stone-400 block leading-none">
              {isTn ? 'الميزانية المتبقية' : 'Budget Restant'}
            </span>
            <span className="text-xs sm:text-sm font-black text-emerald-400 font-mono">
              {mealPlanSummary.totalBudgetDT.toFixed(2)} DT
            </span>
          </div>

          <div className="border-l border-stone-800 pl-3">
            <span className="text-[10px] text-stone-400 block leading-none">
              {isTn ? 'الوجبات المتبقية' : 'Repas Restants'}
            </span>
            <span className="text-xs sm:text-sm font-black text-white font-mono">
              {mealPlanSummary.targetMealCount}
              <span className="text-[10px] text-stone-500 font-sans ml-0.5">
                /{mealPlanSummary.initialMealCount}
              </span>
            </span>
          </div>
        </div>

        {/* Mini progress bar */}
        <div className="flex items-center gap-2 flex-1 max-w-[180px] sm:max-w-[220px]">
          <div className="flex-1 h-2 rounded-full bg-stone-900 border border-stone-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${percentCooked}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-stone-400 font-bold shrink-0">
            {percentCooked}%
          </span>
        </div>
      </div>

      {/* 3. Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
        <button
          type="button"
          onClick={() => {
            soundManager.playPop(420);
            setFilterMode('all');
          }}
          className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            filterMode === 'all'
              ? 'bg-[#C8102E] text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white'
          }`}
        >
          {isTn ? 'الكل' : 'Tous'} ({mealPlanSummary.meals.length})
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playPop(420);
            setFilterMode('remaining');
          }}
          className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            filterMode === 'remaining'
              ? 'bg-amber-600 text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white'
          }`}
        >
          {isTn ? 'مازالوا' : 'À cuisiner'} ({remainingMealsList.length})
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playPop(420);
            setFilterMode('cooked');
          }}
          className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            filterMode === 'cooked'
              ? 'bg-[#15803D] text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white'
          }`}
        >
          {isTn ? 'حضروا' : 'Cuisinés'} ({cookedMealsList.length})
        </button>
      </div>

      {/* 4. Streamlined Meal Cards Grid (4 Cards limit) */}
      <div id="planning-meals-top" className="space-y-2 sm:space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
          {paginatedMeals.map((meal) => {
            const isDone = meal.isCooked;
            const { recipe, mealIndex, dayLabel, totalMealCostDT } = meal;

            return (
              <div
                key={mealIndex}
                className={`rounded-xl border p-2 sm:p-2.5 transition-all flex flex-col justify-between gap-2 ${
                  isDone
                    ? 'bg-[#121A15] border-emerald-900/50 opacity-80'
                    : 'bg-[#181310] border-stone-800 hover:border-amber-700/60'
                }`}
              >
                {/* Card Top: Day & Date Badge + Done Tag */}
                <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-stone-800/80">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                        isDone
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : meal.relativeBadge
                          ? 'bg-[#C8102E] text-white'
                          : 'bg-stone-900 text-stone-300 border border-stone-800'
                      }`}
                    >
                      {dayLabel[language]}
                    </span>
                  </div>

                  {isDone ? (
                    <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>{isTn ? 'مطبوخ' : 'Fait'}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono font-bold text-amber-300">
                      {totalMealCostDT.toFixed(2)} DT
                    </span>
                  )}
                </div>

                {/* Card Middle: Image Thumbnail + Dish Name + Metadata */}
                <div
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => onSelectRecipe(recipe)}
                >
                  <img
                    src={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
                    alt={recipe.title[language]}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`text-xs font-black text-white group-hover:text-amber-300 transition truncate ${
                        isDone ? 'line-through text-stone-400' : ''
                      }`}
                    >
                      {recipe.title[language]}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] text-stone-400 mt-0.5">
                      <span className="flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m
                      </span>
                      <span>•</span>
                      <span>{'🌶️'.repeat(recipe.spiciness || 1)}</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Action Buttons */}
                <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-stone-800/80">
                  {/* Mark as cooked or undo */}
                  <button
                    type="button"
                    onClick={() => onToggleCookedDone && onToggleCookedDone(recipe, mealIndex)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold transition flex items-center gap-1 active:scale-95 cursor-pointer ${
                      isDone
                        ? 'bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white font-black shadow-xs'
                    }`}
                  >
                    <span>{isDone ? '↺' : '✓'}</span>
                    <span>
                      {isDone
                        ? isTn ? 'إلغاء' : 'Annuler'
                        : isTn ? 'طبختها' : 'Cuisiné'}
                    </span>
                  </button>

                  <div className="flex items-center gap-1">
                    {/* Swap button */}
                    <button
                      type="button"
                      onClick={() => setSwappingMealIndex(mealIndex)}
                      className="px-2 py-1 rounded-md text-[10px] font-bold bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-amber-300 border border-stone-800 transition cursor-pointer"
                      title="Changer de plat"
                    >
                      <span>⇄ {isTn ? 'تبديل' : 'Changer'}</span>
                    </button>

                    {/* View details */}
                    <button
                      type="button"
                      onClick={() => onSelectRecipe(recipe)}
                      className="p-1 rounded-md text-stone-400 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 transition cursor-pointer"
                      title="Voir les détails"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {visibleMeals.length > pageSize && (
          <div className="pt-2 border-t border-stone-800 flex justify-center">
            <Pagination
              currentPage={currentPage}
              totalItems={visibleMeals.length}
              pageSize={pageSize}
              onPageSizeChange={(newSize) => setPageSize(newSize)}
              pageSizeOptions={[4, 8, 12]}
              onPageChange={(page) => {
                soundManager.playPop(440);
                setCurrentPage(page);
                const el = document.getElementById('planning-meals-top');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              language={language}
            />
          </div>
        )}
      </div>

      {/* Modal: Swap Recipe */}
      {swappingMealIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#181310] border border-stone-800 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl text-stone-100">
            <div className="p-3 border-b border-stone-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">
                  {isTn ? `اختيار طبق بديل لليوم ${swappingMealIndex}` : `Remplacer le repas #${swappingMealIndex}`}
                </h4>
                <p className="text-[10px] text-stone-400">
                  {isTn ? 'اختر أكلة تونسية أخرى من القائمة' : 'Sélectionnez une autre spécialité tunisienne'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSwappingMealIndex(null)}
                className="w-6 h-6 rounded-md bg-stone-800 text-stone-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-2 sm:p-3 overflow-y-auto space-y-1.5 divide-y divide-stone-800/60">
              {RECIPES_DATA.map((altRecipe) => (
                <div
                  key={altRecipe.id}
                  onClick={() => handleApplySwap(altRecipe)}
                  className="pt-1.5 first:pt-0 p-2 rounded-lg hover:bg-stone-800/80 transition cursor-pointer flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={getRecipeImage(altRecipe.id, altRecipe.category, altRecipe.imageUrl)}
                      alt={altRecipe.title[language]}
                      className="w-9 h-9 rounded-md object-cover flex-shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-white truncate">
                        {altRecipe.title[language]}
                      </h5>
                      <span className="text-[10px] text-stone-400">
                        ⏱️ {altRecipe.prepTimeMinutes + altRecipe.cookTimeMinutes} min
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-amber-300 shrink-0">
                    {altRecipe.costPerServingDT.toFixed(2)} DT
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Consolidated Market List */}
      {showMarketListModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#181310] border border-stone-800 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl text-stone-100">
            <div className="p-3 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center text-sm font-bold">
                  🛒
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-white">
                    {isTn ? 'قائمة قضية السوق للبرنامج' : 'Liste de Courses du Planning'}
                  </h4>
                  <p className="text-[10px] text-stone-400">
                    {mealPlanSummary.consolidatedMarketList.length} {isTn ? 'مكوّن مطلوب' : 'ingrédients consolidés'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMarketListModal(false)}
                className="w-6 h-6 rounded-md bg-stone-800 text-stone-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3 overflow-y-auto space-y-1.5">
              {mealPlanSummary.consolidatedMarketList.map((item) => (
                <div
                  key={item.id}
                  className="p-2 rounded-lg bg-[#14100D] border border-stone-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base">{item.emoji}</span>
                    <span className="font-bold text-white truncate">
                      {item.name[language]}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-amber-300 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 shrink-0">
                    x{item.neededCount}
                  </span>
                </div>
              ))}
            </div>

            {onNavigateToCourses && (
              <div className="p-3 border-t border-stone-800 bg-[#14100D] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowMarketListModal(false);
                    onNavigateToCourses();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#C8102E] hover:bg-rose-700 text-white font-bold text-xs transition cursor-pointer flex items-center gap-1 active:scale-95"
                >
                  <span>{isTn ? 'الذهاب إلى قائمة المشتريات' : 'Ouvrir dans Courses'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
