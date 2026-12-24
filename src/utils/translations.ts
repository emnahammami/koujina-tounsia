import { Language } from '../types';

export const UI_TEXT = {
  appTitle: {
    fr: "What's in My Fridge?",
    tn: 'شنوّة في فريجيداري؟',
  },
  appSubTitle: {
    fr: 'Cuisine tunisienne anti-gaspi, budget malin & nutrition équilibrée',
    tn: 'كوجينة تونسية ضد التبذير : دبارة بالموجود، ميزانية بالدينار و ماكلة موزونة',
  },
  headerHint: {
    fr: 'Cochez vos ingrédients, planifiez votre budget au DT ou calculez vos besoins nutritionnels.',
    tn: 'قيّد مكوناتك، اضبط ميزانيتك بالدينار ولا احسب احتياجات بدنك من البروتين و الفيتامينات.',
  },
  badgeZeroWaste: {
    fr: 'Cuisine Tunisienne Anti-Gaspi',
    tn: 'كوجينة تونسية ضد التبذير',
  },
  navFridge: {
    fr: 'Mon Frigo',
    tn: 'فريجيداري',
  },
  navBudget: {
    fr: 'Budget au DT',
    tn: 'الميزانية بالدينار',
  },
  navNutrition: {
    fr: 'Besoins Nutritionnels',
    tn: 'حساب الغذاء و البدن',
  },
  randomBtn: {
    fr: 'Idée Aléatoire 🎲',
    tn: 'دبارة بالزهر 🎲',
  },
  tipsBtn: {
    fr: 'Astuces Omi Sissi 💡',
    tn: 'حيل أمي سيسي 💡',
  },
  clearBtn: {
    fr: 'Vider',
    tn: 'فَرّغ الكل',
  },
  emptyFridgeBannerTitle: {
    fr: "Votre frigo est vide pour l'instant !",
    tn: 'الفريجيدار فارغ لتوا !',
  },
  emptyFridgeBannerDesc: {
    fr: 'Cochez 2, 3 ou 4 ingrédients ci-dessous (ex : Œufs, Tomates, Piments, Harissa) ou cliquez sur une dbarra express.',
    tn: 'انزل على 2 ولا 3 حاجات عندك (مثلاً : عظام، طماطم، فلفل، هريسة) ولا اختار دبارة حاضرة الفوق.',
  },
  selectedCountLabel: (count: number, lang: Language) => {
    if (lang === 'tn') {
      return count === 1 ? 'حاجة واحدة مسجلة' : `${count} حاجات متوفرة في كوجينتك`;
    }
    return count === 1 ? '1 ingrédient dans votre panier' : `${count} ingrédients sous la main`;
  },
  optimalComboHint: {
    fr: '(Combinaison optimale : 3 à 4 ingrédients)',
    tn: '(الأحسن تختار بين 3 و 4 حاجات)',
  },
  shelfTitle: {
    fr: 'Mon Frigo & Mes Placards Tunisiens',
    tn: 'قضية الفريجيدار و البلاكار',
  },
  shelfSubtitle: {
    fr: 'Touchez les ingrédients que vous avez chez vous. Le moteur trouve la recette idéale.',
    tn: 'انزل على اللي متوفر عندك في الدار، و الموقع يعطيك دبارتك في ثواني.',
  },
  expressPresetsLabel: {
    fr: 'Dbarat express :',
    tn: 'دبارات سريعة :',
  },
  searchPlaceholder: {
    fr: 'Rechercher un ingrédient tunisien...',
    tn: 'لوّج على مكوّن (طماطم، عظام، هريسة...)...',
  },
  resultsTitle: {
    fr: 'Dbarat & Recettes Disponibles Immédiatement',
    tn: 'دبارات و أكلات تونسية حاضره بالموجود',
  },
  resultsCount: (count: number, lang: Language) => {
    if (lang === 'tn') {
      return `${count} دبارة متوفرة`;
    }
    return `${count} résultat${count > 1 ? 's' : ''}`;
  },
  resultsFilteredBy: (count: number, lang: Language) => {
    if (lang === 'tn') {
      return `مرتبة حسب المكونات اللي نقيتهم (${count} مكوّن).`;
    }
    return `Classées par adéquation avec vos ${count} ingrédient${count > 1 ? 's' : ''} sélectionné${count > 1 ? 's' : ''}.`;
  },
  filterAll: {
    fr: 'Toutes',
    tn: 'الكل',
  },
  filterPerfect: {
    fr: '🎯 100% dans le frigo',
    tn: '🎯 100% بالموجود',
  },
  filterExpress: {
    fr: '⚡ Moins de 15 min',
    tn: '⚡ في ربع ساعة',
  },
  filterStove: {
    fr: '🌶️ Ojja & Poêlées',
    tn: '🌶️ عجة و مقالي',
  },
  filterUnderBudget: {
    fr: '💰 Dans mon budget',
    tn: '💰 قد ميزانيتي',
  },
  filterHighProtein: {
    fr: '💪 Riche en Protéines',
    tn: '💪 معبية بالبروتين',
  },
  filterHighFiber: {
    fr: '🌾 Riche en Fibres',
    tn: '🌾 غنية بالألياف',
  },
  cookRecipeBtn: {
    fr: 'Voir la recette & cuisiner',
    tn: 'شوف الوصفة و طيّب الدبارة',
  },
  inYourFridge: {
    fr: 'Dans votre frigo :',
    tn: 'متوفر في فريجيدارك :',
  },
  toAdd: {
    fr: 'À compléter :',
    tn: 'ناقصك برك :',
  },
  antiGaspiPrefix: {
    fr: 'Anti-gaspi :',
    tn: 'ضد التبذير :',
  },
  servingsLabel: {
    fr: 'Portions :',
    tn: 'لقداش من عبد :',
  },
  timerLabel: {
    fr: 'Minuteur cuisson :',
    tn: 'منبه التطيب :',
  },
  ingredientsTitle: {
    fr: 'Ingrédients dosés',
    tn: 'المكونات بالتفصيل',
  },
  stepsTitle: {
    fr: 'Étapet et-tatyib (Étapes de préparation)',
    tn: 'مراحل التطيب خطوة بخطوة',
  },
  chefSecretTitle: {
    fr: 'Sirr el Koujina (Secret de chef)',
    tn: 'سر كوجينة أمي سيسي',
  },
  substitutionsTitle: {
    fr: 'Bdayel kima theb (Remplacements malins)',
    tn: 'بدائل ذكية كي ينقصك مكوّن',
  },
  copyBtn: {
    fr: 'Copier',
    tn: 'انسخ',
  },
  copiedBtn: {
    fr: '✓ Copié !',
    tn: '✓ منسوخ !',
  },
  printBtn: {
    fr: 'Imprimer',
    tn: 'اطبع',
  },
  closeBtn: {
    fr: 'Fermer',
    tn: 'سكّر',
  },
  footerText: {
    fr: 'What’s in My Fridge? Tunisie — El Ne3ma ma tetrammach (La nourriture ne se jette jamais).',
    tn: 'شنوّة في فريجيداري؟ — النعمة ما تترمّاش، و الكوجينة التونسية فن و بركة.',
  },
  modalOmiSissiTitle: {
    fr: "L'Astucier Zéro Déchet d'Omi Sissi 🇹🇳",
    tn: 'حيل كوجينة أمي سيسي ضد التبذير 🇹🇳',
  },
  modalOmiSissiSubtitle: {
    fr: 'Les secrets des grands-mères tunisiennes pour transformer chaque reste en festin.',
    tn: 'أسرار الجدود في تونس بش حتى كسرة خبز ولا قطرة صوص ما تضيع.',
  },
  quoteAntiWaste: {
    fr: '💡 En Tunisie, "El Ne3ma ma tetrammach" est une règle d’or : le pain rassis devient lablabi, les légumes flétris deviennent kafteji !',
    tn: '💡 في تونس "النعمة ما تترمّاش" قاعدة مقدسة : الخبز البايت يولي لبلابي، و الخضرة الدابلة تولي كفتاجي عالمي !',
  },

  /* ===================== BUDGET SECTION ===================== */
  budgetSectionTitle: {
    fr: 'Planificateur de Budget & Prix au Marché Tunisien 🇹🇳',
    tn: 'حاسبة الميزانية و الأسعار في السوق التونسي 🇹🇳',
  },
  budgetSectionSubtitle: {
    fr: 'Définissez votre budget jusqu’à 1000 DT et le nombre de convives. Nous calculons le coût réel au marché tunisien et vous proposons les repas idéaux.',
    tn: 'حدد ميزانيتك حتى لـ 1000 دينار و عدد العباد على الطاولة. نحسبولك كلفة الوجبة بالأسعار الحقيقية في السوق و نقترحوا عليك أبن الدبارات.',
  },
  marketBadge: {
    fr: 'Prix réels du marché tunisien (Marché Central, souk hebdomadaire & épiceries)',
    tn: 'أسعار تقريبية واقعية في الأسواق التونسية (سوق الخضرة، الحواتة و العطار)',
  },
  marketRecipesTitle: {
    fr: 'Propositions de Repas selon leur Prix au Marché Tunisien 🇹🇳',
    tn: 'اقتراح وجبات حسب أسعارها في السوق التونسي 🇹🇳',
  },
  marketRecipesSubtitle: {
    fr: 'Recettes classées et filtrées exclusivement selon leur coût réel au marché tunisien.',
    tn: 'دبارات تونسية مفرزة حصرياً حسب كلفتها في السوق و على قد جيبك.',
  },
  nutritionRecipesTitle: {
    fr: 'Suggestions de Repas selon vos Besoins Nutritionnels 🥗',
    tn: 'دبارات حسب احتياجات بدنك و صحتك 🥗',
  },
  nutritionRecipesSubtitle: {
    fr: 'Recettes analysées selon leur apport en macronutriments (protéines, fibres, calories) adaptées à votre profil.',
    tn: 'وجبات مدروسة حسب ما يحتاجه بدنك من بروتينات، ألياف غذائية و طاقة يومية.',
  },
  filterMarketWithinBudget: {
    fr: 'Dans mon budget au marché',
    tn: 'على قد ميزانيتي في السوق',
  },
  filterMarketEconomy: {
    fr: 'Très économiques (< 2.5 DT)',
    tn: 'اقتصادية برشا (أقل من 2.5 د.ت)',
  },
  filterMarketModerate: {
    fr: 'Budget modéré (2.5 à 5 DT)',
    tn: 'ميزانية متوسطة (2.5 إلى 5 د.ت)',
  },
  filterMarketFeast: {
    fr: 'Festifs & Viandes (> 5 DT)',
    tn: 'أكلات عائلية و لحوم (أكثر من 5 د.ت)',
  },
  filterNutritionGoal: {
    fr: 'Adapté à mon objectif',
    tn: 'حسب هدفي الصحي',
  },
  filterNutritionProtein: {
    fr: 'Riche en Protéines (> 15g)',
    tn: 'غنية بالبروتينات (> 15غ)',
  },
  filterNutritionFiber: {
    fr: 'Riche en Fibres (> 4.5g)',
    tn: 'غنية بالألياف (> 4.5غ)',
  },
  filterNutritionLight: {
    fr: 'Léger (< 350 kcal)',
    tn: 'خفيفة (أقل من 350 سعرة)',
  },
  sortCheapestMarket: {
    fr: 'Du moins cher au plus cher au marché',
    tn: 'من الأرخص للأغلى في السوق',
  },
  marketTotalLabel: {
    fr: 'Coût total au marché :',
    tn: 'المصروف الإجمالي في السوق :',
  },
  marketPerPersonLabel: {
    fr: 'au marché / pers.',
    tn: 'في السوق للشخص',
  },
  marketIngredientsNote: {
    fr: 'Panier type au souk pour ce plat :',
    tn: 'قضية السوق لهالصحفة :',
  },
  periodLabel: {
    fr: 'Horizon du budget :',
    tn: 'المدة الزمنية للميزانية :',
  },
  periodMeal: {
    fr: 'Pour 1 seul repas',
    tn: 'لوجبة واحدة برك',
  },
  periodDay: {
    fr: '1 jour = 1 repas',
    tn: 'يوم = وجبة واحدة',
  },
  periodWeek: {
    fr: '1 semaine = 7 repas',
    tn: 'أسبوع = 7 وجبات',
  },
  periodMonth: {
    fr: '1 mois = 30 repas',
    tn: 'شهر = 30 وجبة',
  },
  budgetAmountLabel: {
    fr: 'Enveloppe globale pour cette période (DT) :',
    tn: 'المبلغ الإجمالي للمدة هذي (دينار) :',
  },
  peopleCountLabel: {
    fr: 'Nombre de personnes (assiettes à servir) :',
    tn: 'عدد الأشخاص على الطاولة :',
  },
  budgetPerMealResult: {
    fr: 'Budget disponible par assiette (1 pers.) :',
    tn: 'المصروف المتاح للصحفة (للشخص الواحد) :',
  },
  budgetPerMealTotalResult: {
    fr: 'Budget total pour la marmite (par repas) :',
    tn: 'مجموع كلفة الطنجرة للوجبة الواحدة :',
  },
  budgetExplanationHeading: {
    fr: 'Comment ce montant est calculé :',
    tn: 'كيفاش تحسب هذا المبلغ :',
  },
  budgetStatusWithin: {
    fr: 'Dans votre budget',
    tn: 'على قد ميزانيتك',
  },
  budgetStatusExceeded: {
    fr: 'Au-dessus du budget disponible',
    tn: 'أعلى من الميزانية المتاحة',
  },
  estimatedSavings: {
    fr: 'Économie estimée vs restaurant / fast-food :',
    tn: 'قداش توفر مقارنة بماكلة الشارع :',
  },
  mealPlanModeSchedule: {
    fr: 'Planning Repas Dédié (1, 7 ou 30 repas)',
    tn: 'جدول الوجبات المبرمج (1، 7 أو 30 وجبة)',
  },
  mealPlanModeCatalog: {
    fr: 'Toutes les Recettes du Marché',
    tn: 'دليل كل وصفات السوق',
  },
  mealPlanScheduleHeading: {
    fr: 'Planning des Repas (selon Frigo & Budget)',
    tn: 'جدول الوجبات المقترحة (حسب الفريجيدار و الميزانية)',
  },
  mealPlanScheduleSubtitle: {
    fr: 'Ces repas consomment en priorité vos ingrédients frais du frigo pour éviter le gaspillage tout en restant dans votre budget.',
    tn: 'الوجبات هذي تستهلك المكونات الموجودة في فريجيدارك بالترتيب باش ما تلوح شي و ما تفوتش الميزانية.',
  },
  mealPlanShuffleBtn: {
    fr: 'Régénérer / Mélanger',
    tn: 'إعادة تنظيم الجدول',
  },
  mealPlanMarketListBtn: {
    fr: 'Liste des courses au marché',
    tn: 'قضية السوق التونسية',
  },
  mealPlanFridgeSavingsBadge: {
    fr: 'Économie grâce aux ingrédients du frigo',
    tn: 'توفير بفضل مكونات الفريجيدار',
  },
  mealPlanReplaceMeal: {
    fr: 'Changer ce repas',
    tn: 'بدّل هالوجبة',
  },
  mealPlanWeekTabAll: {
    fr: 'Tous les 30 repas',
    tn: 'الـ 30 وجبة الكل',
  },
  mealPlanWeekTab1: {
    fr: 'Semaine 1 (J1 - J7)',
    tn: 'الجمعة 1 (ي 1 - ي 7)',
  },
  mealPlanWeekTab2: {
    fr: 'Semaine 2 (J8 - J14)',
    tn: 'الجمعة 2 (ي 8 - ي 14)',
  },
  mealPlanWeekTab3: {
    fr: 'Semaine 3 (J15 - J21)',
    tn: 'الجمعة 3 (ي 15 - ي 21)',
  },
  mealPlanWeekTab4: {
    fr: 'Semaine 4 (J22 - J28)',
    tn: 'الجمعة 4 (ي 22 - ي 28)',
  },
  mealPlanWeekTabEnd: {
    fr: 'Fin de mois (J29 - J30)',
    tn: 'آخر الشهر (ي 29 - ي 30)',
  },

  /* ===================== NUTRITION CALCULATOR ===================== */
  nutritionSectionTitle: {
    fr: 'Calculateur de Besoins Nutritionnels Personnalisé',
    tn: 'حاسبة الاحتياجات الغذائية حسب بدنك و نشاطك',
  },
  nutritionSectionSubtitle: {
    fr: 'Calculez scientifiquement vos besoins quotidiens en calories, protéines, lipides, glucides et fibres selon votre profil corporel et votre niveau d’activité.',
    tn: 'احسب بالتدقيق قداش بدنك يستحق طاقة، بروتين، دهون صحية، سكريات معقدة و ألياف حسب وزنك و نشاطك الرياضي.',
  },
  genderLabel: {
    fr: 'Sexe biologique :',
    tn: 'الجنس :',
  },
  genderFemale: {
    fr: 'Femme 👩',
    tn: 'أنثى 👩',
  },
  genderMale: {
    fr: 'Homme 👨',
    tn: 'ذكر 👨',
  },
  ageLabel: {
    fr: 'Âge (ans) :',
    tn: 'العمر (بالسنوات) :',
  },
  weightLabel: {
    fr: 'Poids (kg) :',
    tn: 'الوزن (كلغ) :',
  },
  heightLabel: {
    fr: 'Taille (cm) :',
    tn: 'الطول (صم) :',
  },
  activityLabel: {
    fr: 'Niveau d’activité physique :',
    tn: 'مستوى النشاط و الحركة :',
  },
  activitySedentary: {
    fr: 'Sédentaire (Bureau, peu de sport)',
    tn: 'قليل الحركة (خدمة مكتب، راحة)',
  },
  activityLight: {
    fr: 'Légèrement actif (1-2 fois/semaine)',
    tn: 'حركة خفيفة (مشي أو رياضة 1-2 مرات)',
  },
  activityModerate: {
    fr: 'Modéré / Actif (Sport 3-4 fois/semaine)',
    tn: 'نشيط (رياضة 3-4 مرات في الجمعة)',
  },
  activityVeryActive: {
    fr: 'Sportif intensif / Travail physique dur',
    tn: 'رياضي برشا / خدمة شاقة يومية',
  },
  goalLabel: {
    fr: 'Objectif :',
    tn: 'الهدف :',
  },
  goalMaintain: {
    fr: 'Maintien & Santé',
    tn: 'صحة و محافظة على الفورمة',
  },
  goalLoseWeight: {
    fr: 'Perte de gras douce',
    tn: 'تخفيف الوزن و الشحم',
  },
  goalGainMuscle: {
    fr: 'Prise de masse musculaire',
    tn: 'تقوية العضلات و البدن',
  },
  bmrLabel: {
    fr: 'Métabolisme de base (au repos)',
    tn: 'طاقة البدن في الراحة التامة (BMR)',
  },
  tdeeLabel: {
    fr: 'Besoins journaliers (Calories)',
    tn: 'احتياجك اليومي من الطاقة (سعرات)',
  },
  proteinsLabel: {
    fr: 'Protéines',
    tn: 'بروتينات',
  },
  lipidsLabel: {
    fr: 'Lipides (Graisses saines)',
    tn: 'دهون صحية (Lipides)',
  },
  carbsLabel: {
    fr: 'Glucides (Énergie)',
    tn: 'سكريات معقدة (Glucides)',
  },
  fiberLabel: {
    fr: 'Fibres alimentaires',
    tn: 'ألياف غذائية (Fibres)',
  },
  waterLabel: {
    fr: 'Eau recommandée',
    tn: 'شرب الماء يومياً',
  },
  nutritionCoverageTitle: {
    fr: 'Apport de cette recette pour vos besoins :',
    tn: 'شنوة توفر هالصحفة لاحتياجات بدنك :',
  },
  btnMarkCookedDone: {
    fr: 'Cuisiné ! (Done)',
    tn: 'طيبتها ! (Done)',
  },
  btnCookedAlready: {
    fr: '✓ Déjà cuisiné (Done)',
    tn: '✓ تم الطبخ (Done)',
  },
  btnUndoCooked: {
    fr: 'Annuler',
    tn: 'إلغاء',
  },
  remainingMealsLabel: {
    fr: 'repas restants',
    tn: 'وجبات متبقية',
  },
  remainingBudgetLabel: {
    fr: 'Budget restant',
    tn: 'الميزانية المتبقية',
  },
  spentBudgetLabel: {
    fr: 'Dépensé',
    tn: 'المصروف',
  },
  newBudgetPerMealBadge: {
    fr: 'Nouveau budget alloué / repas restant :',
    tn: 'الميزانية الجديدة لكل وجبة مازالت :',
  },
  resetCycleBtn: {
    fr: 'Nouveau cycle (Réinitialiser)',
    tn: 'بداية دورة جديدة (إعادة ضبط)',
  },
  resetCycleConfirm: {
    fr: 'Voulez-vous réinitialiser les repas cuisinés pour démarrer une nouvelle période ?',
    tn: 'تحب تعاود تبدأ من جديد و ترجع كل الوجبات للميزانية الأصلية ؟',
  },
  viewCookedMealsTab: {
    fr: 'Cuisinés',
    tn: 'المطبوخة',
  },
  viewRemainingMealsTab: {
    fr: 'Repas restants',
    tn: 'الوجبات المتبقية',
  },
  viewAllMealsTab: {
    fr: 'Tous les repas',
    tn: 'كل الوجبات',
  },
  cookedBannerNotice: {
    fr: 'repas validé(s) (Done) et déduit(s) du budget.',
    tn: 'وجبة تم طبخها وخصم تكلفتها من الميزانية.',
  },
  cookedStatusBadge: {
    fr: 'Cuisiné (Done)',
    tn: 'تم طبخها (Done)',
  },
  costBadgeLabel: (dt: number, lang: Language) => {
    if (lang === 'tn') {
      return `${dt.toFixed(3)} د.ت / صحفة`;
    }
    return `${dt.toFixed(2)} DT / pers`;
  },
  navCourses: {
    fr: 'Courses & Marché',
    tn: 'قضية العائلة',
  },
  shoppingTitle: {
    fr: 'Liste de Courses Familiale',
    tn: 'قضية العائلة و المارشي',
  },
  shoppingSubtitle: {
    fr: 'Sélectionnez vos ingrédients, cochez-les en direct au marché, imprimez ou partagez la liste avec votre famille (WhatsApp / SMS). Libre et indépendant du budget.',
    tn: 'قائمة قضية حرة للعائلة : سجّل ما يلزمك، اشطب المشتريات، اطبع وشارك في الواتساب مع عائلتك بكل حرية ودون قيود ميزانية.',
  },
  shoppingPrintBtn: {
    fr: 'Imprimer la liste (Papier / PDF)',
    tn: 'طباعة القائمة (ورق / PDF)',
  },
  shoppingShareWhatsApp: {
    fr: 'Partager sur WhatsApp',
    tn: 'مشاركة عبر واتساب',
  },
  shoppingCopyList: {
    fr: 'Copier la liste',
    tn: 'نسخ القائمة',
  },
  shoppingCopiedSuccess: {
    fr: '✓ Liste copiée dans le presse-papier !',
    tn: '✓ تم نسخ القائمة بنجاح !',
  },
  shoppingSelectAll: {
    fr: 'Tout sélectionner',
    tn: 'تحديد كل المكونات',
  },
  shoppingDeselectAll: {
    fr: 'Tout désélectionner',
    tn: 'إلغاء تحديد الكل',
  },
  shoppingAddCustomItem: {
    fr: 'Ajouter un article sur mesure',
    tn: 'إضافة مادة مخصصة',
  },
  shoppingClearChecked: {
    fr: 'Vider les articles cochés',
    tn: 'حذف ما تم شراؤه',
  },
  shoppingArticlesCount: (total: number, checked: number, lang: Language) => {
    if (lang === 'tn') {
      return `${total} مواد مسجلة (${checked} تم شراؤها)`;
    }
    return `${total} article(s) (${checked} coché(s))`;
  },
};
