import { BudgetSettings, CookedMealRecord, Recipe } from '../types';

const STORAGE_KEYS = {
  FRIDGE_INGREDIENTS: 'whats_in_my_fridge_ingredients',
  BUDGET_SETTINGS: 'whats_in_my_fridge_budget_settings',
  COOKED_MEALS: 'whats_in_my_fridge_cooked_meals',
  CUSTOM_REPLACEMENTS: 'whats_in_my_fridge_replacements',
  CUSTOM_RECIPES: 'whats_in_my_fridge_custom_recipes',
  FAVORITE_RECIPES: 'whats_in_my_fridge_favorites',
};

const DEFAULT_INGREDIENTS = ['oeufs', 'tomates', 'felfel', 'harissa'];

const DEFAULT_BUDGET: BudgetSettings = {
  amountDT: 15,
  period: 'day',
  peopleCount: 2,
};

/* ================= 1. FRIDGE STORAGE ================= */

export function loadFridgeIngredients(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FRIDGE_INGREDIENTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to read fridge ingredients from localStorage', err);
  }
  return DEFAULT_INGREDIENTS;
}

export function saveFridgeIngredients(ingredients: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FRIDGE_INGREDIENTS, JSON.stringify(ingredients));
  } catch (err) {
    console.warn('Failed to save fridge ingredients', err);
  }
}

export function clearFridgeStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.FRIDGE_INGREDIENTS);
  } catch (err) {
    console.warn('Failed to clear fridge storage', err);
  }
}

/* ================= 2. BUDGET SETTINGS STORAGE (Includes peopleCount) ================= */

export function loadBudgetSettings(): BudgetSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BUDGET_SETTINGS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.amountDT === 'number') {
        return {
          amountDT: Math.max(1, Math.min(1000, Number(parsed.amountDT))),
          period: parsed.period === 'week' || parsed.period === 'month' ? parsed.period : 'day',
          peopleCount: Math.max(1, Math.min(10, Number(parsed.peopleCount) || 2)),
        };
      }
    }
  } catch (err) {
    console.warn('Failed to read budget settings from localStorage', err);
  }
  return DEFAULT_BUDGET;
}

export function saveBudgetSettings(settings: BudgetSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BUDGET_SETTINGS, JSON.stringify(settings));
  } catch (err) {
    console.warn('Failed to save budget settings', err);
  }
}

/* ================= 3. COOKED MEALS & CYCLE STORAGE ================= */

export function loadCookedMeals(): CookedMealRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COOKED_MEALS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to read cooked meals from localStorage', err);
  }
  return [];
}

export function saveCookedMeals(records: CookedMealRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COOKED_MEALS, JSON.stringify(records));
  } catch (err) {
    console.warn('Failed to save cooked meals', err);
  }
}

export function recordMealAsDone(
  recipe: Recipe,
  peopleCount: number,
  period?: 'day' | 'week' | 'month',
  mealIndex?: number,
  existingRecords?: CookedMealRecord[]
): CookedMealRecord[] {
  const current = existingRecords !== undefined ? existingRecords : loadCookedMeals();
  const safePeople = Math.max(1, peopleCount);
  const costPerServing = recipe.costPerServingDT || 1.5;
  const totalMealCost = Math.round(costPerServing * safePeople * 100) / 100;

  const newRecord: CookedMealRecord = {
    id: `${recipe.id}_${Date.now()}`,
    recipeId: recipe.id,
    recipeTitle: recipe.title,
    cookedAt: new Date().toISOString(),
    servings: safePeople,
    costPerServingDT: costPerServing,
    totalMealCostDT: totalMealCost,
    mealIndex,
  };

  const updated = [newRecord, ...current];
  saveCookedMeals(updated);
  return updated;
}

export function removeCookedMealRecord(
  recordIdOrRecipeId: string,
  existingRecords?: CookedMealRecord[]
): CookedMealRecord[] {
  const current = existingRecords !== undefined ? existingRecords : loadCookedMeals();
  const updated = current.filter(
    (r) => r.id !== recordIdOrRecipeId && r.recipeId !== recordIdOrRecipeId
  );
  saveCookedMeals(updated);
  return updated;
}

/**
 * Completely starts a new cycle by clearing all cooked meals and replacements from localStorage!
 */
export function startNewCycle(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.COOKED_MEALS);
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_REPLACEMENTS);
  } catch (err) {
    console.warn('Failed to reset cycle in localStorage', err);
  }
}

export const clearAllCookedMeals = startNewCycle;
export const clearCookedMealHistory = startNewCycle;

/* ================= 4. CUSTOM USER-CREATED RECIPE IDEAS ================= */

export function loadCustomRecipes(): Recipe[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_RECIPES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to read custom recipes from localStorage', err);
  }
  return [];
}

export function saveCustomRecipe(recipe: Recipe): Recipe[] {
  const current = loadCustomRecipes();
  const existingIdx = current.findIndex((r) => r.id === recipe.id);
  let updated: Recipe[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = recipe;
  } else {
    updated = [recipe, ...current];
  }
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_RECIPES, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to save custom recipe to localStorage', err);
  }
  return updated;
}

export function deleteCustomRecipe(recipeId: string): Recipe[] {
  const current = loadCustomRecipes();
  const updated = current.filter((r) => r.id !== recipeId);
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_RECIPES, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to delete custom recipe from localStorage', err);
  }
  return updated;
}

/* ================= 5. FAVORITE RECIPE IDEAS ================= */

export function loadFavoriteRecipeIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITE_RECIPES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to read favorite recipe IDs from localStorage', err);
  }
  return [];
}

export function toggleFavoriteRecipeId(recipeId: string): string[] {
  const current = loadFavoriteRecipeIds();
  let updated: string[];
  if (current.includes(recipeId)) {
    updated = current.filter((id) => id !== recipeId);
  } else {
    updated = [...current, recipeId];
  }
  try {
    localStorage.setItem(STORAGE_KEYS.FAVORITE_RECIPES, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to save favorite recipe IDs to localStorage', err);
  }
  return updated;
}
