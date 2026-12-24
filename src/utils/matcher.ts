import { Recipe } from '../types';

export interface RecipeMatchResult {
  recipe: Recipe;
  // Ingredients from user's selection that are used
  matchedIngredientIds: string[];
  // Ingredients required by recipe that user hasn't checked
  missingRequiredIds: string[];
  // Ingredients optional in recipe that user has checked
  matchedOptionalIds: string[];
  // Match percentage of required ingredients (0 to 100)
  matchPercentage: number;
  // Is this a complete match where user has all required ingredients?
  isPerfectMatch: boolean;
  // Score used for sorting
  score: number;
}

export function matchRecipes(
  recipes: Recipe[],
  selectedIds: string[]
): RecipeMatchResult[] {
  if (selectedIds.length === 0) {
    return recipes.map((recipe) => ({
      recipe,
      matchedIngredientIds: [],
      missingRequiredIds: recipe.requiredIngredientIds,
      matchedOptionalIds: [],
      matchPercentage: 0,
      isPerfectMatch: false,
      score: 0,
    }));
  }

  const selectedSet = new Set(selectedIds);

  const results: RecipeMatchResult[] = recipes.map((recipe) => {
    const matchedRequired = recipe.requiredIngredientIds.filter((id) =>
      selectedSet.has(id)
    );
    const missingRequired = recipe.requiredIngredientIds.filter(
      (id) => !selectedSet.has(id)
    );
    const matchedOptional = (recipe.optionalIngredientIds || []).filter((id) =>
      selectedSet.has(id)
    );

    const totalUsedFromUser = matchedRequired.length + matchedOptional.length;
    const matchPercentage = Math.round(
      (matchedRequired.length / recipe.requiredIngredientIds.length) * 100
    );
    const isPerfectMatch = missingRequired.length === 0;

    // Scoring formula:
    // - High weight if isPerfectMatch (+100)
    // - Weight per user ingredient used (+30 each)
    // - Penalty for missing required ingredients (-15 each)
    // - Bonus for matching optional ingredients (+10 each)
    let score = 0;
    if (isPerfectMatch) {
      score += 150;
    }
    score += matchedRequired.length * 40;
    score += matchedOptional.length * 15;
    score -= missingRequired.length * 20;

    // Extra bonus if all of user's selected ingredients are used in this recipe
    if (totalUsedFromUser === selectedIds.length && totalUsedFromUser > 0) {
      score += 30;
    }

    return {
      recipe,
      matchedIngredientIds: matchedRequired,
      missingRequiredIds: missingRequired,
      matchedOptionalIds: matchedOptional,
      matchPercentage,
      isPerfectMatch,
      score,
    };
  });

  // Sort by score descending, then by shortest cooking time
  return results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    const aTotalTime = a.recipe.prepTimeMinutes + a.recipe.cookTimeMinutes;
    const bTotalTime = b.recipe.prepTimeMinutes + b.recipe.cookTimeMinutes;
    return aTotalTime - bTotalTime;
  });
}
