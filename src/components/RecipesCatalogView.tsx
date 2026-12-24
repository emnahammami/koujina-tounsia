import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Dices,
  Plus,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
  Clock,
  ChevronRight,
  Heart,
  Flame,
  Coins,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Recipe, Language, BudgetSettings } from '../types';
import { RECIPES_DATA } from '../data/recipesData';
import { getRecipeImage } from '../data/recipeImages';
import { soundManager } from '../utils/audio';
import { Pagination } from './Pagination';
import {
  loadCustomRecipes,
  saveCustomRecipe,
  loadFavoriteRecipeIds,
  toggleFavoriteRecipeId,
} from '../utils/appStorage';
import { CreateRecipeModal } from './CreateRecipeModal';
import { VirtualCookingSimulator } from './VirtualCookingSimulator';

interface RecipesCatalogViewProps {
  language: Language;
  budgetSettings: BudgetSettings;
  selectedIngredientIds: string[];
  onSelectRecipe: (recipe: Recipe) => void;
  onToggleIngredient?: (id: string) => void;
  onNavigateToFridge?: () => void;
}

type IdeaMood = 'all' | 'express' | 'budget' | 'fridge' | 'tradition' | 'favorites' | 'custom';
type SortOption = 'cheapest' | 'fastest' | 'alphabetical' | 'spiciest';

