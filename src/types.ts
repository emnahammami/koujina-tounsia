export type Language = 'fr' | 'tn';

export type IngredientCategory = 'fridge' | 'pantry' | 'vegetables' | 'condiments';

export type AppMode = 'fridge' | 'budget' | 'nutrition';

export interface LocalizedText {
  fr: string;
  tn: string;
}

export interface Ingredient {
  id: string;
  name: LocalizedText;
  category: IngredientCategory;
  emoji: string;
  shelfLifeTip: LocalizedText;
}

export interface RecipeIngredient {
  name: LocalizedText;
  amount: number;
  unit: LocalizedText;
  isStaple?: boolean;
  ingredientId?: string;
  substitution?: LocalizedText;
  optional?: boolean;
}

export interface NutritionInfo {
  calories: number; // kcal
  proteins: number; // grammes
  lipids: number; // lipides (graisses) en grammes
  carbs: number; // glucides en grammes
  fiber: number; // fibres en grammes
}

export type NutritionPerServing = NutritionInfo;

export interface WorldOrigin {
  country: string;
  flag: string;
  cuisineName: LocalizedText;
  tunisianTwist: LocalizedText;
}

export interface Recipe {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  imageUrl?: string;
  category: 'ojja_poelee' | 'tajine_four' | 'kafteji_friture' | 'plat_sauce' | 'salades_entrees' | 'saveurs_du_monde';
  worldOrigin?: WorldOrigin;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: LocalizedText;
  defaultServings: number;
  caloriesPerServing: number;
  costPerServingDT: number; // Coût estimé en Dinars Tunisiens (DT)
  nutritionPerServing: NutritionInfo;
  spiciness: 0 | 1 | 2 | 3; // Harissa level 🌶️
  antiGaspiBadge: LocalizedText;
  antiGaspiTip: LocalizedText;
  requiredIngredientIds: string[];
  optionalIngredientIds?: string[];
  staples: LocalizedText[];
  ingredientsList: RecipeIngredient[];
  steps: {
    fr: string[];
    tn: string[];
  };
  chefNote: LocalizedText;
  substitutions: LocalizedText[];
}

export interface ChefTip {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  wasteItem: LocalizedText;
  solution: LocalizedText;
  emoji: string;
}

/* ================= Budget System Types ================= */

export type BudgetPeriod = 'meal' | 'day' | 'week' | 'month';

export interface BudgetSettings {
  amountDT: number;
  period: BudgetPeriod;
  peopleCount: number;
}

export interface CookedMealRecord {
  id: string;
  recipeId: string;
  recipeTitle: LocalizedText;
  cookedAt: string; // ISO string
  servings: number;
  costPerServingDT: number;
  totalMealCostDT: number;
  mealIndex?: number;
}

/* ================= Nutrition Calculator Types ================= */

export type Gender = 'female' | 'male';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very_active';
export type NutritionGoal = 'maintain' | 'lose_weight' | 'gain_muscle';

export interface UserNutritionProfile {
  gender: Gender;
  age: number;
  weightKg: number;
  heightCm: number;
  activity: ActivityLevel;
  goal: NutritionGoal;
}

export interface CalculatedNutritionNeeds {
  bmr: number; // Métabolisme de base (kcal)
  tdee: number; // Dépense énergétique journalière totale (kcal/jour)
  proteinsGrams: number; // g/jour
  lipidsGrams: number; // g/jour
  carbsGrams: number; // g/jour
  fiberGrams: number; // g/jour
  waterLiters: number; // L/jour
}

/* ================= Shopping List / Courses Types ================= */

export type ShoppingCategory =
  | 'vegetables'
  | 'meat_fish'
  | 'dairy_fridge'
  | 'pantry_grains'
  | 'spices_condiments'
  | 'bakery_beverages'
  | 'household_other';

export interface ShoppingListItem {
  id: string;
  name: LocalizedText;
  category: ShoppingCategory;
  emoji: string;
  amount?: string;
  isChecked: boolean;
  isCustom?: boolean;
  addedAt: string; // ISO
}

/* ================= Market & Ingredients Alert Feed Types ================= */

export type MarketAlertType = 'rupture' | 'high_price' | 'good_deal';

export interface HuggingFaceSpamAnalysis {
  isSpam: boolean;
  spamScore: number; // 0.00 to 1.00
  label: 'HAM' | 'SPAM';
  confidencePercent: number;
  extractedCategory: MarketAlertType;
  extractedLocation?: string;
  verifiedBadge: boolean;
  modelUsed: string;
  summary: string;
  analyzedAt: string;
}

export interface MarketComment {
  id: string;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface MarketAlert {
  id: string;
  ingredientName: string;
  alertType: MarketAlertType;
  governorate: string;
  city: string;
  storeName: string;
  observedPriceDT?: number;
  referencePriceDT?: number;
  severity?: 'critical' | 'moderate' | 'low';
  alternativeTip?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  comment?: string;
  createdAt: string;
  author: string;
  confirmsCount: number;
  disagreesCount: number;
  userVote?: 'confirm' | 'disagree' | null;
  comments: MarketComment[];
  hfAnalysis?: HuggingFaceSpamAnalysis;
}
