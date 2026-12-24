import React from 'react';
import { Coins, Users, Calendar, TrendingDown, CheckCircle2, ArrowRight, Store, Plus, Minus } from 'lucide-react';
import { BudgetPeriod, BudgetSettings, Language } from '../types';
import { UI_TEXT } from '../utils/translations';
import { calculateBudgetBreakdown } from '../utils/nutrition';
import { BudgetWallet } from './BudgetWallet';

interface BudgetPlannerCardProps {
  budgetSettings: BudgetSettings;
  language: Language;
  onBudgetChange: (settings: BudgetSettings) => void;
  onFilterBudgetClick?: () => void;
  isFilterActive?: boolean;
  cookedCount?: number;
  totalSpentDT?: number;
  remainingBudgetDT?: number;
  remainingMealsCount?: number;
  onResetCycle?: () => void;
}

export const BudgetPlannerCard: React.FC<BudgetPlannerCardProps> = ({
  budgetSettings,
  language,
  onBudgetChange,
  onFilterBudgetClick,
  isFilterActive = false,
  cookedCount = 0,
  totalSpentDT = 0,
  remainingBudgetDT,
  remainingMealsCount,
  onResetCycle,
}) => {
  const isTn = language === 'tn';
  const { amountDT, period, peopleCount } = budgetSettings;

  const effectiveRemainingBudget = remainingBudgetDT !== undefined ? remainingBudgetDT : amountDT;
  const effectiveRemainingMeals = remainingMealsCount !== undefined ? remainingMealsCount : (period === 'month' ? 30 : period === 'week' ? 7 : 1);

  const breakdown = calculateBudgetBreakdown(
    amountDT,
    period,
    peopleCount,
    totalSpentDT,
    cookedCount
  );

  const periods: { id: BudgetPeriod; label: { fr: string; tn: string }; subtitle: { fr: string; tn: string } }[] = [
    {
      id: 'meal',
      label: { fr: '1 Seul Repas', tn: 'وجبة واحدة' },
      subtitle: { fr: '1 repas unique', tn: 'وجبة برك' },
    },
    {
      id: 'day',
      label: { fr: '1 Jour', tn: 'يوم واحد' },
      subtitle: { fr: '1 repas planifié', tn: 'وجبة واحدة' },
    },
    {
      id: 'week',
      label: { fr: '1 Semaine', tn: 'أسبوع' },
      subtitle: { fr: '7 repas (1/jour)', tn: '7 وجبات' },
    },
    {
      id: 'month',
      label: { fr: '1 Mois', tn: 'شهر' },
      subtitle: { fr: '30 repas (1/jour)', tn: '30 وجبة' },
    },
  ];

  // Presets up to 1000 DT
  const presetAmounts: number[] = [10, 25, 50, 100, 250, 500, 1000];

  // Estimation de l'économie vs Resto / Livraison rapide en Tunisie (~9.5 DT/repas au resto)
  const averageRestoPerMeal = 9.5;
  const cookingCost = breakdown.budgetPerMealPerPerson;
  const savingsPerMeal = Math.max(0, Math.round((averageRestoPerMeal - cookingCost) * peopleCount * 10) / 10);

  const handleAmountChange = (val: number) => {
    const safeVal = Math.min(1000, Math.max(1, isNaN(val) ? 1 : val));
    onBudgetChange({ ...budgetSettings, amountDT: safeVal });
  };

  const handlePeopleChange = (count: number) => {
    const safeCount = Math.max(1, Math.min(15, count));
    onBudgetChange({ ...budgetSettings, peopleCount: safeCount });
  };

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xs space-y-5">
      {/* Title and context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-amber-500/10 text-amber-900 flex items-center justify-center font-bold text-lg">
            🪙
          </div>
          <div>
            <h2 className={`text-base sm:text-lg font-bold text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
              {UI_TEXT.budgetSectionTitle[language]}
            </h2>
            <p className={`text-xs text-stone-500 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {UI_TEXT.budgetSectionSubtitle[language]}
            </p>
          </div>
        </div>

        {onFilterBudgetClick && (
          <button
            onClick={onFilterBudgetClick}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 self-start sm:self-center ${
              isFilterActive
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-amber-50 text-amber-900 border border-amber-200/80 hover:bg-amber-100'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <span>{isFilterActive ? '✓' : '⚡'}</span>
            <span>{UI_TEXT.filterMarketWithinBudget[language]}</span>
          </button>
        )}
      </div>

      {/* Real Tunisian Market Indicator Notice */}
      <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-950 flex items-start gap-2.5">
        <Store className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <span className="font-bold">
            {isTn ? 'أسعار السوق التونسي (سوق الخضرة و العطار) : ' : 'Tarifs réels du marché tunisien (Souk, Marché Central & Épicerie) : '}
          </span>
          <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>
            {isTn
              ? 'الاقتراحات لوطا مرتبطة حصرياً بأسعار قضية السوق التونسي (طماطم 1.2 د.ت/كغ، فلفل 1.8 د.ت/كغ، كعبة عظام 350 مليم...).'
              : 'Les propositions de repas ci-dessous sont calculées exclusivement sur les prix réels des ingrédients au marché tunisien (ex: œufs 0.350 DT/pièce, tomates 1.2 DT/kg, piments 1.8 DT/kg...).'}
          </span>
        </div>
      </div>

      {/* Live Cooked Meals Tracking Banner if any meal has been cooked */}
      {cookedCount > 0 && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              ✓
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-xs text-emerald-950">
                  {cookedCount} {isTn ? 'وجبة تم طبخها (Done)' : `repas cuisiné${cookedCount > 1 ? 's' : ''} (Done)`}
                </span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-lg">
                  {breakdown.remainingMealsInPeriod} {isTn ? 'وجبات متبقية' : 'repas restants'}
                </span>
              </div>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                {isTn
                  ? `الميزانية المتبقية : ${(breakdown.remainingAmountDT || 0).toFixed(2)} د.ت (المصروف : ${(breakdown.spentDT || 0).toFixed(2)} د.ت من ${amountDT} د.ت)`
                  : `Budget restant : ${(breakdown.remainingAmountDT || 0).toFixed(2)} DT (Dépensé : ${(breakdown.spentDT || 0).toFixed(2)} DT sur ${amountDT} DT)`}
              </p>
            </div>
          </div>

          {onResetCycle && (
            <button
              onClick={() => {
                if (window.confirm(isTn ? 'تحب تعاود تبدأ من جديد و ترجع كل الوجبات للميزانية الأصلية ؟' : 'Voulez-vous réinitialiser les repas cuisinés pour démarrer une nouvelle période ?')) {
                  onResetCycle();
                }
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-700 hover:bg-stone-100 border border-stone-200 transition cursor-pointer self-start sm:self-center shadow-2xs"
            >
              ↺ {isTn ? 'دورة جديدة' : 'Nouveau cycle'}
            </button>
          )}
        </div>
      )}

      {/* Interactive Tunisian Leather Wallet with Real Dinars Bills & Receipts */}
      <BudgetWallet
        budgetSettings={budgetSettings}
        language={language}
        onBudgetChange={onBudgetChange}
        totalSpentDT={totalSpentDT}
        remainingBudgetDT={effectiveRemainingBudget}
        cookedCount={cookedCount}
      />

      {/* Control Grid: Period, Amount (up to 1000 DT), People (including 5) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Period selector with clear indicators */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className={`text-xs font-bold text-stone-700 flex items-center gap-1.5 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              {UI_TEXT.periodLabel[language]}
            </label>
            <span className="text-[10px] font-bold text-amber-900 bg-amber-100/70 px-2 py-0.5 rounded-full">
              {breakdown.totalMealsInPeriod} {isTn ? 'وجبة مقدرة' : 'repas calculés'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-stone-100/70 p-1.5 rounded-2xl border border-stone-200/60">
            {periods.map((p) => {
              const isSelected = period === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onBudgetChange({ ...budgetSettings, period: p.id })}
                  className={`p-2 rounded-xl transition cursor-pointer text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white text-stone-900 shadow-xs border border-amber-300'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
                  } ${isTn ? "text-right font-['Cairo',sans-serif]" : ''}`}
                >
                  <span className={`text-xs font-bold ${isSelected ? 'text-amber-950' : 'text-stone-800'}`}>
                    {p.label[language]}
                  </span>
                  <span className={`text-[10px] ${isSelected ? 'text-amber-800 font-semibold' : 'text-stone-400'}`}>
                    {p.subtitle[language]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Amount in Dinars (DT) - Goes up to 1000 DT */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className={`text-xs font-bold text-stone-700 flex items-center gap-1.5 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              <Coins className="w-3.5 h-3.5 text-stone-400" />
              {UI_TEXT.budgetAmountLabel[language]}
            </label>
            <div className="flex items-center gap-1">
              <input
                type="number"
                min="1"
                max="1000"
                step="1"
                value={amountDT}
                onChange={(e) => handleAmountChange(parseFloat(e.target.value))}
                className="w-20 px-2 py-0.5 text-xs font-extrabold text-amber-950 bg-amber-50 rounded-lg border border-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-500 text-right"
              />
              <span className="text-xs font-bold text-amber-900">DT</span>
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="range"
              min="1"
              max="1000"
              step="1"
              value={amountDT}
              onChange={(e) => handleAmountChange(parseFloat(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />

            {/* Quick chips for amounts including 1000 DT */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5">
              {presetAmounts.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleAmountChange(val)}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border transition cursor-pointer whitespace-nowrap ${
                    amountDT === val
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {val} DT
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Number of People - With person 5 proudly included! */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className={`text-xs font-bold text-stone-700 flex items-center gap-1.5 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              <Users className="w-3.5 h-3.5 text-stone-400" />
              {UI_TEXT.peopleCountLabel[language]}
            </label>
            <span className="text-xs font-extrabold text-stone-800 bg-stone-100 px-2 py-0.5 rounded-lg">
              {peopleCount} {peopleCount === 1 ? (isTn ? 'شخص' : 'pers.') : (isTn ? 'عباد' : 'personnes')}
            </span>
          </div>

          <div className="space-y-1.5">
            {/* Direct selector for 1 to 8 people (including 5!) */}
            <div className="grid grid-cols-8 gap-1 bg-stone-100/70 p-1 rounded-2xl border border-stone-200/60">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePeopleChange(num)}
                  className={`py-1.5 text-xs font-bold rounded-xl transition cursor-pointer text-center ${
                    peopleCount === num
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Stepper for larger families (9, 10, 12, etc.) */}
            <div className="flex items-center justify-between px-1 text-[11px] text-stone-500">
              <span>{isTn ? 'عائلة كبيرة ؟' : 'Grande tablée ?'}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePeopleChange(peopleCount - 1)}
                  disabled={peopleCount <= 1}
                  className="w-5 h-5 rounded-md bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 font-bold disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-bold text-xs text-stone-800 w-5 text-center">{peopleCount}</span>
                <button
                  type="button"
                  onClick={() => handlePeopleChange(peopleCount + 1)}
                  disabled={peopleCount >= 15}
                  className="w-5 h-5 rounded-md bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 font-bold disabled:opacity-30 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Result Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col justify-between">
          <span className={`text-[11px] font-semibold text-stone-600 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
            {cookedCount > 0 ? (isTn ? 'الميزانية للوجبة المتبقية' : 'Budget / assiette restante') : UI_TEXT.budgetPerMealResult[language]}
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl sm:text-2xl font-black text-amber-950">
              {(cookedCount > 0 && breakdown.budgetPerRemainingMealPerPerson !== undefined
                ? breakdown.budgetPerRemainingMealPerPerson
                : breakdown.budgetPerMealPerPerson
              ).toFixed(2)}
            </span>
            <span className="text-xs font-bold text-amber-900">DT / assiette</span>
          </div>
          <span className="text-[10px] text-amber-800 font-medium mt-1">
            {cookedCount > 0
              ? (isTn ? `متبقي ${breakdown.remainingMealsInPeriod} وجبات من ${breakdown.initialMealsInPeriod}` : `Sur les ${breakdown.remainingMealsInPeriod} repas restants (${cookedCount} cuisiné${cookedCount > 1 ? 's' : ''})`)
              : (isTn ? 'لكل شخص في كل وجبة' : 'par personne pour chaque repas cuisiné')}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between">
          <span className={`text-[11px] font-semibold text-stone-600 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
            {cookedCount > 0 ? (isTn ? 'الميزانية للطبخة المتبقية' : 'Marmite / repas restant') : UI_TEXT.budgetPerMealTotalResult[language]}
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl sm:text-2xl font-black text-stone-900">
              {(cookedCount > 0 && breakdown.budgetPerRemainingMealTotal !== undefined
                ? breakdown.budgetPerRemainingMealTotal
                : breakdown.budgetPerMealTotal
              ).toFixed(2)}
            </span>
            <span className="text-xs font-bold text-stone-600">DT / repas</span>
          </div>
          <span className="text-[10px] text-stone-500 mt-1">
            {isTn ? `مجموع كلفة الطنجرة لـ ${peopleCount} عباد` : `Coût total pour les ${peopleCount} personnes réunies`}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col justify-between">
          <span className={`text-[11px] font-semibold text-emerald-800 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
            {UI_TEXT.estimatedSavings[language]}
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl sm:text-2xl font-black text-emerald-900">
              +{savingsPerMeal.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-emerald-800">DT / repas</span>
          </div>
          <span className="text-[10px] text-emerald-700/80 mt-1">
            {isTn ? 'توفير مقارنة بـ 9.5 د.ت للصحفة في الشارع' : 'vs commande ou resto (~9.5 DT/plat à emporter)'}
          </span>
        </div>
      </div>

      {/* Clear Mathematical Breakdown Explainer */}
      <div className="p-3.5 rounded-2xl bg-stone-50/90 border border-stone-200/80 text-xs text-stone-700 space-y-2">
        <div className="flex items-center justify-between font-bold text-stone-900 pb-1 border-b border-stone-200/60">
          <span className="flex items-center gap-1.5">
            <span>💡</span>
            <span>{UI_TEXT.budgetExplanationHeading[language]}</span>
          </span>
          <span className="text-[11px] text-amber-800 font-semibold">
            {period === 'meal'
              ? (isTn ? 'وجبة واحدة فقط' : '1 seul repas ponctuel')
              : period === 'day'
              ? (isTn ? 'يوم = 1 وجبة رئيسية' : '1 jour = 1 repas planifié')
              : period === 'week'
              ? (isTn ? 'أسبوع = 7 أيام = 7 وجبات' : '1 semaine = 7 jours = 7 repas')
              : (isTn ? 'شهر = 30 يوم = 30 وجبة' : '1 mois = 30 jours = 30 repas')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1">
          <div className="bg-white p-2 rounded-xl border border-stone-200/60">
            <span className="text-stone-400 block font-medium">1. Enveloppe globale</span>
            <span className="font-extrabold text-stone-900 text-xs">{amountDT} DT</span>
            <span className="text-[10px] text-stone-500 block">
              {isTn ? `لـ ${peopleCount} عباد` : `pour toute la famille (${peopleCount} pers.)`}
            </span>
          </div>

          <div className="bg-white p-2 rounded-xl border border-stone-200/60">
            <span className="text-stone-400 block font-medium">2. Division par repas</span>
            <span className="font-extrabold text-stone-900 text-xs">
              {amountDT} ÷ {breakdown.totalMealsInPeriod} = {breakdown.budgetPerMealTotal.toFixed(2)} DT
            </span>
            <span className="text-[10px] text-stone-500 block">
              {isTn ? 'كلفة الطنجرة للوجبة الواحدة' : 'pour préparer la marmite du repas'}
            </span>
          </div>

          <div className="bg-white p-2 rounded-xl border border-amber-200 bg-amber-50/40">
            <span className="text-amber-800 block font-bold">3. Par personne (assiette)</span>
            <span className="font-black text-amber-950 text-xs">
              {breakdown.budgetPerMealTotal.toFixed(2)} ÷ {peopleCount} = {breakdown.budgetPerMealPerPerson.toFixed(2)} DT
            </span>
            <span className="text-[10px] text-amber-800/90 block font-medium">
              {isTn ? 'هذا هو السقف اللي نقارنو بيه الأكلات' : 'seuil de comparaison des recettes ci-dessous'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
