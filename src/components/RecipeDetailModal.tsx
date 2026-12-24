import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  Flame,
  Users,
  Copy,
  Share2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Lightbulb,
  ChefHat,
  Check,
  Coins,
  Apple,
  ShoppingCart,
} from 'lucide-react';
import { Recipe, Language, BudgetSettings, UserNutritionProfile, ShoppingListItem } from '../types';
import { soundManager } from '../utils/audio';
import { UI_TEXT } from '../utils/translations';
import { calculateRecipeNutritionCoverage } from '../utils/nutrition';
import { loadShoppingList, saveShoppingList } from '../utils/shoppingStorage';
import { getRecipeImage } from '../data/recipeImages';
import { SocialShareModal } from './SocialShareModal';
import { VirtualCookingSimulator } from './VirtualCookingSimulator';

interface RecipeDetailModalProps {
  recipe: Recipe;
  language: Language;
  onClose: () => void;
  budgetSettings?: BudgetSettings;
  nutritionProfile?: UserNutritionProfile;
  isCooked?: boolean;
  onToggleCooked?: (recipe: Recipe, servings: number) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  language,
  onClose,
  budgetSettings,
  nutritionProfile,
  isCooked = false,
  onToggleCooked,
}) => {
  const isTn = language === 'tn';
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [servings, setServings] = useState<number>(recipe.defaultServings);
  // Checked ingredients for shopping list and recipe prep (initialized to all recipe ingredients)
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    () => new Set(recipe.ingredientsList.map((_, i) => i))
  );
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);
  const [isVirtualSimulatorOpen, setIsVirtualSimulatorOpen] = useState<boolean>(false);

  // Timer state
  const totalCookSeconds = (recipe.cookTimeMinutes || 5) * 60;
  const [timeLeft, setTimeLeft] = useState<number>(totalCookSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Reset when recipe changes
  useEffect(() => {
    setServings(recipe.defaultServings);
    setCheckedIngredients(new Set(recipe.ingredientsList.map((_, i) => i)));
    setCheckedSteps(new Set());
    setTimeLeft((recipe.cookTimeMinutes || 5) * 60);
    setIsTimerRunning(false);
  }, [recipe]);

  const [addedToShoppingList, setAddedToShoppingList] = useState<boolean>(false);

  // Add ONLY checked ingredients to shopping list
  const handleAddCheckedToShopping = () => {
    if (checkedIngredients.size === 0) {
      alert(
        isTn
          ? 'الرجاء تحديد المكونات التي تنقصك أولاً قبل الإضافة للقضية.'
          : 'Veuillez cocher les ingrédients dont vous avez besoin avant de les ajouter aux courses.'
      );
      return;
    }

    const currentList = loadShoppingList();
    const existingMap = new Map(currentList.map((i) => [i.id, i]));
    const now = new Date().toISOString();

    recipe.ingredientsList.forEach((ing, i) => {
      // ONLY add if checked by the user
      if (checkedIngredients.has(i)) {
        const id = ing.ingredientId || `recipe_ing_${recipe.id}_${i}`;
        if (!existingMap.has(id)) {
          existingMap.set(id, {
            id,
            name: ing.name,
            category: 'vegetables',
            emoji: '🥘',
            amount: `${scaleAmount(ing.amount)} ${ing.unit[language]}`,
            isChecked: false,
            isCustom: true,
            addedAt: now,
          });
        }
      }
    });

    saveShoppingList(Array.from(existingMap.values()));
    setAddedToShoppingList(true);
    soundManager.playSuccessChime();
    setTimeout(() => setAddedToShoppingList(false), 2500);
  };

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            soundManager.playTimerBell();
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const toggleIngredientCheck = (index: number) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
    soundManager.playPop(520);
  };

  const toggleStepCheck = (index: number) => {
    setCheckedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
    soundManager.playPop(600);
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const scaleAmount = (baseAmount: number) => {
    const ratio = servings / recipe.defaultServings;
    const scaled = baseAmount * ratio;
    return Number.isInteger(scaled) ? scaled : scaled.toFixed(1);
  };

  const currentSteps = recipe.steps[language] || recipe.steps.fr;

  const handleCopyRecipe = () => {
    const ingredientsText = recipe.ingredientsList
      .map(
        (ing) =>
          `- ${scaleAmount(ing.amount)} ${ing.unit[language]} ${ing.name[language]} ${ing.optional ? (isTn ? '(اختياري)' : '(facultatif)') : ''}`
      )
      .join('\n');

    const stepsText = currentSteps
      .map((step, idx) => `${idx + 1}. ${step}`)
      .join('\n\n');

    const textToCopy = `🍳 ${recipe.title[language]} (${servings} ${isTn ? 'أشخاص' : 'pers.'})\n${recipe.tagline[language]}\n\n🌱 ${isTn ? 'حيلة ضد التبذير :' : 'ASTUCE ANTI-GASPI :'}\n${recipe.antiGaspiTip[language]}\n\n🛒 ${isTn ? 'المكونات :' : 'INGRÉDIENTS :'}\n${ingredientsText}\n\n👨‍🍳 ${isTn ? 'مراحل التطيب :' : 'ÉTAPES :'}\n${stepsText}\n\n💡 ${isTn ? 'سر الكوجينة :' : 'LE SECRET DU CHEF :'}\n${recipe.chefNote[language]}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const progressPercent = Math.round((checkedSteps.size / currentSteps.length) * 100);

  // Scaled budget
  const costPerPortion = recipe.costPerServingDT || 2.2;
  const totalCost = costPerPortion * servings;

  // Nutrition Coverage
  const nutrition = recipe.nutritionPerServing;
  const coverage = nutritionProfile && nutrition
    ? calculateRecipeNutritionCoverage(nutrition, nutritionProfile)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-amber-200 overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ceramic Zellige Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-amber-500 to-sky-600" />

        {/* Hero Culinary Recipe Photo */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-stone-950">
          <img
            src={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
            alt={recipe.title[language]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-black/20 to-transparent" />

          {/* Close button on image */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-xs transition cursor-pointer shadow-md"
            title={UI_TEXT.closeBtn[language]}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Quick badge on image */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs border border-white/20 font-bold">
              📸 {recipe.category === 'saveurs_du_monde' ? 'Saveurs du Monde x Tunisie' : 'Authentique Cuisine Tunisienne'}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-rose-600 font-bold shadow-sm">
              ⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
            </span>
          </div>
        </div>

        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 pb-4 border-b border-amber-100 flex items-start justify-between gap-4 bg-amber-50/40">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                {recipe.difficulty[language]}
              </span>
              <span className="text-xs text-stone-500 flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5" />
                {isTn ? `تحضير : ${recipe.prepTimeMinutes} دق | تطيب : ${recipe.cookTimeMinutes} دق` : `Prépa : ${recipe.prepTimeMinutes} min | Cuisson : ${recipe.cookTimeMinutes} min`}
              </span>
              <span className="text-xs text-amber-800 font-semibold flex items-center gap-1">
                {'🌶️'.repeat(recipe.spiciness || 1)}
              </span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-bold text-stone-900 leading-tight ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
              {recipe.title[language]}
            </h2>
            <p className={`text-xs sm:text-sm text-stone-600 mt-1 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
              {recipe.tagline[language]}
            </p>

            {/* World Cuisine Badge & Tunisian Twist */}
            {recipe.worldOrigin && (
              <div className="mt-2.5 p-3 rounded-2xl bg-gradient-to-r from-sky-50 via-amber-50/50 to-rose-50/40 border border-sky-200/80 flex items-start gap-3">
                <span className="text-2xl shrink-0 mt-0.5">{recipe.worldOrigin.flag}</span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black text-sky-950">
                      {recipe.worldOrigin.cuisineName[language]}
                    </span>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#C8102E] text-white">
                      {isTn ? 'النكهة التونسية 🌶️' : 'Adapté au Goût Tunisien 🌶️'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                    <strong className="text-stone-900">{isTn ? 'اللمسة التونسية : ' : 'Le Twist Tunisien : '}</strong>
                    {recipe.worldOrigin.tunisianTwist[language]}
                  </p>
                </div>
              </div>
            )}

            {onToggleCooked && (
              <button
                type="button"
                onClick={() => {
                  onToggleCooked(recipe, servings);
                  soundManager.playSuccessChime();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer mt-2.5 active:scale-95 shadow-2xs ${
                  isCooked
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-rose-50 hover:text-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <span>{isCooked ? '✓' : '🍳'}</span>
                <span>
                  {isCooked
                    ? (isTn ? 'تم طبخها (إلغاء)' : 'Déjà cuisiné (Annuler)')
                    : (isTn ? `طبخت الوجبة ! (Done • -${(recipe.costPerServingDT * servings).toFixed(2)} د.ت)` : `Cuisiné ! (Done • -${(recipe.costPerServingDT * servings).toFixed(2)} DT)`)}
                </span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-800 hover:bg-stone-200/60 transition cursor-pointer flex-shrink-0"
            aria-label="Fermer la recette"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-stone-800">
          {/* Combined Anti-gaspi, Budget & Nutrition Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* 1. Anti-gaspi Tip */}
            <div className="sm:col-span-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200/80 text-amber-950 flex items-start gap-3 shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-xs">
                🌱
              </div>
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider text-rose-900 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                  {isTn ? 'حيلة كوجينة أومي سيسي ضد التبذير' : "L'Astuce Anti-Gaspillage Tunisienne"}
                </h4>
                <p className={`text-xs sm:text-sm mt-0.5 text-stone-800 leading-relaxed ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                  {recipe.antiGaspiTip[language]}
                </p>
              </div>
            </div>

            {/* 2. Budget & Cost Breakdown */}
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Coins className="w-3.5 h-3.5 text-amber-600" />
                <span>{isTn ? 'كلفة الدبارة :' : 'Coût estimé :'}</span>
              </div>
              <div className="mt-1.5">
                <div className="text-lg font-black text-amber-950">
                  {totalCost.toFixed(2)} DT
                </div>
                <div className="text-[11px] text-stone-500">
                  ({costPerPortion.toFixed(2)} DT / {isTn ? 'صحفة' : 'pers.'})
                </div>
              </div>
            </div>

            {/* 3. Nutrition Summary */}
            <div className="sm:col-span-2 p-3 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-stone-700">
                <span className="flex items-center gap-1.5">
                  <Apple className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isTn ? 'المعلومات الغذائية (لكل صحفة) :' : 'Valeurs nutritionnelles (par portion) :'}</span>
                </span>
                {coverage && (
                  <span className="text-[11px] font-semibold text-rose-700">
                    {coverage.percentProteins}% {isTn ? 'من بروتينك' : 'des protéines'}
                  </span>
                )}
              </div>
              {nutrition && (
                <div className="grid grid-cols-4 gap-2 mt-1.5 text-center">
                  <div className="bg-white p-1.5 rounded-xl border border-stone-200/60">
                    <span className="text-[10px] text-stone-400 block font-semibold">Calories</span>
                    <span className="text-xs font-black text-stone-900">{nutrition.calories}</span>
                  </div>
                  <div className="bg-white p-1.5 rounded-xl border border-stone-200/60">
                    <span className="text-[10px] text-blue-600 block font-semibold">Protéines</span>
                    <span className="text-xs font-black text-blue-950">{nutrition.proteins}g</span>
                  </div>
                  <div className="bg-white p-1.5 rounded-xl border border-stone-200/60">
                    <span className="text-[10px] text-amber-700 block font-semibold">Lipides</span>
                    <span className="text-xs font-black text-amber-950">{nutrition.lipids}g</span>
                  </div>
                  <div className="bg-white p-1.5 rounded-xl border border-stone-200/60">
                    <span className="text-[10px] text-emerald-600 block font-semibold">Fibres</span>
                    <span className="text-xs font-black text-emerald-950">{nutrition.fiber}g</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cooking Controls Row: Servings & Kitchen Timer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Servings Adjuster */}
            <div className="p-3.5 rounded-2xl bg-stone-50/90 border border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-stone-600" />
                <span className={`text-xs sm:text-sm font-bold text-stone-800 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                  {UI_TEXT.servingsLabel[language]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setServings((prev) => Math.max(1, prev - 1))}
                  className="w-7 h-7 rounded-lg bg-white border border-stone-200 text-stone-700 font-bold hover:bg-stone-100 flex items-center justify-center transition cursor-pointer active:scale-95"
                >
                  -
                </button>
                <span className="font-bold text-sm w-7 text-center">{servings}</span>
                <button
                  onClick={() => setServings((prev) => Math.min(8, prev + 1))}
                  className="w-7 h-7 rounded-lg bg-white border border-stone-200 text-stone-700 font-bold hover:bg-stone-100 flex items-center justify-center transition cursor-pointer active:scale-95"
                >
                  +
                </button>
              </div>
            </div>

            {/* Kitchen Timer */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/90 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-700" />
                <span className={`text-xs font-bold text-amber-950 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                  {UI_TEXT.timerLabel[language]}
                </span>
                <span className="font-mono font-black text-sm text-rose-700">
                  {formatTimer(timeLeft)}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsTimerRunning((r) => !r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                    isTimerRunning
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-200 text-amber-950 hover:bg-amber-300'
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isTimerRunning ? (isTn ? 'وقف' : 'Pause') : (isTn ? 'ابدأ' : 'Start')}</span>
                </button>
                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimeLeft((recipe.cookTimeMinutes || 5) * 60);
                  }}
                  className="p-1 rounded-lg text-amber-800 hover:bg-amber-200 transition cursor-pointer"
                  title="Réinitialiser"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Virtual Cooking Learning Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/5 border-2 border-amber-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 text-white flex items-center justify-center font-black text-lg shadow-sm">
                🎓
              </div>
              <div>
                <h4 className={`text-sm font-black text-stone-900 flex items-center gap-2 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  <span>{isTn ? 'ورشة الطبخ التفاعلي (طيّب افتراضياً)' : 'Atelier d’Apprentissage Virtuel'}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 font-bold uppercase">
                    {isTn ? 'جديد' : 'Interactif'}
                  </span>
                </h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  {isTn
                    ? 'جرب طيّب هذه الدبارة افتراضياً مع التحكم في قوة النار، التوقيت، وأسرار التفويرة'
                    : 'Cuisinez cette recette pas-à-pas avec simulation de feu, minuteurs et secrets de grand-mère'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsVirtualSimulatorOpen(true);
                soundManager.playPop(520);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white font-black text-xs transition cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isTn ? 'ابدأ الطبخ الافتراضي' : 'Lancer l’Atelier Virtuel'}</span>
            </button>
          </div>

          {/* Ingredients Section */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <h4 className={`text-sm font-bold uppercase tracking-wider text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {UI_TEXT.ingredientsTitle[language]} ({servings} {isTn ? 'أشخاص' : 'pers.'})
                </h4>
                <span className="text-xs text-stone-500 font-medium">
                  {checkedIngredients.size}/{recipe.ingredientsList.length} {isTn ? 'محددة' : 'cochés'}
                </span>
              </div>

              {/* Quick selectors & Add ONLY checked to shopping list button */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setCheckedIngredients(new Set(recipe.ingredientsList.map((_, i) => i)));
                    soundManager.playPop(400);
                  }}
                  className="text-[11px] font-bold text-stone-500 hover:text-stone-800 underline transition cursor-pointer"
                >
                  {isTn ? 'تحديد الكل' : 'Tout cocher'}
                </button>
                <span className="text-stone-300">•</span>
                <button
                  type="button"
                  onClick={() => {
                    setCheckedIngredients(new Set());
                    soundManager.playPop(350);
                  }}
                  className="text-[11px] font-bold text-stone-500 hover:text-stone-800 underline transition cursor-pointer"
                >
                  {isTn ? 'إلغاء التحديد' : 'Tout décocher'}
                </button>

                <button
                  type="button"
                  onClick={handleAddCheckedToShopping}
                  disabled={checkedIngredients.size === 0}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 active:scale-95 disabled:opacity-50 ${
                    addedToShoppingList
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-amber-500 hover:bg-amber-600 text-stone-950 font-black shadow-xs'
                  }`}
                  title="Ajouter uniquement les ingrédients cochés à votre liste de courses"
                >
                  <ShoppingCart className="w-3.5 h-3.5 text-stone-950" />
                  <span>
                    {addedToShoppingList
                      ? (isTn ? '✓ تمت إضافة المكونات المحددة فقط !' : '✓ Ingrédients cochés ajoutés !')
                      : (isTn
                          ? `إضافة المقادير المحددة فقط (${checkedIngredients.size}) للقضية`
                          : `Ajouter les ingrédients cochés (${checkedIngredients.size}) aux courses`)}
                  </span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredientsList.map((ing, idx) => {
                const isChecked = checkedIngredients.has(idx);
                return (
                  <label
                    key={idx}
                    onClick={() => toggleIngredientCheck(idx)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer select-none transition ${
                      isChecked
                        ? 'bg-amber-50/50 border-amber-300 text-stone-900 font-medium'
                        : 'bg-stone-50/60 border-stone-200 text-stone-400'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center transition ${
                        isChecked
                          ? 'bg-amber-500 text-stone-950'
                          : 'border border-stone-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className={`flex-1 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                      <strong className="font-bold text-stone-900">
                        {scaleAmount(ing.amount)} {ing.unit[language]}
                      </strong>{' '}
                      {ing.name[language]} {ing.optional && <span className="text-stone-400">{isTn ? '(اختياري)' : '(facultatif)'}</span>}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Steps with Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className={`text-sm font-bold uppercase tracking-wider text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                {UI_TEXT.stepsTitle[language]}
              </h4>
              <span className="text-xs font-bold text-rose-700">
                {progressPercent}% {isTn ? 'كملت' : 'terminé'}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-3">
              {currentSteps.map((step, idx) => {
                const isDone = checkedSteps.has(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStepCheck(idx)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 select-none ${
                      isDone
                        ? 'bg-rose-50/30 border-rose-200 text-stone-400'
                        : 'bg-white border-stone-200 hover:border-amber-300'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition ${
                        isDone
                          ? 'bg-rose-600 text-white'
                          : 'bg-amber-100 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDone ? 'line-through text-stone-400' : 'text-stone-700'
                      } ${isTn ? "font-['Cairo',sans-serif]" : ''}`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chef Secrets & Substitutions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {/* Chef Secret */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 text-xs">
              <div className="flex items-center gap-1.5 font-bold mb-1 text-amber-900">
                <ChefHat className="w-4 h-4 text-rose-600" />
                <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>{UI_TEXT.chefSecretTitle[language]}</span>
              </div>
              <p className={`leading-relaxed text-amber-900 ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                {recipe.chefNote[language]}
              </p>
            </div>

            {/* Substitutions */}
            <div className="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-200 text-sky-950 text-xs">
              <div className="flex items-center gap-1.5 font-bold mb-1 text-sky-900">
                <Lightbulb className="w-4 h-4 text-sky-600" />
                <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>{UI_TEXT.substitutionsTitle[language]}</span>
              </div>
              <ul className="space-y-1 text-sky-900 list-disc list-inside">
                {recipe.substitutions.map((sub, sIdx) => (
                  <li key={sIdx} className={`leading-relaxed ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                    {sub[language]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-amber-100 bg-stone-50 flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSocialModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white transition cursor-pointer shadow-2xs active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isTn ? 'ابعت (WhatsApp • Insta • FB)' : 'Partager (WhatsApp / Insta)'}</span>
            </button>
            <button
              onClick={handleCopyRecipe}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>
                {copied ? UI_TEXT.copiedBtn[language] : UI_TEXT.copyBtn[language]}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {onToggleCooked && (
              <button
                type="button"
                onClick={() => {
                  onToggleCooked(recipe, servings);
                  soundManager.playSuccessChime();
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer shadow-2xs active:scale-95 ${
                  isCooked
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-rose-50 hover:text-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <span>{isCooked ? '✓' : '🍳'}</span>
                <span>
                  {isCooked
                    ? (isTn ? 'تم طبخها (إلغاء)' : 'Déjà cuisiné (Annuler)')
                    : (isTn ? `طبختها ! (Done • -${(recipe.costPerServingDT * servings).toFixed(2)} د.ت)` : `Cuisiné ! (Done • -${(recipe.costPerServingDT * servings).toFixed(2)} DT)`)}
                </span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-stone-900 hover:bg-stone-800 text-white transition cursor-pointer shadow-xs"
            >
              <span className={isTn ? "font-['Cairo',sans-serif]" : ''}>{UI_TEXT.closeBtn[language]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Social Share Modal for WhatsApp, Facebook, Instagram */}
      {showSocialModal && (
        <SocialShareModal
          title={recipe.title[language]}
          subtitle={recipe.tagline[language]}
          imageUrl={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
          shareText={`🍳 *${recipe.title[language]}* (${servings} ${isTn ? 'أشخاص' : 'pers.'})\n${recipe.tagline[language]}\n\n⏱️ Préparation : ${recipe.prepTimeMinutes}m | Cuisson : ${recipe.cookTimeMinutes}m\n🪙 Budget : ${(recipe.costPerServingDT * servings).toFixed(2)} DT\n\n🛒 *Ingrédients :*\n${recipe.ingredientsList.map(ing => `• ${ing.name[language]}: ${scaleAmount(ing.amount)} ${ing.unit[language]}`).join('\n')}\n\n💡 *Astuce Chef :*\n${recipe.chefNote[language]}`}
          language={language}
          onClose={() => setShowSocialModal(false)}
        />
      )}

      {/* Virtual Cooking Learning Simulator Modal */}
      {isVirtualSimulatorOpen && (
        <VirtualCookingSimulator
          recipe={recipe}
          language={language}
          onClose={() => setIsVirtualSimulatorOpen(false)}
        />
      )}
    </div>
  );
};