export const RecipesCatalogView: React.FC<RecipesCatalogViewProps> = ({
  language,
  budgetSettings,
  selectedIngredientIds,
  onSelectRecipe,
  onToggleIngredient,
  onNavigateToFridge,
}) => {
  const isTn = language === 'tn';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeMood, setActiveMood] = useState<IdeaMood>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | Recipe['category']>('all');
  const [sortOption, setSortOption] = useState<SortOption>('cheapest');
  const [customRecipes, setCustomRecipes] = useState<Recipe[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isVirtualSimulatorOpen, setIsVirtualSimulatorOpen] = useState(false);
  const [simulatorRecipe, setSimulatorRecipe] = useState<Recipe | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(4);

  // Reset page to 1 when any filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeMood, selectedCategory, sortOption]);

  // Load custom recipes and favorite IDs on mount
  useEffect(() => {
    setCustomRecipes(loadCustomRecipes());
    setFavoriteIds(loadFavoriteRecipeIds());
  }, []);

  const allRecipes = useMemo(() => {
    return [...customRecipes, ...RECIPES_DATA];
  }, [customRecipes]);

  const fridgeSet = useMemo(() => new Set(selectedIngredientIds), [selectedIngredientIds]);

  const filteredRecipes = useMemo(() => {
    let list = [...allRecipes];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((r) => {
        const titleFr = r.title.fr.toLowerCase();
        const titleTn = r.title.tn.toLowerCase();
        const taglineFr = r.tagline.fr.toLowerCase();
        const taglineTn = r.tagline.tn.toLowerCase();
        return titleFr.includes(q) || titleTn.includes(q) || taglineFr.includes(q) || taglineTn.includes(q);
      });
    }

    if (selectedCategory !== 'all') {
      list = list.filter((r) => r.category === selectedCategory);
    }

    if (activeMood === 'express') {
      list = list.filter((r) => r.prepTimeMinutes + r.cookTimeMinutes <= 25);
    } else if (activeMood === 'budget') {
      list = list.filter((r) => (r.costPerServingDT || 0) <= 3.0);
    } else if (activeMood === 'fridge') {
      if (fridgeSet.size > 0) {
        list = list.filter((r) => r.requiredIngredientIds.some((id) => fridgeSet.has(id)));
      }
    } else if (activeMood === 'favorites') {
      const favSet = new Set(favoriteIds);
      list = list.filter((r) => favSet.has(r.id));
    } else if (activeMood === 'custom') {
      list = list.filter((r) => r.id.startsWith('custom_'));
    }

    list.sort((a, b) => {
      if (sortOption === 'cheapest') return (a.costPerServingDT || 0) - (b.costPerServingDT || 0);
      if (sortOption === 'fastest') return a.prepTimeMinutes + a.cookTimeMinutes - (b.prepTimeMinutes + b.cookTimeMinutes);
      if (sortOption === 'spiciest') return (b.spiciness || 0) - (a.spiciness || 0);
      if (sortOption === 'alphabetical') return a.title[language].localeCompare(b.title[language]);
      return 0;
    });

    return list;
  }, [allRecipes, searchQuery, activeMood, selectedCategory, sortOption, language, fridgeSet, favoriteIds]);

  const paginatedRecipes = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredRecipes.slice(start, start + pageSize);
  }, [filteredRecipes, currentPage, pageSize]);

  const handleToggleFav = (recipeId: string) => {
    const updated = toggleFavoriteRecipeId(recipeId);
    setFavoriteIds(updated);
    soundManager.playPop(520);
  };

  const handleSaveNewRecipe = (newRecipe: Recipe) => {
    const updated = saveCustomRecipe(newRecipe);
    setCustomRecipes(updated);
    setIsCreateModalOpen(false);
    setActiveMood('custom');
    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } catch (e) {
      // fallback
    }
  };

  const handleSurprisePick = () => {
    const pool = filteredRecipes.length > 0 ? filteredRecipes : allRecipes;
    if (pool.length === 0) return;
    const random = pool[Math.floor(Math.random() * pool.length)];
    soundManager.playSuccessChime();
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.5 } });
    } catch (e) {
      // fallback
    }
    onSelectRecipe(random);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Header Bar: Compact Title + Actions */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#C8102E] text-white flex items-center justify-center text-sm font-black shadow-xs">
            🍲
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {isTn ? 'أفكار ودبارات تونسية' : 'Idées de Recettes'}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-[#C8102E]/20 text-rose-300 border border-rose-800/40">
                {filteredRecipes.length} {isTn ? 'أكلة' : 'recettes'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {/* Virtual Cooking Atelier */}
          <button
            type="button"
            onClick={() => {
              setSimulatorRecipe(allRecipes[0]);
              setIsVirtualSimulatorOpen(true);
              soundManager.playPop(520);
            }}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition flex items-center gap-1 cursor-pointer active:scale-95"
            title="Atelier Virtuel"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{isTn ? 'ورشة الطبخ' : 'Atelier'}</span>
          </button>

          {/* Surprise */}
          <button
            type="button"
            onClick={handleSurprisePick}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition flex items-center gap-1 cursor-pointer active:scale-95"
          >
            <Dices className="w-3 h-3 text-amber-400" />
            <span>{isTn ? 'دبارة حظ' : 'Surprise'}</span>
          </button>

          {/* Create custom */}
          <button
            type="button"
            onClick={() => {
              setIsCreateModalOpen(true);
              soundManager.playPop(480);
            }}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-[#C8102E] hover:bg-rose-700 text-white transition flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
          >
            <Plus className="w-3 h-3" />
            <span>{isTn ? 'زيد وصفتي' : 'Créer'}</span>
          </button>
        </div>
      </div>

      {/* 2. Fast Search & Sort Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isTn ? 'ابحث عن أكلة (كسكسي، عجة، كفتاجي، طاجين...)' : 'Rechercher une recette (couscous, ojja, kafteji, tajine...)'}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-white placeholder-stone-500 text-xs focus:outline-hidden focus:border-amber-600 transition"
          />
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] text-stone-400 hidden sm:inline">{isTn ? 'ترتيب:' : 'Tri:'}</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="px-2 py-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-stone-300 text-xs focus:outline-hidden focus:border-amber-600 cursor-pointer"
          >
            <option value="cheapest">{isTn ? '💰 الأقل ثمناً' : '💰 Économique'}</option>
            <option value="fastest">{isTn ? '⚡ الأسرع تحضيراً' : '⚡ Rapide'}</option>
            <option value="spiciest">{isTn ? '🌶️ الأكثر حار' : '🌶️ Épicé'}</option>
            <option value="alphabetical">{isTn ? '🔤 أبجدي' : '🔤 Alphabétique'}</option>
          </select>
        </div>
      </div>

      {/* 3. Category & Mood Filter Strip */}
      <div className="space-y-1.5">
        {/* Categories */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
          {[
            { id: 'all', labelFr: '🍽️ Tous', labelTn: '🍽️ الكل' },
            { id: 'plat_sauce', labelFr: '🍲 Mijotés & Couscous', labelTn: '🍲 مرقة وكسكسي' },
            { id: 'ojja_poelee', labelFr: '🍳 Ojjas & Poêlées', labelTn: '🍳 عجة ومقالي' },
            { id: 'tajine_four', labelFr: '🥮 Tajines', labelTn: '🥮 طواجن' },
            { id: 'kafteji_friture', labelFr: '🍟 Street food', labelTn: '🍟 كفتاجي' },
            { id: 'salades_entrees', labelFr: '🥗 Salades', labelTn: '🥗 سلايط' },
            { id: 'saveurs_du_monde', labelFr: '🌍 Monde', labelTn: '🌍 عالمية' },
          ].map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id as 'all' | Recipe['category']);
                  soundManager.playPop(460);
                }}
                className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold whitespace-nowrap transition cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-amber-600 text-white font-black'
                    : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
                }`}
              >
                {isTn ? cat.labelTn : cat.labelFr}
              </button>
            );
          })}
        </div>

        {/* Quick Moods */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
          {[
            { id: 'all', labelFr: '🌟 Tout', labelTn: '🌟 الكل' },
            { id: 'express', labelFr: '⚡ Express (≤25m)', labelTn: '⚡ سريعة' },
            { id: 'budget', labelFr: '💰 Super Éco (≤3 DT)', labelTn: '💰 اقتصادية' },
            { id: 'fridge', labelFr: '🧊 Mon Frigo', labelTn: '🧊 فريجيداري' },
            { id: 'favorites', labelFr: `❤️ Favoris (${favoriteIds.length})`, labelTn: `❤️ المفضلة (${favoriteIds.length})` },
            ...(customRecipes.length > 0
              ? [{ id: 'custom', labelFr: `✨ Mes Plats (${customRecipes.length})`, labelTn: `✨ دباراتي` }]
              : []),
          ].map((mood) => {
            const isMoodActive = activeMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => {
                  setActiveMood(mood.id as IdeaMood);
                  soundManager.playPop(440);
                }}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap transition cursor-pointer active:scale-95 ${
                  isMoodActive
                    ? 'bg-[#C8102E] text-white font-black'
                    : 'bg-[#181310] text-stone-400 hover:text-white border border-stone-800'
                }`}
              >
                {isTn ? mood.labelTn : mood.labelFr}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Streamlined Recipe Grid (Planning Style - 4 Cards) */}
      <div id="recipes-catalog-top" className="space-y-2 sm:space-y-2.5 pt-1 scroll-mt-6">
        {filteredRecipes.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              {paginatedRecipes.map((recipe) => {
                const isFavorite = favoriteIds.includes(recipe.id);
                const matchedCount = recipe.requiredIngredientIds.filter((id) => fridgeSet.has(id)).length;
                const reqTotal = recipe.requiredIngredientIds.length || 1;
                const isPerfectMatch = matchedCount === reqTotal && reqTotal > 0;
                const cost = recipe.costPerServingDT || 0;
                const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

                return (
                  <div
                    key={recipe.id}
                    className="rounded-xl border border-stone-800 bg-[#181310] hover:border-amber-700/60 p-2 sm:p-2.5 transition-all flex flex-col justify-between gap-2 shadow-xs group"
                  >
                    {/* Card Top: Match / Category Badge + Cost Tag */}
                    <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-stone-800/80">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {isPerfectMatch ? (
                          <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-900/50">
                            {isTn ? '🧊 متوفرة بالكامل' : '🧊 100% au Frigo'}
                          </span>
                        ) : matchedCount > 0 ? (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-950/40 text-amber-300 border border-amber-900/50">
                            {isTn ? `🧊 ${matchedCount}/${reqTotal} فريجيدار` : `🧊 ${matchedCount}/${reqTotal} au Frigo`}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-stone-900 text-stone-300 border border-stone-800">
                            {recipe.category === 'plat_sauce'
                              ? isTn ? '🍲 مرقة' : '🍲 Mijoté'
                              : recipe.category === 'ojja_poelee'
                              ? isTn ? '🍳 عجة' : '🍳 Ojja'
                              : recipe.category === 'tajine_four'
                              ? isTn ? '🥮 طاجين' : '🥮 Tajine'
                              : recipe.category === 'kafteji_friture'
                              ? isTn ? '🍟 كفتاجي' : '🍟 Street food'
                              : recipe.category === 'salades_entrees'
                              ? isTn ? '🥗 سلاطة' : '🥗 Salade'
                              : isTn ? '🌍 عالمية' : '🌍 Monde'}
                          </span>
                        )}
                      </div>

                      {cost > 0 && (
                        <span className="text-[10px] font-mono font-bold text-amber-300 flex items-center gap-0.5 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                          <Coins className="w-2.5 h-2.5 text-amber-400 inline" />
                          <span>{cost.toFixed(2)} DT</span>
                        </span>
                      )}
                    </div>

                    {/* Card Middle: Image Thumbnail + Dish Name + Metadata */}
                    <div
                      className="flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        soundManager.playPop(520);
                        onSelectRecipe(recipe);
                      }}
                    >
                      <img
                        src={getRecipeImage(recipe.id, recipe.category, recipe.imageUrl)}
                        alt={recipe.title[language]}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-black text-white group-hover:text-amber-300 transition truncate">
                          {recipe.title[language]}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-stone-400 mt-0.5">
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5" />
                            {totalTime}m
                          </span>
                          <span>•</span>
                          <span>{'🌶️'.repeat(recipe.spiciness || 1)}</span>
                          {recipe.nutritionPerServing?.calories && (
                            <>
                              <span>•</span>
                              <span className="font-mono text-stone-300">
                                {recipe.nutritionPerServing.calories} kcal
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer: Action Buttons */}
                    <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-stone-800/80">
                      {/* Favorite Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFav(recipe.id);
                        }}
                        className={`px-2 py-1 rounded-md text-[10px] font-bold transition flex items-center gap-1 active:scale-95 cursor-pointer ${
                          isFavorite
                            ? 'bg-rose-950/60 text-rose-300 border border-rose-800/60'
                            : 'bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800'
                        }`}
                        title={isTn ? 'أضف للمفضلة' : 'Ajouter aux favoris'}
                      >
                        <Heart
                          className={`w-3 h-3 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
                        />
                        <span>{isFavorite ? (isTn ? 'مفضلة' : 'Favori') : (isTn ? 'حفظ' : 'Sauver')}</span>
                      </button>

                      <div className="flex items-center gap-1">
                        {/* Atelier button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundManager.playPop(500);
                            setSimulatorRecipe(recipe);
                            setIsVirtualSimulatorOpen(true);
                          }}
                          className="px-2 py-1 rounded-md text-[10px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition cursor-pointer"
                          title="Simulateur de cuisson"
                        >
                          <span>🎓 {isTn ? 'تدريب' : 'Atelier'}</span>
                        </button>

                        {/* View Details button */}
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playPop(520);
                            onSelectRecipe(recipe);
                          }}
                          className="p-1 rounded-md text-stone-400 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 transition cursor-pointer flex items-center gap-0.5 text-[10px] px-1.5"
                          title={isTn ? 'تفاصيل الوصفة' : 'Voir les détails'}
                        >
                          <span className="font-bold">{isTn ? 'التفاصيل' : 'Détails'}</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {filteredRecipes.length > pageSize && (
              <div className="pt-2 border-t border-stone-800 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredRecipes.length}
                  pageSize={pageSize}
                  onPageSizeChange={(newSize) => setPageSize(newSize)}
                  pageSizeOptions={[4, 8, 12]}
                  onPageChange={(page) => {
                    soundManager.playPop(440);
                    setCurrentPage(page);
                    const el = document.getElementById('recipes-catalog-top');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  language={language}
                />
              </div>
            )}
          </>
        ) : (
          <div className="py-8 px-4 text-center rounded-xl bg-[#14100D] border border-dashed border-stone-800">
            <div className="w-10 h-10 mx-auto rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-center text-xl mb-2">
              🍲
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
              {isTn ? 'لا توجد أكلات تطابق البحث' : 'Aucune recette trouvée'}
            </h4>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setActiveMood('all');
                soundManager.playPop(420);
              }}
              className="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#C8102E] text-white hover:bg-rose-700 transition cursor-pointer active:scale-95"
            >
              {isTn ? 'عرض كامل الأكلات' : 'Réinitialiser les filtres'}
            </button>
          </div>
        )}
      </div>

      {/* Modal: Create Custom Recipe */}
      {isCreateModalOpen && (
        <CreateRecipeModal
          language={language}
          onClose={() => setIsCreateModalOpen(false)}
          onSave={handleSaveNewRecipe}
        />
      )}

      {/* Modal: Virtual Cooking Simulator */}
      {isVirtualSimulatorOpen && simulatorRecipe && (
        <VirtualCookingSimulator
          recipe={simulatorRecipe}
          language={language}
          onClose={() => setIsVirtualSimulatorOpen(false)}
        />
      )}
    </div>
  );
};
