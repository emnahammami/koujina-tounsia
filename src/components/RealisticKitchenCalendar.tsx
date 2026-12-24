import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Shuffle,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Plus,
  Coins,
  ShoppingCart,
} from 'lucide-react';
import { Recipe, Language, BudgetSettings } from '../types';
import { MealPlanSummary, PlannedMeal } from '../utils/mealPlanGenerator';
import { getCurrentCalendarPeriodLabel } from '../utils/calendarUtils';
import { getRecipeImage } from '../data/recipeImages';
import { soundManager } from '../utils/audio';

interface RealisticKitchenCalendarProps {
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

export const RealisticKitchenCalendar: React.FC<RealisticKitchenCalendarProps> = ({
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
  const periodLabel = getCurrentCalendarPeriodLabel(budgetSettings.period);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const cookedCount = mealPlanSummary.meals.filter((m) => m.isCooked).length;
  const totalMeals = mealPlanSummary.meals.length;

  return (
    <div className="space-y-6">
      {/* Structure Murale avec Spirales Métalliques Réalistes */}
      <div className="bg-stone-100 rounded-3xl p-3 sm:p-5 border-4 border-stone-300 shadow-2xl relative">
        {/* Spirales métalliques doubles en haut du calendrier mural */}
        <div className="flex justify-center items-center gap-3 sm:gap-4 -mt-7 sm:-mt-9 mb-4 relative z-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-2.5 sm:w-3 h-7 sm:h-9 rounded-full bg-gradient-to-r from-stone-400 via-stone-200 to-stone-500 border border-stone-400 shadow-md" />
              <div className="w-3.5 sm:w-4 h-1.5 bg-stone-700/60 rounded-full mt-0.5 shadow-inner" />
            </div>
          ))}
        </div>

        {/* Page Principale du Calendrier (Papier Cartonné Épais) */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200 relative overflow-hidden">
          {/* Header du Calendrier Mural */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-stone-150">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex flex-col items-center justify-center font-sans shadow-md border border-rose-700">
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {new Date().toLocaleDateString(language === 'tn' ? 'ar-TN' : 'fr-FR', { month: 'short' })}
                </span>
                <span className="text-xl font-black leading-none">{new Date().getDate()}</span>
              </div>
              <div>
                <h3 className={`text-xl sm:text-2xl font-black text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {periodLabel[language]}
                </h3>
                <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                  <span>{isTn ? 'روزنامة المطبخ التونسي الأسبوعية' : 'Semainier Mural de Cuisine Familiale'}</span>
                  <span>•</span>
                  <span className="font-bold text-emerald-700">
                    {cookedCount}/{totalMeals} {isTn ? 'طيبتهم' : 'cuisinés'}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions du calendrier */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  soundManager.playPop(520);
                  onShufflePlan();
                }}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition cursor-pointer flex items-center gap-1.5 shadow-2xs active:scale-95"
              >
                <Shuffle className="w-3.5 h-3.5 text-amber-700" />
                <span>{isTn ? 'بدل الدبارات' : 'Mélanger le menu'}</span>
              </button>

              {onNavigateToCourses && (
                <button
                  type="button"
                  onClick={onNavigateToCourses}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition cursor-pointer flex items-center gap-1.5 shadow-2xs active:scale-95"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{isTn ? 'قائمة المارشي' : 'Liste de courses'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Grille du Semainier Mural : Cases Réelles avec Fiches Recettes et Photos Gourmandes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-5">
            {mealPlanSummary.meals.map((meal, index) => {
              const recipe = meal.recipe;
              const imageUrl = getRecipeImage(recipe.id, recipe.category, recipe.imageUrl);

              return (
                <div
                  key={`${recipe.id}-${index}`}
                  className={`rounded-2xl border-2 transition-all duration-200 overflow-hidden flex flex-col justify-between relative shadow-sm hover:shadow-md ${
                    meal.isCooked
                      ? 'bg-stone-50 border-emerald-300 opacity-90'
                      : 'bg-white border-stone-200 hover:border-amber-400'
                  }`}
                >
                  {/* Badge du Jour du Calendrier */}
                  <div className="bg-stone-100 px-3.5 py-2 border-b border-stone-200 flex items-center justify-between text-xs font-bold">
                    <span className="text-stone-800 flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-rose-600" />
                      <span>{meal.dayLabel ? meal.dayLabel[language] : (isTn ? `يوم ${meal.dayIndex}` : `Jour ${meal.dayIndex}`)}</span>
                      {meal.dateFormatted && (
                        <span className="text-[11px] font-normal text-stone-500">
                          ({meal.dateFormatted[language]})
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-bold text-amber-800">
                      {meal.relativeBadge ? meal.relativeBadge[language] : (isTn ? `وجبة #${meal.mealIndex}` : `Repas #${meal.mealIndex}`)}
                    </span>
                  </div>

                  {/* Photo Culinaire Réelle de la Recette avec Effet d'Instantané */}
                  <div className="relative h-36 w-full overflow-hidden bg-stone-100 group cursor-pointer" onClick={() => onSelectRecipe(recipe)}>
                    <img
                      src={imageUrl}
                      alt={recipe.title[language]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Titre superposé */}
                    <div className="absolute bottom-2 left-3 right-3 text-white">
                      <div className="text-xs font-black drop-shadow-md line-clamp-1">
                        {recipe.title[language]}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-stone-200 drop-shadow-sm font-semibold">
                        <span>⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m</span>
                        <span>•</span>
                        <span>🪙 {(recipe.costPerServingDT || 2.2).toFixed(2)} DT / pers.</span>
                      </div>
                    </div>

                    {/* Tampon Encreur Réel "طاب ✓ / CUISINÉ" */}
                    {meal.isCooked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[1px]">
                        <div className="transform -rotate-12 px-4 py-1.5 rounded-xl border-4 border-emerald-500 bg-emerald-950/80 text-emerald-300 font-black text-sm tracking-widest uppercase shadow-2xl">
                          {isTn ? 'طاب بالصحة ! ✓' : 'CUISINÉ ! ✓'}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer de la case : Bouton Cuisiné & Détail */}
                  <div className="p-3 bg-white flex items-center justify-between gap-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onSelectRecipe(recipe)}
                      className="text-xs font-bold text-stone-700 hover:text-rose-600 transition cursor-pointer"
                    >
                      {isTn ? 'الوصفة كاملة 📖' : 'Voir la fiche 📖'}
                    </button>

                    {onToggleCookedDone && (
                      <button
                        type="button"
                        onClick={() => onToggleCookedDone(recipe, meal.mealIndex)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 active:scale-95 ${
                          meal.isCooked
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-rose-50 hover:text-rose-700'
                            : 'bg-stone-900 hover:bg-stone-800 text-white shadow-2xs'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {meal.isCooked
                            ? isTn ? 'طاب' : 'Fait'
                            : isTn ? 'طيبتو ؟' : 'Valider'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
