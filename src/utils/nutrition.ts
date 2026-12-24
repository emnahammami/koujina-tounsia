import {
  UserNutritionProfile,
  CalculatedNutritionNeeds,
  BudgetPeriod,
  Recipe,
  NutritionPerServing,
} from '../types';

/**
 * Calculateur clinique des besoins nutritionnels quotidiens (Formule Mifflin-St Jeor)
 * Adapté pour le sexe biologique, l'âge, le poids, la taille et le niveau d'activité physique.
 */
export function calculateNutritionNeeds(
  profile: UserNutritionProfile
): CalculatedNutritionNeeds {
  const { gender, age, weightKg, heightCm, activity, goal } = profile;

  // 1. Métabolisme de base (BMR) selon Mifflin-St Jeor
  let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === 'male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }

  // 2. Facteur d'activité physique (Physical Activity Level - PAL)
  let activityMultiplier = 1.2; // Sédentaire (travail de bureau, pas ou peu d'exercice)
  if (activity === 'light') activityMultiplier = 1.375; // Légèrement actif (1-2 séances légères/semaine)
  if (activity === 'moderate') activityMultiplier = 1.55; // Modérément actif (sport 3-4 fois/semaine)
  if (activity === 'very_active') activityMultiplier = 1.725; // Sportif intensif ou travail manuel lourd

  let tdee = Math.round(bmr * activityMultiplier);

  // 3. Ajustement selon l'objectif choisi
  if (goal === 'lose_weight') {
    tdee = Math.max(1200, Math.round(tdee - 380));
  } else if (goal === 'gain_muscle') {
    tdee = Math.round(tdee + 350);
  }

  // 4. Besoins en Protéines (selon poids corporel et niveau sportif)
  let proteinRatio = 1.2; // g/kg pour sédentaire
  if (activity === 'light') proteinRatio = 1.4;
  if (activity === 'moderate') proteinRatio = 1.6;
  if (activity === 'very_active') proteinRatio = 1.9;
  if (goal === 'gain_muscle') proteinRatio = Math.max(proteinRatio, 2.0);

  const proteinsGrams = Math.round(weightKg * proteinRatio);
  const proteinCalories = proteinsGrams * 4;

  // 5. Besoins en Lipides (environ 28% à 30% de la dépense calorique, min 0.85g/kg - huile d'olive)
  const lipidCalories = tdee * 0.28;
  const lipidsGrams = Math.max(Math.round(weightKg * 0.85), Math.round(lipidCalories / 9));

  // 6. Besoins en Glucides (énergie de base)
  const remainingCaloriesForCarbs = Math.max(0, tdee - (proteinCalories + lipidsGrams * 9));
  const carbsGrams = Math.round(remainingCaloriesForCarbs / 4);

  // 7. Fibres alimentaires (recommandation OMS : ~14g par 1000 kcal)
  const fiberGrams = Math.round((tdee / 1000) * 14);

  // 8. Hydratation quotidienne recommandée (eau pure)
  let waterLiters = (weightKg * 35) / 1000;
  if (activity === 'moderate' || activity === 'very_active') {
    waterLiters += 0.6;
  }
  waterLiters = Math.round(waterLiters * 10) / 10;

  return {
    bmr: Math.round(bmr),
    tdee,
    proteinsGrams,
    lipidsGrams,
    carbsGrams,
    fiberGrams,
    waterLiters,
  };
}

export interface NutritionCoverage {
  caloriesPct: number;
  proteinsPct: number;
  lipidsPct: number;
  carbsPct: number;
  fiberPct: number;
  percentCalories: number;
  percentProteins: number;
  percentLipids: number;
  percentCarbs: number;
  percentFiber: number;
}

/**
 * Calcul du pourcentage couvert par une portion de recette par rapport aux besoins journaliers
 */
