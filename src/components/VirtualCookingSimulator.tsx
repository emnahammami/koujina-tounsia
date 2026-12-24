import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Flame,
  Clock,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Award,
  ShoppingCart,
  BookOpen,
  Info,
  Check,
  Play,
  Pause,
  Shuffle,
  Store,
} from 'lucide-react';
import { Recipe, Language } from '../types';
import { RECIPES_DATA } from '../data/recipesData';
import { getRecipeImage } from '../data/recipeImages';
import { soundManager } from '../utils/audio';
import { loadShoppingList, saveShoppingList } from '../utils/shoppingStorage';

interface VirtualCookingSimulatorProps {
  recipe?: Recipe | null;
  language: Language;
  onClose: () => void;
  onSelectRecipe?: (recipe: Recipe) => void;
  onNavigateToCourses?: () => void;
}

type FlameLevel = 'off' | 'low' | 'medium' | 'high';

interface StepActionDetail {
  actionLabel: { fr: string; tn: string };
  actionIcon: string;
  technique: { fr: string; tn: string };
  soundType: 'sizzle' | 'chop' | 'bubble' | 'pop';
  potVisualState: 'empty' | 'oil' | 'spices' | 'sauce' | 'simmering' | 'finished';
}

const STEP_ACTIONS_FALLBACK: StepActionDetail[] = [
  {
    actionLabel: {
      fr: "1. Chauffer l'huile d'olive & faire dorer les oignons",
      tn: '1. سخّن زيت الزيتونة وذبّل البصل والثوم',
    },
    actionIcon: '🫒',
    technique: {
      fr: 'Qliya douce (قليان خفيف) à feu moyen pour libérer les arômes sans brûler',
      tn: 'قليان خفيف على نار هادية بش ما يتحرقش البصل',
    },
    soundType: 'sizzle',
    potVisualState: 'oil',
  },
  {
    actionLabel: {
      fr: '2. Incorporer l’Harissa Arbi, la tomate & les épices (Tabil, Karwiya)',
      tn: '2. فوّح بالهريسة العربي، الطماطم والتابل والكروية',
    },
    actionIcon: '🌶️',
    technique: {
      fr: 'Toujours diluer l’Harissa dans une cuillère d’eau tiède pour adoucir le piquant',
      tn: 'حلّ الهريسة في شوية ماء دافئ بش تجي الصوص بنينة وما تقرصش',
    },
    soundType: 'pop',
    potVisualState: 'spices',
  },
  {
    actionLabel: {
      fr: '3. Ajouter la garniture principale & laisser mijoter doucement',
      tn: '3. حط المكونات الرئيسية وخلّيها تتكتك على مهلها',
    },
    actionIcon: '🥘',
    technique: {
      fr: 'Le mijotage à couvert conserve les vitamines et épaissit la sauce',
      tn: 'غطّي الطنجرة وخلي الصوص تعقد وتطلع زيتها',
    },
    soundType: 'bubble',
    potVisualState: 'simmering',
  },
  {
    actionLabel: {
      fr: '4. Casser les œufs / vérifier la tendreté à cœur',
      tn: '4. فقّس العظم / ثبّت في طياب اللحم أو الحوت',
    },
    actionIcon: '🥚',
    technique: {
      fr: 'Garder les jaunes d’œufs coulants pour tremper le pain chaud traditionnel',
      tn: 'خلّي صفار العظم مروب بش تغمس بالخبز السخون',
    },
    soundType: 'sizzle',
    potVisualState: 'sauce',
  },
  {
    actionLabel: {
      fr: '5. Dresser avec persil frais, piment grillé & huile d’olive crue',
      tn: '5. زيّن بالمعدنوس، الفلفل المقلي وخيط زيت زيتونة ناضح',
    },
    actionIcon: '🌿',
    technique: {
      fr: 'La touche finale tunisienne : un filet d’huile d’olive extra vierge au repos',
      tn: 'رشة زيت زيتونة نية مع رشة معدنوس للمظهر والنكهة الأصيلة',
    },
    soundType: 'pop',
    potVisualState: 'finished',
  },
];

