import React from 'react';
import { Coins, TrendingDown, Store, Sparkles, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { BudgetPeriod, BudgetSettings, Language } from '../types';
import { UI_TEXT } from '../utils/translations';
import { soundManager } from '../utils/audio';

interface BudgetWalletProps {
  budgetSettings: BudgetSettings;
  language: Language;
  onBudgetChange: (settings: BudgetSettings) => void;
  totalSpentDT?: number;
  remainingBudgetDT?: number;
  cookedCount?: number;
}

export const BudgetWallet: React.FC<BudgetWalletProps> = ({
  budgetSettings,
  language,
  onBudgetChange,
  totalSpentDT = 0,
  remainingBudgetDT,
  cookedCount = 0,
}) => {
  const isTn = language === 'tn';
  const { amountDT, period, peopleCount } = budgetSettings;
  const remaining = remainingBudgetDT !== undefined ? remainingBudgetDT : amountDT;

  // Calculs financiers
  const averageRestoPerMeal = 9.5;
  const daysInPeriod = period === 'month' ? 30 : period === 'week' ? 7 : 1;
  const mealsInPeriod = daysInPeriod;
  const budgetPerMealPerPerson = amountDT / (mealsInPeriod * peopleCount);
  const estimatedSavings = Math.max(0, Math.round((averageRestoPerMeal - budgetPerMealPerPerson) * peopleCount * mealsInPeriod * 10) / 10);

  // Nombre de billets virtuels selon le budget restant
  const bill50Count = Math.min(6, Math.floor(remaining / 50));
  const bill20Count = Math.min(6, Math.floor((remaining % 50) / 20));
  const bill10Count = Math.min(6, Math.floor(((remaining % 50) % 20) / 10));
  const coinsCount = Math.min(5, Math.max(1, Math.floor(((remaining % 10) / 2))));

  const handleAddMoney = (delta: number) => {
    soundManager.playPop(520);
    const newAmount = Math.max(5, Math.min(1000, amountDT + delta));
    onBudgetChange({ ...budgetSettings, amountDT: newAmount });
  };

  return (
    <div className="bg-gradient-to-b from-stone-900 via-stone-850 to-stone-950 text-white rounded-3xl p-5 sm:p-7 border border-stone-800 shadow-2xl relative overflow-hidden space-y-6">
      {/* Texture douce de cuir patiné en fond */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header du Wallet avec bouton pression en laiton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-800 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center text-2xl shadow-inner">
            👛
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className={`text-lg sm:text-xl font-black text-amber-100 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                {isTn ? 'بزطام الكوجينة التونسية (Wallet)' : 'Portefeuille Réel & Billets en Dinars'}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold uppercase">
                {period === 'month' ? 'Mensuel' : period === 'week' ? 'Semainier' : 'Quotidien'}
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              {isTn
                ? 'فلوس السوق بالدينار التونسي، محسوبة بالمليم والوجبة لتفادي المصاريف الزايدة.'
                : 'Votre budget liquide réservé au marché, ventilé en billets de 10, 20 et 50 DT.'}
            </p>
          </div>
        </div>

        {/* Boutons d'ajustement rapide des billets */}
        <div className="flex items-center gap-1.5 self-start sm:self-center">
          <span className="text-[11px] font-bold text-stone-400 mr-1">
            {isTn ? 'زيد فلوس :' : 'Billets :'}
          </span>
          <button
            type="button"
            onClick={() => handleAddMoney(10)}
            className="px-2.5 py-1.5 rounded-xl bg-blue-900/60 hover:bg-blue-800 text-blue-200 border border-blue-500/40 text-xs font-black transition cursor-pointer shadow-sm active:scale-95 flex items-center gap-1"
            title="+10 Dinars"
          >
            <span>+10</span>
            <span className="text-[10px]">DT</span>
          </button>
          <button
            type="button"
            onClick={() => handleAddMoney(20)}
            className="px-2.5 py-1.5 rounded-xl bg-rose-900/60 hover:bg-rose-800 text-rose-200 border border-rose-500/40 text-xs font-black transition cursor-pointer shadow-sm active:scale-95 flex items-center gap-1"
            title="+20 Dinars"
          >
            <span>+20</span>
            <span className="text-[10px]">DT</span>
          </button>
          <button
            type="button"
            onClick={() => handleAddMoney(50)}
            className="px-2.5 py-1.5 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 text-xs font-black transition cursor-pointer shadow-sm active:scale-95 flex items-center gap-1"
            title="+50 Dinars"
          >
            <span>+50</span>
            <span className="text-[10px]">DT</span>
          </button>
        </div>
      </div>

      {/* Le Portefeuille en Cuir Virtuel (Design Squeuomorphique Réaliste) */}
      <div className="relative z-10 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 rounded-3xl p-5 sm:p-7 border-2 border-amber-600/40 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
        {/* Couture sellier dorée autour du portefeuille */}
        <div className="absolute inset-2 rounded-2xl border border-dashed border-amber-400/40 pointer-events-none" />

        {/* Bouton pression en laiton patiné */}
        <div className="absolute top-4 right-5 w-6 h-6 rounded-full bg-gradient-to-tr from-amber-600 via-amber-300 to-amber-500 shadow-md border border-amber-200 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-amber-800 shadow-inner" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Section 1 : Solde Restant & Billets de Banque Tunisiens Réalistes */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
                  {isTn ? 'الفلوس اللي قعدت في الجيب' : 'Solde liquide disponible'}
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-amber-100 tracking-tight">
                    {remaining.toFixed(2)}
                  </span>
                  <span className="text-xl font-bold text-amber-400">DT</span>
                  <span className="text-xs text-stone-400 font-medium ml-2">
                    / {amountDT.toFixed(2)} DT {isTn ? 'المجموع' : 'total'}
                  </span>
                </div>
              </div>

              {/* Jauge d'épaisseur du portefeuille */}
              <div className="text-right">
                <div className="text-[11px] text-stone-400 font-semibold mb-1">
                  {isTn ? 'حالة البزطام :' : 'Épaisseur :'}
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  remaining > amountDT * 0.5
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : remaining > 0
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}>
                  {remaining > amountDT * 0.5
                    ? (isTn ? 'مملوء بالبركة 💰' : 'Garni & Confortable 💰')
                    : remaining > 0
                    ? (isTn ? 'متوسط 🪙' : 'Modéré 🪙')
                    : (isTn ? 'فرغ البزطام ! ⚠️' : 'Budget Épuisé ⚠️')}
                </span>
              </div>
            </div>

            {/* Fente des Billets Tunisiens en Relief */}
            <div className="p-3 bg-stone-950/70 rounded-2xl border border-amber-700/50 relative overflow-hidden shadow-inner">
              <div className="text-[10px] uppercase font-bold text-amber-400/80 mb-2 flex items-center justify-between">
                <span>{isTn ? 'توزيعة الفلوس في البزطام :' : 'Compartiment à Billets Tunisiens :'}</span>
                <span>Banque Centrale de Tunisie 🇹🇳</span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {/* Billets de 50 DT (Violet / Vert) */}
                {bill50Count > 0 ? (
                  Array.from({ length: bill50Count }).map((_, idx) => (
                    <div
                      key={`50-${idx}`}
                      className="shrink-0 w-24 h-13 rounded-lg bg-gradient-to-r from-purple-800 via-indigo-700 to-purple-900 border border-purple-400 p-1.5 shadow-md flex flex-col justify-between text-white font-sans transform -rotate-1 hover:rotate-0 transition hover:scale-105 cursor-pointer"
                      title="Billet de 50 Dinars Tunisiens"
                    >
                      <div className="flex items-center justify-between text-[10px] font-black">
                        <span>50 DT</span>
                        <span className="text-[9px] opacity-75">خمسون دينار</span>
                      </div>
                      <div className="text-[9px] text-purple-200 font-mono text-center">BCT • 50</div>
                    </div>
                  ))
                ) : null}

                {/* Billets de 20 DT (Rouge Brique Farhat Hached) */}
                {bill20Count > 0 ? (
                  Array.from({ length: bill20Count }).map((_, idx) => (
                    <div
                      key={`20-${idx}`}
                      className="shrink-0 w-22 h-13 rounded-lg bg-gradient-to-r from-rose-700 via-red-600 to-rose-800 border border-rose-400 p-1.5 shadow-md flex flex-col justify-between text-white font-sans transform rotate-1 hover:rotate-0 transition hover:scale-105 cursor-pointer"
                      title="Billet de 20 Dinars Tunisiens (Farhat Hached)"
                    >
                      <div className="flex items-center justify-between text-[10px] font-black">
                        <span>20 DT</span>
                        <span className="text-[9px] opacity-75">عشرون دينار</span>
                      </div>
                      <div className="text-[9px] text-rose-200 font-mono text-center">BCT • 20</div>
                    </div>
                  ))
                ) : null}

                {/* Billets de 10 DT (Bleu Didon) */}
                {bill10Count > 0 ? (
                  Array.from({ length: bill10Count }).map((_, idx) => (
                    <div
                      key={`10-${idx}`}
                      className="shrink-0 w-20 h-13 rounded-lg bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-800 border border-blue-400 p-1.5 shadow-md flex flex-col justify-between text-white font-sans transform -rotate-2 hover:rotate-0 transition hover:scale-105 cursor-pointer"
                      title="Billet de 10 Dinars Tunisiens (Didon / Chebbi)"
                    >
                      <div className="flex items-center justify-between text-[10px] font-black">
                        <span>10 DT</span>
                        <span className="text-[9px] opacity-75">عشرة دنانير</span>
                      </div>
                      <div className="text-[9px] text-blue-200 font-mono text-center">BCT • 10</div>
                    </div>
                  ))
                ) : null}

                {/* Pièces de monnaie dorées cliquetantes */}
                {Array.from({ length: coinsCount }).map((_, idx) => (
                  <div
                    key={`coin-${idx}`}
                    className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 border border-yellow-200 shadow-md flex items-center justify-center text-amber-950 font-black text-[11px] transform hover:scale-110 transition cursor-pointer"
                    title="Pièce de Dinar Tunisien"
                  >
                    🪙
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2 : Ticket de Caisse Thermique Réaliste du Marché */}
          <div className="lg:col-span-5 bg-stone-100 text-stone-900 rounded-2xl p-4 shadow-xl border-t-4 border-dashed border-stone-400 font-mono text-xs relative transform rotate-1">
            {/* Dentelure en haut du ticket */}
            <div className="text-center pb-2 border-b border-dashed border-stone-300">
              <div className="font-black text-sm tracking-wider uppercase">
                {isTn ? '🧾 تذكرة المارشي التونسي' : '🧾 TICKET MARCHÉ TUNISIE'}
              </div>
              <div className="text-[10px] text-stone-500">
                {period === 'month' ? 'Cycle 30 Jours' : period === 'week' ? 'Semainier 7 Jours' : 'Journée'} • {peopleCount} {isTn ? 'أشخاص' : 'pers.'}
              </div>
            </div>

            <div className="py-2.5 space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span>Budget Alloué :</span>
                <span className="font-bold">{amountDT.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Coût / Repas / Pers :</span>
                <span className="font-bold">{budgetPerMealPerPerson.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between text-rose-700">
                <span>Total Cuisiné (- {cookedCount} repas) :</span>
                <span className="font-bold">-{totalSpentDT.toFixed(2)} DT</span>
              </div>
              <div className="pt-1.5 border-t border-dashed border-stone-300 flex justify-between font-black text-stone-950 text-xs">
                <span>RESTE EN POCHE :</span>
                <span className="text-emerald-700">{remaining.toFixed(2)} DT</span>
              </div>
            </div>

            {/* Économies réalisées vs restaurant */}
            <div className="mt-2 pt-2 border-t border-stone-200 bg-emerald-50 rounded-lg p-2 text-emerald-900 text-[10px]">
              <div className="font-bold flex items-center gap-1">
                <span>💡</span>
                <span>{isTn ? 'ربحك مقارنة بالريستو :' : 'Économie vs Resto / Livraison :'}</span>
              </div>
              <div className="font-black text-xs text-emerald-800 mt-0.5">
                ~ {estimatedSavings.toFixed(1)} DT {isTn ? 'في جيبك !' : 'économisés pour la famille !'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
