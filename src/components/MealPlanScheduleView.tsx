import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Sparkles,
  ShoppingBag,
  Coins,
  RefreshCw,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  X,
  ChefHat,
  Clock,
  Flame,
} from 'lucide-react';
import { Recipe, Language, BudgetSettings } from '../types';
import { PlannedMeal, MealPlanSummary } from '../utils/mealPlanGenerator';
import { RECIPES_DATA } from '../data/recipesData';
import { Pagination } from './Pagination';
import { UI_TEXT } from '../utils/translations';
import { soundManager } from '../utils/audio';

interface MealPlanScheduleViewProps {
  language: Language;
  budgetSettings: BudgetSettings;
  mealPlanSummary: MealPlanSummary;
  selectedIngredientIds: string[];
  onSelectRecipe: (recipe: Recipe) => void;
  onShufflePlan: () => void;
  onReplaceMeal: (mealIndex: number, newRecipe: Recipe) => void;
  onToggleCookedDone?: (recipe: Recipe, mealIndex: number) => void;
  onResetCycle?: () => void;
}

export const MealPlanScheduleView: React.FC<MealPlanScheduleViewProps> = ({
  language,
  budgetSettings,
  mealPlanSummary,
  selectedIngredientIds,
  onSelectRecipe,
  onShufflePlan,
  onReplaceMeal,
  onToggleCookedDone,
  onResetCycle,
}) => {
  const isTn = language === 'tn';
  const {
    period,
    initialMealCount,
    targetMealCount,
    cookedCount,
    peopleCount,
    initialBudgetDT,
    totalSpentDT,
    totalBudgetDT,
    budgetPerRemainingMealDT,
    budgetPerRemainingMealPerPersonDT,
    totalPlannedCostDT,
    fridgeTotalSavingsDT,
    budgetDifferenceDT,
    isWithinBudget,
    meals,
    consolidatedMarketList,
  } = mealPlanSummary;

  const [activeWeekFilter, setActiveWeekFilter] = useState<'all' | 'remaining' | 'cooked' | 'w1' | 'w2' | 'w3' | 'w4' | 'end'>('all');
  const [showShoppingList, setShowShoppingList] = useState<boolean>(false);
  const [swappingMealIndex, setSwappingMealIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(6);

  // Reset page when activeWeekFilter or meals change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeWeekFilter, meals]);

  // Filter meals for view
  const visibleMeals = meals.filter((meal) => {
    if (activeWeekFilter === 'remaining') return !meal.isCooked;
    if (activeWeekFilter === 'cooked') return !!meal.isCooked;
    if (period !== 'month' || activeWeekFilter === 'all') return true;
    const idx = meal.mealIndex;
    if (activeWeekFilter === 'w1') return idx >= 1 && idx <= 7;
    if (activeWeekFilter === 'w2') return idx >= 8 && idx <= 14;
    if (activeWeekFilter === 'w3') return idx >= 15 && idx <= 21;
    if (activeWeekFilter === 'w4') return idx >= 22 && idx <= 28;
    if (activeWeekFilter === 'end') return idx >= 29 && idx <= 30;
    return true;
  });

  const paginatedMeals = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return visibleMeals.slice(start, start + pageSize);
  }, [visibleMeals, currentPage, pageSize]);

  const handleStartSwap = (mealIdx: number) => {
    setSwappingMealIndex(mealIdx);
    soundManager.playPop(480);
  };

  const handleApplySwap = (newRecipe: Recipe) => {
    if (swappingMealIndex !== null) {
      onReplaceMeal(swappingMealIndex, newRecipe);
      setSwappingMealIndex(null);
      soundManager.playPop(560);
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Overview Banner */}
      <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-stone-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">📅</span>
              <h3 className={`text-base sm:text-lg font-black text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                {initialMealCount === 1
                  ? (isTn ? 'وجبة اليوم المقترحة (حسب الفريجيدار و الميزانية)' : '1 Seul Repas Planifié (Lié à votre Frigo & Budget)')
                  : initialMealCount === 7
                  ? (cookedCount > 0
                      ? (isTn ? `جدول أسبوعي : ${targetMealCount} وجبات متبقية (من 7)` : `Planning Hebdomadaire : ${targetMealCount} Repas restants (sur 7)`)
                      : (isTn ? 'جدول أسبوعي : 7 وجبات تونسية (وجبة في اليوم)' : 'Planning Hebdomadaire : 7 Repas (1 repas par jour)'))
                  : (cookedCount > 0
                      ? (isTn ? `جدول شهري : ${targetMealCount} وجبة متبقية (من 30)` : `Planning Mensuel : ${targetMealCount} Repas restants (sur 30)`)
                      : (isTn ? 'جدول شهري : 30 وجبة تونسية كاملة (وجبة في اليوم)' : 'Planning Mensuel : 30 Repas (1 repas par jour)'))}
              </h3>
            </div>
            <p className={`text-xs text-stone-500 mt-1 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {cookedCount > 0
                ? (isTn
                    ? `تم طبخ ${cookedCount} وجبة (Done) • متبقي ${targetMealCount} وجبة • الميزانية تتكيف تلقائياً`
                    : `${cookedCount} repas cuisiné${cookedCount > 1 ? 's' : ''} (Done) • ${targetMealCount} repas restant${targetMealCount > 1 ? 's' : ''} • Le budget s'adapte automatiquement`)
                : UI_TEXT.mealPlanScheduleSubtitle[language]}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {cookedCount > 0 && onResetCycle && (
              <button
                onClick={() => {
                  if (window.confirm(isTn ? 'تحب تعاود تبدأ من جديد و ترجع كل الوجبات للميزانية الأصلية ؟' : 'Voulez-vous réinitialiser les repas cuisinés pour démarrer une nouvelle période ?')) {
                    onResetCycle();
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-700 hover:bg-stone-100 border border-stone-200 transition cursor-pointer shadow-2xs"
                title={UI_TEXT.resetCycleBtn[language]}
              >
                <span>↺</span>
                <span>{UI_TEXT.resetCycleBtn[language]}</span>
              </button>
            )}

            <button
              onClick={onShufflePlan}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 transition cursor-pointer"
              title="Mélanger et réorganiser les propositions"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{UI_TEXT.mealPlanShuffleBtn[language]}</span>
            </button>

            <button
              onClick={() => {
                setShowShoppingList(!showShoppingList);
                soundManager.playPop(420);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                showShoppingList
                  ? 'bg-amber-600 text-white shadow-2xs'
                  : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>
                {UI_TEXT.mealPlanMarketListBtn[language]} ({consolidatedMarketList.length})
              </span>
            </button>
          </div>
        </div>

        {/* 2. Key Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
          {/* Total Meals */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
            <span className="text-[11px] font-semibold text-stone-500 block">
              {cookedCount > 0 ? (isTn ? 'الوجبات المتبقية' : 'Repas restants') : (isTn ? 'عدد الوجبات المبرمجة' : 'Nombre de repas')}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-black text-stone-900">{targetMealCount}</span>
              <span className="text-xs text-stone-600 font-bold">
                {isTn ? 'وجبة' : 'repas'}
              </span>
            </div>
            <span className="text-[10px] text-stone-400 block mt-0.5">
              {cookedCount > 0
                ? (isTn ? `${cookedCount} وجبة مطبوخة (Done)` : `${cookedCount} cuisiné${cookedCount > 1 ? 's' : ''} (Done) • sur ${initialMealCount}`)
                : period === 'meal'
                ? '1 repas unique'
                : period === 'day'
                ? '1 jour'
                : period === 'week'
                ? '7 jours'
                : '30 jours'}
            </span>
          </div>

          {/* Planned Cost vs Budget */}
          <div className="p-3 rounded-2xl bg-amber-50/50 border border-amber-200/80">
            <span className="text-[11px] font-semibold text-amber-800 block">
              {cookedCount > 0 ? (isTn ? 'الميزانية المتبقية' : 'Budget restant') : (isTn ? 'الميزانية الإجمالية' : 'Budget alloué')}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-black text-amber-950">{totalBudgetDT.toFixed(2)}</span>
              <span className="text-xs text-amber-900 font-bold">DT</span>
            </div>
            <span className="text-[10px] text-amber-800/80 block mt-0.5">
              {cookedCount > 0
                ? (isTn ? `المصروف : ${totalSpentDT.toFixed(2)} د.ت (من ${initialBudgetDT} د.ت)` : `Dépensé : ${totalSpentDT.toFixed(2)} DT (sur ${initialBudgetDT} DT)`)
                : (isTn ? `كلفة السوق : ${totalPlannedCostDT.toFixed(2)} د.ت` : `Coût marché : ${totalPlannedCostDT.toFixed(2)} DT`)}
            </span>
          </div>

          {/* Budget per remaining meal */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 text-stone-900">
            <span className="text-[11px] font-semibold text-stone-600 block">
              {cookedCount > 0 ? (isTn ? 'الميزانية لكل وجبة متبقية' : 'Budget / repas restant') : (isTn ? 'الميزانية لكل وجبة' : 'Budget / repas')}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-black text-stone-900">
                {budgetPerRemainingMealDT.toFixed(2)}
              </span>
              <span className="text-xs font-bold text-stone-600">DT</span>
            </div>
            <span className="text-[10px] text-stone-500 block mt-0.5">
              {budgetPerRemainingMealPerPersonDT.toFixed(2)} DT / assiette ({peopleCount} pers.)
            </span>
          </div>

          {/* Fridge Savings */}
          <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-900">
            <span className="text-[11px] font-semibold block">
              {isTn ? 'ربح من الفريجيدار' : 'Économie Frigo'}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-black text-sky-950">+{fridgeTotalSavingsDT.toFixed(2)}</span>
              <span className="text-xs font-bold text-sky-800">DT</span>
            </div>
            <span className="text-[10px] text-sky-800/80 block mt-0.5">
              {isTn ? `${selectedIngredientIds.length} مكونات في دارك` : `${selectedIngredientIds.length} ingrédients déjà au frigo`}
            </span>
          </div>
        </div>

        {/* 3. Consolidated Shopping List Section (Expandable) */}
        {showShoppingList && (
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-amber-700" />
                <span>
                  {isTn
                    ? `قضية السوق لهالـ ${targetMealCount} وجبات (المكونات الناقصة برك) :`
                    : `Liste des courses au marché pour les ${targetMealCount} repas (hors ce qui est déjà au frigo) :`}
                </span>
              </h4>
              <button
                onClick={() => setShowShoppingList(false)}
                className="text-amber-800 hover:text-amber-950 text-xs font-bold"
              >
                ✕ Fermer
              </button>
            </div>

            <p className="text-[11px] text-amber-800">
              {isTn
                ? 'المكونات اللي عندك في الفريجيدار محسوبة و منحية من القائمة باش ما تعاودش تشريها !'
                : 'Les ingrédients déjà cochés dans votre Frigo sont automatiquement déduits pour éviter les achats en double !'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {consolidatedMarketList.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-2.5 rounded-xl border border-amber-200/60 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <div>
                      <span className="font-bold text-stone-800 block text-[11px] leading-tight">
                        {item.name[language]}
                      </span>
                      <span className="text-[10px] text-stone-400 block">
                        Pour {item.recipesCount} {item.recipesCount > 1 ? 'repas' : 'repas'}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-amber-900 bg-amber-100/70 px-1.5 py-0.5 rounded-md whitespace-nowrap">
                    {item.totalAmount} {item.unit[language]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Week & Status Tabs */}
        {period === 'month' && (
          <div className="pt-2 border-t border-stone-100">
            <span className="text-[11px] font-bold text-stone-500 block mb-1.5">
              {isTn ? 'تصفية الوجبات المتبقية أو المطبوخة :' : 'Filtrer les repas restants ou cuisinés :'}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              <button
                onClick={() => setActiveWeekFilter('all')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'all'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTabAll[language]} ({meals.length})
              </button>

              {cookedCount > 0 && (
                <>
                  <button
                    onClick={() => setActiveWeekFilter('remaining')}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                      activeWeekFilter === 'remaining'
                        ? 'bg-amber-600 text-white shadow-2xs'
                        : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200/60'
                    }`}
                  >
                    ⏳ {isTn ? 'المتبقية' : 'Restants'} ({targetMealCount})
                  </button>

                  <button
                    onClick={() => setActiveWeekFilter('cooked')}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                      activeWeekFilter === 'cooked'
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/60'
                    }`}
                  >
                    ✓ {isTn ? 'المطبوخة' : 'Cuisinés'} ({cookedCount})
                  </button>
                </>
              )}

              <button
                onClick={() => setActiveWeekFilter('w1')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'w1'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTab1[language]}
              </button>
              <button
                onClick={() => setActiveWeekFilter('w2')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'w2'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTab2[language]}
              </button>
              <button
                onClick={() => setActiveWeekFilter('w3')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'w3'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTab3[language]}
              </button>
              <button
                onClick={() => setActiveWeekFilter('w4')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'w4'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTab4[language]}
              </button>
              <button
                onClick={() => setActiveWeekFilter('end')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeWeekFilter === 'end'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.mealPlanWeekTabEnd[language]}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 5. Planned Meals Grid */}
      <div id="mealplan-schedule-top" className="space-y-4 scroll-mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedMeals.map((meal) => {
            const { recipe, mealIndex, dayLabel, matchedIngredientIds, missingIngredientIds, fridgeMatchPercentage, costPerServingDT, totalMealCostDT, fridgeSavingsDT, isCooked } = meal;

            return (
              <div
                key={mealIndex}
                className={`rounded-3xl border transition-all duration-200 p-4 shadow-xs flex flex-col justify-between group ${
                  isCooked
                    ? 'bg-emerald-50/40 border-emerald-300'
                    : 'bg-white border-stone-200/90 hover:border-amber-400/80'
                }`}
              >
                <div className="space-y-3">
                  {/* Day Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`w-6 h-6 rounded-lg text-white text-[11px] font-black flex items-center justify-center ${
                          isCooked ? 'bg-emerald-600' : 'bg-amber-600'
                        }`}
                      >
                        #{mealIndex}
                      </span>
                      <span className={`text-xs font-extrabold text-stone-800 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                        {dayLabel[language]}
                      </span>
                      {isCooked && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">
                          ✓ {UI_TEXT.cookedStatusBadge[language]}
                        </span>
                      )}
                    </div>

                    {!isCooked && (
                      <button
                        onClick={() => handleStartSwap(mealIndex)}
                        className="text-[11px] font-bold text-stone-400 hover:text-amber-700 transition cursor-pointer"
                        title={UI_TEXT.mealPlanReplaceMeal[language]}
                      >
                        {UI_TEXT.mealPlanReplaceMeal[language]} ↺
                      </button>
                    )}
                  </div>

                  {/* Recipe Main Info */}
                  <div>
                    <h4
                      onClick={() => onSelectRecipe(recipe)}
                      className={`text-sm sm:text-base font-black text-stone-900 group-hover:text-amber-700 transition cursor-pointer line-clamp-1 ${
                        isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"
                      }`}
                    >
                      {recipe.title[language]}
                    </h4>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-0.5">
                      {recipe.tagline[language]}
                    </p>
                  </div>

                  {/* Cooking details & Harissa */}
                  <div className="flex items-center gap-3 text-[11px] text-stone-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-stone-400" />
                      {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                    </span>
                    <span>•</span>
                    <span>
                      {recipe.spiciness === 0
                        ? 'Douce'
                        : recipe.spiciness === 1
                        ? '🌶️ Harissa douce'
                        : recipe.spiciness === 2
                        ? '🌶️🌶️ Épicée'
                        : '🌶️🌶️🌶️ Harra !'}
                    </span>
                  </div>

                  {/* Fridge Matching Badge */}
                  <div className="p-2.5 rounded-2xl bg-stone-50 border border-stone-200/60 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-stone-700 flex items-center gap-1">
                        <span>🧊</span>
                        <span>
                          {matchedIngredientIds.length > 0
                            ? isTn
                              ? `${matchedIngredientIds.length} مكونات في الفريجيدار`
                              : `${matchedIngredientIds.length} ingr. déjà au frigo`
                            : isTn
                            ? 'قضية من السوق'
                            : 'À acheter au marché'}
                        </span>
                      </span>
                      {fridgeSavingsDT > 0 && (
                        <span className="text-emerald-700 font-extrabold">
                          +{fridgeSavingsDT.toFixed(2)} DT économisés
                        </span>
                      )}
                    </div>

                    {missingIngredientIds.length > 0 ? (
                      <span className="text-[10px] text-amber-800 block">
                        🛒 Manque {missingIngredientIds.length} ingrédient{missingIngredientIds.length > 1 ? 's' : ''} à compléter
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-700 font-bold block">
                        ✓ 100% prêt avec votre frigo actuel !
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Cost & Action */}
                <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-black text-amber-950">
                        {costPerServingDT.toFixed(2)}
                      </span>
                      <span className="text-[10px] font-bold text-amber-900">DT / assiette</span>
                    </div>
                    <span className="text-[10px] text-stone-400 block">
                      {totalMealCostDT.toFixed(2)} DT pour {peopleCount} pers.
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* The DONE Button */}
                    <button
                      onClick={() => onToggleCookedDone && onToggleCookedDone(recipe, mealIndex)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1 active:scale-95 ${
                        isCooked
                          ? 'bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 border border-stone-200'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                      }`}
                      title={isCooked ? UI_TEXT.btnUndoCooked[language] : UI_TEXT.btnMarkCookedDone[language]}
                    >
                      <span>{isCooked ? '↺' : '🍳'}</span>
                      <span>{isCooked ? UI_TEXT.btnUndoCooked[language] : UI_TEXT.btnMarkCookedDone[language]}</span>
                    </button>

                    <button
                      onClick={() => onSelectRecipe(recipe)}
                      className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-stone-900 text-white group-hover:bg-amber-600 transition cursor-pointer flex items-center gap-1"
                    >
                      <span>{isTn ? 'التفاصيل' : 'Recette'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination for Planned Meals */}
        {visibleMeals.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalItems={visibleMeals.length}
            pageSize={pageSize}
            onPageChange={(p) => {
              setCurrentPage(p);
              const el = document.getElementById('mealplan-schedule-top');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onPageSizeChange={(newSize) => {
              setPageSize(newSize);
              setCurrentPage(1);
            }}
            pageSizeOptions={[6, 9, 12]}
            language={language}
            itemName={{ fr: 'repas', tn: 'وجبات' }}
            idPrefix="mealplan-schedule"
          />
        )}
      </div>

      {/* Modal for Swapping a Recipe */}
      {swappingMealIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-stone-200">
            <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
              <div>
                <h4 className="text-sm font-extrabold text-stone-900">
                  {isTn ? `اختيار وجبة أخرى لليوم ${swappingMealIndex}` : `Remplacer le repas #${swappingMealIndex}`}
                </h4>
                <p className="text-xs text-stone-500">
                  {isTn ? 'اختر أكلة تونسية أخرى من القائمة' : 'Choisissez une autre spécialité tunisienne'}
                </p>
              </div>
              <button
                onClick={() => setSwappingMealIndex(null)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-700 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2">
              {RECIPES_DATA.map((altRecipe) => (
                <div
                  key={altRecipe.id}
                  onClick={() => handleApplySwap(altRecipe)}
                  className="p-3 rounded-2xl border border-stone-200/80 hover:border-amber-500 hover:bg-amber-50/40 transition cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-xs font-extrabold text-stone-900">
                      {altRecipe.title[language]}
                    </h5>
                    <p className="text-[11px] text-stone-500 line-clamp-1">
                      {altRecipe.tagline[language]}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0 ml-3">
                    <span className="text-xs font-black text-amber-950 block">
                      {altRecipe.costPerServingDT.toFixed(2)} DT
                    </span>
                    <span className="text-[10px] text-stone-400 block">/ assiette</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