export const VirtualCookingSimulator: React.FC<VirtualCookingSimulatorProps> = ({
  recipe: initialRecipe,
  language,
  onClose,
  onSelectRecipe,
  onNavigateToCourses,
}) => {
  const isTn = language === 'tn';

  // Popular Tunisian Recipes for the learning selector
  const featuredRecipes = useMemo(() => {
    return RECIPES_DATA.slice(0, 10);
  }, []);

  const [activeRecipe, setActiveRecipe] = useState<Recipe>(() => {
    return initialRecipe || featuredRecipes[0] || RECIPES_DATA[0];
  });

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [flameLevel, setFlameLevel] = useState<FlameLevel>('medium');
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [isSimulatingSizzle, setIsSimulatingSizzle] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(15);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [checkedIngredientsForShopping, setCheckedIngredientsForShopping] = useState<Set<number>>(new Set());
  const [shoppingAddedNotice, setShoppingAddedNotice] = useState<boolean>(false);

  const rawSteps = activeRecipe.steps[language] || activeRecipe.steps.fr || [];
  const totalStepsCount = Math.max(rawSteps.length, 4);

  // Initialize checked ingredients with all recipe ingredients for shopping convenience
  useEffect(() => {
    const allIndices = new Set(activeRecipe.ingredientsList.map((_, i) => i));
    setCheckedIngredientsForShopping(allIndices);
    setCurrentStepIndex(0);
    setCompletedSteps(new Set());
    setShowCelebration(false);
    setFlameLevel('medium');
  }, [activeRecipe]);

  // Timer countdown for simulation
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            if (!isMuted) soundManager.playTimerBell();
            setIsTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timerSeconds, isMuted]);

  // Current step details
  const stepAction = STEP_ACTIONS_FALLBACK[currentStepIndex % STEP_ACTIONS_FALLBACK.length];
  const currentStepText = rawSteps[currentStepIndex] || stepAction.actionLabel[language];

  // Perform cooking step action
  const handlePerformAction = () => {
    setIsSimulatingSizzle(true);

    if (!isMuted) {
      if (stepAction.soundType === 'sizzle' || flameLevel !== 'off') {
        soundManager.playSizzle(900);
      } else if (stepAction.soundType === 'chop') {
        soundManager.playChop();
      } else {
        soundManager.playPop(520);
      }
    }

    setTimeout(() => {
      setIsSimulatingSizzle(false);
      setCompletedSteps((prev) => {
        const next = new Set(prev);
        next.add(currentStepIndex);
        if (next.size >= totalStepsCount) {
          setShowCelebration(true);
          if (!isMuted) soundManager.playSuccessChime();
        }
        return next;
      });
    }, 800);
  };

  // Next step
  const handleNextStep = () => {
    if (currentStepIndex < totalStepsCount - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setTimerSeconds(15);
      setIsTimerActive(false);
      if (!isMuted) soundManager.playPop(480);
    } else {
      setShowCelebration(true);
      if (!isMuted) soundManager.playSuccessChime();
    }
  };

  // Previous step
  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      if (!isMuted) soundManager.playPop(380);
    }
  };

  // Reset current recipe learning
  const handleResetLearning = () => {
    setCurrentStepIndex(0);
    setCompletedSteps(new Set());
    setShowCelebration(false);
    setTimerSeconds(15);
    setIsTimerActive(false);
    if (!isMuted) soundManager.playPop(350);
  };

  // Toggle ingredient selection for shopping
  const handleToggleIngredientShopping = (index: number) => {
    setCheckedIngredientsForShopping((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
    if (!isMuted) soundManager.playPop(420);
  };

  // Add ONLY checked ingredients to shopping list
  const handleAddCheckedToShoppingList = () => {
    const currentList = loadShoppingList();
    const existingMap = new Map(currentList.map((i) => [i.id, i]));
    const now = new Date().toISOString();

    let addedCount = 0;
    activeRecipe.ingredientsList.forEach((ing, i) => {
      if (checkedIngredientsForShopping.has(i)) {
        const id = ing.ingredientId || `recipe_learn_${activeRecipe.id}_${i}`;
        if (!existingMap.has(id)) {
          existingMap.set(id, {
            id,
            name: ing.name,
            category: 'vegetables',
            emoji: '🛒',
            amount: `${ing.amount} ${ing.unit[language]}`,
            isChecked: false,
            isCustom: true,
            addedAt: now,
          });
          addedCount++;
        }
      }
    });

    saveShoppingList(Array.from(existingMap.values()));
    setShoppingAddedNotice(true);
    if (!isMuted) soundManager.playSuccessChime();
    setTimeout(() => setShoppingAddedNotice(false), 2800);
  };

  // Flame intensity styling
  const getFlameClass = () => {
    switch (flameLevel) {
      case 'low':
        return 'h-4 bg-gradient-to-t from-blue-600 via-amber-400 to-transparent opacity-75 animate-pulse';
      case 'medium':
        return 'h-7 bg-gradient-to-t from-blue-700 via-amber-500 to-rose-500 opacity-90 animate-pulse';
      case 'high':
        return 'h-10 bg-gradient-to-t from-blue-700 via-amber-500 to-red-600 opacity-100 animate-bounce';
      case 'off':
      default:
        return 'h-1 bg-stone-700 opacity-20';
    }
  };

  // Visual pot contents based on step & action
  const getPotContents = () => {
    if (completedSteps.size >= totalStepsCount || showCelebration) {
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={getRecipeImage(activeRecipe.id, activeRecipe.category, activeRecipe.imageUrl)}
            alt={activeRecipe.title[language]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full filter brightness-105"
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-center justify-center">
            <span className="text-3xl animate-pulse">✨</span>
          </div>
        </div>
      );
    }

    if (currentStepIndex === 0) {
      return (
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-amber-700/80 via-yellow-600/70 to-amber-900/90 flex items-center justify-center p-4">
          <div className="flex flex-wrap gap-2 justify-center items-center">
            <span className="text-2xl animate-bounce">🫒</span>
            <span className="text-2xl animate-spin">🧅</span>
            <span className="text-xl">🧄</span>
          </div>
          {isSimulatingSizzle && (
            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
          )}
        </div>
      );
    }

    if (currentStepIndex === 1) {
      return (
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-red-700 via-rose-800 to-amber-900 flex items-center justify-center p-4">
          <div className="flex flex-wrap gap-2 justify-center items-center">
            <span className="text-3xl animate-bounce">🌶️</span>
            <span className="text-2xl">🍅</span>
            <span className="text-xl">🌿</span>
          </div>
          {isSimulatingSizzle && (
            <div className="absolute inset-0 bg-red-400/30 rounded-full animate-ping" />
          )}
        </div>
      );
    }

    if (currentStepIndex === 2) {
      return (
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-red-800 via-amber-800 to-red-950 flex items-center justify-center p-4 overflow-hidden">
          <div className="flex flex-wrap gap-3 justify-center items-center">
            <span className="text-3xl">🥘</span>
            <span className="text-2xl animate-pulse">🥔</span>
            <span className="text-2xl">🫑</span>
          </div>
          {/* Steam bubble effect */}
          <div className="absolute inset-0 flex justify-center items-center gap-4 pointer-events-none opacity-80">
            <span className="text-sm animate-ping">🫧</span>
            <span className="text-lg animate-bounce">💨</span>
            <span className="text-sm animate-ping delay-100">🫧</span>
          </div>
        </div>
      );
    }

    // Step 3 or 4
    return (
      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-red-700 via-amber-700 to-yellow-600 flex items-center justify-center p-4 overflow-hidden">
        <div className="flex flex-wrap gap-3 justify-center items-center">
          <span className="text-3xl animate-bounce">🥚</span>
          <span className="text-2xl">🌿</span>
          <span className="text-2xl">🌶️</span>
        </div>
        <div className="absolute inset-0 flex justify-center items-center gap-3 pointer-events-none opacity-90">
          <span className="text-xs animate-ping">🫧</span>
          <span className="text-sm animate-bounce">♨️</span>
        </div>
      </div>
    );
  };

  return (
    <div
      id="virtual-cooking-simulator-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl bg-stone-900 border border-stone-700/80 rounded-3xl text-white shadow-2xl overflow-hidden flex flex-col max-h-[96vh]">
        {/* ================= MODAL TOP BAR ================= */}
        <div className="px-5 py-3.5 bg-stone-950/80 border-b border-stone-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                <span>{isTn ? 'ورشة الطبخ الافتراضي' : 'Atelier d’Apprentissage Virtuel'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-600 text-white font-mono">
                  {isTn ? 'كوجينة لايف 🇹🇳' : 'Live Kitchen 🇹🇳'}
                </span>
              </h3>
              <p className="text-[11px] text-stone-400">
                {isTn
                  ? 'تعلّم أسرار الطبخ التونسي خطوة بخطوة مع تحكم تفاعلي في النار والطياب'
                  : 'Apprenez les techniques culinaires tunisiennes pas-à-pas avec simulation interactive'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition cursor-pointer"
              title={isMuted ? 'Activer le son' : 'Couper le son'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-stone-500" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-stone-800 hover:bg-rose-900/40 text-stone-300 hover:text-white transition cursor-pointer"
              title="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= RECIPE SELECTOR BANNER ================= */}
        <div className="px-5 py-2.5 bg-stone-900/90 border-b border-stone-800/80 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 shrink-0">
            {isTn ? 'أفكار دبارات للتعلم :' : 'Recettes à apprendre :'}
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {featuredRecipes.map((r) => {
              const isSelected = r.id === activeRecipe.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveRecipe(r);
                    if (!isMuted) soundManager.playPop(500);
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-stone-950 shadow-md font-black'
                      : 'bg-stone-800/70 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {r.title[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= MAIN INTERACTIVE BODY ================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Active Recipe Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-950/60 p-4 rounded-2xl border border-stone-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🍳</span>
                <h2 className={`text-lg sm:text-xl font-black text-white ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {activeRecipe.title[language]}
                </h2>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">{activeRecipe.tagline[language]}</p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs px-2.5 py-1 rounded-lg bg-stone-800 text-amber-300 font-mono font-bold">
                ⏱️ {activeRecipe.cookTimeMinutes} min
              </span>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300">
                🌶️ Harissa {activeRecipe.spiciness}/3
              </span>
              <button
                type="button"
                onClick={handleResetLearning}
                className="px-2.5 py-1 rounded-lg text-xs bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center gap-1 transition cursor-pointer"
                title="Recommencer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isTn ? 'إعادة' : 'Reset'}</span>
              </button>
            </div>
          </div>

          {/* Cooking Simulator Layout: Stove & Cookware vs Step Instructions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT COLUMN: THE VIRTUAL STOVE & PAN (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl bg-gradient-to-b from-[#181a1f] via-[#121316] to-[#0d0e11] border border-stone-800 shadow-inner relative">
              {/* Sizzle Sound Ripple Indicator */}
              {isSimulatingSizzle && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-amber-400 bg-amber-950/60 px-2 py-1 rounded-md border border-amber-500/40 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span>{isTn ? 'قاعد يتكتك...' : 'Ça mijote...'}</span>
                </div>
              )}

              {/* Cookware: Authentically Styled Tunisian Cooking Pot / Tajine Pan */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full border-8 border-stone-700 bg-stone-950 shadow-2xl p-2.5 flex items-center justify-center">
                {/* Metallic Pot Handles */}
                <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-4 h-12 bg-stone-600 rounded-l-xl border border-stone-500 shadow-md" />
                <div className="absolute -right-5 top-1/2 -translate-y-1/2 w-4 h-12 bg-stone-600 rounded-r-xl border border-stone-500 shadow-md" />

                {/* Pot Interior Contents */}
                <div className="w-full h-full rounded-full overflow-hidden shadow-inner relative">
                  {getPotContents()}
                </div>
              </div>

              {/* Gas Burner Grate & Flame */}
              <div className="w-40 sm:w-48 mt-3 flex flex-col items-center">
                {/* Stove Grate Rings */}
                <div className="w-full h-2 bg-stone-700 rounded-full border-t border-stone-600 shadow-md" />
                {/* Flame element */}
                <div className={`w-36 transition-all duration-300 rounded-full filter blur-[1px] ${getFlameClass()}`} />
              </div>

              {/* Flame Controller Buttons */}
              <div className="mt-4 flex items-center gap-2 bg-stone-900/90 p-1.5 rounded-2xl border border-stone-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-2">
                  {isTn ? 'النار :' : 'Flamme :'}
                </span>
                {(['off', 'low', 'medium', 'high'] as FlameLevel[]).map((level) => {
                  const isActive = flameLevel === level;
                  const labelMap: Record<FlameLevel, { fr: string; tn: string }> = {
                    off: { fr: 'Éteint', tn: 'طافية' },
                    low: { fr: 'Doux', tn: 'هادية' },
                    medium: { fr: 'Moyen', tn: 'متوسطة' },
                    high: { fr: 'Vif', tn: 'قوية' },
                  };

                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        setFlameLevel(level);
                        if (!isMuted && level !== 'off') {
                          soundManager.playSizzle(600);
                        } else if (!isMuted) {
                          soundManager.playPop(300);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                        isActive
                          ? 'bg-amber-500 text-stone-950 font-black shadow-xs'
                          : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                      }`}
                    >
                      <Flame className={`w-3 h-3 ${isActive ? 'text-stone-950' : 'text-amber-500'}`} />
                      <span>{labelMap[level][language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: STEP-BY-STEP PEDAGOGICAL WORKBENCH (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              {/* Stepper Progress Indicator */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-stone-400">
                  <span>
                    {isTn ? `المرحلة ${currentStepIndex + 1} من ${totalStepsCount}` : `Étape ${currentStepIndex + 1} sur ${totalStepsCount}`}
                  </span>
                  <span className="text-amber-400 font-mono">
                    {Math.round(((currentStepIndex + 1) / totalStepsCount) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-rose-600 transition-all duration-300"
                    style={{ width: `${((currentStepIndex + 1) / totalStepsCount) * 100}%` }}
                  />
                </div>
              </div>

              {/* Current Active Step Box */}
              <div className="p-5 rounded-3xl bg-stone-950/70 border-2 border-amber-500/30 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-lg shrink-0 border border-amber-500/30">
                    {stepAction.actionIcon}
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                      {isTn ? 'الخطوة التطبيقية في الكوجينة' : 'Instruction Pratique de Cuisson'}
                    </span>
                    <h4 className={`text-base sm:text-lg font-bold text-white mt-0.5 leading-snug ${isTn ? "font-['Cairo',sans-serif]" : ''}`}>
                      {currentStepText}
                    </h4>
                  </div>
                </div>

                {/* Culinary Technique / Chef Omi Sissi Secret */}
                <div className="p-3.5 rounded-2xl bg-stone-900/90 border border-stone-800 flex items-start gap-3 text-xs text-stone-300">
                  <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-300 block mb-0.5">
                      {isTn ? 'سر الصنعة مع أمي سيسي 💡 :' : 'Le Secret du Chef Omi Sissi 💡 :'}
                    </span>
                    <span>{stepAction.technique[language]}</span>
                  </div>
                </div>

                {/* Mini Cooking Simulator Timer */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-stone-900/60 border border-stone-800 text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-rose-400" />
                    <span className="text-stone-300">{isTn ? 'توقيت الطياب الافتراضي :' : 'Minuteur cuisson :'}</span>
                    <span className="font-mono font-black text-amber-400 text-sm">{timerSeconds}s</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerActive((t) => !t);
                      if (!isMuted) soundManager.playPop(420);
                    }}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                      isTimerActive
                        ? 'bg-rose-600 text-white'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-200'
                    }`}
                  >
                    {isTimerActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{isTimerActive ? (isTn ? 'إيقاف' : 'Pause') : (isTn ? 'بدء التكتيك' : 'Lancer')}</span>
                  </button>
                </div>

                {/* Primary Interactive Action Button */}
                <button
                  type="button"
                  onClick={handlePerformAction}
                  disabled={isSimulatingSizzle}
                  className={`w-full py-3.5 px-4 rounded-2xl text-sm font-black transition cursor-pointer flex items-center justify-center gap-2 shadow-lg active:scale-98 ${
                    completedSteps.has(currentStepIndex)
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-gradient-to-r from-amber-500 via-rose-600 to-amber-600 hover:from-amber-600 hover:to-rose-700 text-white shadow-amber-900/30'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isSimulatingSizzle
                      ? isTn ? 'قاعد يفوح ويتقلى... 🔥' : 'En cours de préparation... 🔥'
                      : completedSteps.has(currentStepIndex)
                      ? isTn ? '✓ تمت الخطوة بنجاح ! كرر أو تقدم' : '✓ Étape Validée ! Refaire ou Avancer'
                      : isTn ? `أنجز حركة الطبخ : ${stepAction.actionIcon}` : `Exécuter le geste culinaire : ${stepAction.actionIcon}`}
                  </span>
                </button>
              </div>

              {/* Navigation buttons: Prev / Next */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStepIndex === 0}
                  className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{isTn ? 'السابق' : 'Précédent'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs transition flex items-center gap-1 shadow-md cursor-pointer active:scale-95"
                >
                  <span>
                    {currentStepIndex >= totalStepsCount - 1
                      ? isTn ? 'إنهاء والتتويج 🏆' : 'Terminer & Valider 🏆'
                      : isTn ? 'الخطوة الموالية ➔' : 'Étape suivante ➔'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ================= CELEBRATION / MASTERY SCREEN ================= */}
          {showCelebration && (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/90 via-stone-900 to-stone-950 border-2 border-emerald-500/60 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40 text-3xl">
                🏆
              </div>
              <div>
                <h3 className={`text-xl sm:text-2xl font-black text-white ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                  {isTn
                    ? `مبروك ! تعلّمت طياب ${activeRecipe.title.tn} بنجاح !`
                    : `Félicitations ! Vous maîtrisez la recette de ${activeRecipe.title.fr} !`}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto mt-1">
                  {isTn
                    ? 'اكتسبت الآن كل المهارات وأسرار النكهة التونسية الأصلية لهذه الدبارة.'
                    : 'Vous possédez désormais tous les gestes et secrets de cuisson pour réussir ce plat familial.'}
                </p>
              </div>

              {/* Shopping List Integration with ONLY Checked Ingredients */}
              <div className="pt-4 border-t border-emerald-800/40 text-left max-w-2xl mx-auto space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-black text-white">
                      {isTn ? 'قائمة المقادير للقضية (حدد فقط ما ينقصك) :' : 'Ingrédients pour vos courses (cochez uniquement vos manques) :'}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-300 font-bold">
                    {checkedIngredientsForShopping.size}/{activeRecipe.ingredientsList.length} {isTn ? 'محددة' : 'cochés'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeRecipe.ingredientsList.map((ing, idx) => {
                    const isChecked = checkedIngredientsForShopping.has(idx);
                    return (
                      <label
                        key={idx}
                        onClick={() => handleToggleIngredientShopping(idx)}
                        className={`flex items-center gap-2.5 p-2 rounded-xl border text-xs cursor-pointer select-none transition ${
                          isChecked
                            ? 'bg-emerald-900/40 border-emerald-500/60 text-white'
                            : 'bg-stone-900/80 border-stone-800 text-stone-400'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-md flex items-center justify-center transition ${
                            isChecked ? 'bg-emerald-500 text-stone-950' : 'border border-stone-600 bg-stone-800'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="flex-1">
                          <strong>{ing.amount} {ing.unit[language]}</strong> {ing.name[language]}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleAddCheckedToShoppingList}
                    disabled={checkedIngredientsForShopping.size === 0}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs transition cursor-pointer flex items-center gap-1.5 shadow-md active:scale-95"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>
                      {shoppingAddedNotice
                        ? (isTn ? '✓ تمت إضافة المكونات المحددة فقط !' : '✓ Ingrédients cochés ajoutés avec succès !')
                        : (isTn
                            ? `إضافة المقادير المحددة فقط (${checkedIngredientsForShopping.size}) للقضية`
                            : `Ajouter uniquement les ingrédients cochés (${checkedIngredientsForShopping.size}) aux courses`)}
                    </span>
                  </button>

                  {onNavigateToCourses && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigateToCourses();
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{isTn ? 'فتح قائمة القضية ➔' : 'Voir ma liste de courses ➔'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
