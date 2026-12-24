import React, { useState, useMemo, useEffect } from 'react';
import {
  ShoppingCart,
  Share2,
  Copy,
  Check,
  Plus,
  Trash2,
  RotateCcw,
  Search,
  X,
  MessageCircle,
} from 'lucide-react';
import { Language, ShoppingListItem, ShoppingCategory } from '../types';
import {
  SHOPPING_CATEGORIES,
  getMasterCatalogue,
  loadShoppingList,
  saveShoppingList,
  clearShoppingList,
  formatShoppingListForSharing,
} from '../utils/shoppingStorage';
import { soundManager } from '../utils/audio';
import { UI_TEXT } from '../utils/translations';
import { SocialShareModal } from './SocialShareModal';

interface ShoppingCoursesViewProps {
  language: Language;
  fridgeIngredientIds?: string[];
  onNavigateToFridge?: () => void;
  onItemCountChange?: (count: number) => void;
}

export const ShoppingCoursesView: React.FC<ShoppingCoursesViewProps> = ({
  language,
  fridgeIngredientIds = [],
  onNavigateToFridge,
  onItemCountChange,
}) => {
  const isTn = language === 'tn';

  const [items, setItems] = useState<ShoppingListItem[]>(() => loadShoppingList());
  const masterCatalogue = useMemo(() => getMasterCatalogue(), []);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [activeTabMode, setActiveTabMode] = useState<'my_list' | 'catalog'>('my_list');
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  const [showSocialModal, setShowSocialModal] = useState<boolean>(false);
  const [showAddCustomForm, setShowAddCustomForm] = useState<boolean>(false);

  // Custom manual input
  const [customItemName, setCustomItemName] = useState<string>('');
  const [customItemCategory, setCustomItemCategory] = useState<ShoppingCategory>('vegetables');

  useEffect(() => {
    saveShoppingList(items);
    onItemCountChange?.(items.length);
  }, [items, onItemCountChange]);

  const selectedIdsSet = useMemo(() => new Set(items.map((i) => i.id)), [items]);

  const totalCount = items.length;
  const checkedCount = useMemo(() => items.filter((i) => i.isChecked).length, [items]);
  const uncheckedCount = totalCount - checkedCount;

  const handleToggleCheckItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const next = !item.isChecked;
          soundManager.playPop(next ? 520 : 340);
          return { ...item, isChecked: next };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    soundManager.playPop(300);
  };

  const handleToggleCatalogItem = (catItem: ShoppingListItem) => {
    if (selectedIdsSet.has(catItem.id)) {
      setItems((prev) => prev.filter((i) => i.id !== catItem.id));
      soundManager.playPop(320);
    } else {
      setItems((prev) => [
        ...prev,
        {
          ...catItem,
          isChecked: false,
          addedAt: new Date().toISOString(),
        },
      ]);
      soundManager.playPop(480);
    }
  };

  const handleClearAllItems = () => {
    if (items.length === 0) return;
    setItems([]);
    clearShoppingList();
    soundManager.playPop(260);
  };

  const handleImportFromFridge = () => {
    if (fridgeIngredientIds.length === 0) return;
    const existingMap = new Map(items.map((i) => [i.id, i]));
    const now = new Date().toISOString();
    const newItems: ShoppingListItem[] = [];

    fridgeIngredientIds.forEach((id) => {
      if (!existingMap.has(id)) {
        const found = masterCatalogue.find((m) => m.id === id);
        if (found) {
          newItems.push({ ...found, isChecked: false, addedAt: now });
        }
      }
    });

    if (newItems.length > 0) {
      setItems((prev) => [...prev, ...newItems]);
      soundManager.playSuccessChime();
    }
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customItemName.trim();
    if (!clean) return;

    const newItem: ShoppingListItem = {
      id: `custom_${Date.now()}`,
      name: { fr: clean, tn: clean },
      category: customItemCategory,
      emoji: '🛒',
      isChecked: false,
      addedAt: new Date().toISOString(),
    };

    setItems((prev) => [newItem, ...prev]);
    setCustomItemName('');
    setShowAddCustomForm(false);
    soundManager.playPop(520);
  };

  const handleCopyClipboard = () => {
    const text = formatShoppingListForSharing(items, language);
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    soundManager.playPop(520);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(formatShoppingListForSharing(items, language));
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategoryFilter !== 'all' && item.category !== selectedCategoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return item.name.fr.toLowerCase().includes(q) || item.name.tn.toLowerCase().includes(q);
      }
      return true;
    });
  }, [items, selectedCategoryFilter, searchQuery]);

  const filteredCatalogue = useMemo(() => {
    return masterCatalogue.filter((item) => {
      if (selectedCategoryFilter !== 'all' && item.category !== selectedCategoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return item.name.fr.toLowerCase().includes(q) || item.name.tn.toLowerCase().includes(q);
      }
      return true;
    });
  }, [masterCatalogue, selectedCategoryFilter, searchQuery]);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Header Bar: Compact Title + Sharing & Actions */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center text-sm font-black shadow-xs">
            🛒
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {isTn ? 'قائمة قضية السوق' : 'Liste de Courses'}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                {checkedCount} {isTn ? 'مؤشر للشراء' : 'cochés'}
              </span>
              {uncheckedCount > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-stone-800 text-stone-400">
                  {uncheckedCount} {isTn ? 'غير مؤشر' : 'non cochés'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {/* Share WhatsApp (Only Checked) */}
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
            title={isTn ? 'إرسال العناصر المؤشرة فقط عبر واتساب' : 'Envoyer uniquement les articles cochés sur WhatsApp'}
          >
            <MessageCircle className="w-3 h-3" />
            <span>WhatsApp ({checkedCount})</span>
          </button>

          {/* Social share */}
          <button
            type="button"
            onClick={() => setShowSocialModal(true)}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition flex items-center gap-1 cursor-pointer active:scale-95"
            title="Réseaux sociaux"
          >
            <Share2 className="w-3 h-3 text-amber-400" />
            <span className="hidden sm:inline">{isTn ? 'مشاركة' : 'Partager'}</span>
          </button>

          {/* Copy */}
          <button
            type="button"
            onClick={handleCopyClipboard}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition flex items-center gap-1 cursor-pointer active:scale-95"
            title="Copier la liste"
          >
            {copiedNotification ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span className="hidden sm:inline">{copiedNotification ? (isTn ? 'تم النسخ' : 'Copié !') : isTn ? 'نسخ' : 'Copier'}</span>
          </button>

          {/* Import from fridge */}
          {fridgeIngredientIds.length > 0 && (
            <button
              type="button"
              onClick={handleImportFromFridge}
              className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition flex items-center gap-1 cursor-pointer active:scale-95"
              title="Importer du frigo"
            >
              <span>🧊</span>
              <span className="hidden sm:inline">{isTn ? 'من الفريجيدار' : '+ Frigo'}</span>
            </button>
          )}

          {/* Add custom item */}
          <button
            type="button"
            onClick={() => setShowAddCustomForm(!showAddCustomForm)}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-[#C8102E] hover:bg-rose-700 text-white transition flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
          >
            <Plus className="w-3 h-3" />
            <span>{isTn ? 'عنصر' : 'Ajouter'}</span>
          </button>

          {/* Clear */}
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllItems}
              className="p-1 rounded-lg text-stone-500 hover:text-rose-400 bg-stone-900 hover:bg-rose-950/30 border border-stone-800 transition cursor-pointer"
              title="Vider la liste"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Manual Add Input Box (if toggled) */}
      {showAddCustomForm && (
        <form
          onSubmit={handleAddCustomItem}
          className="bg-[#181310] border border-amber-500/40 rounded-xl p-2.5 flex flex-wrap items-center gap-2"
        >
          <input
            type="text"
            placeholder={isTn ? 'اسم المكوّن (مثال: حليب، سميد، باسطا...)' : "Nom de l'ingrédient (ex: lait, semoule...)"}
            value={customItemName}
            onChange={(e) => setCustomItemName(e.target.value)}
            className="flex-1 min-w-[160px] px-2.5 py-1 rounded-lg bg-[#14100D] border border-stone-700 text-xs text-white focus:outline-hidden focus:border-amber-500"
            autoFocus
          />
          <select
            value={customItemCategory}
            onChange={(e) => setCustomItemCategory(e.target.value as ShoppingCategory)}
            className="px-2 py-1 rounded-lg bg-[#14100D] border border-stone-700 text-xs text-stone-300 focus:outline-hidden"
          >
            <option value="vegetables">{isTn ? 'خضار' : 'Légumes'}</option>
            <option value="butchery">{isTn ? 'لحوم' : 'Boucherie'}</option>
            <option value="fish">{isTn ? 'حوت' : 'Poisson'}</option>
            <option value="dairy">{isTn ? 'ألبان' : 'Produits Laitiers'}</option>
            <option value="spices">{isTn ? 'توابل' : 'Épices'}</option>
            <option value="pantry">{isTn ? 'مؤونة' : 'Épicerie'}</option>
          </select>
          <button
            type="submit"
            className="px-3 py-1 rounded-lg bg-[#C8102E] text-white text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
          >
            {isTn ? 'إضافة' : 'Valider'}
          </button>
        </form>
      )}

      {/* 2. Mode Selector: [ Ma Liste ] vs [ Catalogue ] + Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-[#14100D] p-0.5 rounded-lg border border-stone-800">
          <button
            type="button"
            onClick={() => setActiveTabMode('my_list')}
            className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
              activeTabMode === 'my_list'
                ? 'bg-[#C8102E] text-white font-black'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            {isTn ? 'قائمتي' : 'Ma Liste'} ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTabMode('catalog')}
            className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
              activeTabMode === 'catalog'
                ? 'bg-amber-600 text-white font-black'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            {isTn ? 'كتالوج السوق' : 'Catalogue'} ({masterCatalogue.length})
          </button>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs ml-auto">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isTn ? 'بحث في القائمة...' : 'Filtrer un aliment...'}
            className="w-full pl-7 pr-3 py-1 rounded-lg bg-[#14100D] border border-stone-800 text-white placeholder-stone-500 text-xs focus:outline-hidden focus:border-amber-600"
          />
        </div>
      </div>

      {/* 3. Category Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
        <button
          type="button"
          onClick={() => setSelectedCategoryFilter('all')}
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            selectedCategoryFilter === 'all'
              ? 'bg-amber-600 text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          {isTn ? 'الكل' : 'Tous'}
        </button>
        {SHOPPING_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategoryFilter(cat.id)}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
              selectedCategoryFilter === cat.id
                ? 'bg-amber-600 text-white font-black'
                : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
            }`}
          >
            <span>{cat.emoji}</span> {cat.label[language]}
          </button>
        ))}
      </div>

      {/* 4. Content Area: My List or Catalog */}
      {activeTabMode === 'my_list' ? (
        filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5">
            {filteredItems.map((item) => {
              const isChecked = item.isChecked;
              return (
                <div
                  key={item.id}
                  className={`p-2 rounded-xl border transition flex items-center justify-between gap-2 ${
                    isChecked
                      ? 'bg-[#121A15] border-emerald-900/40 text-stone-500 opacity-70'
                      : 'bg-[#181310] border-stone-800 text-stone-100 hover:border-amber-800/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleCheckItem(item.id)}
                    className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span
                      className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 transition ${
                        isChecked
                          ? 'bg-emerald-600 text-white'
                          : 'border border-stone-700 bg-stone-900 text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                    <span className="text-base shrink-0">{item.emoji}</span>
                    <span className={`text-xs font-bold truncate ${isChecked ? 'line-through' : 'text-white'}`}>
                      {item.name[language]}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    className="p-1 rounded text-stone-500 hover:text-rose-400 transition cursor-pointer"
                    title="Supprimer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 px-4 text-center rounded-xl bg-[#14100D] border border-dashed border-stone-800">
            <div className="w-10 h-10 mx-auto rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-center text-xl mb-2">
              🛒
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
              {isTn ? 'قائمة المشتريات فارغة' : 'Votre liste de courses est vide'}
            </h4>
            <p className="text-[11px] text-stone-400 max-w-sm mx-auto mb-3">
              {isTn ? 'استعمل الكتالوج أو زيد عناصر جديدة أو استورد من الفريجيدار.' : 'Ajoutez des articles depuis le catalogue ou importez vos ingrédients du frigo.'}
            </p>
            <button
              type="button"
              onClick={() => setActiveTabMode('catalog')}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 text-white hover:bg-amber-500 transition cursor-pointer active:scale-95"
            >
              {isTn ? 'فتح كتالوج السوق' : 'Ouvrir le Catalogue'}
            </button>
          </div>
        )
      ) : (
        /* Catalog Mode */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
          {filteredCatalogue.map((catItem) => {
            const isAdded = selectedIdsSet.has(catItem.id);
            return (
              <button
                key={catItem.id}
                type="button"
                onClick={() => handleToggleCatalogItem(catItem)}
                className={`p-2 rounded-xl border text-left transition relative cursor-pointer flex items-center justify-between gap-1 active:scale-95 ${
                  isAdded
                    ? 'bg-amber-500/20 border-amber-500/60 text-amber-200 font-bold'
                    : 'bg-[#14100D] border-stone-800 text-stone-300 hover:border-stone-700 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-base shrink-0">{catItem.emoji}</span>
                  <span className="text-[11px] truncate leading-tight">{catItem.name[language]}</span>
                </div>
                <span
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-black shrink-0 ${
                    isAdded ? 'bg-amber-500 text-stone-950' : 'border border-stone-700 text-stone-500'
                  }`}
                >
                  {isAdded ? '✓' : '+'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Social Share Modal */}
      {showSocialModal && (
        <SocialShareModal
          title={isTn ? 'قائمة قضية السوق - كوجينة تونسية 🇹🇳' : 'Liste de Courses - Koujina Tounsia 🇹🇳'}
          subtitle={
            isTn
              ? `${checkedCount} مكوّن مؤشر للشراء`
              : `${checkedCount} article(s) sélectionné(s) pour les courses`
          }
          shareText={formatShoppingListForSharing(items, language, true)}
          language={language}
          onClose={() => setShowSocialModal(false)}
        />
      )}
    </div>
  );
};
