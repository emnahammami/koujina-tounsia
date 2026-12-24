/**
 * Images culinaires réalistes et de haute qualité pour chaque recette tunisienne & internationale.
 * Photos professionnelles optimisées pour les plats mijotés, ojjas, couscous, tajines, briks, etc.
 */

export const RECIPE_IMAGE_MAP: Record<string, string> = {
  // 1. Ojja tunisienne piquante aux œufs
  'ojja-tounsia-harrat':
    'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',

  // 2. Couscous tunisien à l'agneau & légumes
  'couscous-tounsi-allouch':
    'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80',

  // 3. Kafteji tunisien traditionnel
  'kafteji-tounsi-harr':
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',

  // 4. Tajine tunisien au poulet et fromage
  'tajine-tounsi-djej':
    'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',

  // 5. Brik à l'œuf et thon croustillante
  'brik-daniouni-thon-oeuf':
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',

  // 6. Lablabi tunisien au cumin & pois chiches
  'lablabi-tounsi-harr':
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',

  // 7. Chorba Frik à l'agneau
  'chorba-frik-tounsia':
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',

  // 8. Salade Méchouia grillée au feu de bois
  'slata-mechouia-harrat':
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',

  // 9. Kamounia tunisienne au cumin
  'kamounia-tounsia-kebda':
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',

  // 10. Salade Tunisienne fraîche
  'slata-tounsia-khadhra':
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',

  // 11. Chakchouka tunisienne aux fèves ou courgettes
  'chakchouka-sfaxienne-khadhra':
    'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',

  // 12. Pâtes Penne Arrabbiata à l'harissa arbi
  'world-penne-arrabbiata-harissa-thon':
    'https://images.unsplash.com/photo-1621996346565-e3adc644d9fa?auto=format&fit=crop&w=800&q=80',

  // 13. Fajitas poulet mariné au cumin & poivrons
  'world-fajitas-poulet-cumin-felfel':
    'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=800&q=80',

  // 14. Shakshuka méditerranéenne aux herbes
  'world-shakshuka-feta-olives':
    'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',

  // 15. Riz espagnol façon paella aux fruits de mer
  'world-paella-fruits-de-mer':
    'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',

  // 16. Curry doux aux légumes et pois chiches
  'world-curry-legumes-pois-chiches':
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',

  // 17. Moussaka méditerranéenne aux aubergines
  'world-moussaka-aubergines':
    'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80',

  // 18. Tagliatelles au saumon ou fruits de mer
  'world-tagliatelles-creme-citron':
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
};

// Fallback image par catégorie de plat tunisien
export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  ojja_poelee:
    'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
  tajine_four:
    'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
  kafteji_friture:
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  plat_sauce:
    'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80',
  salades_entrees:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  saveurs_du_monde:
    'https://images.unsplash.com/photo-1621996346565-e3adc644d9fa?auto=format&fit=crop&w=800&q=80',
  default:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
};

export function getRecipeImage(recipeId: string, category?: string, explicitUrl?: string): string {
  if (explicitUrl) return explicitUrl;
  if (RECIPE_IMAGE_MAP[recipeId]) return RECIPE_IMAGE_MAP[recipeId];
  if (category && CATEGORY_FALLBACK_IMAGES[category]) return CATEGORY_FALLBACK_IMAGES[category];
  return CATEGORY_FALLBACK_IMAGES.default;
}
