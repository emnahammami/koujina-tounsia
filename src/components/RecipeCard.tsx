import React from 'react';
import { Clock, Sparkles, ArrowRight, Coins, CheckCircle2, Store, Apple, Flame, AlertCircle, Heart } from 'lucide-react';
import { RecipeMatchResult } from '../utils/matcher';
import { INGREDIENTS_DATA } from '../data/ingredientsData';
import { Language, BudgetSettings, UserNutritionProfile, Recipe } from '../types';
import { UI_TEXT } from '../utils/translations';
import { calculateBudgetBreakdown, calculateRecipeNutritionCoverage } from '../utils/nutrition';
import { getRecipeImage } from '../data/recipeImages';

interface RecipeCardProps {
  matchResult?: RecipeMatchResult;
  result?: RecipeMatchResult;
  language: Language;
  onSelectRecipe?: () => void;
  onSelect?: (recipe: Recipe) => void;
  budgetSettings?: BudgetSettings;
  nutritionProfile?: UserNutritionProfile;
  mode?: 'fridge' | 'budget' | 'nutrition';
  activeBadgeMode?: 'fridge' | 'budget' | 'nutrition';
  isFavorite?: boolean;
  onToggleFavorite?: (recipeId: string) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  matchResult,
  result,
  language,
  onSelectRecipe,
  onSelect,
  budgetSettings,
  nutritionProfile,
  mode = 'fridge',
  activeBadgeMode,
  isFavorite,
  onToggleFavorite,
}) => {
  const actualResult = matchResult || result;
  if (!actualResult) return null;

  const effectiveMode = activeBadgeMode || mode;
  const { recipe, matchedIngredientIds, missingRequiredIds, isPerfectMatch } = actualResult;
  const isTn = language === 'tn';
  const isCustom = recipe.id.startsWith('custom_');

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(recipe);
    } else if (onSelectRecipe) {
      onSelectRecipe();
    }
  };

  const getIngredientName = (id: string) => {
    const found = INGREDIENTS_DATA.find((i) => i.id === id);
    return found ? `${found.emoji} ${found.name[language]}` : id;
  };

  // Budget calculations
  let isUnderBudget = false;
  let budgetDiff = 0;
  let budgetPerMealPerPerson = 0;
  let peopleCount = budgetSettings?.peopleCount || 2;
  let totalMealCostAtMarket = (recipe.costPerServingDT || 0) * peopleCount;

  if (budgetSettings && recipe.costPerServingDT) {
    const breakdown = calculateBudgetBreakdown(
      budgetSettings.amountDT,
      budgetSettings.period,
      budgetSettings.peopleCount
    );
    budgetPerMealPerPerson = breakdown.budgetPerMealPerPerson;
    isUnderBudget = recipe.costPerServingDT <= budgetPerMealPerPerson;
    budgetDiff = recipe.costPerServingDT - budgetPerMealPerPerson;
  }

  // Nutrition coverage if profile is provided
  const coverage = nutritionProfile && recipe.nutritionPerServing
    ? calculateRecipeNutritionCoverage(recipe.nutritionPerServing, nutritionProfile)
    : null;

  return (
    <article
      id={`recipe-card-${recipe.id}`}
      className="bg-white rounded-2xl border border-stone-200/90 hover:border-amber-400/90 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group relative"
    >
      {/* Decorative accent top bar based on active mode */}
      <div
        className={`h-1 w-full ${
          mode === 'budget'
            ? isUnderBudget
              ? 'bg-gradient-to-r from-emerald-600 via-amber-500 to-[#C8102E]'
              : 'bg-gradient-to-r from-amber-500 to-stone-300'
            : mode === 'nutrition'
            ? 'bg-gradient-to-r from-emerald-600 via-amber-500 to-[#C8102E]'
            : isPerfectMatch
            ? 'bg-gradient-to-r from-[#C8102E] via-amber-400 to-[#C8102E]'
            : 'bg-gradient-to-r from-stone-200 to-stone-300 group-hover:from-[#C8102E] group-hover:to-amber-500'
        }`}
      />

      {/* Culinary Recipe Image Banner */}
      <div
        onClick={handleCardClick}
        className="relative h-28 sm:h-32 w-full overflow-hidden bg-stone-100 cursor-pointer"
      >
        <img
          src={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
          alt={recipe.title[language]}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Main Card Body */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Top Metadata Row */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Mode-specific primary badge */}
              {mode === 'budget' ? (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                    isUnderBudget
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-amber-50 text-amber-900 border-amber-300'
                  }`}
                >
                  <Store className="w-3 h-3 text-amber-700" />
                  <span>
                    {isUnderBudget
                      ? isTn
                        ? 'في ميزانيتك بالسوق'
                        : '✓ Dans votre budget marché'
                      : isTn
                      ? `+${budgetDiff.toFixed(2)} د.ت فوق الميزانية`
                      : `+${budgetDiff.toFixed(2)} DT au-dessus`}
                  </span>
                </span>
              ) : mode === 'nutrition' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
                  <Apple className="w-3 h-3 text-amber-700" />
                  <span>
                    {coverage
                      ? `${coverage.percentProteins}% ${isTn ? 'بروتين يومي' : 'protéines / jour'}`
                      : `${recipe.nutritionPerServing?.proteins}g ${isTn ? 'بروتين' : 'protéines'}`}
                  </span>
                </span>
              ) : (
                /* Fridge Mode */
                isPerfectMatch ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    <Sparkles className="w-3 h-3 text-rose-600" />
                    {isTn ? '100% متوفر !' : '100% dans le frigo !'}
                  </span>
                ) : matchedIngredientIds.length > 0 ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                    <span>🎯</span> {matchedIngredientIds.length} {isTn ? 'متوفر' : 'prêts'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-600">
                    {isTn ? 'دبارة ضد التبذير' : 'Idée anti-gaspi'}
                  </span>
                )
              )}

              {/* Market price pill in non-budget mode */}
              {mode !== 'budget' && recipe.costPerServingDT && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50/80 text-amber-900 border border-amber-200/60"
                  title="Coût estimé au marché tunisien"
                >
                  <Coins className="w-3 h-3" />
                  <span>{UI_TEXT.costBadgeLabel(recipe.costPerServingDT, language)}</span>
                </span>
              )}
            </div>

            {/* Time & Spice & Favorite */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
              {isCustom && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">
                  {isTn ? 'فكرتي ✨' : 'Ma Recette ✨'}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-stone-600">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m
              </span>
              <span>•</span>
              <span className="text-rose-600" title={`Piquant : ${recipe.spiciness}/3`}>
                {'🌶️'.repeat(recipe.spiciness || 1)}
              </span>
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(recipe.id);
                  }}
                  className="p-1 rounded-full hover:bg-rose-50 transition cursor-pointer ml-1"
                  title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                >
                  <Heart
                    className={`w-4 h-4 transition ${
                      isFavorite
                        ? 'fill-[#C8102E] text-[#C8102E]'
                        : 'text-stone-300 hover:text-[#C8102E]'
                    }`}
                  />
                </button>
              )}
            </div>
          </div>

          {/* Title & Tagline */}
          <h3
            className={`text-base sm:text-lg font-extrabold text-stone-900 group-hover:text-rose-700 transition leading-snug ${
              isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"
            }`}
          >
            {recipe.title[language]}
          </h3>
          <p className={`text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
            {recipe.tagline[language]}
          </p>

          {/* World Cuisine Badge if applicable */}
          {recipe.worldOrigin && (
            <div className="mt-2.5 p-2 rounded-xl bg-gradient-to-r from-sky-50 via-amber-50/40 to-rose-50/30 border border-sky-200/70 flex items-center gap-2">
              <span className="text-base shrink-0">{recipe.worldOrigin.flag}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-black text-sky-950">
                    {recipe.worldOrigin.cuisineName[language]}
                  </span>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded-sm bg-rose-100 text-rose-800 border border-rose-200">
                    {isTn ? 'ذوق تونسي 🌶️' : 'Goût Tunisien 🌶️'}
                  </span>
                </div>
                <p className="text-[10px] text-stone-600 truncate mt-0.5">
                  {recipe.worldOrigin.tunisianTwist[language]}
                </p>
              </div>
            </div>
          )}

          {/* MODE 1: BUDGET DEDICATED BLOCK */}
          {mode === 'budget' && (
            <div className="mt-3 p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-amber-900/80 block">
                    {isTn ? 'سوم الصحفة في السوق :' : 'Coût réel par assiette :'}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-amber-950">
                      {recipe.costPerServingDT.toFixed(2)}
                    </span>
                    <span className="text-xs font-bold text-amber-900">DT / pers.</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-stone-500 block">
                    {isTn ? `كلفة الطنجرة لـ ${peopleCount} عباد :` : `Marmite (${peopleCount} pers.) :`}
                  </span>
                  <span className="text-sm font-extrabold text-stone-800">
                    {totalMealCostAtMarket.toFixed(2)} DT
                  </span>
                </div>
              </div>

              {/* Budget margin indicator */}
              <div className="pt-1.5 border-t border-amber-200/60 flex items-center justify-between text-[11px]">
                <span className="text-stone-500">
                  {isTn ? `المتاح : ${budgetPerMealPerPerson.toFixed(2)} د.ت/شخص` : `Alloué : ${budgetPerMealPerPerson.toFixed(2)} DT/pers.`}
                </span>
                <span className={`font-bold ${isUnderBudget ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {isUnderBudget
                    ? isTn
                      ? `فاضل +${Math.abs(budgetDiff).toFixed(2)} د.ت`
                      : `Reste +${Math.abs(budgetDiff).toFixed(2)} DT`
                    : isTn
                    ? `ناقص -${budgetDiff.toFixed(2)} د.ت`
                    : `Dépassement +${budgetDiff.toFixed(2)} DT`}
                </span>
              </div>

              {/* Market basket ingredients snippet */}
              <div className="pt-1 border-t border-amber-200/40 text-[11px] text-amber-950 flex items-center justify-between">
                <span className="text-[10px] text-amber-800 font-semibold flex-shrink-0">
                  {isTn ? 'قضية السوق :' : 'Ingrédients souk :'}
                </span>
                <span className="truncate max-w-[190px] text-[10px] font-medium text-stone-600 text-right ml-2">
                  {recipe.requiredIngredientIds.map((id) => getIngredientName(id)).join(' • ')}
                </span>
              </div>
            </div>
          )}

          {/* MODE 2: NUTRITION DEDICATED BLOCK */}
          {mode === 'nutrition' && recipe.nutritionPerServing && (
            <div className="mt-3 p-3 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 space-y-2">
              <div className="grid grid-cols-4 gap-1.5 text-center text-[11px]">
                <div className="bg-white p-1 rounded-xl border border-stone-200/60">
                  <span className="text-[9px] text-stone-400 block font-bold">Calories</span>
                  <span className="font-extrabold text-stone-900">{recipe.nutritionPerServing.calories}</span>
                </div>
                <div className="bg-white p-1 rounded-xl border border-blue-200/60">
                  <span className="text-[9px] text-blue-600 block font-bold">Protéines</span>
                  <span className="font-extrabold text-blue-950">{recipe.nutritionPerServing.proteins}g</span>
                </div>
                <div className="bg-white p-1 rounded-xl border border-amber-200/60">
                  <span className="text-[9px] text-amber-700 block font-bold">Lipides</span>
                  <span className="font-extrabold text-amber-950">{recipe.nutritionPerServing.lipids}g</span>
                </div>
                <div className="bg-white p-1 rounded-xl border border-emerald-200/60">
                  <span className="text-[9px] text-emerald-700 block font-bold">Fibres</span>
                  <span className="font-extrabold text-emerald-950">{recipe.nutritionPerServing.fiber}g</span>
                </div>
              </div>

              {coverage && (
                <div className="space-y-1 pt-1 text-[10px]">
                  <div className="flex justify-between font-semibold text-stone-600">
                    <span>{isTn ? 'تغطية البروتين اليومي :' : 'Apport en protéines journalières :'}</span>
                    <span className="text-[#C8102E] font-bold">{coverage.percentProteins}%</span>
                  </div>
                  <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#C8102E] h-full rounded-full transition-all"
                      style={{ width: `${Math.min(100, coverage.percentProteins)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE 3: FRIDGE DEDICATED BLOCK */}
          {mode === 'fridge' && (
            <>
              {/* Anti-gaspi quote line */}
              <div className="mt-3 flex items-start gap-1.5 text-xs text-stone-600 bg-amber-50/50 p-2 rounded-xl border border-amber-100/80">
                <span className="text-xs flex-shrink-0">🌱</span>
                <p className={`line-clamp-1 leading-snug text-[11px] ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                  <strong className="font-bold text-stone-800">{UI_TEXT.antiGaspiPrefix[language]} </strong>
                  {recipe.antiGaspiBadge[language]}
                </p>
              </div>

              {/* Ingredients Quick Match Indicators */}
              <div className="mt-3 pt-2.5 border-t border-stone-100 space-y-1.5">
                {matchedIngredientIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 text-xs">
                    <span className="text-[11px] font-semibold text-stone-400 mr-1">
                      {isTn ? 'عندك :' : 'Dispo :'}
                    </span>
                    {matchedIngredientIds.map((id) => (
                      <span
                        key={id}
                        className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-800 text-[10px] font-semibold border border-stone-200/60"
                      >
                        {getIngredientName(id)}
                      </span>
                    ))}
                  </div>
                )}

                {missingRequiredIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 text-xs">
                    <span className="text-[11px] font-semibold text-stone-400 mr-1">
                      {isTn ? 'ناقص :' : 'À ajouter :'}
                    </span>
                    {missingRequiredIds.slice(0, 3).map((id) => (
                      <span
                        key={id}
                        className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-900 text-[10px] font-medium border border-amber-200/50"
                      >
                        {getIngredientName(id)}
                      </span>
                    ))}
                    {missingRequiredIds.length > 3 && (
                      <span className="text-[10px] text-stone-400 font-bold">
                        +{missingRequiredIds.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Card Footer Button */}
        <div className="mt-2.5 pt-2 border-t border-stone-100">
          <button
            onClick={handleCardClick}
            className="w-full py-1.5 px-3 rounded-lg font-bold text-xs bg-stone-900 hover:bg-[#C8102E] text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs active:scale-[0.99]"
          >
            <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>{UI_TEXT.cookRecipeBtn[language]}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
};
