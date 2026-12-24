import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Sparkles, Thermometer, Check, RotateCcw, Plus, Search, X, Zap, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Ingredient, Language } from '../types';
import { INGREDIENTS_DATA, PRESET_COMBOS } from '../data/ingredientsData';
import { soundManager } from '../utils/audio';

interface VirtualFridgeProps {
  ingredients: Ingredient[];
  selectedIds: string[];
  language: Language;
  onToggleIngredient: (id: string) => void;
  onApplyPreset?: (ids: string[]) => void;
  onClearAll?: () => void;
}

export const VirtualFridge: React.FC<VirtualFridgeProps> = ({
  ingredients,
  selectedIds,
  language,
  onToggleIngredient,
  onApplyPreset,
  onClearAll,
}) => {
  const isTn = language === 'tn';
  const [isOpen, setIsOpen] = useState(true);
  const [activeCompartment, setActiveCompartment] = useState<'all' | 'top' | 'middle' | 'crisper' | 'door' | 'pantry'>('all');
  const [filterOnlyChecked, setFilterOnlyChecked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  // Click outside listener for search autocomplete
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Top Tunisian staple ingredients for 1-tap real-time addition
  const stapleIds = [
    'oeufs',
    'tomates',
    'felfel',
    'bsal',
    'harissa',
    'thon_conserve',
    'merguez',
    'jebna',
    'batata',
    'maadnous',
    'zit_zitouna',
    'khobz_bayet',
  ];

  const stapleItems = useMemo(() => {
    return stapleIds
      .map((id) => ingredients.find((ing) => ing.id === id))
      .filter((ing): ing is Ingredient => Boolean(ing));
  }, [ingredients]);

  // Real-time search suggestions with multilingual/phonetic match
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return ingredients
      .filter((item) => {
        const frName = item.name.fr.toLowerCase();
        const tnName = item.name.tn.toLowerCase();
        const itemId = item.id.toLowerCase();
        return frName.includes(q) || tnName.includes(q) || itemId.includes(q);
      })
      .slice(0, 8);
  }, [searchQuery, ingredients]);

  // Compartment mapping
  const topShelfIds = ['oeufs', 'fromage_rape', 'jebna', 'lait', 'ricotta', 'yaourt', 'fromage', 'malsouka'];
  const middleShelfIds = ['viande_hachee', 'kefta_lahm', 'escalope_poulet', 'merguez', 'restes_viande', 'poisson_frais', 'foie_agneau', 'dinde', 'poulet'];
  const crisperIds = ['tomates', 'felfel', 'bsal', 'thoum', 'maadnous', 'batata', 'sfenrya', 'qraa', 'jilbana', 'citron', 'salade_verte'];
  const doorIds = ['harissa', 'zit_zitouna', 'tabil_karwia', 'tmatem_maajoun', 'sauce_tomate_conserve', 'olives_vertes', 'cornichons', 'eau_minerale', 'chabbi', 'eau'];
  const pantryIds = ['khobz_bayet', 'thon_conserve', 'homs', 'ma9rouna', 'rouz', 'lsen_asfour', 'semoule', 'mloukhia_poudre'];

  const allTop = ingredients.filter(i => topShelfIds.includes(i.id) || (i.category === 'fridge' && !middleShelfIds.includes(i.id)));
  const allMiddle = ingredients.filter(i => middleShelfIds.includes(i.id));
  const allCrisper = ingredients.filter(i => crisperIds.includes(i.id) || i.category === 'vegetables');
  const allDoor = ingredients.filter(i => doorIds.includes(i.id) || i.category === 'condiments');
  const allPantry = ingredients.filter(i => pantryIds.includes(i.id) || i.category === 'pantry');

  // Filter based on filterOnlyChecked
  const topIngredients = filterOnlyChecked ? allTop.filter(i => selectedSet.has(i.id)) : allTop;
  const middleIngredients = filterOnlyChecked ? allMiddle.filter(i => selectedSet.has(i.id)) : allMiddle;
  const crisperIngredients = filterOnlyChecked ? allCrisper.filter(i => selectedSet.has(i.id)) : allCrisper;
  const doorIngredients = filterOnlyChecked ? allDoor.filter(i => selectedSet.has(i.id)) : allDoor;
  const pantryIngredients = filterOnlyChecked ? allPantry.filter(i => selectedSet.has(i.id)) : allPantry;

  const handleToggle = (id: string) => {
    soundManager.playPop(480);
    onToggleIngredient(id);
  };

  const handleQuickAdd = (item: Ingredient) => {
    soundManager.playPop(520);
    onToggleIngredient(item.id);
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  const toggleFridgeDoor = () => {
    soundManager.playPop(isOpen ? 360 : 540);
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-gradient-to-b from-stone-900 via-[#161a22] to-stone-950 text-stone-100 rounded-3xl p-3 sm:p-5 md:p-6 shadow-2xl border border-stone-700/80 relative overflow-hidden transition-all duration-300">
      {/* Background soft ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* ================= 1. BARRE D'AJOUT EN DIRECT & TEMPS RÉEL ================= */}
      <div className="relative z-20 pb-4 border-b border-stone-800 space-y-3">
        {/* En-tête Digital Inox & Compteur */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-slate-800/80 border border-cyan-400/40 flex items-center justify-center text-2xl shadow-inner ring-1 ring-cyan-500/20 flex-shrink-0">
              🧊
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                  <span>{isTn ? 'فريجيدار الدار الذكي' : 'Mon Réfrigérateur Intelligent'}</span>
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono font-bold flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  03.5°C
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono font-bold">
                  {selectedIds.length} {isTn ? 'في الفريجيدار' : 'au frais'}
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                {isTn
                  ? 'زيد أو كوشي المكونات بالوقت، تطلعلك أبن الدبارات المطابقة تحت الفريجيدار !'
                  : 'Ajoutez ou cochez vos aliments en temps réel : les recettes se mettent à jour instantanément.'}
              </p>
            </div>
          </div>

          {/* Boutons d'action rapide */}
          <div className="flex items-center gap-2 flex-wrap self-end sm:self-center">
            {/* Filtre: Tout vs Au Frais */}
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(420);
                setFilterOnlyChecked(!filterOnlyChecked);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 border shadow-xs active:scale-95 ${
                filterOnlyChecked
                  ? 'bg-cyan-500 text-stone-950 border-cyan-300 font-black shadow-cyan-500/20'
                  : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-750'
              }`}
            >
              <span>{filterOnlyChecked ? '✓ Au frais uniquement' : '👀 Tout afficher'}</span>
            </button>

            {/* Porte du Frigo */}
            <button
              type="button"
              onClick={toggleFridgeDoor}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 ${
                isOpen
                  ? 'bg-stone-800 text-stone-200 border border-stone-700 hover:bg-stone-750'
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border border-cyan-400 shadow-md'
              }`}
            >
              <span>{isOpen ? '🚪 Fermer' : '🚪 Ouvrir'}</span>
            </button>

            {/* Vider */}
            {selectedIds.length > 0 && onClearAll && (
              <button
                type="button"
                onClick={onClearAll}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-stone-400 hover:text-rose-400 hover:bg-stone-800 transition cursor-pointer flex items-center gap-1 border border-stone-800 active:scale-95"
                title={isTn ? 'تفريغ الفريجيدار' : 'Vider le frigo'}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isTn ? 'تفريغ' : 'Vider'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Champ d'ajout rapide en direct avec Auto-complétion */}
        <div ref={searchContainerRef} className="relative pt-1">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchFocused(true);
              }}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchSuggestions.length > 0) {
                  e.preventDefault();
                  handleQuickAdd(searchSuggestions[0]);
                }
              }}
              placeholder={
                isTn
                  ? '⚡ زيد مكوّن للفريجيدار بالوقت (عظام، فلفل، طماطم، طن، هريسة...)'
                  : '⚡ Ajouter un aliment au frigo en direct (ex: oeufs, felfel, tomate, thon...)'
              }
              className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-stone-800/90 border border-stone-700 text-white placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 rounded-full text-stone-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && searchSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-stone-900 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-stone-800 backdrop-blur-md">
              <div className="px-3 py-1.5 bg-stone-950/80 text-[11px] text-cyan-400 font-bold flex items-center justify-between">
                <span>{isTn ? 'انزل للإضافة أو الحذف في الفريجيدار :' : 'Cliquez pour ajouter au frigo en direct :'}</span>
                <span className="text-stone-500 font-normal">Touche Entrée ↵</span>
              </div>
              {searchSuggestions.map((item) => {
                const isSelected = selectedSet.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-stone-800/90 transition text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                        {item.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-stone-100 flex items-center gap-1.5">
                          <span className="truncate">{item.name[language]}</span>
                        </div>
                        <div className="text-[11px] text-stone-400 truncate">
                          {item.shelfLifeTip ? item.shelfLifeTip[language] : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isSelected ? (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[3]" />
                          <span>{isTn ? 'في الفريجيدار' : 'Au frais'}</span>
                        </span>
                      ) : (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold flex items-center gap-1 group-hover:bg-cyan-500 group-hover:text-stone-950 transition">
                          <Plus className="w-3 h-3 stroke-[3]" />
                          <span>{isTn ? 'زيد للفريجيدار' : 'Ajouter'}</span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 1-Tap Quick Staples (Boutons d'ingrédients tunisiens incontournables) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-0.5">
          <span className="text-[11px] font-black text-cyan-400/80 uppercase tracking-wider flex-shrink-0 mr-1 hidden sm:inline">
            {isTn ? 'سريع :' : 'Rapide :'}
          </span>
          {stapleItems.map((item) => {
            const isSelected = selectedSet.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleToggle(item.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer border active:scale-95 ${
                  isSelected
                    ? 'bg-rose-600/90 text-white border-rose-400 shadow-xs ring-1 ring-rose-400/30'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700/80 hover:bg-stone-750 hover:text-white'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.name[language].split('(')[0].trim()}</span>
                {isSelected ? (
                  <Check className="w-3 h-3 stroke-[3] text-white" />
                ) : (
                  <Plus className="w-3 h-3 text-stone-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Combos Express (Ojja, Lablabi, Kafteji, etc.) */}
        {onApplyPreset && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            <span className="text-[11px] font-black text-amber-400/80 uppercase tracking-wider flex-shrink-0 mr-1 hidden sm:inline">
              {isTn ? 'دبارات سريعة :' : 'Paniers :'}
            </span>
            {PRESET_COMBOS.slice(0, 4).map((combo) => (
              <button
                key={combo.id}
                type="button"
                onClick={() => {
                  soundManager.playPop(550);
                  onApplyPreset(combo.ingredientIds);
                }}
                className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition flex-shrink-0 cursor-pointer"
              >
                {combo.name[language]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= 2. FRIGO RÉALISTE FERMÉ / OUVERT ================= */}
      {!isOpen ? (
        /* Façade Inox Brossé Réaliste */
        <div className="mt-4 p-8 rounded-3xl bg-gradient-to-b from-stone-800 via-[#262930] to-stone-900 border border-stone-700 text-center relative overflow-hidden shadow-2xl min-h-[360px] flex flex-col items-center justify-center">
          {/* Poignée verticale chromée brossée */}
          <div className="absolute right-6 sm:right-10 top-12 bottom-12 w-4 bg-gradient-to-r from-stone-500 via-stone-200 to-stone-600 rounded-full shadow-[2px_0_8px_rgba(0,0,0,0.6)]" />

          {/* Écran Digital Central Inox */}
          <div className="bg-black/70 border border-cyan-500/40 px-6 py-3.5 rounded-2xl mb-6 shadow-inner backdrop-blur-md flex items-center gap-5">
            <div className="text-cyan-400 font-mono text-3xl font-black tracking-wider">03.5°C</div>
            <div className="text-left border-l border-cyan-500/30 pl-4 text-xs text-cyan-200">
              <div className="font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Ventilation Multi-Flow Active
              </div>
              <div className="text-stone-400 font-medium mt-0.5">
                {selectedIds.length} {isTn ? 'مكونات في الفريجيدار' : 'aliments au frais'}
              </div>
            </div>
          </div>

          {/* Aimants tunisiens sur la porte */}
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-md my-3">
            <div className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs shadow-lg transform -rotate-3 border border-red-400 flex items-center gap-1.5">
              <span>🇹🇳</span>
              <span>Tunisie Koujina</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-400 text-amber-950 font-black text-xs shadow-lg transform rotate-4 border border-amber-300 flex items-center gap-1.5">
              <span>🏺</span>
              <span>Khomsa</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-rose-700 text-white font-black text-xs shadow-lg transform -rotate-4 border border-rose-500 flex items-center gap-1.5">
              <span>🌶️</span>
              <span>Harissa Lover</span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleFridgeDoor}
            className="mt-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-sm transition cursor-pointer shadow-lg active:scale-95 flex items-center gap-2"
          >
            <span>✨ {isTn ? 'حل باب الفريجيدار' : 'Ouvrir le Réfrigérateur'}</span>
          </button>
        </div>
      ) : (
        /* Frigo Ouvert : Intérieur Réaliste avec Clayettes en Verre */
        <div className="mt-4 space-y-4">
          {/* Sélecteur de compartiments */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            <button
              type="button"
              onClick={() => setActiveCompartment('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
                activeCompartment === 'all'
                  ? 'bg-cyan-500 text-stone-950 shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              {isTn ? '❄️ كامل الفريجيدار' : '❄️ Tout le réfrigérateur'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCompartment('top')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                activeCompartment === 'top'
                  ? 'bg-cyan-500 text-stone-950 shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              <span>🥚</span>
              <span>{isTn ? 'رف علوي (4°C)' : 'Clayette Supérieure (4°C)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCompartment('middle')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                activeCompartment === 'middle'
                  ? 'bg-rose-500 text-white shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              <span>🥩</span>
              <span>{isTn ? 'رف وسطي (2°C)' : 'Viandes & Poissons (2°C)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCompartment('crisper')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                activeCompartment === 'crisper'
                  ? 'bg-emerald-500 text-stone-950 shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              <span>🥗</span>
              <span>{isTn ? 'قجر الخضرة (6°C)' : 'Bac à Légumes (6°C)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCompartment('door')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                activeCompartment === 'door'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              <span>🫒</span>
              <span>{isTn ? 'باب الفريجيدار (8°C)' : 'Porte & Sauces (8°C)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCompartment('pantry')}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                activeCompartment === 'pantry'
                  ? 'bg-orange-500 text-stone-950 shadow-md font-black'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-750'
              }`}
            >
              <span>🥖</span>
              <span>{isTn ? 'بلاكار وريزرف' : 'Placard & Réserve'}</span>
            </button>
          </div>

          {/* Intérieur Réaliste du Réfrigérateur avec Texture & Réfraction */}
          <div className="bg-gradient-to-b from-[#181d26] via-[#141720] to-[#0d1017] border-2 border-stone-700/80 rounded-3xl p-3 sm:p-5 md:p-6 relative shadow-inner space-y-6">
            {/* Barre LED supérieure froide avec diffusion */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-64 h-1.5 bg-cyan-200 rounded-full shadow-[0_0_20px_#38bdf8] pointer-events-none" />

            {/* 1. Étage Supérieur : Produits frais & Laitages (4°C) */}
            {(activeCompartment === 'all' || activeCompartment === 'top') && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-cyan-200/90 font-bold px-1">
                  <span className="flex items-center gap-1.5">
                    <span>🧊</span>
                    <span>{isTn ? 'رف علوي — ألبان وعظام طازجة' : 'Clayette Supérieure — Œufs & Laitages Frais'}</span>
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                    4°C • Frais
                  </span>
                </div>

                {topIngredients.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-500 border border-dashed border-cyan-500/20 rounded-2xl bg-cyan-950/10">
                    {isTn ? 'الرف فارغ — انزل على الألبان أو العظام لإضافتهم' : 'Clayette vide — ajoutez des œufs ou laitages'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {topIngredients.map((item) => {
                      const isSelected = selectedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggle(item.id)}
                          className={`p-2.5 rounded-2xl border text-left transition relative cursor-pointer flex flex-col justify-between min-h-[76px] active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-b from-cyan-950/80 to-slate-900 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/40'
                              : 'bg-stone-800/60 border-stone-700/80 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition ${
                              isSelected ? 'bg-cyan-400 text-stone-950 shadow-xs' : 'border border-stone-600 text-transparent'
                            }`}>
                              ✓
                            </span>
                          </div>
                          <div className="mt-1">
                            <div className="text-xs font-bold leading-tight line-clamp-1">{item.name[language]}</div>
                            <div className="text-[10px] text-stone-400 truncate">{item.shelfLifeTip ? item.shelfLifeTip[language] : ''}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Clayette en verre poli avec rebord chromé */}
                <div className="relative h-2 w-full bg-gradient-to-r from-cyan-400/20 via-cyan-300/40 to-cyan-400/20 rounded-full border-t border-cyan-300/40 shadow-xs" />
              </div>
            )}

            {/* 2. Étage Médian : Viandes, Volailles & Poissons (2°C) */}
            {(activeCompartment === 'all' || activeCompartment === 'middle') && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-rose-300/90 font-bold px-1">
                  <span className="flex items-center gap-1.5">
                    <span>🥩</span>
                    <span>{isTn ? 'رف وسطي — لحوم مفرومة، دجاج وحوت' : 'Clayette Centrale — Viandes & Poissons Frais'}</span>
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono">
                    2°C • Très Froid
                  </span>
                </div>

                {middleIngredients.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-500 border border-dashed border-rose-500/20 rounded-2xl bg-rose-950/10">
                    {isTn ? 'الرف فارغ — انزل على اللحم أو الدجاج أو الحوت' : 'Clayette vide — ajoutez de la viande, volaille ou poisson'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {middleIngredients.map((item) => {
                      const isSelected = selectedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggle(item.id)}
                          className={`p-2.5 rounded-2xl border text-left transition relative cursor-pointer flex flex-col justify-between min-h-[76px] active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-b from-rose-950/80 to-slate-900 border-rose-400 text-white shadow-[0_0_15px_rgba(244,63,94,0.25)] ring-1 ring-rose-400/40'
                              : 'bg-stone-800/60 border-stone-700/80 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition ${
                              isSelected ? 'bg-rose-400 text-stone-950 shadow-xs' : 'border border-stone-600 text-transparent'
                            }`}>
                              ✓
                            </span>
                          </div>
                          <div className="mt-1">
                            <div className="text-xs font-bold leading-tight line-clamp-1">{item.name[language]}</div>
                            <div className="text-[10px] text-stone-400 truncate">{item.shelfLifeTip ? item.shelfLifeTip[language] : ''}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Clayette en verre poli */}
                <div className="relative h-2 w-full bg-gradient-to-r from-rose-400/20 via-cyan-300/40 to-rose-400/20 rounded-full border-t border-cyan-300/40 shadow-xs" />
              </div>
            )}

            {/* 3. Bac à Légumes Transparent (Crisper) avec Buée (6°C) */}
            {(activeCompartment === 'all' || activeCompartment === 'crisper') && (
              <div className="p-3.5 sm:p-4 rounded-3xl bg-gradient-to-b from-emerald-950/30 via-[#13221e] to-stone-900/90 border-2 border-emerald-500/40 relative overflow-hidden space-y-3 shadow-lg">
                <div className="flex items-center justify-between text-xs text-emerald-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span>🥬</span>
                    <span>{isTn ? 'قجر الخضرة الرطب — طماطم وفلفل وبصل وثوم' : 'Bac à Légumes Transparent (Humidité Contrôlée)'}</span>
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
                    6°C • Humidité 85%
                  </span>
                </div>

                {crisperIngredients.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-500 border border-dashed border-emerald-500/20 rounded-2xl bg-emerald-950/10">
                    {isTn ? 'القجر فارغ — انزل على الطماطم أو الفلفل أو البصل' : 'Bac vide — ajoutez des légumes frais'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {crisperIngredients.map((item) => {
                      const isSelected = selectedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggle(item.id)}
                          className={`p-2.5 rounded-2xl border text-left transition relative cursor-pointer flex flex-col justify-between min-h-[76px] active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-b from-emerald-950/80 to-slate-900 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.25)] ring-1 ring-emerald-400/40'
                              : 'bg-stone-800/60 border-stone-700/80 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition ${
                              isSelected ? 'bg-emerald-400 text-stone-950 shadow-xs' : 'border border-stone-600 text-transparent'
                            }`}>
                              ✓
                            </span>
                          </div>
                          <div className="mt-1">
                            <div className="text-xs font-bold leading-tight line-clamp-1">{item.name[language]}</div>
                            <div className="text-[10px] text-stone-400 truncate">{item.shelfLifeTip ? item.shelfLifeTip[language] : ''}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 4. Balconnets de Porte : Harissa, Huile, Sauces (8°C) */}
            {(activeCompartment === 'all' || activeCompartment === 'door') && (
              <div className="p-3.5 sm:p-4 rounded-3xl bg-gradient-to-r from-amber-950/30 via-[#211a14] to-stone-900/90 border-2 border-amber-500/40 space-y-3 shadow-lg">
                <div className="flex items-center justify-between text-xs text-amber-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span>🫒</span>
                    <span>{isTn ? 'حافة باب الفريجيدار — هريسة عربي وزيت زيتونة' : 'Balconnets de Porte — Harissa Arbi & Huile d’Olive'}</span>
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono">
                    8°C • Condiments
                  </span>
                </div>

                {doorIngredients.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-500 border border-dashed border-amber-500/20 rounded-2xl bg-amber-950/10">
                    {isTn ? 'البالكونات فارغة — انزل على الهريسة أو زيت الزيتونة' : 'Balconnets vides — ajoutez harissa ou huile d’olive'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {doorIngredients.map((item) => {
                      const isSelected = selectedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggle(item.id)}
                          className={`p-2.5 rounded-2xl border text-left transition relative cursor-pointer flex flex-col justify-between min-h-[76px] active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-b from-amber-950/80 to-slate-900 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)] ring-1 ring-amber-400/40'
                              : 'bg-stone-800/60 border-stone-700/80 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition ${
                              isSelected ? 'bg-amber-400 text-stone-950 shadow-xs' : 'border border-stone-600 text-transparent'
                            }`}>
                              ✓
                            </span>
                          </div>
                          <div className="mt-1">
                            <div className="text-xs font-bold leading-tight line-clamp-1">{item.name[language]}</div>
                            <div className="text-[10px] text-stone-400 truncate">{item.shelfLifeTip ? item.shelfLifeTip[language] : ''}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 5. Placard & Réserve : Pain rassis, Thon, Pâtes, Homs */}
            {(activeCompartment === 'all' || activeCompartment === 'pantry') && (
              <div className="p-3.5 sm:p-4 rounded-3xl bg-gradient-to-r from-orange-950/30 via-[#221c16] to-stone-900/90 border-2 border-orange-500/40 space-y-3 shadow-lg">
                <div className="flex items-center justify-between text-xs text-orange-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span>🥖</span>
                    <span>{isTn ? 'البلاكار والريزرف — خبز بايت، طن، حمص ومقرونة' : 'Placard & Réserve — Pain rassis, Thon, Pâtes & Homs'}</span>
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
                    Ambiant • Placard
                  </span>
                </div>

                {pantryIngredients.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-500 border border-dashed border-orange-500/20 rounded-2xl bg-orange-950/10">
                    {isTn ? 'البلاكار فارغ' : 'Placard vide'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {pantryIngredients.map((item) => {
                      const isSelected = selectedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggle(item.id)}
                          className={`p-2.5 rounded-2xl border text-left transition relative cursor-pointer flex flex-col justify-between min-h-[76px] active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-b from-orange-950/80 to-slate-900 border-orange-400 text-white shadow-[0_0_15px_rgba(249,115,22,0.25)] ring-1 ring-orange-400/40'
                              : 'bg-stone-800/60 border-stone-700/80 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition ${
                              isSelected ? 'bg-orange-400 text-stone-950 shadow-xs' : 'border border-stone-600 text-transparent'
                            }`}>
                              ✓
                            </span>
                          </div>
                          <div className="mt-1">
                            <div className="text-xs font-bold leading-tight line-clamp-1">{item.name[language]}</div>
                            <div className="text-[10px] text-stone-400 truncate">{item.shelfLifeTip ? item.shelfLifeTip[language] : ''}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

