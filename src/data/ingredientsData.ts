import { Ingredient } from '../types';

export const INGREDIENTS_DATA: Ingredient[] = [
  // 1. Frais & Frigo (فريجيدار)
  {
    id: 'oeufs',
    name: { fr: 'Œufs frais (3adhma)', tn: 'عظام (Œufs)' },
    category: 'fridge',
    emoji: '🥚',
    shelfLifeTip: {
      fr: 'Le roi de l’Ojja, du Tajine et du Brik tunisien !',
      tn: 'سلطان العجة و الطاجين و كعبة البريك !',
    },
  },
  {
    id: 'jebna',
    name: { fr: 'Fromage râpé / Ricotta (Jebna)', tn: 'جبن مرحي / قوطة (Jebna)' },
    category: 'fridge',
    emoji: '🧀',
    shelfLifeTip: {
      fr: 'Indispensable pour lier un bon Tajine tounsi fondant.',
      tn: 'سر تعليكة الطاجين التونسي البنين.',
    },
  },
  {
    id: 'merguez',
    name: { fr: 'Merguez tunisiennes', tn: 'مرقاز تونسي فاوح' },
    category: 'fridge',
    emoji: '🌭',
    shelfLifeTip: {
      fr: 'Donne tout son parfum à une Ojja du soir en 5 minutes.',
      tn: 'يفوّح العجة في خمسة دقائق بريحة تدوّخ.',
    },
  },
  {
    id: 'restes_viande',
    name: { fr: 'Restes de poulet ou viande', tn: 'فضلات دجاج أو لحم بايت' },
    category: 'fridge',
    emoji: '🍗',
    shelfLifeTip: {
      fr: 'À effilocher dans un tajine, un rouz jerbi ou un fricassé.',
      tn: 'فرتكه في طاجين ولا روز جربي ولا كسكروت عياري.',
    },
  },
  {
    id: 'malsouka',
    name: { fr: 'Feuilles de brick (Malsouka)', tn: 'ورق ملسوقة (Brik)' },
    category: 'fridge',
    emoji: '🥟',
    shelfLifeTip: {
      fr: 'Même un peu sèches, badigeonnez-les d’huile ou d’œuf pour le brik.',
      tn: 'حتى كان شاحت ادهنها بزيت و اعمل بريكة مقرمشة.',
    },
  },

  // 2. Légumes & Fraîcheur du souk (الخضار و السوق)
  {
    id: 'tomates',
    name: { fr: 'Tomates fraîches / concassées', tn: 'طماطم كعبة حمرة' },
    category: 'vegetables',
    emoji: '🍅',
    shelfLifeTip: {
      fr: 'Même fripées ou très mûres, parfaites pour l’Ojja ou la sauce.',
      tn: 'طماطم طايبة برشا تذوب في العجة و صوص المقرونة.',
    },
  },
  {
    id: 'felfel',
    name: { fr: 'Piments verts / doux ou piquants', tn: 'قرون فلفل أخضر حار/حلو' },
    category: 'vegetables',
    emoji: '🌶️',
    shelfLifeTip: {
      fr: 'L’âme de la cuisine tunisienne : Kafteji, Ojja et Slata !',
      tn: 'روح الكوجينة التونسية : كفتاجي، عجة و سلاطة مشوية.',
    },
  },
  {
    id: 'batata',
    name: { fr: 'Pommes de terre (Batata)', tn: 'بطاطا (Batata)' },
    category: 'vegetables',
    emoji: '🥔',
    shelfLifeTip: {
      fr: 'Pour le kafteji, la garniture de brik ou la chakchouka.',
      tn: 'تصلح للكفتاجي، حشو البريك و الشكشوكة السريعة.',
    },
  },
  {
    id: 'bsal',
    name: { fr: 'Oignons (Bsal)', tn: 'بصل (Bsal)' },
    category: 'vegetables',
    emoji: '🧅',
    shelfLifeTip: {
      fr: 'Base indispensable pour faire revenir chaque sauce tunisienne.',
      tn: 'تقلية البصل في زيت الزيتونة هي بداية كل دبارة فاوحة.',
    },
  },
  {
    id: 'thoum',
    name: { fr: 'Ail frais (Thoum)', tn: 'ثوم مهرس (Thoum)' },
    category: 'vegetables',
    emoji: '🧄',
    shelfLifeTip: {
      fr: 'À écraser avec le carvi pour le fameux parfum tunisien.',
      tn: 'هرسو مع التابل و الكروية تطلع ريحة الكوجينة الأصلية.',
    },
  },
  {
    id: 'maadnous',
    name: { fr: 'Persil frais (Maadnous)', tn: 'معدنوس و كزبر أخضر' },
    category: 'vegetables',
    emoji: '🌿',
    shelfLifeTip: {
      fr: 'Coupez les queues fines pour les bouillons, hachez les feuilles.',
      tn: 'العروق اعمل بيهم شربة، و الورق قصّو للطاجين و البريك.',
    },
  },
  {
    id: 'qraa',
    name: { fr: 'Courgettes ou Potiron (Qraâ)', tn: 'قرع أخضر أو بوطزينة' },
    category: 'vegetables',
    emoji: '🥒',
    shelfLifeTip: {
      fr: 'Fondant magique dans le kafteji ou coupé en dés dans une ojja.',
      tn: 'يهبط زبدة في الكفتاجي و يبنن أي تقلية.',
    },
  },
  {
    id: 'sfenrya',
    name: { fr: 'Carottes (Sfenrya)', tn: 'سفنارية / جزر (Sfenrya)' },
    category: 'vegetables',
    emoji: '🥕',
    shelfLifeTip: {
      fr: 'Idéale pour la fameuse salade Oumek Houria ou le Rouz jerbi.',
      tn: 'سلطانة سلاطة أمك حورية الفاوحة بالهريسة و الزيت.',
    },
  },

  // 3. Féculents & Fond de placard (البلاكار و الحبوب)
  {
    id: 'khobz_bayet',
    name: { fr: 'Pain rassis de la veille (Khobz bayet)', tn: 'خبز بايت (Khobz bayet)' },
    category: 'pantry',
    emoji: '🥖',
    shelfLifeTip: {
      fr: 'Ne se jette jamais ! Base suprême du Lablabi et des croûtons.',
      tn: 'النعمة ما تترمّاش ! أساس صحفة لبلابي فاوحة و شابة.',
    },
  },
  {
    id: 'thon_conserve',
    name: { fr: 'Thon à l’huile d’olive en boîte', tn: 'حكة طن بالزيت (Thon)' },
    category: 'pantry',
    emoji: '🐟',
    shelfLifeTip: {
      fr: 'Utilisez son huile pour parfumer la sauce ou la salade !',
      tn: 'الزيت متاع الحكة فوّح بيه الصوص ما طيشوش !',
    },
  },
  {
    id: 'homs',
    name: { fr: 'Pois chiches (Homs trempé ou cuit)', tn: 'حمص طايب أو منفخ' },
    category: 'pantry',
    emoji: '🫘',
    shelfLifeTip: {
      fr: 'Pour le Lablabi maison ou pour donner du corps aux sauces.',
      tn: 'لصحفة لبلابي دافية ولا يتسيب في المرق و الصوص.',
    },
  },
  {
    id: 'ma9rouna',
    name: { fr: 'Pâtes (Ma9rouna penne ou spaghetti)', tn: 'مقرونة تونسية (Ma9rouna)' },
    category: 'pantry',
    emoji: '🍝',
    shelfLifeTip: {
      fr: 'Le plat réconfortant tunisien n°1 avec sauce tomate bien aillée.',
      tn: 'الأكلة الوطنية متاع الليل : مقرونة جارية حارة ومزبّتة.',
    },
  },
  {
    id: 'rouz',
    name: { fr: 'Riz (Rouz cuit ou cru)', tn: 'روز (Rouz cuit de la veille)' },
    category: 'pantry',
    emoji: '🍚',
    shelfLifeTip: {
      fr: 'Parfait pour un Rouz Jerbi express cuit à la vapeur ou sauté.',
      tn: 'روز بايت يتفور مع خضرة و يولي روز جربي يفتق.',
    },
  },
  {
    id: 'lsen_asfour',
    name: { fr: 'Chorba langue d’oiseau / Frik', tn: 'شوربة لسان عصفور أو فريك' },
    category: 'pantry',
    emoji: '🥣',
    shelfLifeTip: {
      fr: 'Une poignée sauve n’importe quel bouillon vide-frigo.',
      tn: 'كمشة شوربة ادفي العائلة و تلم فضلات الخضرة بكلها.',
    },
  },
  {
    id: 'semoule',
    name: { fr: 'Semoule de couscous (Kousksi)', tn: 'كسكسي دياري تونسي' },
    category: 'pantry',
    emoji: '🌾',
    shelfLifeTip: {
      fr: 'La base du couscous du vendredi qui absorbe tous les légumes de saison.',
      tn: 'سلطان الجمعة : يتفور مع خضرة الموسم و الحمص.',
    },
  },
  {
    id: 'jilbana',
    name: { fr: 'Petits pois (Jilbana)', tn: 'جلبانة خضراء طازجة' },
    category: 'vegetables',
    emoji: '🫛',
    shelfLifeTip: {
      fr: 'Parfaits pour un ragoût doux et mijoté mar9at jilbana.',
      tn: 'حلوة في مرقة جلبانة صيفية أو شتوية بنينة.',
    },
  },
  {
    id: 'kefta_lahm',
    name: { fr: 'Viande hachée ou boulettes Kefta', tn: 'لحم مفروم أو كفتة' },
    category: 'fridge',
    emoji: '🥩',
    shelfLifeTip: {
      fr: 'À rouler en petites boulettes parfumées au persil et tabil.',
      tn: 'تتعمل كعابر كفتة فاوحة بالمعدنوس و التابل في الصوص.',
    },
  },
  {
    id: 'mloukhia_poudre',
    name: { fr: 'Poudre de Mloukhia tunisienne', tn: 'ملوخية تونسية حرة' },
    category: 'pantry',
    emoji: '🌿',
    shelfLifeTip: {
      fr: 'Mijotée avec beaucoup d’huile d’olive et de patience.',
      tn: 'تطيب بزيت زيتونة صافي و نار هادية حتى تقر زيتها.',
    },
  },

  // 4. Condiments & Sauces Tunisiennes (الفاح و الهريسة)
  {
    id: 'harissa',
    name: { fr: 'Harissa arbi tunisienne', tn: 'هريسة عربي حارة 🌶️' },
    category: 'condiments',
    emoji: '🌶️',
    shelfLifeTip: {
      fr: 'Couvrez le bocal d’un filet d’huile d’olive pour la garder des mois.',
      tn: 'حط فوق الحكة شوية زيت زيتونة تقعدلك شهور فاوحة.',
    },
  },
  {
    id: 'zit_zitouna',
    name: { fr: 'Huile d’olive tunisienne (Zit Zitouna)', tn: 'زيت زيتونة حر' },
    category: 'condiments',
    emoji: '🫒',
    shelfLifeTip: {
      fr: 'L’or liquide qui sublime chaque plat tunisien.',
      tn: 'الذهب الأخضر اللي يبنن و يعطي النكهة الحرة.',
    },
  },
  {
    id: 'tabil_karwia',
    name: { fr: 'Tabil & Karwia (Coriandre & Carvi)', tn: 'تابل و كروية و كمون' },
    category: 'condiments',
    emoji: '🧂',
    shelfLifeTip: {
      fr: 'Le mélange d’épices signature de la Tunisie.',
      tn: 'الفاح التونسي الصميم اللي ما يخلاش من أي دار.',
    },
  },
  {
    id: 'tmatem_maajoun',
    name: { fr: 'Concentré de tomate (Maajoun)', tn: 'طماطم معجونة صلبة' },
    category: 'condiments',
    emoji: '🥫',
    shelfLifeTip: {
      fr: 'Faites-le revenir dans l’huile pour ôter l’acidité.',
      tn: 'قليها مليح في الزيت بش تنحي القروصية متاعها.',
    },
  },
];

