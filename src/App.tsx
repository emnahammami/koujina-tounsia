import React, { useState, useMemo, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Coins, Apple, Flame, Utensils, Calendar, Store, Refrigerator, ShoppingCart, Megaphone, Brain } from 'lucide-react';
import { INGREDIENTS_DATA } from './data/ingredientsData';
import { RECIPES_DATA } from './data/recipesData';
import { Recipe, Language, BudgetSettings, UserNutritionProfile, CookedMealRecord } from './types';
import { matchRecipes } from './utils/matcher';
import { soundManager } from './utils/audio';
import { UI_TEXT } from './utils/translations';
import {
  loadFridgeIngredients,
  saveFridgeIngredients,
  clearFridgeStorage,
  loadBudgetSettings,
  saveBudgetSettings,
  loadCookedMeals,
  recordMealAsDone,
  removeCookedMealRecord,
  startNewCycle,
} from './utils/appStorage';
import { generateMealPlan, MealPlanSummary } from './utils/mealPlanGenerator';
import { loadShoppingList } from './utils/shoppingStorage';
import { Header } from './components/Header';
import { FridgeView } from './components/FridgeView';
import { BudgetManagementView } from './components/BudgetManagementView';
import { PlanningCalendarView } from './components/PlanningCalendarView';
import { RecipesCatalogView } from './components/RecipesCatalogView';
import { NutritionView } from './components/NutritionView';
import { ShoppingCoursesView } from './components/ShoppingCoursesView';
import { MarketAlertFeedView } from './components/MarketAlertFeedView';
import { MarketAnalysisMapView } from './components/MarketAnalysisMapView';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import { ChefTipsModal } from './components/ChefTipsModal';

export type NavigationMenuTab = 'fridge' | 'budget' | 'planning' | 'recipes' | 'nutrition' | 'courses' | 'market_alerts' | 'market_analysis';

