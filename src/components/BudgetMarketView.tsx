import React, { useState, useMemo, useEffect } from 'react';
import { Store, ArrowUpDown, Filter, Sparkles, Coins, ShoppingBag, Calendar, ListFilter, Info } from 'lucide-react';
import { Recipe, Language, BudgetSettings, CookedMealRecord } from '../types';
import { RECIPES_DATA } from '../data/recipesData';
import { BudgetPlannerCard } from './BudgetPlannerCard';
import { RecipeCard } from './RecipeCard';
import { Pagination } from './Pagination';
import { MealPlanScheduleView } from './MealPlanScheduleView';
import { UI_TEXT } from '../utils/translations';
import { calculateBudgetBreakdown } from '../utils/nutrition';
import { generateMealPlan } from '../utils/mealPlanGenerator';
import { RecipeMatchResult } from '../utils/matcher';
import { soundManager } from '../utils/audio';

interface BudgetMarketViewProps {
  language: Language;
  budgetSettings: BudgetSettings;
  selectedIngredientIds?: string[];
  onBudgetChange: (settings: BudgetSettings) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  cookedMeals?: CookedMealRecord[];
  onToggleCookedMeal?: (recipe: Recipe, mealIndex?: number) => void;
  onResetCycle?: () => void;
}

type MarketFilter = 'all' | 'within_budget' | 'economy' | 'moderate' | 'feast';
type MarketSort = 'cheapest' | 'priciest' | 'savings';

