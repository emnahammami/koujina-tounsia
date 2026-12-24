import { Recipe, BudgetPeriod, LocalizedText, RecipeIngredient, CookedMealRecord } from '../types';
import { RECIPES_DATA } from '../data/recipesData';
import { INGREDIENTS_DATA } from '../data/ingredientsData';
import { getCalendarDayInfo } from './calendarUtils';

export interface PlannedMeal {
  mealIndex: number; // 1 to 30
  dayIndex: number;  // 1 to 30
  dayLabel: LocalizedText;
  dateFormatted: LocalizedText;
  calendarDate: string;
  relativeBadge: LocalizedText | null;
  recipe: Recipe;
  matchedIngredientIds: string[];
  missingIngredientIds: string[];
  fridgeMatchPercentage: number;
  costPerServingDT: number;
  totalMealCostDT: number; // for peopleCount
  fridgeSavingsDT: number;
  isCooked?: boolean;
  cookedRecord?: CookedMealRecord;
}

export interface MealPlanSummary {
  period: BudgetPeriod;
  initialMealCount: number; // 1, 7, or 30
  targetMealCount: number; // remaining meals count, e.g. 29 for month
  cookedCount: number; // e.g. 1
  peopleCount: number;
  initialBudgetDT: number;
  totalSpentDT: number;
  totalBudgetDT: number; // remaining budget available in DT
  budgetPerRemainingMealDT: number;
  budgetPerRemainingMealPerPersonDT: number;
  totalPlannedCostDT: number;
  fridgeTotalSavingsDT: number;
  budgetDifferenceDT: number; // remaining budget - plannedCost (positive = under budget / savings, negative = over budget)
  isWithinBudget: boolean;
  meals: PlannedMeal[];
  consolidatedMarketList: {
    name: LocalizedText;
    emoji: string;
    totalAmount: number;
    unit: LocalizedText;
    estimatedCostDT: number;
    recipesCount: number;
  }[];
}

const WEEK_DAYS: { fr: string; tn: string }[] = [
  { fr: 'Lundi', tn: 'الإثنين' },
  { fr: 'Mardi', tn: 'الثلاثاء' },
  { fr: 'Mercredi', tn: 'الأربعاء' },
  { fr: 'Jeudi', tn: 'الخميس' },
  { fr: 'Vendredi (Couscous)', tn: 'الجمعة (الكسكسي)' },
  { fr: 'Samedi', tn: 'السبت' },
  { fr: 'Dimanche (Famille)', tn: 'الأحد (العائلة)' },
];

/**
 * Calculates how much money the user saves on a recipe because ingredients are already in the fridge
 */
function calculateFridgeSavingsForRecipe(recipe: Recipe, fridgeIds: string[]): number {
  if (!fridgeIds.length) return 0;
  const fridgeSet = new Set(fridgeIds);
  const matched = recipe.requiredIngredientIds.filter((id) => fridgeSet.has(id));
  if (!matched.length) return 0;

  // Fraction of required ingredients provided by fridge
  const fraction = matched.length / Math.max(1, recipe.requiredIngredientIds.length);
  // Savings estimated on standard portion
  return Math.round(recipe.costPerServingDT * fraction * 0.65 * 100) / 100;
}

/**
 * Generates the strictly requested 1, 7, or 30 meals plan based on Fridge inventory & Budget,
 * dynamically recalculating remaining recipes and budget when meals are marked as Done.
 */
