import { Recipe } from '../types';

export const WORLD_RECIPES_DATA: Recipe[] = [
  // 1. ITALIE x TUNISIE
  {
    id: 'world-penne-arrabbiata-harissa-thon',
    title: {
      fr: 'Penne all’Arrabbiata à l’Harissa Arbi & Thon',
      tn: 'مقرونة بيني أرابياتا بالهريسة العربي و الطن (Arrabbiata)',
    },
    tagline: {
      fr: 'Le grand classique italien revisité avec la force de notre harissa arbi au pilon et un bon thon à l’huile d’olive.',
      tn: 'الكلاسيك الإيطالي المشهور مخدوم بالنكهة التونسية : صوص طماطم حارة بالهريسة العربي، الثوم و الطن.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Italie',
      flag: '🇮🇹',
      cuisineName: { fr: 'Cuisine Italienne', tn: 'كوجينة إيطالية' },
      tunisianTwist: {
        fr: 'Substitue le piment sec italien par l’harissa arbi et l’ail tunisien, avec du thon émietté.',
        tn: 'الهريسة العربي والثوم التونسي يعوضو الفلفل الشايح، مع رشة طن وزيت زيتونة حر.',
      },
    },
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 380,
    costPerServingDT: 2.8,
    nutritionPerServing: {
      calories: 380,
      proteins: 19,
      lipids: 11,
      carbs: 52,
      fiber: 4.2,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sauve tomates mûres & fond de paquet de pâtes',
      tn: 'تستعمل الطماطم الطايبة و قاع باكو المقرونة',
    },
    antiGaspiTip: {
      fr: 'Gardez toujours 3 cuillères d’eau de cuisson des pâtes pour lier la sauce tomate à l’harissa.',
      tn: 'خبي 3 مغارف من ماء سليق المقرونة و صبهم في الصوص بش تجيك معلكة و بنينة.',
    },
    requiredIngredientIds: ['ma9rouna', 'tomates', 'thoum', 'harissa', 'thon_conserve'],
    optionalIngredientIds: ['bsal', 'felfel', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Penne ou macaroni', tn: 'مقرونة بيني أو معكرونة' }, amount: 200, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'ma9rouna' },
      { name: { fr: 'Tomates fraîches concassées', tn: 'طماطم كعبة مقصوصة' }, amount: 300, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Harissa arbi pimentée', tn: 'هريسة عربي حارة' }, amount: 1, unit: { fr: 'c. à soupe', tn: 'مغرفة ماكلة' }, ingredientId: 'harissa' },
      { name: { fr: 'Gousses d’ail émincées', tn: 'سنون ثوم مقصوصين' }, amount: 3, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
      { name: { fr: 'Thon à l’huile d’olive égoutté', tn: 'حكة طن بالزيت' }, amount: 1, unit: { fr: 'boîte', tn: 'حكة' }, ingredientId: 'thon_conserve' },
    ],
    steps: {
      fr: [
        'Faites bouillir de l’eau salée et cuisez les penne al dente.',
        'Dans une poêle, chauffez 3 cuillères d’huile d’olive, faites dorer l’ail émincé avec l’harissa arbi pendant 1 minute.',
        'Ajoutez les tomates concassées, salez, poivrez et laissez mijoter 8 minutes à feu moyen.',
        'Égouttez les pâtes en gardant un peu d’eau de cuisson, jetez les pâtes directement dans la sauce.',
        'Ajoutez le thon émietté, mélangez 1 minute sur le feu et servez immédiatement bien chaud !',
      ],
      tn: [
        'غلي ماء فيه ملح وطيب المقرونة أل دانتي (شادة روحها شوية).',
        'في مقلى، سخن زيت زيتونة وقلي الثوم مع مغرفة الهريسة العربي دقيقة برك.',
        'زيد الطماطم المقصوصة، ملح وفلفل أكحل وخليها تتسبك 8 دقايق.',
        'صفي المقرونة وخلي قطرة ماء سليق، رمّي المقرونة في الصوص السخونة.',
        'فرتت حكة الطن فوق المقرونة، خلط دقيقة وقدمها سخونة تفور !',
      ],
    },
    chefNote: {
      fr: 'L’harissa remplace le peperoncino italien avec une richesse en goût incomparable grâce au carvi et à la coriandre.',
      tn: 'الهريسة العربي التونسية تبنن الصوص الإيطالية خير ببرشا من الفلفل الشايح العادي.',
    },
    substitutions: [
      {
        fr: 'Sans thon ? Vous pouvez ajouter quelques olives noires ou des dés de fromage.',
        tn: 'ما فماش طن ؟ حط كعبات زيتون أكحل أو رشة جبن مرحي.',
      },
    ],
  },

  // 2. MEXIQUE x TUNISIE
  {
    id: 'world-fajitas-poulet-cumin-felfel',
    title: {
      fr: 'Fajitas Mexicaines au Poulet Mariné, Cumin & Poivrons',
      tn: 'فاهيتا مكسيكية بالدجاج الفاوح، الكمون والفلفل المشوي (Fajitas)',
    },
    tagline: {
      fr: 'Le goût Tex-Mex adoré des Tunisiens : lamelles de poulet saisies aux oignons et piments croquants.',
      tn: 'بنة التاكس مكس بالنكهة التونسية : جوانح دجاج فاوحة بالكمون، فلفل أخضر وبصل مكرمل.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Mexique',
      flag: '🇲🇽',
      cuisineName: { fr: 'Cuisine Mexicaine', tn: 'كوجينة مكسيكية' },
      tunisianTwist: {
        fr: 'Marinade généreuse au cumin, piment vert fort tunisien, ail et jus de citron.',
        tn: 'دجاج متبل بالكمون التونسي، الثوم المهرس، عصيرة قارص و قرين فلفل حار.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 360,
    costPerServingDT: 3.4,
    nutritionPerServing: {
      calories: 360,
      proteins: 28,
      lipids: 12,
      carbs: 22,
      fiber: 4.0,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Idéal pour restes de poulet ou escalope',
      tn: 'مثالية لتفويت فضلات الدجاج أو سكالوب بايت',
    },
    antiGaspiTip: {
      fr: 'Utilisez vos piments verts et oignons un peu flétris, ils caramélisent encore mieux à feu vif !',
      tn: 'الفلفل والبصل اللي ذبالو شوية يتحمرو في المقلى ويعطيو حلاوة موش عادية.',
    },
    requiredIngredientIds: ['restes_viande', 'felfel', 'bsal', 'tomates'],
    optionalIngredientIds: ['thoum', 'harissa', 'jebna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Cumin moulu', tn: 'كمون مرحي' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Lamelles d’escalope ou reste de poulet', tn: 'دجاج أو سكالوب مقصوص جوانح' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande' },
      { name: { fr: 'Poivrons ou piments coupés en lamelles', tn: 'فلفل مقصوص بالطول' }, amount: 2, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Oignon émincé', tn: 'بصل مقصوص شرايح' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Tomate coupée en dés', tn: 'طماطم مكعبات' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'tomates' },
      { name: { fr: 'Ail écrasé & Cumin', tn: 'ثوم مهرس و كمون' }, amount: 2, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum', optional: true },
    ],
    steps: {
      fr: [
        'Dans un bol, marinez le poulet avec l’ail, le cumin, une demi-cuillère d’harissa, sel, poivre et un filet d’huile d’olive.',
        'Chauffez une poêle à feu très vif et saisissez les lamelles de poulet 3 à 4 minutes jusqu’à belle coloration dorée.',
        'Ajoutez les oignons et les lamelles de piments, sautez 4 minutes en remuant sans arrêt pour garder du croquant.',
        'Ajoutez les dés de tomate à la fin pendant 1 minute.',
        'Servez chaud dans du pain tabouna, des galettes ou avec du riz crémeux !',
      ],
      tn: [
        'في صحفة، فوح الدجاج بالثوم المهرس، الكمون، نصف مغرفة هريسة، ملح وفلفل أكحل وزيت زيتونة.',
        'سخن المقلى مليح على نار قوية وقلي جوانح الدجاج 3 دقائق حتى يحمارو.',
        'زيد شرايح البصل والفلفل وخلطهم على نار قوية 4 دقائق بش يقعدو يتقرمشو.',
        'زيد مكعبات الطماطم في اللخر دقيقة واحدة.',
        'عمرهم في خبز طابونة دافي أو كسكروت مع صوص طحينة أو مايونيز بالهريسة !',
      ],
    },
    chefNote: {
      fr: 'En Tunisie, on adore le savant mélange cumin-citron-piment qui rappelle exactement l’esprit des brochettes du souk.',
      tn: 'الخلطة متاع الكمون، القارص والفلفل الحار تمشي برشا مع الذوق التونسي وتفكر في بنة الشواء.',
    },
    substitutions: [
      {
        fr: 'Pain tortilla indisponible ? Utilisez un pain libanais ou une baguette tunisienne croustillante.',
        tn: 'ما عندكش خبز تورتيلا ؟ كسكروت باقات تونسي ولا خبز طابونة يجي أبن بمرتين.',
      },
    ],
  },

  // 3. TURQUIE / LEVANT x TUNISIE
  {
    id: 'world-menemen-turc-fromage-fondant',
    title: {
      fr: 'Menemen Turc aux Tomates, Poivrons & Fromage Fondant',
      tn: 'مينيمين تركي بالطماطم، الفلفل و الجبن المسبك (Menemen)',
    },
    tagline: {
      fr: 'La fameuse poêlée turque aux œufs baveux, cousine d’Istanbul de notre Ojja tunisienne.',
      tn: 'دبارة الفطور التركية المشهورة : قريبة عجة تونسية طايبة بالزبدة، الطماطم الحلوة وعظام مسبكة بالجبن.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Turquie',
      flag: '🇹🇷',
      cuisineName: { fr: 'Cuisine Turque & Levant', tn: 'كوجينة تركية' },
      tunisianTwist: {
        fr: 'Rehaussé avec de l’huile d’olive tunisienne, une pointe de piment doux et fromage râpé.',
        tn: 'تطيب بزيت الزيتونة التونسي، قرن فلفل مقصوص ورشة جبن قوطة أو موزاريلا تذوب.',
      },
    },
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 310,
    costPerServingDT: 2.3,
    nutritionPerServing: {
      calories: 310,
      proteins: 16,
      lipids: 20,
      carbs: 11,
      fiber: 3.2,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sauve tomates mûres & restes de fromage',
      tn: 'تلم الطماطم الطايبة و فضلات الجبن',
    },
    antiGaspiTip: {
      fr: 'Pelez les tomates si vous avez le temps, leur jus compote plus vite.',
      tn: 'قشر الطماطم كان تحب، تذوب فيسع وتعمل صوص قطيفة وخاثرة.',
    },
    requiredIngredientIds: ['oeufs', 'tomates', 'felfel', 'jebna'],
    optionalIngredientIds: ['bsal', 'thoum', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive ou beurre', tn: 'زيت زيتونة أو زبدة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 4, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Tomates mûres pelées et coupées en dés', tn: 'طماطم طايبة مقشرة' }, amount: 3, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Poivrons verts doux ou pimentés', tn: 'فلفل أخضر مقصوص' }, amount: 2, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Fromage râpé ou feta / ricotta', tn: 'جبن مرحي أو قوطة' }, amount: 60, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jebna' },
    ],
    steps: {
      fr: [
        'Faites chauffer l’huile d’olive dans une poêle et faites revenir les poivrons émincés 3 minutes.',
        'Ajoutez les tomates en dés, salez, poivrez et laissez compoter 6 minutes jusqu’à évaporation de l’eau.',
        'Battez légèrement les œufs à la fourchette dans un bol.',
        'Versez les œufs sur la poêlée et remuez doucement à la spatule pour créer une texture crémeuse et onctueuse.',
        'Parsemez immédiatement de fromage râpé, couvrez 1 minute hors du feu pour qu’il fonde et servez avec du pain frais !',
      ],
      tn: [
        'سخن زيت الزيتونة في المقلى وقلي الفلفل المقصوص 3 دقايق.',
        'زيد الطماطم المكعبات، ملح وفلفل أكحل وخليها تتكتك 6 دقايق حتى تشيح شوية.',
        'ركض العظام خفيف بالشوكة في صحفة.',
        'صب العظام فوق الصوص وحرك بالسياسة بمغرفة لوح بش تجي كريمة ومروبة.',
        'رش الجبن المرحي من فوق وغطي المقلى دقيقة يذوب، وقدمها مع خبز سخن يغمس !',
      ],
    },
    chefNote: {
      fr: 'Contrairement à l’Ojja où les jaunes restent entiers, dans le Menemen les œufs sont fondus dans la sauce comme des œufs brouillés crémeux.',
      tn: 'الفرق بين المينيمين والعجة التونسية أن العظام تتخلط وتجي مروبة مع الصوص والجبن يذوب وسطها.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des rondelles de merguez cuites pour une version encore plus gourmande.',
        tn: 'تنجم تزيد طريفات مرقاز طايب ترجع الدبارة وليمة.',
      },
    ],
  },

  // 4. INDE x TUNISIE
  {
    id: 'world-curry-poulet-curcuma-korkom',
    title: {
      fr: 'Curry Doux de Poulet au Curcuma & Riz Doré',
      tn: 'كاري دجاج هندي بالكركم، الثوم والروز الذهبي (Chicken Curry)',
    },
    tagline: {
      fr: 'Le parfum envoûtant des épices indiennes adoucies au curcuma (korkom) et servies sur un lit de riz parfumé.',
      tn: 'النكهة الهندية الفاوحة بالكركم الطبيعي، الزنجبيل و صوص بنينة تغطي روز مفلفل.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Inde',
      flag: '🇮🇳',
      cuisineName: { fr: 'Cuisine Indienne', tn: 'كوجينة هندية' },
      tunisianTwist: {
        fr: 'Préparé avec notre curcuma (korkom), oignon doux, ail et une pointe de piment vert tunisien.',
        tn: 'مخدوم بالكركم التونسي الصافي، سنينات ثوم، فلفل أخضر و زيت زيتونة.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 420,
    costPerServingDT: 3.5,
    nutritionPerServing: {
      calories: 420,
      proteins: 30,
      lipids: 13,
      carbs: 48,
      fiber: 3.5,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sublime le riz de la veille & le poulet',
      tn: 'يبنن الروز البايت و قطع الدجاج',
    },
    antiGaspiTip: {
      fr: 'La sauce au curry redonne vie au riz cuit de la veille en l’imbibant de parfum.',
      tn: 'الصوص الفاوحة ترجع الروز البايت يشهي كأنه طايب توا توا.',
    },
    requiredIngredientIds: ['restes_viande', 'rouz', 'bsal', 'thoum'],
    optionalIngredientIds: ['sfenrya', 'jilbana', 'felfel', 'tomates'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Curcuma & Curry moulu', tn: 'كركم و كاري' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Poulet coupé en dés', tn: 'دجاج مكعبات' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande' },
      { name: { fr: 'Riz blanc ou basmati', tn: 'روز أبيض أو بسمتي' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'rouz' },
      { name: { fr: 'Oignon haché', tn: 'بصل مفروم' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Ail écrasé', tn: 'ثوم مهرس' }, amount: 2, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
    ],
    steps: {
      fr: [
        'Dans une casserole, cuisez le riz à l’eau salée avec une pincée de curcuma pour lui donner une belle robe dorée.',
        'Dans une poêle, faites fondre l’oignon et l’ail dans l’huile d’olive avec 1 c. à café généreuse de curcuma et de curry.',
        'Ajoutez les morceaux de poulet et faites dorer 5 minutes.',
        'Mouillez avec un verre d’eau (ou de lait/crème si vous en avez) et laissez réduire 10 minutes jusqu’à sauce onctueuse.',
        'Dressez le riz chaud dans les assiettes et nappez généreusement de sauce au poulet.',
      ],
      tn: [
        'في كسرونة، طيب الروز في ماء وملح مع رشة كركم بش ياخو لون ذهبي يفتق.',
        'في مقلى، ذبل البصل والثوم في زيت زيتونة مع مغرفة كركم وكاري.',
        'زيد قطع الدجاج وحمرهم 5 دقايق.',
        'مرق بكاس ماء (أو قطرة حليب/كريمة كان متوفرة) وخلي الصوص تعقد 10 دقايق.',
        'حط الروز المفلفل في الصحن وصب فوقه الصوص الذهبية الفاوحة.',
      ],
    },
    chefNote: {
      fr: 'Le curcuma (korkom) est déjà l’une des épices reines en Tunisie : ce curry réconforte instantanément toute la famille.',
      tn: 'الكركم من أعز الفاحات عند التوانسة، والصوص هذي تعمل جو دافي للعائلة.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des petits pois (jilbana) ou des carottes en dés pour plus de légumes.',
        tn: 'زيد كمشة جلبانة أو سفنارية مكعبات تعطي بنة وألوان مزيانة.',
      },
    ],
  },

  // 5. ESPAGNE x TUNISIE
  {
    id: 'world-paella-express-goulette',
    title: {
      fr: 'Paella Express Méditerranéenne à la Tunisienne',
      tn: 'باييلا إسبانية سريعة على طريقة حلق الوادي (Paella)',
    },
    tagline: {
      fr: 'L’incontournable riz espagnol doré aux épices et légumes croquants, façon bord de mer de La Goulette.',
      tn: 'الروز الإسباني الشهير طايب ومحمر مع الفلفل، الجلبانة، الطماطم ونكهة البحر على طريقة حلق الوادي.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Espagne',
      flag: '🇪🇸',
      cuisineName: { fr: 'Cuisine Espagnole', tn: 'كوجينة إسبانية' },
      tunisianTwist: {
        fr: 'Riz doré au curcuma et piment doux, relevé avec l’huile d’olive et l’ail tunisien.',
        tn: 'روز مفلفل بالكركم و فليفلة حارة مع زيت الزيتونة الساحلي و الثوم.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 3,
    caloriesPerServing: 390,
    costPerServingDT: 3.2,
    nutritionPerServing: {
      calories: 390,
      proteins: 14,
      lipids: 11,
      carbs: 60,
      fiber: 4.8,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Utilise restes de légumes & petits pois du congélo',
      tn: 'تلم خضرة الفريجيدار و الجلبانة',
    },
    antiGaspiTip: {
      fr: 'Laissez le fond du riz accrocher très légèrement à la poêle à la fin pour créer le croustillant légendaire ("socarrat").',
      tn: 'خلي الروز يلصق شوية في قاع المقلى في اللخر، يعمل قشرة مقرمشة وبنينة برشا.',
    },
    requiredIngredientIds: ['rouz', 'felfel', 'jilbana', 'tomates', 'bsal'],
    optionalIngredientIds: ['restes_viande', 'thon_conserve', 'thoum', 'sfenrya'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Curcuma & Paprika', tn: 'كركم و فلفل زينة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Riz rond ou étuvé', tn: 'روز مصور أو أبيض' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'rouz' },
      { name: { fr: 'Poivrons coupés en lamelles', tn: 'فلفل شرايح' }, amount: 2, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Petits pois', tn: 'جلبانة خضراء' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jilbana' },
      { name: { fr: 'Tomate râpée', tn: 'طماطم مرحية' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Oignon et ail', tn: 'بصل و ثوم' }, amount: 1, unit: { fr: 'portion', tn: 'كمية' }, ingredientId: 'bsal' },
    ],
    steps: {
      fr: [
        'Dans une grande poêle plate, chauffez l’huile d’olive et faites revenir l’oignon, l’ail et les poivrons 4 minutes.',
        'Ajoutez la tomate râpée, le curcuma, le paprika, sel et poivre.',
        'Versez le riz cru directement dans la poêle et nacrez-le 2 minutes pour qu’il absorbe les arômes.',
        'Ajoutez les petits pois et couvrez de 2 fois le volume du riz en eau bouillante.',
        'Laissez cuire 15 minutes sans trop remuer jusqu’à absorption complète du bouillon.',
      ],
      tn: [
        'في مقلى واسعة وغارقة، سخن زيت الزيتونة وقلي البصل، الثوم والفلفل 4 دقايق.',
        'زيد الطماطم المرحية، الكركم، الفلفل زينة، الملح والفلفل أكحل.',
        'صب الروز الني في المقلى وخلطه دقيقتين يشرب الزيت والفاح.',
        'زيد الجلبانة وصب قد الروز مرتين ماء يغلي.',
        'خليه يطيب 15 دقيقة على نار متوسطة من غير ما تخلط برشا حتى يشرب المرق الكل.',
      ],
    },
    chefNote: {
      fr: 'Garnissez avec du thon émietté, des crevettes ou des restes de poulet selon ce que vous avez.',
      tn: 'تنجم تزيد فوقها حكة طن معصورة، كعيبات كروفات أو دجاج بايت مقصوص.',
    },
    substitutions: [
      {
        fr: 'Remplacez les petits pois par des carottes ou courgettes en petits dés.',
        tn: 'عوض الجلبانة بسفنارية أو قرع أخضر مقصوصين جويدين.',
      },
    ],
  },

  // 6. LIBAN x TUNISIE
  {
    id: 'world-shawarma-poulet-yaourt-ail',
    title: {
      fr: 'Shawarma de Poulet au Citron, Ail & Épices Orientales',
      tn: 'شاورما دجاج شرقية بالقارص، الثوم و خبز الطابونة (Shawarma)',
    },
    tagline: {
      fr: 'La fameuse marinade orientale au yaourt et épices chaudes, ultra fondante et servie bien croustillante.',
      tn: 'تتبيلة الشاورما اللبنانية الفاوحة بالياغورت الطبيعي، القارص والثوم، محمرة ومقرمشة.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Liban',
      flag: '🇱🇧',
      cuisineName: { fr: 'Cuisine Levantine', tn: 'كوجينة شامية' },
      tunisianTwist: {
        fr: 'Assaisonnée avec tabil-karwia, harissa douce et servie dans un pain chaud tunisien.',
        tn: 'مفوحة بتابل وكروية، عصيرة قارص و مغرفة هريسة حلوة في كسكروت بنين.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 370,
    costPerServingDT: 3.6,
    nutritionPerServing: {
      calories: 370,
      proteins: 32,
      lipids: 13,
      carbs: 18,
      fiber: 2.8,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Idéal pour n’importe quel morceau de poulet',
      tn: 'مثالية لأي طرف دجاج في الفريجيدار',
    },
    antiGaspiTip: {
      fr: 'La marinade au yaourt attendrit même les escalopes un peu sèches.',
      tn: 'مغرفة الياغورت ترجع لحم الدجاج طري كي الزبدة مهما كان شايح.',
    },
    requiredIngredientIds: ['restes_viande', 'thoum', 'bsal', 'tomates'],
    optionalIngredientIds: ['harissa', 'jebna', 'felfel'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Tabil, Cumin & Cannelle', tn: 'تابل، كمون و رشة قرفة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Escalope de poulet émincée fin', tn: 'سكالوب دجاج مقصوص جويد' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande' },
      { name: { fr: 'Gousses d’ail écrasées', tn: 'سنون ثوم مهروس' }, amount: 3, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
      { name: { fr: 'Oignon émincé avec persil', tn: 'بصل مقصوص مع معدنوس' }, amount: 1, unit: { fr: 'portion', tn: 'كمية' }, ingredientId: 'bsal' },
      { name: { fr: 'Tomates fraîches en rondelles', tn: 'طماطم كعبة شرايح' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'tomates' },
    ],
    steps: {
      fr: [
        'Émincez le poulet en fines lamelles. Marinez avec l’ail écrasé, jus d’un demi-citron, épices, sel, poivre et 2 c. à soupe d’huile.',
        'Chauffez une poêle sèche à feu très vif et grillez les morceaux de poulet 5 minutes sans les entasser pour les caraméliser.',
        'Mélangez l’oignon émincé avec une pincée de sumac ou persil pour la garniture.',
        'Garnissez votre pain avec le poulet croustillant, les rondelles de tomate, oignon et une cuillère de harissa-mayo.',
        'Passez le sandwich 2 minutes au grill ou à la poêle pour le croustillant !',
      ],
      tn: [
        'قص الدجاج جوانح جويدة. فوحه بالثوم المهرس، عصيرة نصف قارصة، الفاحات، ملح، فلفل أكحل وزيت زيتونة.',
        'سخن المقلى مليح وقلي جوانح الدجاج 5 دقايق على نار قوية حتى يتحمرو و يتقرمشو.',
        'خلط البصل المقصوص مع رشة معدنوس للزينة.',
        'عمر الخبز بالدجاج المحمر، شرايح الطماطم، البصل ومغرفة صوص ثومية أو هريسة.',
        'حط السندويتش دقيقتين في البانيني أو في المقلى يتقرمش وقدمه سخون !',
      ],
    },
    chefNote: {
      fr: 'Une recette adorée des jeunes et des familles pour changer du traditionnel casse-croûte.',
      tn: 'دبارة يعشقوها الصغار والكبار وتبدل جو على الكسكروت العادي.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des frites ou des cornichons pour l’expérience street-food authentique.',
        tn: 'زيد كعيبات بطاطا مقلية أو طرشي خيار مخلل تجيك كيف الشارع بالضّبط.',
      },
    ],
  },

  // 7. MEXIQUE x TUNISIE : Quesadillas
  {
    id: 'world-quesadillas-fromage-mechouia',
    title: {
      fr: 'Quesadillas Mexicaines au Fromage Fondant & Mechouia',
      tn: 'كاساديا مكسيكية بالجبن المسبك و السلاطة المشوية (Quesadillas)',
    },
    tagline: {
      fr: 'La fusion suprême entre la galette croustillante mexicaine, le fromage fondant et le piquant de la slata mechouia.',
      tn: 'التحفة المكسيكية بنكهة تونسية : خبزة مقرمشة محشوة جبن سايح، طن وسلاطة مشوية تفور.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Mexique',
      flag: '🇲🇽',
      cuisineName: { fr: 'Cuisine Mexicaine', tn: 'كوجينة مكسيكية' },
      tunisianTwist: {
        fr: 'Fourrée avec du thon tunisien, du fromage filant et une cuillère de mechouia artisanale.',
        tn: 'محشية بالطن، الجبن السايح و مغرفة سلاطة مشوية دياري.',
      },
    },
    prepTimeMinutes: 5,
    cookTimeMinutes: 6,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 330,
    costPerServingDT: 2.6,
    nutritionPerServing: {
      calories: 330,
      proteins: 18,
      lipids: 15,
      carbs: 26,
      fiber: 2.5,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sauve les restes de slata mechouia du frigo',
      tn: 'تستغل باقي صحن السلاطة المشوية',
    },
    antiGaspiTip: {
      fr: 'Si vous n’avez pas de galettes, deux tranches de pain de mie ou un pain libanais font des miracles.',
      tn: 'كان ما عندكش خبز تورتيلا، خبز لبناني أو حتى باقات محلولة على اثنين تجي روعة.',
    },
    requiredIngredientIds: ['jebna', 'felfel', 'tomates', 'thon_conserve'],
    optionalIngredientIds: ['oeufs', 'harissa'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Origan', tn: 'ملح و زعتر' },
    ],
    ingredientsList: [
      { name: { fr: 'Fromage râpé ou tranche fondant', tn: 'جبن مرحي أو موزاريلا' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jebna' },
      { name: { fr: 'Thon égoutté à l’huile', tn: 'حكة طن بالزيت' }, amount: 1, unit: { fr: 'boîte', tn: 'حكة' }, ingredientId: 'thon_conserve' },
      { name: { fr: 'Piments ou poivrons grillés (Mechouia)', tn: 'فلفل مشوي أو سلاطة مشوية' }, amount: 2, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'felfel' },
      { name: { fr: 'Dés de tomate fraîche', tn: 'طماطم مكعبات' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'tomates' },
    ],
    steps: {
      fr: [
        'Posez votre galette ou pain plat dans une poêle chaude sans matière grasse.',
        'Sur une moitié de la galette, déposez généreusement le fromage râpé, le thon, la slata mechouia et quelques dés de tomate.',
        'Repliez la galette en deux pour former un chausson demi-lune.',
        'Pressez légèrement et faites dorer 2 à 3 minutes de chaque côté jusqu’à ce que la croûte soit dorée et le fromage bien coulant.',
        'Coupez en triangles et dégustez croustillant et bouillant !',
      ],
      tn: [
        'حط الخبزة أو التورتيلا في مقلى سخونة من غير زيت.',
        'على شطر الخبزة حط رشة باهية جبن، طن، مغرفة سلاطة مشوية ومكعبات طماطم.',
        'طبق الخبزة على اثنين بش تولي نصف دائرة.',
        'انزل عليها خفيف وحمرها 2 إلى 3 دقايق على كل وجه حتى يذوب الجبن وتتقرمش.',
        'قصها مثلثات وكولها سخونة والجبن يكسل !',
      ],
    },
    chefNote: {
      fr: 'C’est le dîner express par excellence : prêt en 10 minutes montre en main, validé par petits et grands.',
      tn: 'عشاء المزنوقين السريع : يحضر في 10 دقايق والكل يحبوه.',
    },
    substitutions: [
      {
        fr: 'Remplacez le thon par des lamelles de poulet rôti de la veille.',
        tn: 'عوض الطن بفتات دجاج بايت من البارح تجيك بنينة زادة.',
      },
    ],
  },

  // 8. ASIE x TUNISIE : Wok de Nouilles/Pâtes Sautées
  {
    id: 'world-wok-nouilles-legumes-piment',
    title: {
      fr: 'Wok de Pâtes Sautées aux Légumes Croquants & Harissa Douce',
      tn: 'ووك نودلز/مقرونة آسيوية بالخضار المقرمشة و الهريسة الحلوة (Asian Wok)',
    },
    tagline: {
      fr: 'Le sauté minute asiatique revisité avec nos carottes, courgettes et une touche piquante tunisienne.',
      tn: 'دبارة آسيوية سريعة : مقرونة مسوطية على نار قوية مع سفنارية، قرع، ثوم ولمسة حارة تعمل الكيف.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Asie',
      flag: '🥢',
      cuisineName: { fr: 'Cuisine Asiatique', tn: 'كوجينة آسيوية' },
      tunisianTwist: {
        fr: 'Utilise nos légumes du souk tunisien (sfenrya, qraâ, bsal) sautés à l’huile d’olive avec ail et harissa.',
        tn: 'خضرة السوق التونسي مقصوصة شرايح ومسوطية بزيت الزيتونة، الثوم ومغرفة هريسة.',
      },
    },
    prepTimeMinutes: 8,
    cookTimeMinutes: 7,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 350,
    costPerServingDT: 2.1,
    nutritionPerServing: {
      calories: 350,
      proteins: 13,
      lipids: 10,
      carbs: 55,
      fiber: 5.1,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Vide le bac à légumes (carottes, courgettes, poivrons)',
      tn: 'تنظف قجر الخضرة (سفنارية، قرع، فلفل)',
    },
    antiGaspiTip: {
      fr: 'Coupez les légumes en bâtonnets très fins (julienne) : ils cuisent en 3 minutes en restant croquants.',
      tn: 'قص الخضرة جويدة برشا بالطول تطيب في 3 دقايق وتقعد تقرمش وبنينة.',
    },
    requiredIngredientIds: ['ma9rouna', 'sfenrya', 'felfel', 'thoum', 'bsal'],
    optionalIngredientIds: ['qraa', 'oeufs', 'thon_conserve', 'restes_viande', 'harissa'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Spaghetti ou nouilles', tn: 'سباغيتي أو نودلز' }, amount: 180, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'ma9rouna' },
      { name: { fr: 'Carotte taillée en bâtonnets', tn: 'سفنارية مقصوصة جويدة' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'sfenrya' },
      { name: { fr: 'Poivron vert émincé', tn: 'فلفل أخضر مقصوص' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'felfel' },
      { name: { fr: 'Oignon et gousses d’ail', tn: 'بصل و ثوم مقصوص' }, amount: 1, unit: { fr: 'portion', tn: 'كمية' }, ingredientId: 'bsal' },
    ],
    steps: {
      fr: [
        'Cuisez vos spaghettis ou pâtes al dente, égouttez et réservez.',
        'Chauffez une poêle ou un wok avec 2 c. à soupe d’huile d’olive à feu très vif.',
        'Jetez l’oignon, l’ail, la carotte et le poivron : sautez énergiquement pendant 4 minutes pour les dorer sans les ramollir.',
        'Ajoutez une pointe d’harissa ou sauce soja si disponible, salez et poivrez.',
        'Ajoutez les pâtes égouttées dans la poêle, mélangez 2 minutes à feu vif et servez fumant !',
      ],
      tn: [
        'سلق السباغيتي أو المقرونة أل دانتي وصفيها.',
        'سخن المقلى أو الووك مليح بزيت زيتونة على نار قوية.',
        'رمي البصل، الثوم، السفنارية والفلفل وحرك بالزربة 4 دقايق بش يتحمرو وما يذبلوش.',
        'زيد رشة هريسة أو صوص صويا كان فما، ملح وفلفل أكحل.',
        'زيد المقرونة المصقية في المقلى، خلط مليح دقيقتين على نار قوية وقدمها تفور !',
      ],
    },
    chefNote: {
      fr: 'Vous pouvez y casser un œuf au centre de la poêle à la fin pour faire des nouilles sautées à l’œuf façon street-food de Bangkok.',
      tn: 'تنجم تكسر عظمة في وسط المقلى وتخلطها مع المقرونة تجيك نودلز بالعظام كيف شوارع آسيا.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des courgettes, chou ou restes d’escalope pour enrichir le plat.',
        tn: 'زيد قرع أخضر أو دجاج بايت مقصوص جوانح تكبر الصحن.',
      },
    ],
  },

  // 9. ESPAGNE x TUNISIE : Tortilla de Patatas
  {
    id: 'world-tortilla-espagnole-pommes-de-terre',
    title: {
      fr: 'Tortilla Espagnole aux Pommes de Terre, Oignons & Persil',
      tn: 'تورتيا إسبانية بالبطاطا المكرملة، البصل و رشة معدنوس (Spanish Tortilla)',
    },
    tagline: {
      fr: 'La célèbre omelette épaisse espagnole, fondante à cœur avec des pommes de terre confites à l’huile d’olive.',
      tn: 'الأومليت الإسبانية الملكية : بطاطا معسلة في زيت الزيتونة، بصل حلو وعظام مسبكة تشبه الطاجين الخفيف.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Espagne',
      flag: '🇪🇸',
      cuisineName: { fr: 'Cuisine Espagnole', tn: 'كوجينة إسبانية' },
      tunisianTwist: {
        fr: 'Cuite lentement à l’huile d’olive tunisienne avec persil frais et servie avec une pointe d’harissa arbi.',
        tn: 'تتكمر بزيت الزيتونة التونسي الحر، رشة معدنوس، وتتقدم مع مسحة هريسة عربي تزيدها بنة.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 3,
    caloriesPerServing: 320,
    costPerServingDT: 2.1,
    nutritionPerServing: {
      calories: 320,
      proteins: 14,
      lipids: 18,
      carbs: 26,
      fiber: 3.1,
    },
    spiciness: 0,
    antiGaspiBadge: {
      fr: 'Sauve le surplus de pommes de terre & œufs',
      tn: 'تلم البطاطا والعظام اللي في الكوجينة',
    },
    antiGaspiTip: {
      fr: 'Si vous avez un reste de frites ou de pommes de terre bouillies de la veille, vous gagnez 10 minutes de cuisson !',
      tn: 'كان عندك بطاطا مسموطة ولا مقلية من البارح، استعملها ديركت وربح الوقت.',
    },
    requiredIngredientIds: ['batata', 'oeufs', 'bsal'],
    optionalIngredientIds: ['maadnous', 'jebna', 'harissa', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre noir', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Pommes de terre coupées en fines rondelles', tn: 'بطاطا مقصوصة رونديلات جويدة' }, amount: 3, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'batata' },
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 4, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Oignon émincé', tn: 'بصل مقصوص جويد' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Persil frais haché', tn: 'معدنوس مفروم' }, amount: 2, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'maadnous', optional: true },
    ],
    steps: {
      fr: [
        'Épluchez et coupez les pommes de terre en fines lamelles régulières. Émincez l’oignon.',
        'Dans une poêle avec un fond généreux d’huile d’olive, confisez les pommes de terre et l’oignon à feu doux avec un couvercle pendant 10-12 minutes jusqu’à ce qu’elles soient tendres (sans trop dorer).',
        'Battez les œufs dans un saladier avec sel, poivre et le persil. Égouttez légèrement les pommes de terre et versez-les chaudes dans les œufs battus. Laissez reposer 3 minutes.',
        'Chauffez une poêle antiadhésive avec un filet d’huile, versez le mélange et cuisez 4 minutes à feu moyen en ramenant les bords.',
        'Retournez la tortilla à l’aide d’une assiette plate, faites glisser et cuisez 3 minutes sur l’autre face. Dégustez tiède ou froide !',
      ],
      tn: [
        'قشر وقص البطاطا رونديلات جويدة، وقص البصل شرايح.',
        'في مقلى فيها زيت زيتونة باهي، خلي البطاطا والبصل يطيبو على نار هادية ومغطية 10-12 دقيقة حتى يرطابو كي الزبدة.',
        'ركض العظام في صحفة مع الملح، الفلفل أكحل والمعدنوس. رمّي البطاطا السخونة فوق العظام وخليها ترتاح 3 دقايق.',
        'سخن مقلى بقطرة زيت، صب الخليط وطيب 4 دقايق على نار متوسطة ولم الحواشي.',
        'قلب التورتيا بصحن مسطح ورجعها تطيب 3 دقايق على الوجه الثاني، وقدمها دافية أو باردة.',
      ],
    },
    chefNote: {
      fr: 'La texture doit rester fondante et moelleuse à l’intérieur ("jugosa"). Parfaite en tranches dans un bon pain.',
      tn: 'التورتيا لازم تقعد طرية ومروبة من الداخل، وتجي في كسكروت مع هريسة كوجبة كاملة.',
    },
    substitutions: [
      {
        fr: 'Ajoutez une poignée de fromage râpé ou des dés de poivrons sautés pour varier.',
        tn: 'زيد رشة جبن مرحي أو طريفات فلفل مقلي تعطي نكهة تفور.',
      },
    ],
  },

  // 10. ITALIE x TUNISIE : Pizza Poêlée Express
  {
    id: 'world-pizza-poelee-margherita-thon',
    title: {
      fr: 'Pizza Margherita Poêlée Express au Thon & Origan',
      tn: 'بيتزا المقلى الإيطالية السريعة بالطن، الجبن والزعتر (Pan Pizza)',
    },
    tagline: {
      fr: 'La pizza minute sans allumer le four : pâte croustillante dorée à la poêle, sauce tomate à l’ail et fromage filant.',
      tn: 'بيتزا سريعة طايبة في المقلى بلا كوشة : عجينة مقرمشة، صصة طماطم بالثوم والزعتر، جبن سايح وتونة.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Italie',
      flag: '🇮🇹',
      cuisineName: { fr: 'Cuisine Italienne', tn: 'كوجينة إيطالية' },
      tunisianTwist: {
        fr: 'Garnie à la tunisienne avec du thon à l’huile d’olive, des olives et une pointe d’ail dans la sauce.',
        tn: 'مزينة بالطن التونسي، كعيبات زيتون، ثوم مهرس وزعتر شايح مفوح.',
      },
    },
    prepTimeMinutes: 8,
    cookTimeMinutes: 7,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 370,
    costPerServingDT: 2.9,
    nutritionPerServing: {
      calories: 370,
      proteins: 21,
      lipids: 13,
      carbs: 42,
      fiber: 3.0,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sauve le fond de sauce tomate & restes de fromage',
      tn: 'تستغل باقي صوص الطماطم ومورانة الجبن',
    },
    antiGaspiTip: {
      fr: 'Vous pouvez utiliser du pain pita, un pain tabouna fendu en deux ou une pâte à pain express pour la base.',
      tn: 'تنجم تستعمل خبز طابونة محلول على اثنين أو خبز لبناني كعجينة بيتزا جاهزة وسريعة.',
    },
    requiredIngredientIds: ['tomates', 'jebna', 'thon_conserve', 'thoum'],
    optionalIngredientIds: ['felfel', 'oeufs', 'harissa'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Origan / Zaatar', tn: 'زعتر شايح' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Sauce tomate concassée parfumée à l’ail', tn: 'صوص طماطم كعبة بالثوم' }, amount: 4, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'tomates' },
      { name: { fr: 'Fromage râpé fondant (mozzarella ou jebna)', tn: 'جبن مرحي يذوب' }, amount: 70, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jebna' },
      { name: { fr: 'Thon égoutté', tn: 'حكة طن بالزيت' }, amount: 1, unit: { fr: 'boîte', tn: 'حكة' }, ingredientId: 'thon_conserve' },
      { name: { fr: 'Ail écrasé & Origan', tn: 'ثوم وزعتر' }, amount: 1, unit: { fr: 'pincée', tn: 'رشة' }, ingredientId: 'thoum' },
    ],
    steps: {
      fr: [
        'Dans une poêle huilée bien chaude, déposez votre fond de pâte ou demi-pain tabouna/pita face croûte vers le bas.',
        'Étalez rapidement la sauce tomate parfumée à l’ail et à l’origan.',
        'Répartissez généreusement le fromage râpé, le thon émietté et quelques rondelles de piment ou olives.',
        'Couvrez immédiatement la poêle avec un couvercle étanche pour piéger la vapeur de chaleur.',
        'Laissez cuire 5 à 6 minutes à feu moyen-doux : le fromage fond complètement pendant que le fond devient ultra croustillant !',
      ],
      tn: [
        'في مقلى مدهونة بزيت زيتونة وسخونة، حط العجينة أو شطر خبزة طابونة رقيقة.',
        'ادهن بسرعة صوص الطماطم المفوحة بالثوم والزعتر.',
        'حط الجبن المرحي بسخاء، الطن المفرتت وكعيبات زيتون أو فلفل.',
        'غطي المقلى بغطاها مليح بش يرجع البخار السخون ويذوب الجبن.',
        'خليها 5 إلى 6 دقايق على نار هادية : الجبن يذوب واللوطة تتقرمش كيف بيتزا الحطاب !',
      ],
    },
    chefNote: {
      fr: 'Le secret réside dans le couvercle : il fait office de mini four clos en concentrant la chaleur sur le fromage.',
      tn: 'السر في الغطاء : يرجع البخار السخون كأنه فور صغير يذوب الجبن في دقايق.',
    },
    substitutions: [
      {
        fr: 'Ajoutez un œuf coulant au centre 3 minutes avant la fin de cuisson.',
        tn: 'اكسر عظمة في الوسط 3 دقايق قبل ما تطفي تجيك بيتزا رويال.',
      },
    ],
  },

  // 11. LIBAN / MOYEN-ORIENT x TUNISIE : Kafta Brochettes
  {
    id: 'world-kafta-kebab-four-menthe-cumin',
    title: {
      fr: 'Kafta Kebab au Four au Cumin, Menthe Séchée & Tomates',
      tn: 'كفتة كباب مشوية في الفرن بالكمون، النعناع الشايح والطماطم (Kafta Kebab)',
    },
    tagline: {
      fr: 'Les savoureuses brochettes orientales de viande hachée aux herbes fraîches, dorées au four avec des légumes rôtis.',
      tn: 'دبارة شرقية مشوية : كباب لحم مفروم مفوح بالنعناع الشايح، الكمون والبصل، مشوي مع طماطم وفلفل في الكوشة.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Liban',
      flag: '🇱🇧',
      cuisineName: { fr: 'Cuisine Levantine', tn: 'كوجينة شامية' },
      tunisianTwist: {
        fr: 'Rehaussée à la menthe séchée tunisienne, tabil-karwia et piments verts grillés du pays.',
        tn: 'مفوحة بالنعناع التونسي الشايح، التابل والكروية وقرون فلفل أخضر مشوية مع اللحم.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 350,
    costPerServingDT: 3.8,
    nutritionPerServing: {
      calories: 350,
      proteins: 29,
      lipids: 17,
      carbs: 12,
      fiber: 2.7,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sublime le reste de viande hachée ou poulet',
      tn: 'تستغل طريف اللحم المفروم أو فتات الدجاج',
    },
    antiGaspiTip: {
      fr: 'Ajoutez un peu de mie de pain rassis humidifiée pour rendre les brochettes incomparablement tendres.',
      tn: 'شوية لباب خبز بايت مبلول يخلي كعبات الكفتة طرية كي المرزق وما تشيحش.',
    },
    requiredIngredientIds: ['restes_viande', 'bsal', 'maadnous', 'thoum'],
    optionalIngredientIds: ['tomates', 'felfel', 'khobz_bayet', 'harissa'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Cumin & Tabil', tn: 'كمون و تابل' },
      { fr: 'Menthe séchée (Naanaa)', tn: 'نعناع شايح' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Viande hachée ou reste de viande', tn: 'لحم مفروم أو دجاج مرحي' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande' },
      { name: { fr: 'Oignon très finement haché', tn: 'بصل مفروم جويد' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Persil frais ciselé', tn: 'معدنوس مفروم' }, amount: 3, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'maadnous' },
      { name: { fr: 'Gousses d’ail écrasées', tn: 'سنون ثوم مهروس' }, amount: 2, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
    ],
    steps: {
      fr: [
        'Dans un grand bol, mélangez la viande hachée, l’oignon, le persil, l’ail, le cumin, une bonne pincée de menthe séchée, sel et poivre.',
        'Pétrissez énergiquement à la main pendant 2 minutes pour obtenir une pâte homogène.',
        'Façonnez des boudins allongés autour de brochettes ou déposez-les directement dans un plat allant au four.',
        'Disposez autour des quartiers de tomate et des piments verts entiers arrosés d’un filet d’huile d’olive.',
        'Enfournez 15 minutes à 200°C (ou grillez à la poêle striée 8 minutes) jusqu’à ce que la viande soit dorée et juteuse.',
      ],
      tn: [
        'في صحفة، خلط اللحم المفروم مع البصل المفروم، المعدنوس، الثوم، الكمون، رشة باهية نعناع شايح، ملح وفلفل أكحل.',
        'اعرك الخليط بيدك دقيقتين بش يتجانس ويولي ساهل في التشكيل.',
        'شكل صوابع كباب طوال وحطهم في طبق كوشة أو في مقلى شواية.',
        'حط بجنبهم شطورة طماطم وقرون فلفل مدهونة بزيت زيتونة.',
        'دخلهم للكوشة 15 دقيقة على 200 درجة (أو اشويهم في المقلى 8 دقايق) حتى يحمارو ويبقاو طريين.',
      ],
    },
    chefNote: {
      fr: 'La menthe séchée apporte la fraîcheur typique qui équilibre parfaitement le gras de la viande.',
      tn: 'النعناع الشايح والكمون يعطيو خفة وريحة شواء تهبل تفكر بسوق الشوايين.',
    },
    substitutions: [
      {
        fr: 'À servir dans un pain chaud avec salade méchouia et sauce yaourt.',
        tn: 'قدمهم في خبز طابونة مع مغرفة سلاطة مشوية ومسحة ياغورت طبيعي وثوم.',
      },
    ],
  },

  // 12. GRÈCE x TUNISIE : Salade Méditerranéenne Fraîche
  {
    id: 'world-salade-grecque-feta-olives-huile-olive',
    title: {
      fr: 'Salade Grecque Fraîche à la Feta, Olives & Huile d’Olive',
      tn: 'سلاطة يونانية منعشة بالجبن الأبيض، الزيتون وزيت الزيتونة (Greek Salad)',
    },
    tagline: {
      fr: 'La salade d’été méditerranéenne par excellence : tomates mûres juteuses, concombres, oignons et fromage blanc parfumé.',
      tn: 'أبرد وأخف سلاطة متوسطية : طماطم حلوة ملحمة، خيار أو فلفل، بصل مفروم وجبن أبيض مع زيت زيتونة وزعتر.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Grèce',
      flag: '🇬🇷',
      cuisineName: { fr: 'Cuisine Grecque', tn: 'كوجينة يونانية' },
      tunisianTwist: {
        fr: 'Préparée avec notre huile d’olive extra-vierge fruitée, du fromage frais blanc du souk et origan séché.',
        tn: 'مخدومة بزيت الزيتونة التونسي البكر، جبن قوطة أو سيكام مالح ورشة زعتر جبلي.',
      },
    },
    prepTimeMinutes: 8,
    cookTimeMinutes: 0,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 210,
    costPerServingDT: 2.2,
    nutritionPerServing: {
      calories: 210,
      proteins: 9,
      lipids: 15,
      carbs: 11,
      fiber: 3.5,
    },
    spiciness: 0,
    antiGaspiBadge: {
      fr: 'Sauve tomates gorgées d’eau & restes de fromage blanc',
      tn: 'تستغل الطماطم الزايدة ومورانة الجبن الأبيض',
    },
    antiGaspiTip: {
      fr: 'Ne jetez jamais le jus rendu au fond du saladier : trempez-y du pain rassis frotté à l’ail.',
      tn: 'الماء والزيت اللي يفضلو في قاع الصحفة غمس فيهم خبز بايت محكوك بثوم.',
    },
    requiredIngredientIds: ['tomates', 'jebna', 'bsal', 'felfel'],
    optionalIngredientIds: ['thoum', 'thon_conserve'],
    staples: [
      { fr: 'Huile d’olive extra-vierge', tn: 'زيت زيتونة حر' },
      { fr: 'Origan ou Zaatar', tn: 'زعتر أو زعتر جبلي' },
      { fr: 'Sel & Vinaigre', tn: 'ملح و قطرة خل' },
    ],
    ingredientsList: [
      { name: { fr: 'Belles tomates coupées en quartiers', tn: 'طماطم طايبة مقصوصة شطور' }, amount: 3, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Poivron vert ou concombre croquant', tn: 'فلفل أخضر حلو أو فقوس' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'felfel' },
      { name: { fr: 'Oignon émincé en fines lamelles', tn: 'بصل مقصوص رونديلات جويدة' }, amount: 1, unit: { fr: 'demi', tn: 'شطر كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Fromage frais ou feta en dés', tn: 'جبن أبيض / فيتا / قوطة' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jebna' },
    ],
    steps: {
      fr: [
        'Lavez les légumes. Coupez les tomates en quartiers réguliers et le poivron/concombre en rondelles croquantes.',
        'Émincez l’oignon en demi-lunes très fines.',
        'Dans un plat creux, mélangez délicatement les légumes.',
        'Déposez les cubes de fromage frais sur le dessus avec quelques olives noires.',
        'Arrosez généreusement d’huile d’olive, saupoudrez d’origan et d’une pincée de sel. Servez frais !',
      ],
      tn: [
        'اغسل الخضرة مليح. قص الطماطم شطور والفلفل أو الفقوس رونديلات تقرمش.',
        'قص البصل شرايح جويدة خفيفة.',
        'في صحن غارق، خلط الخضرة بالسياسة.',
        'حط مكعبات الجبن الأبيض فوقها مع كعيبات زيتون أكحل.',
        'اسقيها بزيت الزيتونة الحر، رش رشة باهية زعتر وملح وقدمها باردة ومنعشة.',
      ],
    },
    chefNote: {
      fr: 'Cette salade accompagne magnifiquement un poisson grillé, une ojja ou se suffit à elle-même pour un dîner léger.',
      tn: 'سلاطة خفيفة تهضم وتجي مع الحوت المشوي ولا عشاء خفيف في الصيف.',
    },
    substitutions: [
      {
        fr: 'Ajoutez une demi-boîte de thon émietté pour un apport en protéines complet.',
        tn: 'زيد رشة طن من فوق تولي وجبة كاملة تشبع.',
      },
    ],
  },

  // 13. ASIE x TUNISIE : Riz Cantonais Express Zéro Déchet
  {
    id: 'world-riz-cantonais-express-oeufs-thon',
    title: {
      fr: 'Riz Sauté Façon Cantonais aux Petits Pois, Œufs & Thon',
      tn: 'روز مقلي آسيوي على الطريقة الكانتونية بالبيض، الجلبانة والطن (Fried Rice)',
    },
    tagline: {
      fr: 'Le grand classique du riz sauté asiatique, idéal pour recycler le riz blanc de la veille avec des petits pois et des œufs.',
      tn: 'دبارة الروز المقلي الشهيرة : روز بايت مسوطي على نار قوية مع جلبانة خضراء، عظام مروبة وتونة بنينة.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Asie',
      flag: '🥢',
      cuisineName: { fr: 'Cuisine Asiatique', tn: 'كوجينة آسيوية' },
      tunisianTwist: {
        fr: 'Substitue le porc par du thon tunisien à l’huile, avec petits pois (jilbana) et carottes du souk.',
        tn: 'مخدوم بالطن التونسي المعصور، جلبانة وسفنارية السوق التونسي وعظام بلدي.',
      },
    },
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 360,
    costPerServingDT: 2.3,
    nutritionPerServing: {
      calories: 360,
      proteins: 18,
      lipids: 11,
      carbs: 48,
      fiber: 4.0,
    },
    spiciness: 0,
    antiGaspiBadge: {
      fr: 'Recycle à 100% le riz cuit de la veille',
      tn: 'تفرغ وتستغل الروز البايت بنسبة 100%',
    },
    antiGaspiTip: {
      fr: 'Le riz froid de la veille est bien meilleur que le riz frais car ses grains restent détachés sans coller.',
      tn: 'الروز البايت البارد في الفريجيدار يجي أبن بمرتين من الروز الجديد خاطر كعباتو ما يلصقوش في المقلى.',
    },
    requiredIngredientIds: ['rouz', 'oeufs', 'jilbana', 'thon_conserve'],
    optionalIngredientIds: ['sfenrya', 'bsal', 'thoum'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Riz cuit froid (de la veille)', tn: 'روز أبيض طايب بارد (بايت)' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'rouz' },
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Petits pois cuits ou surgelés', tn: 'جلبانة خضراء' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jilbana' },
      { name: { fr: 'Thon égoutté', tn: 'حكة طن بالزيت' }, amount: 1, unit: { fr: 'boîte', tn: 'حكة' }, ingredientId: 'thon_conserve' },
    ],
    steps: {
      fr: [
        'Dans une poêle ou un wok à feu vif, faites chauffer 2 cuillères d’huile d’olive.',
        'Battez les œufs avec une pincée de sel, versez-les dans la poêle et brouillez-les vivement en 45 secondes. Réservez sur le côté.',
        'Remettez un filet d’huile, jetez les petits pois et les petits dés de carotte ou d’oignon, sautez 2 minutes.',
        'Ajoutez le riz cuit froid en écrasant les petits paquets avec la spatule pour bien séparer chaque grain.',
        'Ajoutez le thon égoutté et les œufs brouillés, mélangez le tout à feu très vif 2 minutes avec un tour de poivre. Servez bien chaud !',
      ],
      tn: [
        'في مقلى أو ووك على نار قوية، سخن مغرفتين زيت زيتونة.',
        'ركض العظام مع رشة ملح، صبهم في المقلى وحركهم بالزربة 45 ثانية لين يطيبو مفرتين ونحيهم على جنب.',
        'زيد قطرة زيت في نفس المقلى، رمي الجلبانة وسفنارية مقصوصة جويدة وحركهم دقيقتين.',
        'زيد الروز البارد واضغط عليه بمغرفة اللوح بش يتفلفل كل كعبة وحدها.',
        'رجع العظام والطن المفرتت، خلط كل شيء دقيقتين على نار قوية وقدمه سخون يشهي.',
      ],
    },
    chefNote: {
      fr: 'Un repas complet, équilibré et anti-gaspillage prêt en moins de 10 minutes.',
      tn: 'وجبة متكاملة سريعة في 10 دقايق، الصغار يعشقوها وتنظف الفريجيدار.',
    },
    substitutions: [
      {
        fr: 'Une cuillère de sauce soja ou une pincée de curcuma sublime encore la couleur.',
        tn: 'مغرفة صوص صويا أو رشة كركم تزيد الصحن لون وبنة آسيوية أصلية.',
      },
    ],
  },

  // 14. ITALIE / SICILE x TUNISIE : Caponata Méditerranéenne
  {
    id: 'world-caponata-sicilienne-aubergines-tomates',
    title: {
      fr: 'Caponata Sicilienne Mijotée aux Aubergines & Tomates',
      tn: 'كابوناتا صقلية بالباذنجان المعسل، الطماطم وزيت الزيتونة (Sicilian Caponata)',
    },
    tagline: {
      fr: 'La merveilleuse compotée sicilienne d’aubergines fondantes et sauce tomate aillée, cousine directe des saveurs maghrébines.',
      tn: 'الدبارة الصقلية المتوسطية الشهيرة : باذنجان معسل في زيت الزيتونة، صوص طماطم بالثوم والريحان، تغمس دافية ولا باردة.',
    },
    category: 'saveurs_du_monde',
    worldOrigin: {
      country: 'Italie',
      flag: '🇮🇹',
      cuisineName: { fr: 'Cuisine Sicilienne & Italienne', tn: 'كوجينة صقلية' },
      tunisianTwist: {
        fr: 'Sublimée avec nos tomates du marché, l’ail tunisien, câpres et huile d’olive extra-vierge.',
        tn: 'طايبة بالباذنجان التونسي الحلو، طماطم السوق، كبار وثوم تونسي أصيل.',
      },
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 3,
    caloriesPerServing: 240,
    costPerServingDT: 2.4,
    nutritionPerServing: {
      calories: 240,
      proteins: 5,
      lipids: 14,
      carbs: 23,
      fiber: 6.2,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sauve aubergines & tomates mûres',
      tn: 'تلم الباذنجان والطماطم الطايبة',
    },
    antiGaspiTip: {
      fr: 'La Caponata est encore meilleure le lendemain après avoir reposé au réfrigérateur.',
      tn: 'الكابوناتا كي تبات في الفريجيدار تزيد تتعسل وتولي بنتها أحسن بمرتين.',
    },
    requiredIngredientIds: ['tomates', 'bsal', 'thoum', 'felfel'],
    optionalIngredientIds: ['qraa', 'batata', 'jebna', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
      { fr: 'Origan ou Basilic', tn: 'حبق أو زعتر' },
    ],
    ingredientsList: [
      { name: { fr: 'Aubergines ou courgettes en cubes', tn: 'باذنجان أو قرع مقصوص مكعبات' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'qraa' },
      { name: { fr: 'Tomates mûres concassées', tn: 'طماطم طايبة مفرومة' }, amount: 3, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Oignon et gousses d’ail', tn: 'بصل وثوم مقصوص' }, amount: 1, unit: { fr: 'portion', tn: 'كمية' }, ingredientId: 'bsal' },
      { name: { fr: 'Câpres ou olives vertes', tn: 'كبار أو زيتون أخضر' }, amount: 2, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'felfel', optional: true },
    ],
    steps: {
      fr: [
        'Coupez les aubergines en cubes moyens. Dans une poêle avec de l’huile d’olive, faites-les dorer 7-8 minutes jusqu’à ce qu’elles soient bien fondantes. Réservez.',
        'Dans la même poêle, faites revenir l’oignon émincé et l’ail avec une cuillère d’huile d’olive.',
        'Ajoutez les tomates concassées, salez, poivrez et laissez mijoter 6 minutes pour créer une sauce riche.',
        'Remettez les cubes d’aubergines dorés dans la sauce avec une cuillère de câpres ou d’olives.',
        'Laissez compoter 3 minutes à feu doux. Servez tiède ou frais avec du bon pain tunisien à tremper !',
      ],
      tn: [
        'قص الباذنجان مكعبات. في مقلى فيها زيت زيتونة، حمر المكعبات 7-8 دقايق حتى تطيب وتهبط زبدة.',
        'في نفس المقلى، ذبل البصل المقصوص والثوم في زيت زيتونة.',
        'زيد الطماطم المرحية، ملح وفلفل أكحل وخليها تتكتك 6 دقايق تعمل صوص خاثرة.',
        'رجع مكعبات الباذنجان المحمرة في الصوص مع مغرفة كبار أو كعيبات زيتون.',
        'خليهم يتشربو 3 دقايق على نار هادية وقدمها دافية ولا باردة مع خبز سخون يغمس.',
      ],
    },
    chefNote: {
      fr: 'La Sicile et la Tunisie partagent ce même amour des légumes d’été mijotés à l’huile d’olive : ce plat fait l’unanimité.',
      tn: 'صقلية وتونس قرايب برشا في الماكلة، والباذنجان المعسل في زيت الزيتونة بنة لا تقاوم.',
    },
    substitutions: [
      {
        fr: 'Garnissez de feta émiettée ou d’un filet de vinaigre pour la touche aigre-douce authentique.',
        tn: 'رش رشة جبن أبيض أو قطرة خل تعطي النكهة الصقلية الأصلية.',
      },
    ],
  },
];