export const BudgetMarketView: React.FC<BudgetMarketViewProps> = ({
  language,
  budgetSettings,
  selectedIngredientIds = [],
  onBudgetChange,
  onSelectRecipe,
  cookedMeals = [],
  onToggleCookedMeal,
  onResetCycle,
}) => {
  const isTn = language === 'tn';
  const [viewMode, setViewMode] = useState<'schedule' | 'catalog'>('schedule');
  const [filter, setFilter] = useState<MarketFilter>('within_budget');
  const [sort, setSort] = useState<MarketSort>('cheapest');
  const [seedOffset, setSeedOffset] = useState<number>(0);
  const [customReplacements, setCustomReplacements] = useState<Record<number, Recipe>>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(6);

  // Reset page when filter, sort, or budget settings change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, sort, budgetSettings]);

  const totalSpentDT = useMemo(
    () => cookedMeals.reduce((sum, item) => sum + item.spentAmountDT, 0),
    [cookedMeals]
  );
  const cookedCount = cookedMeals.length;

  const breakdown = calculateBudgetBreakdown(
    budgetSettings.amountDT,
    budgetSettings.period,
    budgetSettings.peopleCount,
    totalSpentDT,
    cookedCount
  );

  // Active budget per meal/person adapts when meals are completed
  const activeBudgetPerMealPerPerson =
    cookedCount > 0 && breakdown.budgetPerRemainingMealPerPerson !== undefined
      ? breakdown.budgetPerRemainingMealPerPerson
      : breakdown.budgetPerMealPerPerson;

  const peopleCount = budgetSettings.peopleCount;

  // 1. Generate plan taking into account cooked meals from LocalStorage
  const mealPlanSummary = useMemo(() => {
    const baseSummary = generateMealPlan(
      budgetSettings.amountDT,
      budgetSettings.period,
      budgetSettings.peopleCount,
      selectedIngredientIds,
      seedOffset,
      cookedMeals
    );

    // Apply any custom recipe replacements made by the user
    if (Object.keys(customReplacements).length > 0) {
      const updatedMeals = baseSummary.meals.map((meal) => {
        const replacement = customReplacements[meal.mealIndex];
        if (replacement) {
          const fridgeSet = new Set(selectedIngredientIds);
          const matched = replacement.requiredIngredientIds.filter((id) => fridgeSet.has(id));
          const missing = replacement.requiredIngredientIds.filter((id) => !fridgeSet.has(id));
          const fridgePct = Math.round(
            (matched.length / Math.max(1, replacement.requiredIngredientIds.length)) * 100
          );
          const totalCost = Math.round(replacement.costPerServingDT * peopleCount * 100) / 100;

          return {
            ...meal,
            recipe: replacement,
            matchedIngredientIds: matched,
            missingIngredientIds: missing,
            fridgeMatchPercentage: fridgePct,
            costPerServingDT: replacement.costPerServingDT,
            totalMealCostDT: totalCost,
          };
        }
        return meal;
      });

      const remainingMealsList = updatedMeals.filter((m) => !m.isCooked);
      const totalPlannedCostDT = Math.round(
        remainingMealsList.reduce((sum, m) => sum + m.totalMealCostDT, 0) * 100
      ) / 100;
      const budgetDifferenceDT = Math.round((baseSummary.totalBudgetDT - totalPlannedCostDT) * 100) / 100;

      return {
        ...baseSummary,
        meals: updatedMeals,
        totalPlannedCostDT,
        budgetDifferenceDT,
        isWithinBudget: budgetDifferenceDT >= -0.5,
      };
    }

    return baseSummary;
  }, [
    budgetSettings.amountDT,
    budgetSettings.period,
    budgetSettings.peopleCount,
    selectedIngredientIds,
    seedOffset,
    cookedMeals,
    customReplacements,
    peopleCount,
  ]);

  const handleShuffle = () => {
    setSeedOffset((prev) => prev + 1);
    setCustomReplacements({});
    soundManager.playPop(520);
  };

  const handleReplaceMeal = (mealIndex: number, newRecipe: Recipe) => {
    setCustomReplacements((prev) => ({
      ...prev,
      [mealIndex]: newRecipe,
    }));
  };

  // 2. Filter recipes strictly according to their market price in Tunisia (for catalog tab)
  const filteredAndSortedRecipes = useMemo(() => {
    let list = [...RECIPES_DATA];

    switch (filter) {
      case 'within_budget':
        list = list.filter((r) => (r.costPerServingDT || 0) <= activeBudgetPerMealPerPerson);
        break;
      case 'economy':
        list = list.filter((r) => (r.costPerServingDT || 0) < 2.5);
        break;
      case 'moderate':
        list = list.filter((r) => (r.costPerServingDT || 0) >= 2.5 && (r.costPerServingDT || 0) <= 5.0);
        break;
      case 'feast':
        list = list.filter((r) => (r.costPerServingDT || 0) > 5.0);
        break;
      case 'all':
      default:
        break;
    }

    list.sort((a, b) => {
      const costA = a.costPerServingDT || 0;
      const costB = b.costPerServingDT || 0;
      if (sort === 'cheapest') return costA - costB;
      if (sort === 'priciest') return costB - costA;
      if (sort === 'savings') {
        const savingsA = activeBudgetPerMealPerPerson - costA;
        const savingsB = activeBudgetPerMealPerPerson - costB;
        return savingsB - savingsA;
      }
      return 0;
    });

    return list;
  }, [filter, sort, activeBudgetPerMealPerPerson]);

  const paginatedRecipes = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedRecipes.slice(start, start + pageSize);
  }, [filteredAndSortedRecipes, currentPage, pageSize]);

  const withinBudgetCount = useMemo(() => {
    return RECIPES_DATA.filter((r) => (r.costPerServingDT || 0) <= activeBudgetPerMealPerPerson).length;
  }, [activeBudgetPerMealPerPerson]);

  return (
    <div className="space-y-6">
      {/* 1. Budget Controller Card (up to 1000 DT, person 5 included) */}
      <BudgetPlannerCard
        budgetSettings={budgetSettings}
        language={language}
        onBudgetChange={onBudgetChange}
        onFilterBudgetClick={() => {
          setViewMode('catalog');
          setFilter(filter === 'within_budget' ? 'all' : 'within_budget');
        }}
        isFilterActive={viewMode === 'catalog' && filter === 'within_budget'}
        cookedCount={cookedCount}
        totalSpentDT={totalSpentDT}
        remainingBudgetDT={breakdown.remainingAmountDT}
        remainingMealsCount={mealPlanSummary.targetMealCount}
        onResetCycle={onResetCycle}
      />

      {/* 2. Primary Navigation Toggle: Planning 1/7/30 vs All Recipes Catalog */}
      <div className="flex items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-stone-200/90 shadow-2xs">
        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          <button
            onClick={() => {
              setViewMode('schedule');
              soundManager.playPop(450);
            }}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-2 ${
              viewMode === 'schedule'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>
              {mealPlanSummary.initialMealCount === 1
                ? (isTn ? '1 وجبة لليوم' : '1 Repas du Jour')
                : mealPlanSummary.initialMealCount === 7
                ? (cookedCount > 0
                    ? (isTn ? `${mealPlanSummary.targetMealCount} وجبات متبقية (من 7)` : `${mealPlanSummary.targetMealCount} Repas restants (sur 7)`)
                    : (isTn ? '7 وجبات (الجمعة)' : '7 Repas (Semaine)'))
                : (cookedCount > 0
                    ? (isTn ? `${mealPlanSummary.targetMealCount} وجبة متبقية (من 30)` : `${mealPlanSummary.targetMealCount} Repas restants (sur 30)`)
                    : (isTn ? '30 وجبة (الشهر)' : '30 Repas (Mois)'))}
            </span>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-md">
              {mealPlanSummary.targetMealCount}
            </span>
          </button>

          <button
            onClick={() => {
              setViewMode('catalog');
              soundManager.playPop(450);
            }}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-2 ${
              viewMode === 'catalog'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>{UI_TEXT.mealPlanModeCatalog[language]}</span>
            <span className="text-[10px] bg-stone-200/70 text-stone-700 px-1.5 py-0.5 rounded-md">
              {RECIPES_DATA.length}
            </span>
          </button>
        </div>

        {/* Fridge link indicator */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-500 font-medium pr-2">
          <span>🧊</span>
          <span>
            {selectedIngredientIds.length > 0
              ? isTn
                ? `${selectedIngredientIds.length} مكونات من فريجيدارك نشطة`
                : `${selectedIngredientIds.length} ingrédients du frigo actifs`
              : isTn
              ? 'الفريجيدار فارغ (قضية كاملة من السوق)'
              : 'Frigo vide (achats 100% marché)'}
          </span>
        </div>
      </div>

      {/* 3. Render View based on active mode */}
      {viewMode === 'schedule' ? (
        <MealPlanScheduleView
          language={language}
          budgetSettings={budgetSettings}
          mealPlanSummary={mealPlanSummary}
          selectedIngredientIds={selectedIngredientIds}
          onSelectRecipe={onSelectRecipe}
          onShufflePlan={handleShuffle}
          onReplaceMeal={handleReplaceMeal}
          onToggleCookedDone={onToggleCookedMeal}
          onResetCycle={onResetCycle}
        />
      ) : (
        /* Catalog View strictly linked to Market Pricing */
        <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-stone-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🇹🇳</span>
                <h3 className={`text-base sm:text-lg font-black text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {UI_TEXT.marketRecipesTitle[language]}
                </h3>
              </div>
              <p className={`text-xs text-stone-500 mt-0.5 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                {isTn
                  ? `مقترحات وجبات محسوبة بالمليم في السوق التونسي لـ ${peopleCount} عباد (الميزانية المتاحة : ${activeBudgetPerMealPerPerson.toFixed(2)} د.ت للشخص)`
                  : `Suggestions de repas calculées au millime près au marché tunisien pour ${peopleCount} personne${peopleCount > 1 ? 's' : ''} (Budget alloué : ${activeBudgetPerMealPerPerson.toFixed(2)} DT / personne)`}
              </p>
            </div>

            {/* Quick summary badge */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
                <Store className="w-3.5 h-3.5 text-amber-700" />
                <span>
                  {withinBudgetCount} {isTn ? 'وجبة على قد جيبك' : 'repas dans votre budget'}
                </span>
              </span>
            </div>
          </div>

          {/* Filter Pills & Sorting */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {/* Market Price Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
              <button
                onClick={() => setFilter('within_budget')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  filter === 'within_budget'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                <span>✓</span>
                <span>{UI_TEXT.filterMarketWithinBudget[language]}</span>
                <span className="text-[10px] opacity-80">({withinBudgetCount})</span>
              </button>

              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                {isTn ? 'كل أكلات السوق' : 'Tous les repas du marché'}
              </button>

              <button
                onClick={() => setFilter('economy')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  filter === 'economy'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.filterMarketEconomy[language]}
              </button>

              <button
                onClick={() => setFilter('moderate')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  filter === 'moderate'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.filterMarketModerate[language]}
              </button>

              <button
                onClick={() => setFilter('feast')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  filter === 'feast'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                {UI_TEXT.filterMarketFeast[language]}
              </button>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 self-end sm:self-center">
              <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1">
                <ArrowUpDown className="w-3 h-3" />
                {isTn ? 'ترتيب :' : 'Tri :'}
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as MarketSort)}
                className="px-2.5 py-1 text-xs font-bold bg-stone-50 border border-stone-200 rounded-xl text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
              >
                <option value="cheapest">{UI_TEXT.sortCheapestMarket[language]}</option>
                <option value="priciest">{isTn ? 'من الأغلى للأرخص' : 'Du plus cher au moins cher'}</option>
                <option value="savings">{isTn ? 'أكبر توفير' : 'Économie maximale'}</option>
              </select>
            </div>
          </div>

          {/* Recipes Grid */}
          {filteredAndSortedRecipes.length > 0 ? (
            <div id="budget-recipes-top" className="space-y-4 pt-2 scroll-mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedRecipes.map((recipe) => {
                  const fridgeSet = new Set(selectedIngredientIds);
                  const matched = recipe.requiredIngredientIds.filter((id) => fridgeSet.has(id));
                  const missing = recipe.requiredIngredientIds.filter((id) => !fridgeSet.has(id));
                  const matchPercentage = Math.round(
                    (matched.length / Math.max(1, recipe.requiredIngredientIds.length)) * 100
                  );

                  const matchResult: RecipeMatchResult = {
                    recipe,
                    matchedIngredientIds: matched,
                    missingRequiredIds: missing,
                    matchedOptionalIds: [],
                    matchPercentage,
                    score: matchPercentage,
                    isPerfectMatch: missing.length === 0,
                  };

                  return (
                    <RecipeCard
                      key={recipe.id}
                      matchResult={matchResult}
                      language={language}
                      onSelectRecipe={() => onSelectRecipe(recipe)}
                      budgetSettings={budgetSettings}
                      mode="budget"
                    />
                  );
                })}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalItems={filteredAndSortedRecipes.length}
                pageSize={pageSize}
                onPageChange={(p) => {
                  setCurrentPage(p);
                  const el = document.getElementById('budget-recipes-top');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                onPageSizeChange={(newSize) => {
                  setPageSize(newSize);
                  setCurrentPage(1);
                }}
                pageSizeOptions={[6, 9, 12]}
                language={language}
                itemName={{ fr: 'recettes', tn: 'دبارات' }}
                idPrefix="budget-recipes"
              />
            </div>
          ) : (
            <div className="text-center py-12 px-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-2xl mx-auto">
                🛒
              </div>
              <h4 className="text-sm font-extrabold text-stone-800">
                {isTn
                  ? 'ما فماش دبارة تحت هالمبلغ بالضبط في السوق'
                  : 'Aucun plat sous cette limite exacte au marché'}
              </h4>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                {isTn
                  ? `الميزانية متاعك (${activeBudgetPerMealPerPerson.toFixed(2)} د.ت للشخص) صغيرة شوية على المنيو الحالي. جرب اختار "اقتصادية برشا" ولا زيد في الميزانية شوية.`
                  : `Votre budget de ${activeBudgetPerMealPerPerson.toFixed(2)} DT par personne est très serré. Augmentez légèrement le budget ou découvrez nos plats très économiques comme le Lablabi ou l’Ojja.`}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Educational souk pricing tip strip */}
      <div className="p-4 rounded-3xl bg-stone-100/80 border border-stone-200/70 flex items-start gap-3 text-stone-600 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-stone-500 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-stone-800 font-bold">
            {isTn ? 'كيفاش يخدم نظام الوجبات و الميزانية المرتبط بالفريجيدار ؟' : 'Comment fonctionne le planning de repas selon le Frigo et le Budget ?'}
          </strong>
          <p className="mt-0.5 text-stone-600">
            {isTn
              ? 'إذا اخترت شهر يظهرولك 30 وجبة، و إذا جمعة 7 وجبات، و إذا يوم وجبة واحدة. الخوارزمية تبدأ ديما بالأكلات اللي مكوناتها عندك في الفريجيدار باش ما يفسدوش (Anti-Gaspi)، و تخصم حقهم من كلفة السوق باش تقعد ديما رابح في ميزانيتك !'
              : 'Si vous sélectionnez un mois, 30 repas sont planifiés. Pour une semaine, 7 repas. Pour un jour, 1 seul repas. Le système priorise systématiquement les ingrédients frais présents dans votre Frigo pour cuisiner sans rien gaspiller, et déduit leur coût pour vous garantir le strict respect de votre budget !'}
          </p>
        </div>
      </div>
    </div>
  );
};
