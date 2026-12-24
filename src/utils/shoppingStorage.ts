import { ShoppingListItem, ShoppingCategory, Language } from '../types';
import { INGREDIENTS_DATA } from '../data/ingredientsData';

const SHOPPING_STORAGE_KEY = 'whats_in_my_fridge_shopping_list';

export interface ShoppingCategoryMeta {
  id: ShoppingCategory;
  label: { fr: string; tn: string };
  emoji: string;
  color: string;
}

export const SHOPPING_CATEGORIES: ShoppingCategoryMeta[] = [
  {
    id: 'vegetables',
    label: { fr: 'Fruits & Légumes du Marché', tn: 'خضار و غلال السوق' },
    emoji: '🥦',
    color: 'emerald',
  },
  {
    id: 'meat_fish',
    label: { fr: 'Boucherie & Poissonnerie', tn: 'لحوم، دواجن و حوت' },
    emoji: '🥩',
    color: 'rose',
  },
  {
    id: 'dairy_fridge',
    label: { fr: 'Produits Frais & Laitiers', tn: 'عظام، أجبان و حليب' },
    emoji: '🧀',
    color: 'amber',
  },
  {
    id: 'pantry_grains',
    label: { fr: 'Épicerie, Semoule & Féculents', tn: 'سميد، فارينة، روز و معجنات' },
    emoji: '🌾',
    color: 'yellow',
  },
  {
    id: 'spices_condiments',
    label: { fr: 'Épices, Harissa & Condiments', tn: 'توابل، هريسة عربي و معجون' },
    emoji: '🌶️',
    color: 'red',
  },
  {
    id: 'bakery_beverages',
    label: { fr: 'Boulangerie, Boissons & Petit Déjeuner', tn: 'خبز، قهوة، تاي و مشروبات' },
    emoji: '🥖',
    color: 'orange',
  },
  {
    id: 'household_other',
    label: { fr: 'Maison, Entretien & Divers', tn: 'لوازم الدار، تنظيف و مواد أخرى' },
    emoji: '🧼',
    color: 'sky',
  },
];

// Map standard IngredientCategory to ShoppingCategory
export function mapIngredientCategoryToShopping(cat: string): ShoppingCategory {
  switch (cat) {
    case 'vegetables':
      return 'vegetables';
    case 'fridge':
      return 'dairy_fridge';
    case 'condiments':
      return 'spices_condiments';
    case 'pantry':
    default:
      return 'pantry_grains';
  }
}

// Common staple household items in Tunisian families not in ingredientsData
export const EXTRA_HOUSEHOLD_ITEMS: Omit<ShoppingListItem, 'isChecked' | 'addedAt'>[] = [
  {
    id: 'khobz_baguette',
    name: { fr: 'Baguettes de pain frais (Tabouna / Baguette)', tn: 'باقات خبز سخون / طابونة' },
    category: 'bakery_beverages',
    emoji: '🥖',
    amount: '2 à 3',
  },
  {
    id: 'lait_demi_ecreme',
    name: { fr: 'Lait demi-écrémé (Hlib carton)', tn: 'باكو حليب (دليس / فيتاليت)' },
    category: 'dairy_fridge',
    emoji: '🥛',
    amount: '2 L',
  },
  {
    id: 'cafe_moulu',
    name: { fr: 'Café moulu tunisien (Gourmet / Ben Yedder)', tn: 'قهوة مطحونة (بن يدر)' },
    category: 'bakery_beverages',
    emoji: '☕',
    amount: '250 g',
  },
  {
    id: 'the_vert_rouge',
    name: { fr: 'Thé vert / rouge (Chay tounsi)', tn: 'باكو تاي أحمر / أخضر' },
    category: 'bakery_beverages',
    emoji: '🍵',
    amount: '1 boîte',
  },
  {
    id: 'sucre_semoule',
    name: { fr: 'Sucre en poudre (Sokkor)', tn: 'كيلو سكر صانع' },
    category: 'pantry_grains',
    emoji: '🧂',
    amount: '1 kg',
  },
  {
    id: 'eau_minerale',
    name: { fr: 'Pack eau minérale (Safia / Marwa / Sabrine)', tn: 'باك ماء معدني (صافية / صابرين)' },
    category: 'bakery_beverages',
    emoji: '💧',
    amount: '1 pack',
  },
  {
    id: 'huile_cuisson',
    name: { fr: 'Huile végétale pour friture / cuisine', tn: 'دبوزة زيت صانغو للطياب' },
    category: 'pantry_grains',
    emoji: '🛢️',
    amount: '1 L',
  },
  {
    id: 'poulet_frais',
    name: { fr: 'Poulet frais entier / cuisses (Djej)', tn: 'دجاج نظيف من عند القصاب' },
    category: 'meat_fish',
    emoji: '🍗',
    amount: '1 kg',
  },
  {
    id: 'viande_veau_mouton',
    name: { fr: 'Viande de bœuf / mouton (Alouch / Begri)', tn: 'لحم بقري / علوش هبرة' },
    category: 'meat_fish',
    emoji: '🥩',
    amount: '500 g',
  },
  {
    id: 'poisson_frais',
    name: { fr: 'Poisson frais du jour (Daurade, Loup, Sardine)', tn: 'حوت طازة من المارشي (وراطة / سردينة)' },
    category: 'meat_fish',
    emoji: '🐟',
    amount: '1 kg',
  },
  {
    id: 'lessive_vaisselle',
    name: { fr: 'Liquide vaisselle & éponge (Saboun)', tn: 'صابون ماعون و حبّالة' },
    category: 'household_other',
    emoji: '🧽',
    amount: '1',
  },
  {
    id: 'essuie_tout',
    name: { fr: 'Papier essuie-tout & serviettes', tn: 'بابيي مشوار للدار' },
    category: 'household_other',
    emoji: '🧻',
    amount: '1 rouleau',
  },
  {
    id: 'papier_alu_film',
    name: { fr: 'Papier aluminium & film étirable', tn: 'ألمنيوم ولا سيلوفان لتغليف الماكلة' },
    category: 'household_other',
    emoji: '🌯',
    amount: '1',
  },
];

