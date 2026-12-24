import React, { useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { BudgetSettings, Language, CookedMealRecord, BudgetPeriod } from '../types';
import { calculateBudgetBreakdown } from '../utils/nutrition';
import { soundManager } from '../utils/audio';

interface BudgetManagementViewProps {
  language: Language;
  budgetSettings: BudgetSettings;
  onBudgetChange: (settings: BudgetSettings) => void;
  cookedMeals: CookedMealRecord[];
  onResetCycle: () => void;
  onGoToPlanning?: () => void;
}

export const BudgetManagementView: React.FC<BudgetManagementViewProps> = ({
  language,
  budgetSettings,
  onBudgetChange,
  cookedMeals,
  onResetCycle,
  onGoToPlanning,
}) => {
  const isTn = language === 'tn';
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const totalSpentDT = Math.round(
    cookedMeals.reduce((sum, item) => sum + (item.totalMealCostDT || 0), 0) * 100
  ) / 100;
  const cookedCount = cookedMeals.length;

  const breakdown = calculateBudgetBreakdown(
    budgetSettings.amountDT,
    budgetSettings.period,
    budgetSettings.peopleCount,
    totalSpentDT,
    cookedCount
  );

  const handleAmountChange = (amount: number) => {
    const clamped = Math.max(5, Math.min(1000, amount));
    onBudgetChange({ ...budgetSettings, amountDT: clamped });
  };

  const handlePeriodChange = (period: BudgetPeriod) => {
    soundManager.playPop(420);
    onBudgetChange({ ...budgetSettings, period });
  };

  const handlePeopleChange = (people: number) => {
    soundManager.playPop(460);
    onBudgetChange({
      ...budgetSettings,
      peopleCount: Math.max(1, Math.min(10, people)),
    });
  };

  const handleConfirmReset = () => {
    soundManager.playPop(350);
    onResetCycle();
    setShowConfirmReset(false);
  };

  const targetMealCount =
    budgetSettings.period === 'day' ? 1 : budgetSettings.period === 'week' ? 7 : 30;
  const remainingMeals = Math.max(0, targetMealCount - cookedCount);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Header Bar: Compact Title + Cycle Status */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center text-sm font-black shadow-xs">
            💰
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {isTn ? 'ميزانية الكوجينة والمصروف' : 'Budget Marché & Foyer'}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                {cookedCount > 0
                  ? isTn
                    ? `${cookedCount} وجبة مطبوخة`
                    : `${cookedCount} repas cuisinés`
                  : isTn
                  ? 'دورة جديدة'
                  : 'Nouveau cycle'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {onGoToPlanning && (
            <button
              type="button"
              onClick={onGoToPlanning}
              className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-[#C8102E] hover:bg-rose-700 text-white transition flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
            >
              <span>{isTn ? 'البرنامج' : 'Planning'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}

          {cookedCount > 0 && (
            <button
              type="button"
              onClick={() => setShowConfirmReset(true)}
              className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800 transition flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isTn ? 'إعادة' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Budget Controls (Compact Row) */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Période */}
          <div className="space-y-1">
            <label className="text-[10px] text-stone-400 font-bold block">
              {isTn ? 'المدة :' : 'Période :'}
            </label>
            <div className="grid grid-cols-3 gap-1 bg-[#14100D] p-0.5 rounded-lg border border-stone-800">
              {(['day', 'week', 'month'] as BudgetPeriod[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePeriodChange(p)}
                  className={`py-1 text-[10px] font-bold rounded-md transition cursor-pointer text-center ${
                    budgetSettings.period === p
                      ? 'bg-[#C8102E] text-white font-black'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {p === 'day' ? (isTn ? 'يوم' : '1 Jour') : p === 'week' ? (isTn ? 'جمعة' : 'Semaine') : isTn ? 'شهر' : 'Mois'}
                </button>
              ))}
            </div>
          </div>

          {/* Nombre de personnes */}
          <div className="space-y-1">
            <label className="text-[10px] text-stone-400 font-bold block">
              {isTn ? 'أفراد العائلة :' : 'Personnes au foyer :'}
            </label>
            <div className="flex items-center gap-1 bg-[#14100D] p-0.5 rounded-lg border border-stone-800 overflow-x-auto scrollbar-none">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePeopleChange(num)}
                  className={`flex-1 min-w-[28px] py-1 text-[10px] font-black rounded-md transition cursor-pointer text-center ${
                    budgetSettings.peopleCount === num
                      ? 'bg-amber-600 text-white'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Montant Budget DT */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] text-stone-400 font-bold">
              <span>{isTn ? 'المبلغ :' : 'Budget alloué :'}</span>
              <span className="text-white font-mono text-xs">{budgetSettings.amountDT} DT</span>
            </div>
            <input
              type="range"
              min={10}
              max={500}
              step={5}
              value={budgetSettings.amountDT}
              onChange={(e) => handleAmountChange(Number(e.target.value))}
              className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex items-center justify-between gap-1 text-[9px] text-stone-500">
              {[20, 50, 100, 200, 350].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleAmountChange(val)}
                  className="px-1.5 py-0.2 rounded bg-stone-900 hover:bg-stone-800 text-stone-400 cursor-pointer"
                >
                  {val} DT
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Financial Breakdown Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1 border-t border-stone-800/80">
          <div className="p-2 rounded-lg bg-[#14100D] border border-stone-800">
            <span className="text-[10px] text-stone-400 block leading-tight">
              {isTn ? 'الميزانية الكلية' : 'Budget Initial'}
            </span>
            <div className="text-xs sm:text-sm font-black text-white font-mono mt-0.5">
              {budgetSettings.amountDT.toFixed(2)} DT
            </div>
          </div>

          <div className="p-2 rounded-lg bg-[#14100D] border border-stone-800">
            <span className="text-[10px] text-rose-400 block leading-tight">
              {isTn ? 'تم صرفه' : 'Dépensé'}
            </span>
            <div className="text-xs sm:text-sm font-black text-rose-300 font-mono mt-0.5">
              {totalSpentDT.toFixed(2)} DT
            </div>
          </div>

          <div className="p-2 rounded-lg bg-[#14100D] border border-stone-800">
            <span className="text-[10px] text-emerald-400 block leading-tight">
              {isTn ? 'المتبقي' : 'Restant'}
            </span>
            <div className="text-xs sm:text-sm font-black text-emerald-300 font-mono mt-0.5">
              {(breakdown.remainingAmountDT ?? Math.max(0, budgetSettings.amountDT - totalSpentDT)).toFixed(2)} DT
            </div>
          </div>

          <div className="p-2 rounded-lg bg-[#14100D] border border-stone-800">
            <span className="text-[10px] text-amber-400 block leading-tight">
              {isTn ? 'للشخص / وجبة' : 'Par assiette'}
            </span>
            <div className="text-xs sm:text-sm font-black text-amber-300 font-mono mt-0.5">
              {breakdown.budgetPerMealPerPerson.toFixed(2)} DT
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Reset Dialog */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#181310] border border-stone-800 rounded-2xl max-w-sm w-full p-4 space-y-3 text-stone-100 shadow-2xl">
            <h4 className="text-sm font-bold text-white">
              {isTn ? 'تأكيد تصفير الدورة ؟' : 'Réinitialiser le cycle ?'}
            </h4>
            <p className="text-xs text-stone-400">
              {isTn ? 'سيتم مسح سجل الوجبات المطبوخة وبدء دورة جديدة.' : 'Cela effacera l’historique des repas cuisinés pour démarrer une nouvelle période.'}
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-stone-400 hover:text-white bg-stone-900 border border-stone-800 cursor-pointer"
              >
                {isTn ? 'إلغاء' : 'Annuler'}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#C8102E] hover:bg-rose-700 cursor-pointer"
              >
                {isTn ? 'تأكيد' : 'Réinitialiser'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