export default function App() {
  const [language, setLanguage] = useState<Language>('fr');

  // Navigation module tabs - uncluttered dedicated sections
  const [activeTab, setActiveTab] = useState<NavigationMenuTab>('fridge');

  // Fridge ingredients persisted in localStorage
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>(() =>
    loadFridgeIngredients()
  );

  // Budget management state (DT amount, period, peopleCount) persisted in localStorage
  const [budgetSettings, setBudgetSettings] = useState<BudgetSettings>(() =>
    loadBudgetSettings()
  );

  // Nutrition profile state
  const [nutritionProfile, setNutritionProfile] = useState<UserNutritionProfile>({
    gender: 'female',
    age: 28,
    weightKg: 65,
    heightCm: 168,
    activity: 'moderate',
    goal: 'maintain',
  });

  // Cooked meals state persisted in localStorage
  const [cookedMeals, setCookedMeals] = useState<CookedMealRecord[]>(() => loadCookedMeals());
  const [planSeed, setPlanSeed] = useState<number>(0);

  // Shopping list items count for navigation badge
  const [shoppingItemsCount, setShoppingItemsCount] = useState<number>(() => loadShoppingList().length);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isTipsModalOpen, setIsTipsModalOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const isTn = language === 'tn';
  const prevPerfectMatchCount = useRef<number>(0);

  // Update budget settings and persist to localStorage
  const handleBudgetChange = (newSettings: BudgetSettings) => {
    setBudgetSettings(newSettings);
    saveBudgetSettings(newSettings);
  };

  // Toggle meal done status (updates localStorage & remaining budget)
  const handleToggleCookedMeal = (recipe: Recipe, mealIndex?: number) => {
    const isAlreadyCooked = cookedMeals.some(
      (m) => m.recipeId === recipe.id && (mealIndex === undefined || m.mealIndex === mealIndex)
    );

    let updated: CookedMealRecord[];
    if (isAlreadyCooked) {
      const existing = cookedMeals.find(
        (m) => m.recipeId === recipe.id && (mealIndex === undefined || m.mealIndex === mealIndex)
      );
      if (existing) {
        updated = removeCookedMealRecord(existing.id, cookedMeals);
      } else {
        updated = cookedMeals;
      }
      soundManager.playPop(300);
    } else {
      updated = recordMealAsDone(
        recipe,
        budgetSettings.peopleCount,
        budgetSettings.period,
        mealIndex,
        cookedMeals
      );
      soundManager.playSuccessChime();
      try {
        confetti({
          particleCount: 55,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C8102E', '#F59E0B', '#10B981', '#006BA6'],
        });
      } catch (e) {
        // Safe fallback
      }
    }
    setCookedMeals(updated);
  };

  // Completely resets cycle and wipes localStorage history
  const handleResetCookedCycle = () => {
    startNewCycle();
    setCookedMeals([]);
    soundManager.playPop(350);
  };

  useEffect(() => {
    soundManager.enabled = soundEnabled;
  }, [soundEnabled]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundManager.enabled = next;
      if (next) soundManager.playPop(550);
      return next;
    });
  };

  // Fridge ingredient handlers strictly synchronized with localStorage
  const handleToggleIngredient = (id: string) => {
    setSelectedIngredientIds((prev) => {
      const exists = prev.includes(id);
      let updated: string[];
      if (exists) {
        updated = prev.filter((i) => i !== id);
        soundManager.playPop(350);
      } else {
        updated = [...prev, id];
        soundManager.playPop(520);
      }
      saveFridgeIngredients(updated);
      return updated;
    });
  };

  const handleApplyPreset = (ingredientIds: string[]) => {
    setSelectedIngredientIds(ingredientIds);
    saveFridgeIngredients(ingredientIds);
    soundManager.playPop(600);
  };

  const handleRandomPick = () => {
    const commonIds = [
      'oeufs',
      'tomates',
      'khobz_bayet',
      'batata',
      'thon_conserve',
      'felfel',
      'homs',
      'ma9rouna',
      'jebna',
      'rouz',
    ];
    const shuffled = [...commonIds].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, 3);
    setSelectedIngredientIds(picked);
    saveFridgeIngredients(picked);
    soundManager.playPop(650);
  };

  const handleClearAll = () => {
    setSelectedIngredientIds([]);
    clearFridgeStorage();
    soundManager.playPop(280);
  };

  const handleRemoveIngredient = (id: string) => {
    setSelectedIngredientIds((prev) => {
      const updated = prev.filter((i) => i !== id);
      saveFridgeIngredients(updated);
      return updated;
    });
    soundManager.playPop(320);
  };

  // Recipe matching logic for Fridge tab
  const matchedResults = useMemo(() => {
    return matchRecipes(RECIPES_DATA, selectedIngredientIds);
  }, [selectedIngredientIds]);

  const perfectMatchesCount = useMemo(() => {
    return matchedResults.filter((r) => r.isPerfectMatch).length;
  }, [matchedResults]);

  // Dynamic meal plan summary aligned with real current-year calendar
  const mealPlanSummary: MealPlanSummary = useMemo(() => {
    return generateMealPlan(
      budgetSettings.amountDT,
      budgetSettings.period,
      budgetSettings.peopleCount,
      selectedIngredientIds,
      planSeed,
      cookedMeals
    );
  }, [
    budgetSettings.amountDT,
    budgetSettings.period,
    budgetSettings.peopleCount,
    selectedIngredientIds,
    planSeed,
    cookedMeals,
  ]);

  // Auto-scroll active tab into view in navigation bar on mobile/small viewports
  useEffect(() => {
    const tabMap: Record<NavigationMenuTab, string> = {
      fridge: 'nav-tab-fridge',
      budget: 'nav-tab-budget',
      planning: 'nav-tab-planning',
      recipes: 'nav-tab-recipes',
      nutrition: 'nav-tab-nutrition',
      courses: 'nav-tab-courses',
      market_alerts: 'nav-tab-market-alerts',
      market_analysis: 'nav-tab-market-analysis',
    };
    const elId = tabMap[activeTab];
    if (elId) {
      const el = document.getElementById(elId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    if (perfectMatchesCount > prevPerfectMatchCount.current && selectedIngredientIds.length >= 2) {
      soundManager.playSuccessChime();
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#C8102E', '#F59E0B', '#006BA6', '#FFFFFF', '#16A34A'],
        });
      } catch (e) {
        // Safe fallback
      }
    }
    prevPerfectMatchCount.current = perfectMatchesCount;
  }, [perfectMatchesCount, selectedIngredientIds.length]);

  return (
    <div
      dir={isTn ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#120F0D] text-stone-100 font-sans selection:bg-[#C8102E] selection:text-white pb-16 relative overflow-x-hidden"
    >
      {/* Warm Tunisian Culinary Atmosphere: Subtle Harissa & Olive Oil Embers Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[360px] bg-gradient-to-b from-[#C8102E]/10 via-amber-700/5 to-transparent blur-3xl pointer-events-none" />

      {/* Top Header with Authentic Tunisian Culinary Identity */}
      <Header
        selectedCount={selectedIngredientIds.length}
        language={language}
        onLanguageChange={(lang) => {
          setLanguage(lang);
          soundManager.playPop(480);
        }}
        onReset={handleClearAll}
        onOpenTips={() => setIsTipsModalOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onRandomPick={handleRandomPick}
      />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-2 sm:px-3 md:px-5 pt-2 sm:pt-3 space-y-2.5 sm:space-y-3.5 relative z-10">
        {/* Harmonious Culinary Navigation Bar (Unified Tunisian Identity: Rouge Harissa & Ambre) */}
        <nav
          aria-label="Navigation Principale"
          className="flex items-center gap-1 p-0.5 sm:p-1 rounded-xl bg-[#1A1411]/95 border border-stone-800/90 backdrop-blur-xl shadow-md overflow-x-auto scrollbar-none"
        >
          {/* Menu 1: Mon Frigo */}
          <button
            id="nav-tab-fridge"
            onClick={() => {
              setActiveTab('fridge');
              soundManager.playPop(420);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'fridge'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <span className="text-xs">🧊</span>
            <span>{UI_TEXT.navFridge[language]}</span>
            {selectedIngredientIds.length > 0 && (
              <span
                className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                  activeTab === 'fridge'
                    ? 'bg-white/20 text-white font-mono'
                    : 'bg-[#2E241E] text-amber-300 border border-amber-900/40'
                }`}
              >
                {selectedIngredientIds.length}
              </span>
            )}
          </button>

          {/* Menu 2: Mon Budget & Foyer */}
          <button
            id="nav-tab-budget"
            onClick={() => {
              setActiveTab('budget');
              soundManager.playPop(440);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'budget'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Coins className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'budget' ? 'text-amber-300' : 'text-amber-500/80'}`} />
            <span>{UI_TEXT.navBudget[language]}</span>
            <span
              className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                activeTab === 'budget'
                  ? 'bg-white/20 text-white font-mono'
                  : 'bg-[#2E241E] text-amber-300 border border-amber-900/40'
              }`}
            >
              {budgetSettings.amountDT} DT
            </span>
          </button>

          {/* Menu 3: Planning Calendrier */}
          <button
            id="nav-tab-planning"
            onClick={() => {
              setActiveTab('planning');
              soundManager.playPop(460);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'planning'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Calendar className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'planning' ? 'text-amber-300' : 'text-stone-400'}`} />
            <span>{isTn ? 'الجدول' : 'Planning'}</span>
            <span
              className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                activeTab === 'planning'
                  ? 'bg-white/20 text-white font-mono'
                  : 'bg-[#2E241E] text-stone-300 border border-stone-800'
              }`}
            >
              {cookedMeals.length > 0
                ? `${cookedMeals.length} fait`
                : `${mealPlanSummary.initialMealCount} rep.`}
            </span>
          </button>

          {/* Menu 4: Idées Recettes & Marché */}
          <button
            id="nav-tab-recipes"
            onClick={() => {
              setActiveTab('recipes');
              soundManager.playPop(480);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'recipes'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Store className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'recipes' ? 'text-amber-300' : 'text-stone-400'}`} />
            <span>{isTn ? 'الأكلات' : 'Recettes'}</span>
            <span
              className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                activeTab === 'recipes'
                  ? 'bg-white/20 text-white font-mono'
                  : 'bg-[#2E241E] text-stone-300 border border-stone-800'
              }`}
            >
              {RECIPES_DATA.length}
            </span>
          </button>

          {/* Menu 5: Santé & Nutrition */}
          <button
            id="nav-tab-nutrition"
            onClick={() => {
              setActiveTab('nutrition');
              soundManager.playPop(500);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'nutrition'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Apple className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'nutrition' ? 'text-amber-300' : 'text-stone-400'}`} />
            <span>{UI_TEXT.navNutrition[language]}</span>
            <span
              className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                activeTab === 'nutrition'
                  ? 'bg-white/20 text-white font-mono'
                  : 'bg-[#2E241E] text-stone-300 border border-stone-800'
              }`}
            >
              {nutritionProfile.weightKg}kg
            </span>
          </button>

          {/* Menu 6: Courses & Marché */}
          <button
            id="nav-tab-courses"
            onClick={() => {
              setActiveTab('courses');
              soundManager.playPop(520);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'courses'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <ShoppingCart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'courses' ? 'text-amber-300' : 'text-stone-400'}`} />
            <span>{UI_TEXT.navCourses[language]}</span>
            <span
              className={`text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-bold ${
                activeTab === 'courses'
                  ? 'bg-white/20 text-white font-mono'
                  : 'bg-[#2E241E] text-stone-300 border border-stone-800'
              }`}
            >
              {shoppingItemsCount}
            </span>
          </button>

          {/* Menu 7: Fil Info Marché & Ingrédients en Direct */}
          <button
            id="nav-tab-market-alerts"
            onClick={() => {
              setActiveTab('market_alerts');
              soundManager.playPop(540);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'market_alerts'
                ? 'bg-[#C8102E] text-white shadow-sm font-black'
                : 'text-stone-400 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Megaphone className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'market_alerts' ? 'text-amber-300' : 'text-amber-500/80'}`} />
            <span>{isTn ? 'فيل أنفو' : 'Fil Info'}</span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
            </span>
          </button>

          {/* Menu 8: Observatoire & Carte Vectorielle IA (Hugging Face) */}
          <button
            id="nav-tab-market-analysis"
            onClick={() => {
              setActiveTab('market_analysis');
              soundManager.playPop(560);
            }}
            className={`shrink-0 sm:flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg font-bold text-[10px] sm:text-xs transition cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 active:scale-95 whitespace-nowrap ${
              activeTab === 'market_analysis'
                ? 'bg-[#C8102E] text-white shadow-sm font-black ring-1 ring-amber-400/60'
                : 'text-stone-300 hover:text-white hover:bg-[#251D18]'
            } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
          >
            <Brain className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${activeTab === 'market_analysis' ? 'text-amber-300' : 'text-amber-400'}`} />
            <span>{isTn ? 'خريطة تونس' : 'Carte Tunisie'}</span>
            <span className="text-[8px] sm:text-[9px] px-1 py-0.2 rounded-full font-black bg-amber-500/30 text-amber-300 border border-amber-500/50">
              24
            </span>
          </button>
        </nav>

        {/* ================= VIEW 1: MON FRIGO & ANTI-GASPI ================= */}
        {activeTab === 'fridge' && (
          <FridgeView
            language={language}
            selectedIngredientIds={selectedIngredientIds}
            matchedResults={matchedResults}
            perfectMatchesCount={perfectMatchesCount}
            onToggleIngredient={handleToggleIngredient}
            onApplyPreset={handleApplyPreset}
            onRemoveIngredient={handleRemoveIngredient}
            onClearAll={handleClearAll}
            onSelectRecipe={(recipe) => {
              setSelectedRecipe(recipe);
              soundManager.playPop(580);
            }}
          />
        )}

        {/* ================= VIEW 2: GESTION DU BUDGET & FOYER ================= */}
        {activeTab === 'budget' && (
          <BudgetManagementView
            language={language}
            budgetSettings={budgetSettings}
            onBudgetChange={handleBudgetChange}
            cookedMeals={cookedMeals}
            onResetCycle={handleResetCookedCycle}
            onGoToPlanning={() => {
              setActiveTab('planning');
              soundManager.playPop(460);
            }}
          />
        )}

        {/* ================= VIEW 3: PLANNING CALENDRIER (ANNÉE RÉELLE) ================= */}
        {activeTab === 'planning' && (
          <PlanningCalendarView
            language={language}
            budgetSettings={budgetSettings}
            mealPlanSummary={mealPlanSummary}
            selectedIngredientIds={selectedIngredientIds}
            onSelectRecipe={(recipe) => {
              setSelectedRecipe(recipe);
              soundManager.playPop(580);
            }}
            onShufflePlan={() => {
              setPlanSeed((s) => s + 1);
              soundManager.playPop(450);
            }}
            onReplaceMeal={(mealIndex, newRecipe) => {
              // Option to replace a meal
            }}
            onToggleCookedDone={handleToggleCookedMeal}
            onResetCycle={handleResetCookedCycle}
            onNavigateToCourses={() => {
              setActiveTab('courses');
              soundManager.playPop(520);
            }}
          />
        )}

        {/* ================= VIEW 4: CATALOGUE DE RECETTES DU MARCHÉ ================= */}
        {activeTab === 'recipes' && (
          <RecipesCatalogView
            language={language}
            budgetSettings={budgetSettings}
            selectedIngredientIds={selectedIngredientIds}
            onSelectRecipe={(recipe) => {
              setSelectedRecipe(recipe);
              soundManager.playPop(580);
            }}
            onToggleIngredient={handleToggleIngredient}
            onNavigateToFridge={() => {
              setActiveTab('fridge');
              soundManager.playPop(480);
            }}
          />
        )}

        {/* ================= VIEW 5: BESOINS NUTRITIONNELS ================= */}
        {activeTab === 'nutrition' && (
          <NutritionView
            language={language}
            nutritionProfile={nutritionProfile}
            onProfileChange={setNutritionProfile}
            onSelectRecipe={(recipe) => {
              setSelectedRecipe(recipe);
              soundManager.playPop(580);
            }}
          />
        )}

        {/* ================= VIEW 6: GESTION DES COURSES & PARTAGE FAMILIAL ================= */}
        {activeTab === 'courses' && (
          <ShoppingCoursesView
            language={language}
            fridgeIngredientIds={selectedIngredientIds}
            onNavigateToFridge={() => {
              setActiveTab('fridge');
              soundManager.playPop(420);
            }}
            onItemCountChange={(count) => setShoppingItemsCount(count)}
          />
        )}

        {/* ================= VIEW 7: FIL INFO MARCHÉ & INGRÉDIENTS EN DIRECT ================= */}
        {activeTab === 'market_alerts' && (
          <MarketAlertFeedView
            language={language}
            onNavigateToMap={() => {
              setActiveTab('market_analysis');
              soundManager.playPop(560);
            }}
          />
        )}

        {/* ================= VIEW 8: OBSERVATOIRE ET ANALYSE MARCHÉ IA HUGGING FACE ================= */}
        {activeTab === 'market_analysis' && (
          <MarketAnalysisMapView language={language} />
        )}
      </main>

      {/* Detail Recipe Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          language={language}
          budgetSettings={budgetSettings}
          nutritionProfile={nutritionProfile}
          isCooked={cookedMeals.some((m) => m.recipeId === selectedRecipe.id)}
          onToggleCooked={(recipe) => {
            handleToggleCookedMeal(recipe);
          }}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {/* Chef Tips Modal */}
      {isTipsModalOpen && (
        <ChefTipsModal
          language={language}
          onClose={() => setIsTipsModalOpen(false)}
        />
      )}
    </div>
  );
}