// Build master catalogue of all selectable ingredients
export function getMasterCatalogue(): ShoppingListItem[] {
  const now = new Date().toISOString();

  // 1. Convert INGREDIENTS_DATA
  const baseItems: ShoppingListItem[] = INGREDIENTS_DATA.map((ing) => {
    let cat: ShoppingCategory = mapIngredientCategoryToShopping(ing.category);
    // Specific remappings for meats
    if (ing.id.includes('viande') || ing.id.includes('merguez') || ing.id.includes('poulet') || ing.id.includes('thon') || ing.id.includes('hallow')) {
      cat = 'meat_fish';
    }
    return {
      id: ing.id,
      name: ing.name,
      category: cat,
      emoji: ing.emoji,
      isChecked: false,
      isCustom: false,
      addedAt: now,
    };
  });

  // 2. Add extra household staples
  const extraItems: ShoppingListItem[] = EXTRA_HOUSEHOLD_ITEMS.map((item) => ({
    ...item,
    isChecked: false,
    isCustom: false,
    addedAt: now,
  }));

  // Combine and deduplicate
  const map = new Map<string, ShoppingListItem>();
  [...baseItems, ...extraItems].forEach((item) => {
    map.set(item.id, item);
  });

  return Array.from(map.values());
}

/* ================= Storage & Persistence ================= */

export function loadShoppingList(): ShoppingListItem[] {
  try {
    const raw = localStorage.getItem(SHOPPING_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to load shopping list from localStorage', err);
  }

  // La liste des courses commence vide et ne contient que les ingrédients cochés par l'utilisateur
  return [];
}

export function saveShoppingList(list: ShoppingListItem[]): void {
  try {
    localStorage.setItem(SHOPPING_STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.warn('Failed to save shopping list to localStorage', err);
  }
}

export function clearShoppingList(): void {
  try {
    localStorage.removeItem(SHOPPING_STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear shopping list', err);
  }
}

/* ================= Text Formatting for Sharing ================= */

export function formatShoppingListForSharing(
  items: ShoppingListItem[],
  language: Language,
  onlyChecked: boolean = true
): string {
  const isTn = language === 'tn';
  const targetItems = onlyChecked ? items.filter((item) => item.isChecked) : items;

  if (targetItems.length === 0) {
    if (onlyChecked && items.length > 0) {
      return isTn
        ? '🛒 لم تقم باختيار/تأشير أي مكوّن بعد في قائمة المشتريات.'
        : '🛒 Aucun article coché pour le moment dans la liste de courses.';
    }
    return isTn
      ? '🛒 قائمة قضية العائلة فارغة.'
      : '🛒 La liste de courses est actuellement vide.';
  }

  const today = new Date().toLocaleDateString(isTn ? 'ar-TN' : 'fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let text = isTn
    ? `🛒 *قضية العائلة - كوجينة تونسية* 🇹🇳\n📅 ${today}\n\n`
    : `🛒 *Liste de Courses Familiale - Koujina Tounsia* 🇹🇳\n📅 ${today}\n\n`;

  // Group by category
  SHOPPING_CATEGORIES.forEach((cat) => {
    const catItems = targetItems.filter((item) => item.category === cat.id);
    if (catItems.length > 0) {
      text += `*${cat.emoji} ${cat.label[language]}*\n`;
      catItems.forEach((item) => {
        const amt = item.amount ? ` (${item.amount})` : '';
        text += `✅ ${item.name[language]}${amt}\n`;
      });
      text += '\n';
    }
  });

  if (isTn) {
    text += `📊 المجموع : ${targetItems.length} عنصر تم اختياره للشراء`;
    text += `\n✨ تم إنشاؤها عبر كوجينة تونسية`;
  } else {
    text += `📊 Total : ${targetItems.length} article(s) à acheter`;
    text += `\n✨ Préparé avec amour sur Koujina Tounsia`;
  }

  return text;
}