export function generateMealPlan(
  budgetAmountDT: number,
  period: BudgetPeriod,
  peopleCount: number,
  fridgeIngredientIds: string[],
  seedOffset: number = 0,
  cookedRecords: CookedMealRecord[] = []
): MealPlanSummary {
  const safePeople = Math.max(1, peopleCount);

  // 1. Determine strictly the initial total meal count:
  // 1 day / meal -> 1 meal
  // 1 week -> 7 meals
  // 1 month -> 30 meals
  let initialTargetCount = 1;
  if (period === 'week') initialTargetCount = 7;
  if (period === 'month') initialTargetCount = 30;

  // 2. Compute dynamic spent budget and remaining meals:
  // If user cooks 1 meal in a month of 30, remaining meals count becomes 29!
  const totalSpentDT = Math.round(
    cookedRecords.reduce((sum, r) => sum + (r.totalMealCostDT || 0), 0) * 100
  ) / 100;

  const remainingBudgetDT = Math.max(0, Math.round((budgetAmountDT - totalSpentDT) * 100) / 100);
  const cookedCount = cookedRecords.length;
  const remainingMealsCount = Math.max(0, initialTargetCount - cookedCount);

  // Remaining budget per remaining meal target:
  const budgetPerRemainingMealDT =
    remainingMealsCount > 0 ? remainingBudgetDT / remainingMealsCount : 0;
  const budgetPerPersonTarget =
    remainingMealsCount > 0 ? budgetPerRemainingMealDT / safePeople : 0;

  const fridgeSet = new Set(fridgeIngredientIds);

  // 3. Score and sort all recipes according to Fridge Match (Anti-Gaspi first) + Remaining Budget Fit
  const scoredRecipes = RECIPES_DATA.map((recipe) => {
    const matchedRequired = recipe.requiredIngredientIds.filter((id) => fridgeSet.has(id));
    const missingRequired = recipe.requiredIngredientIds.filter((id) => !fridgeSet.has(id));
    const matchedOptional = (recipe.optionalIngredientIds || []).filter((id) => fridgeSet.has(id));

    const fridgePercentage = Math.round(
      (matchedRequired.length / Math.max(1, recipe.requiredIngredientIds.length)) * 100
    );

    // Fridge score: prioritizing dishes that use existing fridge items
    let fridgeScore = matchedRequired.length * 50 + matchedOptional.length * 20;
    if (missingRequired.length === 0 && recipe.requiredIngredientIds.length > 0) {
      fridgeScore += 120; // 100% fridge ready!
    }

    // Budget affinity score with the NEW remaining budget per person
    const costDiff = budgetPerPersonTarget - recipe.costPerServingDT;
    let budgetScore = 0;
    if (costDiff >= 0) {
      // Under or equal to budget
      budgetScore = 40;
    } else {
      // Over budget penalty proportional to gap
      budgetScore = Math.max(-60, Math.round(costDiff * 15));
    }

    const totalScore = fridgeScore + budgetScore;

    return {
      recipe,
      matchedRequired,
      missingRequired,
      fridgePercentage,
      totalScore,
    };
  });

  // Sort best fridge matches first
  scoredRecipes.sort((a, b) => b.totalScore - a.totalScore);

  // 4. Build the full meal schedule (including completed meals and remaining suggested meals)
  const plannedMeals: PlannedMeal[] = [];
  const poolSize = scoredRecipes.length;

  for (let i = 0; i < initialTargetCount; i++) {
    const dayNumber = i + 1;
    const cal = getCalendarDayInfo(i);

    let dayLabel: LocalizedText;
    if (period === 'day' || period === 'meal') {
      dayLabel = {
        fr: `${cal.relativeBadge ? cal.relativeBadge.fr + ' • ' : ''}${cal.dayName.fr} ${cal.dayNumber} ${cal.monthName.fr}`,
        tn: `${cal.relativeBadge ? cal.relativeBadge.tn + ' • ' : ''}${cal.dayName.tn} ${cal.dayNumber} ${cal.monthName.tn}`,
      };
    } else if (period === 'week') {
      dayLabel = {
        fr: `${cal.relativeBadge ? cal.relativeBadge.fr + ' • ' : `Jour ${dayNumber} • `}${cal.dayName.fr} ${cal.dayNumber} ${cal.monthName.fr}`,
        tn: `${cal.relativeBadge ? cal.relativeBadge.tn + ' • ' : `اليوم ${dayNumber} • `}${cal.dayName.tn} ${cal.dayNumber} ${cal.monthName.tn}`,
      };
    } else {
      dayLabel = {
        fr: `Jour ${dayNumber} • ${cal.dayName.fr.slice(0, 3)}. ${cal.dayNumber} ${cal.monthName.fr}`,
        tn: `اليوم ${dayNumber} • ${cal.dayName.tn} ${cal.dayNumber} ${cal.monthName.tn}`,
      };
    }

    const dateFormatted = cal.fullDateLabel;
    const calendarDate = cal.isoDate;
    const relativeBadge = cal.relativeBadge;

    // Check if this meal slot has been marked as cooked/done
    // We check either by explicit mealIndex match or sequential cooked count
    const matchingCookedRecord =
      cookedRecords.find((r) => r.mealIndex === dayNumber) ||
      (i < cookedCount ? cookedRecords[i] : undefined);

    if (matchingCookedRecord) {
      const cookedRecipe =
        RECIPES_DATA.find((r) => r.id === matchingCookedRecord.recipeId) || scoredRecipes[0].recipe;
      const matched = cookedRecipe.requiredIngredientIds.filter((id) => fridgeSet.has(id));
      const missing = cookedRecipe.requiredIngredientIds.filter((id) => !fridgeSet.has(id));
      const fridgePct = Math.round(
        (matched.length / Math.max(1, cookedRecipe.requiredIngredientIds.length)) * 100
      );

      plannedMeals.push({
        mealIndex: dayNumber,
        dayIndex: dayNumber,
        dayLabel,
        dateFormatted,
        calendarDate,
        relativeBadge,
        recipe: cookedRecipe,
        matchedIngredientIds: matched,
        missingIngredientIds: missing,
        fridgeMatchPercentage: fridgePct,
        costPerServingDT: matchingCookedRecord.costPerServingDT,
        totalMealCostDT: matchingCookedRecord.totalMealCostDT,
        fridgeSavingsDT: 0,
        isCooked: true,
        cookedRecord: matchingCookedRecord,
      });
      continue;
    }

    // Recipe selection logic for remaining meals:
    // For Friday: prioritize Couscous if available!
    // Maintain variety so consecutive days don't repeat identical recipes
    let selectedItem: (typeof scoredRecipes)[0];

    if (cal.date.getDay() === 5) {
      const couscousItem = scoredRecipes.find((s) => s.recipe.id.includes('couscous'));
      selectedItem = couscousItem || scoredRecipes[(i + seedOffset) % poolSize];
    } else {
      const pickIndex = (i + seedOffset) % poolSize;
      selectedItem = scoredRecipes[pickIndex];
    }

    const recipe = selectedItem.recipe;
    const matched = selectedItem.matchedRequired;
    const missing = selectedItem.missingRequired;
    const fridgePct = selectedItem.fridgePercentage;

    const baseCost = recipe.costPerServingDT;
    const fridgeSavingPerPerson = calculateFridgeSavingsForRecipe(recipe, fridgeIngredientIds);
    const effectiveCostPerServing = Math.max(0.5, Math.round((baseCost - fridgeSavingPerPerson) * 100) / 100);
    const totalMealCost = Math.round(effectiveCostPerServing * safePeople * 100) / 100;
    const totalFridgeSavings = Math.round(fridgeSavingPerPerson * safePeople * 100) / 100;

    plannedMeals.push({
      mealIndex: dayNumber,
      dayIndex: dayNumber,
      dayLabel,
      dateFormatted,
      calendarDate,
      relativeBadge,
      recipe,
      matchedIngredientIds: matched,
      missingIngredientIds: missing,
      fridgeMatchPercentage: fridgePct,
      costPerServingDT: effectiveCostPerServing,
      totalMealCostDT: totalMealCost,
      fridgeSavingsDT: totalFridgeSavings,
      isCooked: false,
    });
  }

  // 5. Calculate consolidated totals for remaining (un-cooked) meals
  const remainingPlannedMeals = plannedMeals.filter((m) => !m.isCooked);

  const totalPlannedCostDT = Math.round(
    remainingPlannedMeals.reduce((sum, m) => sum + m.totalMealCostDT, 0) * 100
  ) / 100;

  const fridgeTotalSavingsDT = Math.round(
    remainingPlannedMeals.reduce((sum, m) => sum + m.fridgeSavingsDT, 0) * 100
  ) / 100;

  const budgetDifferenceDT = Math.round((remainingBudgetDT - totalPlannedCostDT) * 100) / 100;
  const isWithinBudget = budgetDifferenceDT >= -0.5;

  // 6. Build consolidated shopping list ONLY for the remaining (un-cooked) meals
  const marketMap = new Map<string, {
    name: LocalizedText;
    emoji: string;
    totalAmount: number;
    unit: LocalizedText;
    estimatedCostDT: number;
    recipesCount: number;
  }>();

  remainingPlannedMeals.forEach((meal) => {
    meal.recipe.ingredientsList.forEach((ing) => {
      const ingId = ing.ingredientId || ing.name.fr.toLowerCase();
      if (!fridgeSet.has(ingId)) {
        const existing = marketMap.get(ingId);
        const addedAmount = (ing.amount * safePeople) / meal.recipe.defaultServings;
        const ingData = INGREDIENTS_DATA.find((i) => i.id === ingId);
        const emoji = ingData ? ingData.emoji : '🥕';

        if (existing) {
          existing.totalAmount += Math.round(addedAmount * 10) / 10;
          existing.recipesCount += 1;
        } else {
          marketMap.set(ingId, {
            name: ing.name,
            emoji,
            totalAmount: Math.round(addedAmount * 10) / 10,
            unit: ing.unit,
            estimatedCostDT: 0.8,
            recipesCount: 1,
          });
        }
      }
    });
  });

  const consolidatedMarketList = Array.from(marketMap.values())
    .sort((a, b) => b.recipesCount - a.recipesCount)
    .slice(0, 16);

  return {
    period,
    initialMealCount: initialTargetCount,
    targetMealCount: remainingMealsCount, // e.g. exactly 29 when 1 is done in a 30-day month
    cookedCount,
    peopleCount: safePeople,
    initialBudgetDT: budgetAmountDT,
    totalSpentDT,
    totalBudgetDT: remainingBudgetDT,
    budgetPerRemainingMealDT: Math.round(budgetPerRemainingMealDT * 100) / 100,
    budgetPerRemainingMealPerPersonDT: Math.round(budgetPerPersonTarget * 100) / 100,
    totalPlannedCostDT,
    fridgeTotalSavingsDT,
    budgetDifferenceDT,
    isWithinBudget,
    meals: plannedMeals,
    consolidatedMarketList,
  };
}