export function calculateRecipeNutritionCoverage(
  nutrition: NutritionPerServing,
  userProfileOrNeeds: UserNutritionProfile | CalculatedNutritionNeeds
): NutritionCoverage {
  const needs: CalculatedNutritionNeeds =
    'tdee' in userProfileOrNeeds
      ? userProfileOrNeeds
      : calculateNutritionNeeds(userProfileOrNeeds);

  const caloriesPct = Math.min(100, Math.round((nutrition.calories / Math.max(1, needs.tdee)) * 100));
  const proteinsPct = Math.min(100, Math.round((nutrition.proteins / Math.max(1, needs.proteinsGrams)) * 100));
  const lipidsPct = Math.min(100, Math.round((nutrition.lipids / Math.max(1, needs.lipidsGrams)) * 100));
  const carbsPct = Math.min(100, Math.round((nutrition.carbs / Math.max(1, needs.carbsGrams)) * 100));
  const fiberPct = Math.min(100, Math.round((nutrition.fiber / Math.max(1, needs.fiberGrams)) * 100));

  return {
    caloriesPct,
    proteinsPct,
    lipidsPct,
    carbsPct,
    fiberPct,
    percentCalories: caloriesPct,
    percentProteins: proteinsPct,
    percentLipids: lipidsPct,
    percentCarbs: carbsPct,
    percentFiber: fiberPct,
  };
}

/**
 * Convertisseur et décomposition transparente du budget périodique en Dinars Tunisiens
 */
export interface BudgetBreakdownResult {
  daysCount: number;
  mealsPerDay: number;
  totalMealsInPeriod: number;
  totalPortions: number; // totalMealsInPeriod * peopleCount
  budgetPerMealTotal: number; // Montant total pour la marmite à chaque repas (pour toute la tablée)
  budgetPerMealPerPerson: number; // Montant disponible par assiette / par personne
  budgetPerDayTotal: number; // Montant total par jour pour la famille
  budgetPerPersonTotal: number; // Montant total alloué par personne sur toute la période
  // Dynamic fields when meals are marked as Done
  initialAmountDT?: number;
  spentDT?: number;
  remainingAmountDT?: number;
  initialMealsInPeriod?: number;
  cookedMealsCount?: number;
  remainingMealsInPeriod?: number;
  budgetPerRemainingMealTotal?: number;
  budgetPerRemainingMealPerPerson?: number;
}

export function calculateBudgetBreakdown(
  amountDT: number,
  period: BudgetPeriod,
  peopleCount: number,
  spentDT: number = 0,
  cookedMealsCount: number = 0
): BudgetBreakdownResult {
  const safePeople = Math.max(1, peopleCount);

  let daysCount = 1;
  let totalMeals = 1;

  switch (period) {
    case 'meal':
      daysCount = 1;
      totalMeals = 1;
      break;
    case 'day':
      daysCount = 1;
      totalMeals = 1; // 1 repas cuisiné
      break;
    case 'week':
      daysCount = 7;
      totalMeals = 7; // 7 repas pour les 7 jours de la semaine
      break;
    case 'month':
      daysCount = 30;
      totalMeals = 30; // 30 repas pour les 30 jours du mois
      break;
  }

  const safeSpent = Math.max(0, spentDT);
  const remainingAmount = Math.max(0, Math.round((amountDT - safeSpent) * 100) / 100);
  const remainingMeals = Math.max(0, totalMeals - cookedMealsCount);

  const budgetPerMealTotal = amountDT / totalMeals;
  const budgetPerMealPerPerson = budgetPerMealTotal / safePeople;
  const budgetPerDayTotal = amountDT / daysCount;
  const budgetPerPersonTotal = amountDT / safePeople;

  // New remaining budget metrics (allocated across remaining meals, e.g. 29 meals)
  const budgetPerRemainingMealTotal =
    remainingMeals > 0 ? remainingAmount / remainingMeals : 0;
  const budgetPerRemainingMealPerPerson =
    remainingMeals > 0 ? budgetPerRemainingMealTotal / safePeople : 0;

  return {
    daysCount,
    mealsPerDay: 1,
    totalMealsInPeriod: totalMeals,
    totalPortions: totalMeals * safePeople,
    budgetPerMealTotal: Math.round(budgetPerMealTotal * 100) / 100,
    budgetPerMealPerPerson: Math.round(budgetPerMealPerPerson * 100) / 100,
    budgetPerDayTotal: Math.round(budgetPerDayTotal * 100) / 100,
    budgetPerPersonTotal: Math.round(budgetPerPersonTotal * 100) / 100,
    initialAmountDT: amountDT,
    spentDT: safeSpent,
    remainingAmountDT: remainingAmount,
    initialMealsInPeriod: totalMeals,
    cookedMealsCount,
    remainingMealsInPeriod: remainingMeals,
    budgetPerRemainingMealTotal: Math.round(budgetPerRemainingMealTotal * 100) / 100,
    budgetPerRemainingMealPerPerson: Math.round(budgetPerRemainingMealPerPerson * 100) / 100,
  };
}