export const PRESET_COMBOS = [
  {
    id: 'ojja_express',
    name: { fr: '🌶️ Ojja Tunisienne', tn: '🌶️ عجة تونسية بالعظام' },
    description: { fr: 'Tomates, Œufs, Piments, Harissa', tn: 'طماطم، عظام، فلفل، هريسة عربي' },
    ingredientIds: ['tomates', 'oeufs', 'felfel', 'harissa'],
  },
  {
    id: 'lablabi_dar',
    name: { fr: '🥖 Lablabi au Pain Rassis', tn: '🥖 صحفة لبلابي بالخبز البايت' },
    description: { fr: 'Pain rassis, Pois chiches, Œufs, Cumin', tn: 'خبز بايت، حمص، عظمة مروبة، كمون' },
    ingredientIds: ['khobz_bayet', 'homs', 'oeufs', 'harissa'],
  },
  {
    id: 'kafteji_koujina',
    name: { fr: '🥔 Kafteji Express', tn: '🥔 كفتاجي الكوجينة السريع' },
    description: { fr: 'Pommes de terre, Piments, Tomates, Œufs', tn: 'بطاطا، فلفل، طماطم، عظام' },
    ingredientIds: ['batata', 'felfel', 'tomates', 'oeufs'],
  },
  {
    id: 'tajine_vide_frigo',
    name: { fr: '🧀 Tajine Tounsi Anti-Gaspi', tn: '🧀 طاجين تونسي يلم الفريجيدار' },
    description: { fr: 'Œufs, Fromage, Persil, Restes poulet', tn: 'عظام، جبن، معدنوس، فضلات دجاج' },
    ingredientIds: ['oeufs', 'jebna', 'maadnous', 'restes_viande'],
  },
  {
    id: 'ma9rouna_harrat',
    name: { fr: '🍝 Ma9rouna Jerya Piquante', tn: '🍝 مقرونة جارية حارة بالثوم' },
    description: { fr: 'Pâtes, Tomates, Ail, Harissa, Thon', tn: 'مقرونة، طماطم، ثوم، هريسة، طن' },
    ingredientIds: ['ma9rouna', 'tomates', 'thoum', 'harissa'],
  },
  {
    id: 'brik_tounsi',
    name: { fr: '🥟 Brik au Thon & Œuf', tn: '🥟 بريك تونسي بالطن و العظمة' },
    description: { fr: 'Feuilles de brick, Thon, Œufs, Pommes de terre', tn: 'ملسوقة، طن، عظام، بطاطا' },
    ingredientIds: ['malsouka', 'thon_conserve', 'oeufs', 'batata'],
  },
];
