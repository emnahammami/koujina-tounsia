import { Recipe } from '../types';
import { WORLD_RECIPES_DATA } from './worldRecipesData';

export const RECIPES_DATA: Recipe[] = [
  {
    id: 'ojja-tounsia-harrat',
    title: {
      fr: 'Ojja Tunisienne Piquante aux Œufs Coulants',
      tn: 'عجة تونسية حارة بالعظام المروبة (Ojja)',
    },
    tagline: {
      fr: 'La reine incontournable des dîners express tunisiens, parfumée à l’ail, tabil et harissa arbi.',
      tn: 'سلطانة العشاء التونسي السريع : صوص طماطم فاوحة بالثوم و الكروية و عظيمات مروبة.',
    },
    category: 'ojja_poelee',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 290,
    costPerServingDT: 2.2, // ~2.200 DT par portion
    nutritionPerServing: {
      calories: 290,
      proteins: 15,
      lipids: 19,
      carbs: 14,
      fiber: 3.8,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sauve tomates mûres, piments fatigués & restes d’ail',
      tn: 'تلم الطماطم الطايبة و الفلفل اللي دبل في الفريجيدار',
    },
    antiGaspiTip: {
      fr: 'Les tomates très mûres ou fripées fondent pour créer une sauce riche et veloutée sans avoir besoin d’eau.',
      tn: 'الطماطم اللي طايبة برشا ولا مكرمشة تذوب وحدها و تعمل صوص عاقدة بلا قطرة ماء زايدة.',
    },
    requiredIngredientIds: ['tomates', 'oeufs', 'felfel', 'harissa'],
    optionalIngredientIds: ['thoum', 'bsal', 'merguez', 'thon_conserve', 'zit_zitouna', 'tabil_karwia'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 4, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Tomates fraîches concassées', tn: 'طماطم كعبة مقصوصة' }, amount: 400, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Piments verts coupés en rondelles', tn: 'قرون فلفل أخضر مقصوص' }, amount: 2, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Harissa arbi tunisienne', tn: 'هريسة عربي حارة' }, amount: 1, unit: { fr: 'c. à soupe', tn: 'مغرفة ماكلة' }, ingredientId: 'harissa' },
      { name: { fr: 'Gousses d’ail écrasées', tn: 'سنون ثوم مهرس' }, amount: 3, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum', optional: true },
      { name: { fr: 'Huile d’olive', tn: 'زيت زيتونة' }, amount: 3, unit: { fr: 'c. à soupe', tn: 'مغارف' }, isStaple: true },
    ],
    steps: {
      fr: [
        'Dans une poêle ou une kaskrouna, faites chauffer l’huile d’olive et ajoutez l’ail écrasé, la harissa arbi et le tabil/karwia pendant 1 minute à feu moyen.',
        'Ajoutez les tomates en morceaux et les rondelles de piments. Salez, poivrez et laissez compoter 6 à 7 minutes jusqu’à ce que l’huile remonte à la surface (tqar zitha).',
        'Creusez 4 petits puits dans la sauce avec votre cuillère en bois.',
        'Cassez délicatement les œufs dans les cavités. Couvrez la poêle et baissez le feu.',
        'Laissez cuire 3 à 4 minutes : le blanc doit être pris et le jaune parfaitement coulant (mrawba). Servez bouillant avec du bon pain pour saucer !',
      ],
      tn: [
        'في مقلى ولا كسرونة، سخن زيت الزيتونة و حط الثوم المهرس مع الهريسة العربي و مغرفة تابل و كروية و قليهم دقيقة على نار هادية.',
        'زيد الطماطم المقصوصة و قرون الفلفل، حط رشة ملح و فلفل أكحل و خليها تطيب 6 دقائق حتى تقر زيتها.',
        'بالمغرفة لوح، اعمل 4 حفرات صغار في الصوص.',
        'فقّص كعبات العظام في الحفرات و غطي المقلى بغطاها.',
        'خليهم يطيبو 3 دقايق بش الابيض يشد روحو و الصفر يقعد مروب يذوب. هبّطها سخونة و غمّس بالخبز السخون !',
      ],
    },
    chefNote: {
      fr: 'Si vous avez un reste de merguez ou de thon au frigo, ajoutez-les avant de casser les œufs !',
      tn: 'كان عندك طريف مرقاز ولا شوية طن متبقي، ارميهم مع الصوص قبل ما تفقص العظام !',
    },
    substitutions: [
      {
        fr: 'Pas de tomates fraîches ? Utilisez 1 cuillère bombée de concentré délayée dans un demi-verre d’eau tiède.',
        tn: 'ما عندكش طماطم كعبة ؟ حل مغرفة معجون طماطم في نص كاس ماء دافي.',
      },
    ],
  },
  {
    id: 'lablabi-el-dar',
    title: {
      fr: 'Lablabi Tunisien Maison au Pain Rassis',
      tn: 'صحفة لبلابي داري بالخبز البايت و الكمون (Lablabi)',
    },
    tagline: {
      fr: 'Le plat d’or du zéro déchet tunisien : recycle le pain dur de la veille en un festin brûlant et réconfortant.',
      tn: 'سلطان مقاومة التبذير : فتفت الخبز البايت و اسقيه بماء الحمص السخون مع كمون و هريسة عربي.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Très facile', tn: 'ساهلة ماهلّة' },
    defaultServings: 2,
    caloriesPerServing: 410,
    costPerServingDT: 1.8, // ~1.800 DT par portion
    nutritionPerServing: {
      calories: 410,
      proteins: 21,
      lipids: 13,
      carbs: 55,
      fiber: 9.5, // Super riche en fibres et protéines végétales
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'La résurrection suprême du pain rassis de la veille (Khobz bayet)',
      tn: 'النعمة ما تترمّاش : الخبز البايت يولي أبن صحفة لبلابي',
    },
    antiGaspiTip: {
      fr: 'Plus le pain est dur et sec, mieux il absorbe le bouillon brûlant de pois chiches sans se défaire en bouillie.',
      tn: 'قد ما يكون الخبز شايح و بايت، قد ما يشرب مرقة الحمص السخونة و يقعد شادد روحو و بنين.',
    },
    requiredIngredientIds: ['khobz_bayet', 'homs', 'oeufs', 'harissa'],
    optionalIngredientIds: ['thoum', 'thon_conserve', 'zit_zitouna', 'tabil_karwia'],
    staples: [
      { fr: 'Cumin en poudre (Kamoun)', tn: 'كمون مرحي فاوح' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة حر' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Pain rassis coupé en petits morceaux', tn: 'خبز بايت مفتفت صغار' }, amount: 200, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'khobz_bayet' },
      { name: { fr: 'Pois chiches cuits avec leur eau', tn: 'حمص طايب بالمرقة متاعو' }, amount: 350, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'homs' },
      { name: { fr: 'Œufs frais (pochés ou très peu cuits)', tn: 'عظام مروبة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Harissa arbi délayée', tn: 'هريسة عربي محلولة' }, amount: 1, unit: { fr: 'c. à soupe', tn: 'مغرفة' }, ingredientId: 'harissa' },
      { name: { fr: 'Thon en boîte émietté', tn: 'طن بالزيت' }, amount: 60, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'thon_conserve', optional: true },
    ],
    steps: {
      fr: [
        'Dans deux grands bols (shaffat), émiettez le pain rassis en petits morceaux avec vos doigts.',
        'Faites chauffer les pois chiches avec leur bouillon salé jusqu’à frémissement avec 1 gousse d’ail écrasée et une cuillère à café de cumin.',
        'Arrosez généreusement le pain rassis avec le bouillon bouillant et les pois chiches (le pain doit être bien imbibé).',
        'Cassez un œuf cru ou très mollet directement au cœur du bouillon brûlant : mélangez vigoureusement pour que le jaune épaississe la soupe.',
        'Garnissez avec une belle cuillère de harissa arbi, du thon, un filet généreux d’huile d’olive et une pluie de cumin.',
      ],
      tn: [
        'في صحافي كبار، فتفت الخبز البايت طروف صغار بصوابعك.',
        'سخّن الحمص بالمرقة متاعو حتى تغلي مع سنة ثوم مهرسة و مغرفة كمون و رشة ملح.',
        'اسقي الخبز المفتفت بالمرقة السخونة تغلي و الحمص حتى يشرب مليح.',
        'فقص كعبة عظمة مروبة فوق الحمص و خوض بالفرشيطة بش تعقد المرقة.',
        'زيد مغرفة هريسة عربي، شوية طن، رشة كمون و خيط زيت زيتونة حر من الفوق و كل بالصحة !',
      ],
    },
    chefNote: {
      fr: 'Pressez un quart de citron frais au dernier moment pour équilibrer la richesse de l’huile d’olive.',
      tn: 'اعصر عصرة قارص فوق الصحفة تزيد تفوحها و تقتل الحروقية.',
    },
    substitutions: [
      {
        fr: 'Vous avez des restes de câpres ou d’olives noires ? Déposez-les sur la صحفة !',
        tn: 'عندك كبار ولا زيتون أكحل ؟ حط من الفوق كيما المطاعم الشعبية.',
      },
    ],
  },
  {
    id: 'kafteji-koujina-express',
    title: {
      fr: 'Kafteji Tunisien Poêlé & Haché au Couteau',
      tn: 'كفتاجي الكوجينة السريع مسقط و مقصوص بالسكاكين (Kafteji)',
    },
    tagline: {
      fr: 'Le grand classique de la street-food tunisienne, idéal pour liquider les légumes du bac.',
      tn: 'الكفتاجي التونسي البنين : بطاطا، فلفل، قرع و طماطم مقليين و مقصوصين بالسكاكين مع عظيمات مقليين.',
    },
    category: 'kafteji_friture',
    prepTimeMinutes: 10,
    cookTimeMinutes: 12,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 380,
    costPerServingDT: 2.8, // ~2.800 DT par portion
    nutritionPerServing: {
      calories: 380,
      proteins: 15,
      lipids: 24,
      carbs: 28,
      fiber: 5.2,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Recycle toutes les solanacées et courgettes flétries',
      tn: 'يلم كل الخضرة الدابلة : قرع، بطاطا، فلفل و طماطم',
    },
    antiGaspiTip: {
      fr: 'Les poivrons ou courgettes qui ont perdu de leur fermeté sont parfaits une fois saisis et hachés.',
      tn: 'القرع ولا الفلفل اللي دبل شوية في القجر كي يتقلى و يتقص بالسكاكين يرجع يشهي.',
    },
    requiredIngredientIds: ['batata', 'felfel', 'tomates', 'oeufs'],
    optionalIngredientIds: ['qraa', 'thoum', 'harissa', 'zit_zitouna', 'tabil_karwia'],
    staples: [
      { fr: 'Huile pour frire / dorer', tn: 'زيت للقليان' },
      { fr: 'Sel & Tabil/Karwia', tn: 'ملح و تابل و كروية' },
    ],
    ingredientsList: [
      { name: { fr: 'Pommes de terre coupées en cubes', tn: 'بطاطا مقصوصة كاريات' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata' },
      { name: { fr: 'Piments verts doux ou piquants', tn: 'قرون فلفل أخضر' }, amount: 3, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Tomates fraîches coupées en morceaux', tn: 'طماطم كعبة مقصوصة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Œufs frais frits', tn: 'عظام مقلية' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Courgette ou potiron (facultatif)', tn: 'قرع أخضر أو بوطزينة' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'qraa', optional: true },
    ],
    steps: {
      fr: [
        'Coupez les pommes de terre et courgettes en cubes. Épépinez les piments.',
        'Faites dorer à la poêle successivement les pommes de terre, le potiron/courgette, puis les piments et tomates.',
        'Dans la même huile, faites frire les deux œufs au plat.',
        'Déposez tous les légumes frits égouttés et les œufs sur une grande planche à découper en bois.',
        'À l’aide de deux grands couteaux croisés ou d’un hachoir de cuisine, hachez le tout énergiquement en morceaux grossiers.',
        'Salez généreusement, saupoudrez de tabil/karwia et d’un filet d’huile d’olive vierge. Servez tiède.',
      ],
      tn: [
        'قص البطاطا و القرع كاريات، و نظف قرون الفلفل من الزريعة.',
        'اقلي بالتوالي البطاطا، القرع، و من بعد الفلفل و الطماطم.',
        'في نفس المقلى، اقلي كعبات العظام عين.',
        'حط الخضرة المقلية الكل مع العظام فوق لوحة خشب كبيرة متاع قصان.',
        'بزوز سكاكين كبار مقاطعين، اضرب و قص الكفتاجي الكل طروف باهيين (لا ترحيه برشا لا تخليه خشين).',
        'رش الملح، مغرفة تابل و كروية و خيط زيت زيتونة حر، و خوض مليح.',
      ],
    },
    chefNote: {
      fr: 'Garnissez d’oignon cru finement émincé et d’un soupçon de persil frais haché pour la fraîcheur.',
      tn: 'زين الفوق برشة بصل مفروم جويد و معدنوس و طن كيما كفتاجي باب سويقة.',
    },
    substitutions: [
      {
        fr: 'Pour une version allégée, cuisez les légumes en dés au four sur une plaque avec un filet d’huile.',
        tn: 'تحبو صحي و خفيف ؟ شوح الخضرة كاريات في الفور مع شوية زيت زيتونة.',
      },
    ],
  },
  {
    id: 'tajine-tounsi-vide-frigo',
    title: {
      fr: 'Tajine Tunisien Doré Anti-Gaspillage',
      tn: 'طاجين تونسي يلم الفريجيدار (Tajine Tounsi)',
    },
    tagline: {
      fr: 'Le gâteau salé tunisien qui transforme restes de poulet, fromage entamé et persil en trésor doré.',
      tn: 'طاجين تونسي فاوح بالجبن و المعدنوس يلم فضلات الدجاج و اللحم و العظام في طبق ذهبي.',
    },
    category: 'tajine_four',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 4,
    caloriesPerServing: 340,
    costPerServingDT: 3.5, // ~3.500 DT par portion (riche en fromage & œufs)
    nutritionPerServing: {
      calories: 340,
      proteins: 23,
      lipids: 22,
      carbs: 9,
      fiber: 2.2,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Idéal pour recycler les restes de poulet rôti & talons de fromage',
      tn: 'أحسن حل لدجاج العشاء البايت و طروف الجبن المتبقية',
    },
    antiGaspiTip: {
      fr: 'Effilochez les restes de volaille de la veille : ils absorbent le mélange d’œufs et de fromage et redeviennent ultra juteux.',
      tn: 'فرتك دجاج البارح، كي يشرب العظام و الجبن يرجع طري و يذوب في الفم.',
    },
    requiredIngredientIds: ['oeufs', 'jebna', 'maadnous'],
    optionalIngredientIds: ['batata', 'restes_viande', 'bsal', 'tabil_karwia', 'thoum'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
      { fr: 'Curcuma (Korkom)', tn: 'كركم تونسي' },
    ],
    ingredientsList: [
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 6, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Fromage râpé ou ricotta (Jebna)', tn: 'جبن مرحي أو قوطة' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jebna' },
      { name: { fr: 'Persil frais haché fin', tn: 'معدنوس مفروم جويد' }, amount: 1, unit: { fr: 'botte', tn: 'ربطة' }, ingredientId: 'maadnous' },
      { name: { fr: 'Restes de poulet ou viande effilochés', tn: 'دجاج أو لحم بايت مفرتَك' }, amount: 120, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande', optional: true },
      { name: { fr: 'Dés de pommes de terre précuites', tn: 'بطاطا مقلية صغار' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata', optional: true },
    ],
    steps: {
      fr: [
        'Préchauffez votre four à 180°C.',
        'Dans un saladier, faites suer le persil haché et un peu d’oignon dans une poêle 2 minutes pour réduire son humidité.',
        'Battez les 6 œufs en omelette. Ajoutez le fromage râpé, le poulet effiloché et les dés de pommes de terre.',
        'Assaisonnez avec une cuillère de tabil/karwia, une demi-cuillère de curcuma, sel et poivre.',
        'Versez dans un plat beurré ou huilé et enfournez 20 minutes jusqu’à ce que le tajine soit doré et gonflé.',
        'Laissez tiédir avant de couper en beaux carrés réguliers.',
      ],
      tn: [
        'سخّن الفور على 180 درجة.',
        'في مقلى، ذبل المعدنوس المفروم مع شوية بصل دقيقتين بش ينحي الماء الزايد.',
        'ركض 6 كعبات عظام في صحفة كبيرة، زيدهم الجبن المرحي، الدجاج المفرتك و كعبات البطاطا.',
        'فوّح بمغرفة تابل و كروية، نص مغرفة كركم، رشة ملح و فلفل أكحل.',
        'ادهن طبق الفور بشوية زيت ولا زبدة، صب الخليط و دخلو يطيب 20 دقيقة حتى يحمار و يعلى.',
        'خليه يبرد شوية و قصو كاريات مزيانين.',
      ],
    },
    chefNote: {
      fr: 'Ajoutez une demi-cuillère de levure chimique dans les œufs pour un tajine encore plus aéré et soufflé.',
      tn: 'حط رشة صغيرة خميرة قاطو في العظام بش يجيك الطاجين منفّخ و طري كالسفنج.',
    },
    substitutions: [
      {
        fr: 'Pas de poulet ? Utilisez une boîte de thon égoutté, c’est le grand classique du Tajine au thon tunisien !',
        tn: 'ما عندكش دجاج ؟ حط حكة طن معصورة من الزيت، يجيك طاجين طن تونسي يعمل 66 كيف !',
      },
    ],
  },
  {
    id: 'ma9rouna-jerya-harrat',
    title: {
      fr: 'Ma9rouna Tunisienne Jerya à l’Ail & Harissa',
      tn: 'مقرونة جارية حارة بالثوم و الهريسة العربي (Ma9rouna)',
    },
    tagline: {
      fr: 'Le plat d’urgence nocturne des Tunisiens : des pâtes plongées dans une sauce rouge bouillante et pimentée.',
      tn: 'عشوية ولا سهرية الليل : صوص حمرة تقر زيتها بالثوم و الفلفل و مقرونة تسخن القلب.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    difficulty: { fr: 'Très facile', tn: 'ساهلة ماهلّة' },
    defaultServings: 2,
    caloriesPerServing: 420,
    costPerServingDT: 1.5, // ~1.500 DT par portion (super économique)
    nutritionPerServing: {
      calories: 420,
      proteins: 12,
      lipids: 15,
      carbs: 62,
      fiber: 4.2,
    },
    spiciness: 3,
    antiGaspiBadge: {
      fr: 'Sauveur de placard quand le frigo est totalement vide',
      tn: 'تسلكها وقت الفريجيدار فارغ و البلاكار فيه شوية عجائن',
    },
    antiGaspiTip: {
      fr: 'Faites cuire les pâtes directement dans la sauce (one-pot) : leur amidon épaissit la sauce sans gaspiller d’eau.',
      tn: 'طيّب المقرونة مباشرة في الصوص : النشا متاعها يخلي الصوص تخثار و تعقّد من غير تضييع ماء.',
    },
    requiredIngredientIds: ['ma9rouna', 'tomates', 'harissa', 'thoum'],
    optionalIngredientIds: ['felfel', 'thon_conserve', 'oeufs', 'tmatem_maajoun', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Pâtes courtes ou spaghetti', tn: 'مقرونة تونسية' }, amount: 200, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'ma9rouna' },
      { name: { fr: 'Tomates fraîches ou concentré', tn: 'طماطم كعبة أو معجون' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Harissa arbi', tn: 'هريسة عربي حارة' }, amount: 1, unit: { fr: 'c. à soupe', tn: 'مغرفة' }, ingredientId: 'harissa' },
      { name: { fr: 'Gousses d’ail écrasées', tn: 'سنون ثوم مهرس' }, amount: 4, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
      { name: { fr: 'Piment vert entier piqué', tn: 'قرن فلفل أخضر مشقوق' }, amount: 1, unit: { fr: 'pièce', tn: 'قرن' }, ingredientId: 'felfel', optional: true },
    ],
    steps: {
      fr: [
        'Dans une casserole, faites revenir à feu moyen l’huile d’olive avec l’ail écrasé, la harissa et le tabil/karwia pendant 1 minute.',
        'Ajoutez la tomate concassée et le piment fendu. Laissez compoter 4 minutes.',
        'Versez 2 grands verres d’eau bouillante et portez à ébullition.',
        'Jetez les pâtes crues directement dans le bouillon rouge frémissant.',
        'Laissez cuire 8 à 9 minutes en remuant régulièrement jusqu’à ce que les pâtes soient al dente et la sauce bien onctueuse.',
        'Hors du feu, émiettez du thon et servez bien chaud avec le piment posé dessus.',
      ],
      tn: [
        'في طنجرة، سخن زيت الزيتونة و حط الثوم المهرس مع الهريسة العربي و التابل و الكروية دقيقة.',
        'زيد الطماطم و قرن فلفل أخضر مشقوق في الوسط و خليهم يتقلاو 4 دقايق.',
        'صب زوز كيسان ماء يغلي و خليه يعاود يغلي بالباهي.',
        'ارمي المقرونة نيّة طول في المرقة الحمرة.',
        'خلّيها تطيب 8 إلى 9 دقائق مع التحريك حتى تشرب الصوص و تقعد جارية شوية.',
        'طفي الغاز، زيد حكة طن مفرتكة و حط قرن الفلفل من الفوق و صحة و بالشفاء !',
      ],
    },
    chefNote: {
      fr: 'En Tunisie, on casse parfois un œuf dans la sauce bouillante 2 minutes avant la fin de cuisson des pâtes !',
      tn: 'جرب فقص كعبة عظمة في صوص المقرونة دقيقتين قبل ما تطيب، تجيك عظمة مروبة تشره.',
    },
    substitutions: [
      {
        fr: 'Vous pouvez ajouter des pois chiches cuits ou des restes de poulet effiloché.',
        tn: 'زيد كمشة حمص طايب ولا شوية دجاج متبقي تعطي بنة موش عادية.',
      },
    ],
  },
  {
    id: 'brik-tounsi-croustillant',
    title: {
      fr: 'Brik Tunisien Doré au Thon & Œuf Coulant',
      tn: 'بريك تونسي مقرمش بالطن و العظمة المروبة (Brik)',
    },
    tagline: {
      fr: 'Le triangle d’or croustillant avec son œuf qui coule à la première bouchée.',
      tn: 'البريكة الزمنية المقرمشة : ملسوقة، بطاطا، معدنوس، طن و عظمة تهبط تذوب.',
    },
    category: 'kafteji_friture',
    prepTimeMinutes: 5,
    cookTimeMinutes: 4,
    difficulty: { fr: 'Très facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 260,
    costPerServingDT: 2.1, // ~2.100 DT par portion
    nutritionPerServing: {
      calories: 260,
      proteins: 16,
      lipids: 15,
      carbs: 18,
      fiber: 1.5,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Recycle restes de purée de pommes de terre & persil',
      tn: 'أحسن استعمال لفضلة بطاطا طايبة و شوية معدنوس',
    },
    antiGaspiTip: {
      fr: 'Un reste de purée ou de pomme de terre bouillie sert de lit isolant pour retenir l’œuf dans la feuille de brik.',
      tn: 'شوية بطاطا مسموطة مهرسة تحمي ورقة الملسوقة بش ما تتقطعش و تشد كعبة العظمة.',
    },
    requiredIngredientIds: ['malsouka', 'oeufs', 'thon_conserve'],
    optionalIngredientIds: ['batata', 'maadnous', 'jebna', 'harissa', 'zit_zitouna'],
    staples: [
      { fr: 'Huile de friture', tn: 'زيت للقليان' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
      { fr: 'Citron frais', tn: 'برج قارص' },
    ],
    ingredientsList: [
      { name: { fr: 'Feuilles de brik (Malsouka)', tn: 'أوراق ملسوقة تونسية' }, amount: 4, unit: { fr: 'feuilles', tn: 'ورقات' }, ingredientId: 'malsouka' },
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 4, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Thon émietté égoutté', tn: 'طن بالزيت' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'thon_conserve' },
      { name: { fr: 'Pomme de terre écrasée', tn: 'بطاطا مسموطة مهرسة' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata', optional: true },
      { name: { fr: 'Persil et oignon hachés', tn: 'معدنوس و بصل مفرومين' }, amount: 2, unit: { fr: 'c. à soupe', tn: 'مغارف' }, ingredientId: 'maadnous', optional: true },
    ],
    steps: {
      fr: [
        'Étalez une feuille de brik sur une assiette plate.',
        'Déposez au centre une cuillère de purée de pomme de terre, du persil, un peu de thon et une pointe de harissa.',
        'Creusez un nid au centre de la farce et cassez-y délicatement un œuf cru. Salez et poivrez.',
        'Repliez la feuille en demi-lune ou en triangle en scellant les bords avec vos doigts.',
        'Faites glisser immédiatement dans une poêle d’huile chaude et arrosez le dessus à la cuillère.',
        'Retournez après 1 minute 30 : la brik doit être bien dorée et l’œuf à l’intérieur coulant.',
        'Égouttez sur du papier absorbant et servez aussitôt arrosé de jus de citron.',
      ],
      tn: [
        'حل ورقة الملسوقة فوق صحن مسطح.',
        'حط في الوسط مغرفة بطاطا مهرسة، شوية معدنوس و بصل مفروم، و شوية طن مع رشة هريسة.',
        'اعمل حفرة صغيرة في الوسط و فقص فيها كعبة عظمة نية مع رشة ملح و فلفل أكحل.',
        'اطوي الورقة على ثنين كيما الهلال و سكر الحواشي بصوابعك.',
        'زلّق كعبة البريك طول في المقلى السخونة، و رش عليها الزيت بالمغرفة بش تنفّخ.',
        'اقلبها بعد دقيقة و نص حتى تحمار و تولي مقرمشة و الصفر يقعد مروب.',
        'هبطها فوق بابيي، و اعصر عليها برج قارص سخونة !',
      ],
    },
    chefNote: {
      fr: 'Pas de feuilles de brik ? Utilisez des tranches fines de pain rassis toastées garnies façon brik au four !',
      tn: 'ما عندكش ملسوقة ؟ اعمل نفس الحشو فوق شطر باقات بايت و دخلو للفور يجيك فريكاسي طايب بالجبن.',
    },
    substitutions: [
      {
        fr: 'Râpez un peu de fromage de brebis ou d’emmental sur la farce pour plus de gourmandise.',
        tn: 'حط رشة جبن مرحي فوق الحشو قبل ما تطوي تزيدها بنة عالمية.',
      },
    ],
  },
  {
    id: 'chakchouka-batata-bsal',
    title: {
      fr: 'Chakchouka Tunisienne aux Pommes de Terre & Piments',
      tn: 'شكشوكة تونسية بالبطاطا و البصل و العظام (Chakchouka)',
    },
    tagline: {
      fr: 'Le grand ragoût végétarien mijoté doucement où les pommes de terre fondent dans la sauce.',
      tn: 'شكشوكة زمنية بنينة : بطاطا مسبكة مع البصل و الطماطم و العظيمات في الكوجينة.',
    },
    category: 'ojja_poelee',
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 310,
    costPerServingDT: 2.0, // ~2.000 DT par portion
    nutritionPerServing: {
      calories: 310,
      proteins: 13,
      lipids: 17,
      carbs: 26,
      fiber: 4.8,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sauve les pommes de terre germées & oignons isolés',
      tn: 'تلم البطاطا اللي بدات تنبت و كعبات البصل المنسيين',
    },
    antiGaspiTip: {
      fr: 'Coupez les pommes de terre en fines lamelles : elles cuisent vite dans le jus des tomates.',
      tn: 'قص البطاطا رونديلات جويدين بش تطيب فيسع في صوص الطماطم من غير ما تيبس.',
    },
    requiredIngredientIds: ['batata', 'tomates', 'oeufs', 'bsal'],
    optionalIngredientIds: ['felfel', 'thoum', 'harissa', 'tabil_karwia', 'zit_zitouna'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Pommes de terre coupées en rondelles', tn: 'بطاطا مقصوصة رونديلات' }, amount: 300, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata' },
      { name: { fr: 'Tomates fraîches ou concassées', tn: 'طماطم كعبة معصورة' }, amount: 350, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Oignons émincés', tn: 'بصل مقصوص طروف' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'bsal' },
      { name: { fr: 'Œufs frais', tn: 'عظام طازجة' }, amount: 3, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Piment vert', tn: 'قرن فلفل أخضر' }, amount: 1, unit: { fr: 'pièce', tn: 'قرن' }, ingredientId: 'felfel', optional: true },
    ],
    steps: {
      fr: [
        'Dans une sauteuse, faites dorer l’oignon émincé dans l’huile d’olive pendant 3 minutes.',
        'Ajoutez les rondelles de pommes de terre, le tabil/karwia, le sel et le poivre. Faites rissoler 2 minutes.',
        'Incorporez les tomates en dés et un demi-verre d’eau. Couvrez et laissez mijoter à feu doux 10 minutes jusqu’à ce que la pomme de terre soit fondante.',
        'Cassez les œufs sur la préparation, couvrez 3 minutes pour figer les blancs tout en préservant le jaune coulant.',
        'Servez fumant avec du pain croustillant.',
      ],
      tn: [
        'في مقلى غارقة، قلّي البصل في زيت الزيتونة 3 دقائق حتى يذبل.',
        'زيد رونديلات البطاطا مع مغرفة تابل و كروية و رشة ملح و فلفل أكحل.',
        'زيد الطماطم المقصوصة و نص كاس ماء دافي، غطي المقلى و خليها 10 دقائق حتى تطيب البطاطا و تولي زبدة.',
        'فقص كعبات العظام فوق الشكشوكة، غطيها 3 دقايق حتى يروب العظم.',
        'هبطها سخونة تفور و كول مع خبز طابونة مقرمش.',
      ],
    },
    chefNote: {
      fr: 'Ajoutez une courgette ou une poignée d’épinards 5 minutes avant la fin si vous en avez au frigo !',
      tn: 'كان عندك شوية سلق ولا قرع في الفريجيدار، ارميه 5 دقايق قبل ما يطيب العظم يذوب في الصوص.',
    },
    substitutions: [
      {
        fr: 'Sans piment ? La chakchouka est tout aussi délicieuse en version douce pour les enfants.',
        tn: 'تنجم تعملها بلا فلفل حار للصغار تجي حلوة و خفيفة.',
      },
    ],
  },
  {
    id: 'slata-oumek-houria',
    title: {
      fr: 'Slata Oumek Houria Tunisienne aux Carottes & Harissa',
      tn: 'سلاطة أمك حورية بالسفنارية المهرسة و الهريسة العربي (Oumek Houria)',
    },
    tagline: {
      fr: 'La salade tiède emblématique de carottes fondantes écrasées à la fourchette avec ail, carvi et huile d’olive.',
      tn: 'سلاطة تونسية فاوحة بالسفنارية المسموطة و المهرسة بالفرشيطة، مزينة بالعظام و الطن و زيت الزيتونة.',
    },
    category: 'salades_entrees',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 2,
    caloriesPerServing: 210,
    costPerServingDT: 1.6, // ~1.600 DT par portion
    nutritionPerServing: {
      calories: 210,
      proteins: 6,
      lipids: 10,
      carbs: 24,
      fiber: 6.8, // Riche en bêta-carotène et fibres digestes
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sauve les carottes oubliées ou un peu ramollies',
      tn: 'تلم كعبات السفنارية (الجزر) اللي نسيتهم في قجر الفريجيدار',
    },
    antiGaspiTip: {
      fr: 'Une carotte qui a perdu son croquant cuit encore plus vite et développe des sucres naturels concentrés.',
      tn: 'السفنارية اللي دبلت شوية تطيب فيسع في الماء و تسيب حلاوتها الطبيعية.',
    },
    requiredIngredientIds: ['sfenrya', 'harissa', 'oeufs'],
    optionalIngredientIds: ['thoum', 'thon_conserve', 'zit_zitouna', 'tabil_karwia'],
    staples: [
      { fr: 'Carvi & Cumin (Karwia w Kamoun)', tn: 'كروية و كمون' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة حر' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Carottes épluchées coupées en rondelles', tn: 'سفنارية مقشرة و مقصوصة' }, amount: 400, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'sfenrya' },
      { name: { fr: 'Harissa arbi', tn: 'هريسة عربي' }, amount: 1, unit: { fr: 'c. à café', tn: 'مغرفة صغيرة' }, ingredientId: 'harissa' },
      { name: { fr: 'Gousse d’ail écrasée', tn: 'سنة ثوم مهرسة' }, amount: 1, unit: { fr: 'pièce', tn: 'سنة' }, ingredientId: 'thoum', optional: true },
      { name: { fr: 'Œuf dur coupé en quartiers', tn: 'عظمة مسموطة مقصوصة أبراج' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'oeufs' },
      { name: { fr: 'Thon et olives (décoration)', tn: 'طن و زيتون للتزيين' }, amount: 40, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'thon_conserve', optional: true },
    ],
    steps: {
      fr: [
        'Faites cuire les rondelles de carottes dans une casserole d’eau bouillante salée pendant 12 minutes jusqu’à ce qu’elles soient tendres.',
        'Égouttez soigneusement les carottes dans une passoire.',
        'Dans un saladier, écrasez les carottes encore tièdes à la fourchette (gardez de petits morceaux, ne mixez pas en purée lisse).',
        'Ajoutez l’ail écrasé, la harissa arbi, une généreuse pincée de carvi moulu, du sel et 2 cuillères à soupe d’huile d’olive.',
        'Mélangez délicatement et dressez dans une assiette.',
        'Garnissez avec les quartiers d’œuf dur, un peu de thon émietté et quelques olives.',
      ],
      tn: [
        'سمط رونديلات السفنارية في ماء يغلي مع رشة ملح 12 دقيقة حتى تولي طرية بالباهي.',
        'سقطر السفنارية مليح من الماء في كسكاس.',
        'في صحفة، هرّس السفنارية وهي دافية بالفرشيطة (ما تعملهاش بوري، خلي فيها طروف صغار).',
        'زيد سنة الثوم المهرسة، مغرفة الهريسة العربي، رشة كروية و كمون، ملح و زوز مغارف كبار زيت زيتونة حر.',
        'خلط الكل بالباهي و حطها في صحن التقديم.',
        'زين الفوق بأبراج عظمة مسموطة، شوية طن، و كعيبات زيتون و صحة و بالشفاء !',
      ],
    },
    chefNote: {
      fr: 'À déguster tiède ou fraîche avec une bonne baguette tunisienne croustillante.',
      tn: 'تتكلى دافية ولا باردة مع خبز باقات مقرمش يمسح الصحن نظيف.',
    },
    substitutions: [
      {
        fr: 'Vous pouvez mélanger moitié carottes, moitié potiron ou courgette.',
        tn: 'تنجم تخلط شطر سفنارية و شطر قرع بوطزينة مسموط.',
      },
    ],
  },
  {
    id: 'rouz-jerbi-express',
    title: {
      fr: 'Rouz Jerbi Express Tunisien aux Légumes du Bac',
      tn: 'روز جربي سريع بالخضرة المتبقية و الفاح التونسي (Rouz Jerbi)',
    },
    tagline: {
      fr: 'Le fabuleux riz à la vapeur djerbien qui absorbe toutes les herbes, carottes et restes de viande.',
      tn: 'الروز الجربي الفاوح بالكركم و التابل : خضرة مفورة مع الروز تشره و تشبع.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 360,
    costPerServingDT: 2.6, // ~2.600 DT par portion
    nutritionPerServing: {
      calories: 360,
      proteins: 10,
      lipids: 11,
      carbs: 58,
      fiber: 5.8,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Recycle riz cuit ou cru, persil et carottes esseulées',
      tn: 'يلم الروز، ربطة المعدنوس، السفنارية و أي طريف لحم بايت',
    },
    antiGaspiTip: {
      fr: 'Hachez très finement tous vos légumes : cuits à la vapeur ou sautés au wok, ils confisent le riz.',
      tn: 'افرم الخضرة جويدة برشا : كي تفورها ولا تقليها مع الروز تعسل و تبنن كل حبة.',
    },
    requiredIngredientIds: ['rouz', 'maadnous', 'tomates'],
    optionalIngredientIds: ['sfenrya', 'restes_viande', 'homs', 'harissa', 'tabil_karwia'],
    staples: [
      { fr: 'Curcuma & Tabil', tn: 'كركم و تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Riz (cru lavé ou reste de riz cuit)', tn: 'روز مغسول أو بايت' }, amount: 200, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'rouz' },
      { name: { fr: 'Persil frais haché fin', tn: 'معدنوس مفروم جويد' }, amount: 1, unit: { fr: 'botte', tn: 'ربطة' }, ingredientId: 'maadnous' },
      { name: { fr: 'Tomate coupée en tout petits dés', tn: 'طماطم كعبة مفرومة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Carotte en petits dés', tn: 'سفنارية مقصوصة جويدة' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'sfenrya', optional: true },
      { name: { fr: 'Restes de poulet ou viande', tn: 'دجاج أو لحم بايت مقصوص' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande', optional: true },
    ],
    steps: {
      fr: [
        'Dans un grand récipient, mélangez le riz avec le persil haché, les dés de tomates, la carotte et les restes de viande.',
        'Assaisonnez avec 2 cuillères d’huile d’olive, 1 cuillère de harissa arbi, 1 cuillère de tabil/karwia, 1 cuillère de curcuma, sel et poivre.',
        'Mélangez bien à la main pour imprégner chaque grain de riz des épices et des herbes.',
        'Placez dans le haut d’un couscoussier (kaskas) au-dessus d’une eau frémissante (ou sautez au wok à couvert avec un peu d’eau si vous utilisez du riz déjà cuit).',
        'Laissez cuire à la vapeur 15 minutes. Aérez le riz à la fourchette et servez chaud.',
      ],
      tn: [
        'في صحفة كبيرة، خلط الروز مع المعدنوس المفروم، طماطم كعبة مقصوصة صغار، السفنارية و طروف الدجاج.',
        'فوّح بزوز مغارف زيت زيتونة، مغرفة هريسة عربي، مغرفة تابل، مغرفة كركم، ملح و فلفل أكحل.',
        'خلط بيدك مليح حتى كل كعبة روز تاخذ لون الفاح و ريحة المعدنوس.',
        'حط الخليط في الكسكاس فوق طنجرة تفور (ولا في مقلى غارقة مغطية كان الروز طايب ديجا).',
        'خليه يفور 15 دقيقة، حل الروز بالفرشيطة و حطو في الصحن يفوح بريحة جربة الخضراء.',
      ],
    },
    chefNote: {
      fr: 'Ajoutez une poignée de pois chiches précuits pour une texture traditionnelle authentique.',
      tn: 'ارمي معاهم كمشة حمص طايب تعطي منظر و بنة الروز الجربي الأصلي.',
    },
    substitutions: [
      {
        fr: 'Vous pouvez ajouter des épinards hachés (selq) pour encore plus de verdure.',
        tn: 'زيد شوية سلق مفروم مع المعدنوس يجي لونو أخضر زاهي و بنين.',
      },
    ],
  },
  {
    id: 'fricasse-express-khobz-bayet',
    title: {
      fr: 'Fricassé Tunisien Express au Pain Rassis',
      tn: 'فريكاسي سريع بالخبز البايت و الطن (Fricassé Express)',
    },
    tagline: {
      fr: 'La fameuse garniture de fricassé (harissa, thon, œuf dur, patates) sur des tranches de pain doré croustillant.',
      tn: 'البنة متاع كسكروت الفريكاسي التونسي : هريسة، بطاطا، طن و عظمة فوق خبز بايت محمر في الزيت.',
    },
    category: 'salades_entrees',
    prepTimeMinutes: 5,
    cookTimeMinutes: 5,
    difficulty: { fr: 'Très facile', tn: 'ساهلة ماهلّة' },
    defaultServings: 2,
    caloriesPerServing: 320,
    costPerServingDT: 2.3, // ~2.300 DT par portion
    nutritionPerServing: {
      calories: 320,
      proteins: 16,
      lipids: 14,
      carbs: 34,
      fiber: 3.2,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Valorise pain rassis & petits fonds de boîte',
      tn: 'يلم الخبز البايت و حكة الطن و العظيمات',
    },
    antiGaspiTip: {
      fr: 'Dorez rapidement vos tranches de pain rassis à la poêle avec une goutte d’huile : elles deviennent croustillantes comme des beignets de fricassé !',
      tn: 'حمّر طروف الخبز البايت في المقلى مع شوية زيت زيتونة : يولّيو مقرمشين كيما كعبة الفريكاسي بالضبط.',
    },
    requiredIngredientIds: ['khobz_bayet', 'harissa', 'thon_conserve', 'oeufs'],
    optionalIngredientIds: ['batata', 'zit_zitouna', 'maadnous'],
    staples: [
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Tranches de pain rassis ou baguette', tn: 'طروف خبز بايت أو باقات' }, amount: 4, unit: { fr: 'tranches', tn: 'طروف' }, ingredientId: 'khobz_bayet' },
      { name: { fr: 'Harissa arbi', tn: 'هريسة عربي' }, amount: 2, unit: { fr: 'c. à café', tn: 'مغارف' }, ingredientId: 'harissa' },
      { name: { fr: 'Thon à l’huile', tn: 'طن بالزيت' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'thon_conserve' },
      { name: { fr: 'Œufs durs tranchés', tn: 'عظام مسموطة مقصوصة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
      { name: { fr: 'Dés de pommes de terre cuites', tn: 'بطاطا مسموطة كاريات' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata', optional: true },
    ],
    steps: {
      fr: [
        'Faites dorer les tranches de pain rassis dans une poêle avec 1 cuillère à soupe d’huile d’olive 2 minutes par face.',
        'Tartinez généreusement chaque tranche tiède de harissa arbi délayée avec une goutte d’eau et d’huile d’olive.',
        'Disposez les dés de pommes de terre bouillies et le thon émietté.',
        'Déposez les rondelles d’œufs durs.',
        'Arrosez d’un filet d’huile d’olive et parsemez d’un peu de persil ou de câpres.',
        'Dégustez tiède pour retrouver tout le plaisir d’un bon fricassé de chez nous !',
      ],
      tn: [
        'حمّر طروف الخبز البايت في مقلى مع مغرفة زيت زيتونة دقيقتين لكل وجه حتى يقرمش.',
        'ادهن الخبز بسخافتو بالهريسة العربي المحلولة في قطرة ماء و زيت زيتونة.',
        'حط كاريات البطاطا المسموطة و ففرتك الطن.',
        'حط رونديلات العظمة المسموطة من الفوق.',
        'رش رشة زيت زيتونة و شوية معدنوس و كبار كان متوفر.',
        'كول سخون و تمتع بأبن كسكروت فريكاسي داري سريع !',
      ],
    },
    chefNote: {
      fr: 'Parfait pour un goûter salé tunisien ou un casse-croûte rapide du dimanche soir.',
      tn: 'دبارة روعة لكسكروت العشوية ولا عشاء الأحد السريع.',
    },
    substitutions: [
      {
        fr: 'Remplacez le pain par des restes de pâte à pizza ou de pain pita.',
        tn: 'ينجم يتعمل فوق خبز ملاوي مسخن ولا طابونة بايتة.',
      },
    ],
  },
  {
    id: 'chorba-frik-tounsia',
    title: {
      fr: 'Chorba Frik Tunisienne au Blé Vert & Céleri',
      tn: 'شوربة فريك تونسية فاوحة بالكلافس و الطماطم (Chorba Frik)',
    },
    tagline: {
      fr: 'La soupe réconfortante traditionnelle au blé vert concassé, parfumée au tabil et citron.',
      tn: 'شوربة زمنية تدفي و تشبع بالفريك و الكلافس و الطماطم المقرمشة مع عصرة قارص.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 4,
    caloriesPerServing: 280,
    costPerServingDT: 2.1,
    nutritionPerServing: {
      calories: 280,
      proteins: 14,
      lipids: 8,
      carbs: 42,
      fiber: 7.5,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Sublime les tiges de persil, céleri et restes de bouillon',
      tn: 'تلم عروق الكلافس و المعدنوس و فضلات الطماطم في صوص فاوحة',
    },
    antiGaspiTip: {
      fr: 'Utilisez les tiges de céleri et de persil finement émincées en début de cuisson pour un parfum profond.',
      tn: 'عروق الكلافس و المعدنوس قصهم جويدين مع التقلية يعطيو ريحة الشوربة التونسية الأصلية.',
    },
    requiredIngredientIds: ['lsen_asfour', 'tomates', 'bsal', 'maadnous'],
    optionalIngredientIds: ['restes_viande', 'thoum', 'harissa', 'tmatem_maajoun', 'zit_zitouna'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Citron', tn: 'برج قارص' },
    ],
    ingredientsList: [
      { name: { fr: 'Frik (blé vert concassé) ou lsen asfour', tn: 'فريك شوربة أو لسان عصفور' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'lsen_asfour' },
      { name: { fr: 'Tomates fraîches ou concentré', tn: 'طماطم كعبة أو معجونة' }, amount: 300, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Oignon moyen haché', tn: 'كعبة بصل مفرومة' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
      { name: { fr: 'Persil et céleri frais hachés', tn: 'معدنوس و كلافس مفرومين' }, amount: 1, unit: { fr: 'botte', tn: 'ربطة' }, ingredientId: 'maadnous' },
      { name: { fr: 'Restes de poulet ou viande (facultatif)', tn: 'دجاج أو لحم بايت' }, amount: 100, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande', optional: true },
    ],
    steps: {
      fr: [
        'Faites suer l’oignon et les herbes dans 2 cuillères d’huile d’olive avec le tabil et la tomate.',
        'Ajoutez 1 litre d’eau bouillante et laissez mijoter 10 minutes.',
        'Versez le frik en pluie tout en remuant pour éviter qu’il n’attache.',
        'Laissez cuire à feu doux 15 minutes jusqu’à ce que le grain soit tendre et le bouillon velouté.',
        'Servez bien chaud avec un généreux filet de jus de citron.',
      ],
      tn: [
        'قلي البصل و الكلافس و المعدنوس في زيت الزيتونة مع الطماطم و مغرفة تابل.',
        'مرق بليتر ماء يغلي و خليه 10 دقائق.',
        'ارمي الفريك بشوية بشوية مع التحريك بالمغرفة لوح.',
        'خليه يطيب على نار هادية 15 دقيقة حتى تعقد الشوربة و تطيب حبة الفريك.',
        'اعصر عليها برج قارص و صحة و بالشفاء !',
      ],
    },
    chefNote: {
      fr: 'Ajoutez une pincée de menthe séchée frottée entre les doigts au moment de servir.',
      tn: 'رشة نعناع شايح بين صوابعك قبل ما تهبط الطنجرة تزيد تفوحها.',
    },
    substitutions: [
      {
        fr: 'Remplacez le frik par de la chorba langue d’oiseau (lsen asfour).',
        tn: 'ينجم يتعمل بلسان عصفور عادي كان ما فماش فريك.',
      },
    ],
  },
  {
    id: 'mosli-batata-four',
    title: {
      fr: 'Mosli Tunisien de Pommes de Terre au Curcuma & Piments',
      tn: 'مصلي بطاطا تونسي في الفور بالكركم و الفلفل (Mosli Batata)',
    },
    tagline: {
      fr: 'Le grand plat familial du dimanche au four : pommes de terre rôties et fondantes dans un jus au curcuma.',
      tn: 'مصلي الفور التونسي : بطاطا مروبية في زيت الزيتونة و الكركم مع قرون فلفل و طماطم تذوب في الفم.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    difficulty: { fr: 'Très facile', tn: 'ساهلة برشا' },
    defaultServings: 4,
    caloriesPerServing: 320,
    costPerServingDT: 2.2,
    nutritionPerServing: {
      calories: 320,
      proteins: 8,
      lipids: 14,
      carbs: 45,
      fiber: 4.8,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Sauve les pommes de terre oubliées, oignons et tomates',
      tn: 'يلم البطاطا و كعبات الطماطم و البصل اللي في القجر',
    },
    antiGaspiTip: {
      fr: 'La peau des pommes de terre nouvelles peut être conservée pour un plat encore plus rustique et riche en fibres.',
      tn: 'البطاطا الجديدة تنجم تخلي قشرتها، تغسلها مليح و تقصها رونديلات.',
    },
    requiredIngredientIds: ['batata', 'bsal', 'tomates', 'felfel'],
    optionalIngredientIds: ['restes_viande', 'thoum', 'zit_zitouna'],
    staples: [
      { fr: 'Curcuma (Korkom)', tn: 'كركم تونسي' },
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Pommes de terre coupées en quartiers', tn: 'بطاطا مقصوصة أبراج' }, amount: 600, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'batata' },
      { name: { fr: 'Oignons coupés en rondelles', tn: 'بصل مقصوص رونديلات' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'bsal' },
      { name: { fr: 'Tomates coupées en quartiers', tn: 'طماطم كعبة مقصوصة أبراج' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Piments verts entiers fendus', tn: 'قرون فلفل أخضر مشقوقين' }, amount: 3, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Restes de poulet ou viande (facultatif)', tn: 'دجاج أو لحم بايت' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande', optional: true },
    ],
    steps: {
      fr: [
        'Préchauffez votre four à 200°C.',
        'Dans un grand plat allant au four, disposez les quartiers de pommes de terre, les rondelles d’oignons et de tomates.',
        'Arrosez de 3 cuillères d’huile d’olive, 1 cuillère de curcuma, 1 cuillère de tabil, sel et poivre.',
        'Ajoutez un verre d’eau au fond du plat et déposez les piments sur le dessus.',
        'Enfournez 30 minutes jusqu’à ce que les pommes de terre soient dorées et fondantes.',
      ],
      tn: [
        'سخن الفور على 200 درجة.',
        'في طبق الفور، ستف أبراج البطاطا مع رونديلات البصل و الطماطم.',
        'صب 3 مغارف زيت زيتونة، مغرفة كركم، مغرفة تابل، ملح و فلفل أكحل.',
        'زيد كاس ماء في قاع الطبق و حط قرون الفلفل من الفوق.',
        'دخلو للفور 30 دقيقة حتى تطيب البطاطا و تحمار و تشرب صوصتها.',
      ],
    },
    chefNote: {
      fr: 'Arrosez le plat avec le jus de cuisson à mi-parcours pour que les pommes de terre restent bien moelleuses.',
      tn: 'اسقي البطاطا بالمرقة متاعها في نص الطياب بش تقعد طرية و ما تشيحش.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des rondelles de courgettes ou de carottes pour un mosli encore plus coloré.',
        tn: 'زيد رونديلات قرع بوطزينة ولا سفنارية يجي طبق خضار متكامل.',
      },
    ],
  },
  {
    id: 'couscous-khodhra-tounsi',
    title: {
      fr: 'Couscous Tunisien Doré aux Légumes & Pois Chiches',
      tn: 'كسكسي تونسي بالخضار و الحمص و الفلفل المقلي (Couscous)',
    },
    tagline: {
      fr: 'Le couscous tunisien rouge, généreux et épicé qui transforme carottes, courgettes et pois chiches en fête.',
      tn: 'سيد المائدة التونسية : كسكسي مفور على البخار مع صوص حمرة فاوحة و خضرة تذوب.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 4,
    caloriesPerServing: 440,
    costPerServingDT: 2.7,
    nutritionPerServing: {
      calories: 440,
      proteins: 16,
      lipids: 12,
      carbs: 72,
      fiber: 8.8,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Le grand rassembleur de légumes : carottes, courgettes, pommes de terre',
      tn: 'يلم كل خضرة الفريجيدار : سفنارية، قرع، بطاطا و حمص',
    },
    antiGaspiTip: {
      fr: 'Tous les légumes un peu mous s’imprègnent de la sauce tomate au tabil pendant que la semoule cuit à la vapeur au-dessus.',
      tn: 'الخضرة تشرب صوص الطماطم و التابل و الكسكسي يفور الفوق على ريحة المرقة.',
    },
    requiredIngredientIds: ['semoule', 'tomates', 'homs', 'batata'],
    optionalIngredientIds: ['sfenrya', 'qraa', 'felfel', 'bsal', 'restes_viande', 'harissa'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Piment en poudre (Felfel zina)', tn: 'فلفل زينة أحمر' },
    ],
    ingredientsList: [
      { name: { fr: 'Semoule de couscous moyenne', tn: 'كسكسي دياري متوسط' }, amount: 350, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'semoule' },
      { name: { fr: 'Tomates fraîches ou concentré', tn: 'طماطم كعبة أو معجون' }, amount: 300, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Pois chiches cuits', tn: 'حمص طايب' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'homs' },
      { name: { fr: 'Pommes de terre en gros morceaux', tn: 'بطاطا مقسومة على ثنين' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'batata' },
      { name: { fr: 'Carottes ou courgettes', tn: 'سفنارية أو قرع' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'sfenrya', optional: true },
    ],
    steps: {
      fr: [
        'Dans le bas du couscoussier, faites revenir l’oignon émincé dans l’huile d’olive avec la tomate et les épices.',
        'Ajoutez les carottes, pommes de terre, pois chiches et couvrez de 1.2 L d’eau.',
        'Humidifiez la semoule avec un filet d’eau et d’huile d’olive, puis déposez-la dans le haut du couscoussier.',
        'Laissez cuire à la vapeur 25 minutes.',
        'Arrosez la semoule cuite avec la sauce rouge mijotée et dressez avec les légumes fondants.',
      ],
      tn: [
        'في قاع المقفول، قلي البصل في زيت الزيتونة مع الطماطم و الفاحات.',
        'زيد السفنارية، البطاطا و الحمص و صب الماء يغلي.',
        'بل الكسكسي بشوية ماء و قطرة زيت، و حطو في الكسكاس يفور 25 دقيقة.',
        'سقي الكسكسي بالمرقة الحمرة الفاوحة و زينو بالخضرة و الحمص من الفوق.',
      ],
    },
    chefNote: {
      fr: 'Faites frire 2 piments verts à part pour garnir le couscous comme dans les familles tunisiennes.',
      tn: 'اقلي قرين فلفل أخضر و حطو الفوق مع رشة فلفل أكحل.',
    },
    substitutions: [
      {
        fr: 'Vous pouvez ajouter des restes de viande ou de poisson pour un couscous complet.',
        tn: 'ينجم يتزادلو طريف لحم ولا حوت كان متوفر.',
      },
    ],
  },
  {
    id: 'tastira-tounsia-harrat',
    title: {
      fr: 'Tastira Tunisienne au Couteau & Œufs Coulants',
      tn: 'تسطيرة تونسية مقصوصة بالسكاكين بالعظام (Tastira)',
    },
    tagline: {
      fr: 'La petite sœur du kafteji, ultra rapide et légère : poivrons et tomates sautés hachés grossièrement.',
      tn: 'تسطيرة سريعة و خفيفة : فلفل و طماطم مشوحين في الزيت و مقصوصين بالسكاكين مع عظمة مروبة.',
    },
    category: 'kafteji_friture',
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    difficulty: { fr: 'Très facile', tn: 'ساهلة ماهلّة' },
    defaultServings: 2,
    caloriesPerServing: 240,
    costPerServingDT: 1.8,
    nutritionPerServing: {
      calories: 240,
      proteins: 12,
      lipids: 16,
      carbs: 14,
      fiber: 3.5,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Idéal pour liquider les derniers piments et tomates du bac',
      tn: 'تسلكها بآخر قرينات فلفل و كعبات طماطم في القجر',
    },
    antiGaspiTip: {
      fr: 'Même si les piments ont un peu séché, ils retrouvent toute leur saveur une fois passés à la poêle.',
      tn: 'الفلفل اللي شاح شوية في الفريجيدار يرجع طري و فاوح كيف يتشوح في الزيت.',
    },
    requiredIngredientIds: ['felfel', 'tomates', 'oeufs'],
    optionalIngredientIds: ['thoum', 'harissa', 'zit_zitouna'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Piments verts doux ou piquants', tn: 'قرون فلفل أخضر' }, amount: 4, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Tomates fraîches', tn: 'طماطم كعبة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Œufs frais au plat', tn: 'عظام مقلية مروبة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'oeufs' },
    ],
    steps: {
      fr: [
        'Faites frire ou sauter rapidement les piments et tomates coupés en deux dans une poêle avec un peu d’huile.',
        'Faites frire les œufs au plat dans la même poêle.',
        'Sur une planche, hachez le tout grossièrement avec deux couteaux croisés.',
        'Assaisonnez de sel, tabil/karwia et d’un généreux filet d’huile d’olive vierge.',
        'Dégustez avec du pain chaud.',
      ],
      tn: [
        'شوح قرون الفلفل و الطماطم في المقلى مع شوية زيت.',
        'اقلي كعبات العظام عين في نفس المقلى.',
        'حطهم فوق لوحة و اضرب بالسكاكين طروف باهيين.',
        'فوح بالملح، التابل و الكروية و خيط زيت زيتونة حر.',
        'غمّس بالخبز السخون و صحة و بالشفاء !',
      ],
    },
    chefNote: {
      fr: 'Moins lourde que le kafteji car sans friture de pommes de terre !',
      tn: 'أخف من الكفتاجي خاطر ما فيهاش بطاطا مقلية.',
    },
    substitutions: [
      {
        fr: 'Garnissez d’un peu de thon ou d’olives.',
        tn: 'زيد شوية طن ولا كعيبات زيتون من الفوق.',
      },
    ],
  },
  {
    id: 'slata-mechouia-tounsia',
    title: {
      fr: 'Slata Méchouia Tunisienne Grillée au Carvi & Thon',
      tn: 'سلاطة مشوية تونسية على الكانون بالثوم و الطن (Slata Mechouia)',
    },
    tagline: {
      fr: 'La reine des salades tunisiennes : poivrons, tomates et ail grillés au feu, pilés au mortier.',
      tn: 'سلطانة السلايط التونسية : فلفل و طماطم و ثوم مشويين على الكانون، مفرومين و مفوحين بالتابل و الزيت.',
    },
    category: 'salades_entrees',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 220,
    costPerServingDT: 2.0,
    nutritionPerServing: {
      calories: 220,
      proteins: 11,
      lipids: 13,
      carbs: 16,
      fiber: 4.2,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Donne une seconde vie à tous les poivrons fripés',
      tn: 'تلم الفلفل و الطماطم اللي دبل في الفريجيدار و ترجّعو أبن سلاطة',
    },
    antiGaspiTip: {
      fr: 'Le passage sur le gril ou sous le four élimine l’humidité des légumes fatigués et concentre leur goût fumé.',
      tn: 'الشويان ينحي الماء الزايد و يرجع الخضرة معسلة و فيها ريحة الدخان البنينة.',
    },
    requiredIngredientIds: ['felfel', 'tomates', 'thoum'],
    optionalIngredientIds: ['thon_conserve', 'oeufs', 'zit_zitouna', 'tabil_karwia'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة حر' },
      { fr: 'Sel', tn: 'ملح' },
    ],
    ingredientsList: [
      { name: { fr: 'Piments verts doux ou piquants', tn: 'قرون فلفل أخضر' }, amount: 4, unit: { fr: 'pièces', tn: 'قرون' }, ingredientId: 'felfel' },
      { name: { fr: 'Tomates fraîches bien fermes', tn: 'طماطم كعبة' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'tomates' },
      { name: { fr: 'Gousses d’ail entières avec la peau', tn: 'سنون ثوم بقشرتهم' }, amount: 4, unit: { fr: 'gousses', tn: 'سنون' }, ingredientId: 'thoum' },
      { name: { fr: 'Thon à l’huile d’olive et œuf dur', tn: 'طن و عظمة مسموطة' }, amount: 60, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'thon_conserve', optional: true },
    ],
    steps: {
      fr: [
        'Faites griller les piments, les tomates et les gousses d’ail à la poêle très chaude ou sous le gril du four jusqu’à ce que la peau noircisse.',
        'Enfermez les légumes dans un sac propre 5 minutes : la vapeur permet d’éplucher la peau noire facilement.',
        'Hachez les légumes au couteau ou pilez-les grossièrement dans un mortier (mehres).',
        'Assaisonnez de sel, tabil/karwia et d’un filet généreux d’huile d’olive.',
        'Dressez dans une assiette et décorez avec l’œuf dur, le thon et des olives.',
      ],
      tn: [
        'اشوي الفلفل و الطماطم و سنون الثوم في المقلى ولا تحت شواية الفور حتى تكحال القشرة.',
        'حطهم في ساشي 5 دقايق بش القشرة تطير فيسع بالبخار.',
        'قشرهم و افرمهم بالسكاكين ولا في المهراس طروف باهيين.',
        'فوح بالملح، تابل و كروية، و صب خيط زيت زيتونة حر.',
        'زين بأبراج عظمة مسموطة، شوية طن و كعيبات زيتون.',
      ],
    },
    chefNote: {
      fr: 'Ne mixez jamais au blender électrique, cela rendrait la salade liquide. Utilisez des couteaux !',
      tn: 'رد بالك ترحاها بالروبو تولي ماء ! قصها بالسكاكين باش تقعد شادة روحها.',
    },
    substitutions: [
      {
        fr: 'Ajoutez un oignon grillé pour plus de douceur.',
        tn: 'اشوي كعبة بصل معاهم تزيد تعطي حلاوة.',
      },
    ],
  },
  {
    id: 'kamounia-tounsia',
    title: {
      fr: 'Kamounia Tunisienne Parfumée au Cumin & Persil',
      tn: 'كمونية تونسية فاوحة بالكمون و المعدنوس المقصوص (Kamounia)',
    },
    tagline: {
      fr: 'Le ragoût traditionnel tunisien mijoté doucement, où le cumin embaume une sauce rouge onctueuse.',
      tn: 'كمونية تونسية زمنية تقر زيتها : صوص حمرة عاقدة بريحة الكمون الفايحة و المعدنوس الطري.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 350,
    costPerServingDT: 3.2,
    nutritionPerServing: {
      calories: 350,
      proteins: 24,
      lipids: 18,
      carbs: 15,
      fiber: 3.8,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Recycle les restes de viande ou volaille dans une sauce riche',
      tn: 'ترجع اللحم و الدجاج البايت طري و يذوب في الصوص',
    },
    antiGaspiTip: {
      fr: 'Ajoutez le cumin moulu uniquement en toute fin de cuisson pour préserver toute sa saveur sans amertume.',
      tn: 'الكمون ديما حطو قبل ما تطفي الغاز بدقيقتين بش ما يمررش و تقعد ريحتو فايحة.',
    },
    requiredIngredientIds: ['tomates', 'maadnous', 'bsal', 'thoum'],
    optionalIngredientIds: ['restes_viande', 'harissa', 'tabil_karwia', 'zit_zitouna'],
    staples: [
      { fr: 'Cumin en poudre (Kamoun)', tn: 'كمون مرحي' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Restes de viande ou dés de volaille', tn: 'لحم أو دجاج مقصوص صغار' }, amount: 200, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'restes_viande', optional: true },
      { name: { fr: 'Tomates fraîches ou concentré', tn: 'طماطم كعبة أو معجون' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Persil frais haché fin', tn: 'معدنوس مفروم جويد' }, amount: 1, unit: { fr: 'botte', tn: 'ربطة' }, ingredientId: 'maadnous' },
      { name: { fr: 'Oignon et ail écrasé', tn: 'بصل و ثوم مهرس' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
    ],
    steps: {
      fr: [
        'Dans une sauteuse, faites dorer l’oignon et l’ail dans l’huile d’olive.',
        'Ajoutez la tomate, la harissa et les dés de viande. Laissez rissoler 5 minutes.',
        'Mouillez avec un verre d’eau chaude et laissez mijoter à couvert 15 minutes jusqu’à épaississement.',
        'Ajoutez le persil haché et la cuillère de cumin en toute fin de cuisson.',
        'Laissez frémir 2 minutes et servez fumant avec du pain frais.',
      ],
      tn: [
        'في كسرونة، قلي البصل و الثوم في زيت الزيتونة.',
        'زيد الطماطم، الهريسة و طروف اللحم و خليهم يتقلاو 5 دقايق.',
        'مرق بكاس ماء دافي و خليها تغلي على نار هادية 15 دقيقة حتى تعقد.',
        'ارمي المعدنوس المفروم و مغرفة الكمون في الآخر خلاص.',
        'خليها تبقبق دقيقتين و هبطها تقر زيتها و كول بالصحة !',
      ],
    },
    chefNote: {
      fr: 'Servez avec un peu d’oignon cru finement haché sur le dessus pour le croquant.',
      tn: 'رشة بصل ني مفروم جويد الفوق تعطي تقرميشة بنينة.',
    },
    substitutions: [
      {
        fr: 'Peut être préparée avec du foie ou du poulet selon ce qui est disponible.',
        tn: 'تنجم تتعمل بالدجاج ولا الكبدة حسب المتوفر في الفريجيدار.',
      },
    ],
  },
  {
    id: 'mar9at-jilbana-tounsia',
    title: {
      fr: 'Mar9at Jilbana Tunisienne aux Petits Pois & Pommes de Terre',
      tn: 'مرقة جلبانة تونسية بالبطاطا و الطماطم الفاوحة (Mar9at Jilbana)',
    },
    tagline: {
      fr: 'Le plat mijoté sucré-salé adoré des familles tunisiennes, doux et gorgé de saveurs.',
      tn: 'مرقة جلبانة زمنية حلوة و حارة : جلبانة خضراء مع كعبات بطاطا في صوص معسلة.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 330,
    costPerServingDT: 2.6,
    nutritionPerServing: {
      calories: 330,
      proteins: 15,
      lipids: 11,
      carbs: 48,
      fiber: 8.2,
    },
    spiciness: 1,
    antiGaspiBadge: {
      fr: 'Valorise petits pois frais ou surgelés et restes de viande',
      tn: 'تلم الجلبانة و البطاطا مع طريف دجاج بايت في مرقة دافية',
    },
    antiGaspiTip: {
      fr: 'Les petits pois apportent une douceur naturelle qui adoucit l’acidité de la sauce tomate.',
      tn: 'حلاوة الجلبانة تكسر قروصية الطماطم و تخلي المرقة معقدة و حلوة.',
    },
    requiredIngredientIds: ['jilbana', 'batata', 'tomates', 'bsal'],
    optionalIngredientIds: ['restes_viande', 'thoum', 'harissa', 'tabil_karwia', 'zit_zitouna'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Petits pois (Jilbana)', tn: 'جلبانة خضراء' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'jilbana' },
      { name: { fr: 'Pommes de terre coupées en morceaux', tn: 'بطاطا مقصوصة كبار' }, amount: 2, unit: { fr: 'pièces', tn: 'كعبات' }, ingredientId: 'batata' },
      { name: { fr: 'Tomates fraîches ou concentré', tn: 'طماطم كعبة أو معجون' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
      { name: { fr: 'Oignon émincé', tn: 'بصلة مقصوصة' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'bsal' },
    ],
    steps: {
      fr: [
        'Faites revenir l’oignon dans l’huile d’olive avec le tabil et la tomate pendant 3 minutes.',
        'Ajoutez les petits pois et les morceaux de pommes de terre.',
        'Versez un grand verre d’eau chaude, couvrez et laissez mijoter 15 minutes.',
        'Ajoutez un piment vert entier fendu en fin de cuisson.',
        'Servez la marqa bien onctueuse avec du pain pour saucer.',
      ],
      tn: [
        'قلي البصل في زيت الزيتونة مع الطماطم و مغرفة تابل.',
        'زيد الجلبانة و كعبات البطاطا.',
        'مرق بكاس ماء دافي، غطي الطنجرة و خليها تطيب 15 دقيقة.',
        'ارمي قرن فلفل أخضر مشقوق في الآخر.',
        'هبط المرقة عاقدة و غمّس بالخبز السخون.',
      ],
    },
    chefNote: {
      fr: 'Les petits pois cuisent rapidement, veillez à ne pas trop prolonger la cuisson.',
      tn: 'الجلبانة تطيب فيسع ما تخليهاش تتهرى.',
    },
    substitutions: [
      {
        fr: 'Ajoutez des morceaux de carottes pour encore plus de douceur.',
        tn: 'زيد معاها كعبة سفنارية رونديلات.',
      },
    ],
  },
  {
    id: 'kefta-tounsia-sauce',
    title: {
      fr: 'Kefta Tunisienne : Boulettes Persillées en Sauce Rouge',
      tn: 'كفتة تونسية : كعابر بالمعدنوس و التابل في صوص حمرة (Kefta Tounsia)',
    },
    tagline: {
      fr: 'Les savoureuses boulettes tunisiennes riches en persil et mie de pain rassis, baignées dans une sauce aillée.',
      tn: 'كعابر كفتة زمنية فاوحة بالمعدنوس و الخبز البايت و العظام، طايبة في صوص طماطم تقر زيتها.',
    },
    category: 'plat_sauce',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    difficulty: { fr: 'Facile', tn: 'ساهلة' },
    defaultServings: 2,
    caloriesPerServing: 360,
    costPerServingDT: 3.1,
    nutritionPerServing: {
      calories: 360,
      proteins: 22,
      lipids: 17,
      carbs: 28,
      fiber: 4.1,
    },
    spiciness: 2,
    antiGaspiBadge: {
      fr: 'Le secret des grands-mères pour recycler la mie de pain rassis',
      tn: 'لباب الخبز البايت هو سر هشاشة كعبة الكفتة التونسية',
    },
    antiGaspiTip: {
      fr: 'Trempez la mie de pain rassis dans un peu d’eau ou de lait avant de l’incorporer à la kefta pour des boulettes ultra moelleuses.',
      tn: 'بل لباب الخبز البايت في قطرة ماء و اعصرو قبل ما تخلطو مع اللحم و المعدنوس تجيك الكفتة طرية و خفيفة.',
    },
    requiredIngredientIds: ['maadnous', 'oeufs', 'khobz_bayet', 'tomates'],
    optionalIngredientIds: ['kefta_lahm', 'restes_viande', 'bsal', 'thoum', 'harissa', 'zit_zitouna'],
    staples: [
      { fr: 'Tabil & Karwia', tn: 'تابل و كروية' },
      { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
      { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
    ],
    ingredientsList: [
      { name: { fr: 'Persil frais très finement haché', tn: 'معدنوس مفروم جويد برشا' }, amount: 1, unit: { fr: 'botte', tn: 'ربطة' }, ingredientId: 'maadnous' },
      { name: { fr: 'Mie de pain rassis émiettée', tn: 'لباب خبز بايت مفتفت' }, amount: 80, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'khobz_bayet' },
      { name: { fr: 'Œuf frais pour lier', tn: 'عظمة طازجة' }, amount: 1, unit: { fr: 'pièce', tn: 'كعبة' }, ingredientId: 'oeufs' },
      { name: { fr: 'Viande hachée ou restes de poulet', tn: 'لحم مفروم أو دجاج مرحي' }, amount: 150, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'kefta_lahm', optional: true },
      { name: { fr: 'Tomates fraîches concassées pour la sauce', tn: 'طماطم كعبة للصوص' }, amount: 250, unit: { fr: 'g', tn: 'غرام' }, ingredientId: 'tomates' },
    ],
    steps: {
      fr: [
        'Dans un saladier, mélangez le persil haché, la viande, la mie de pain essorée, l’œuf, le tabil, sel et poivre.',
        'Façonnez de petites boulettes bien rondes.',
        'Faites dorer les boulettes 2 minutes à la poêle dans un peu d’huile.',
        'Préparez une sauce tomate aillée avec l’ail écrasé, la tomate et un verre d’eau.',
        'Plongez les boulettes dans la sauce et laissez mijoter 10 minutes jusqu’à ce que la sauce nappe la cuillère.',
      ],
      tn: [
        'في صحفة، خلط المعدنوس، اللحم، لباب الخبز البايت، العظمة و الفاحات.',
        'كعبر كعابر كفتة مدورين و متساويين.',
        'حمر الكعابر دقيقتين في المقلى بش يشدّو رواحهم.',
        'حضر صوص طماطم بالثوم و الزيت و كاس ماء.',
        'غطس كعابر الكفتة في الصوص و خليها تطيب 10 دقائق حتى تعقد.',
      ],
    },
    chefNote: {
      fr: 'Vous pouvez aussi faire frire les boulettes et les déguster sèches avec du citron !',
      tn: 'تنجم تقليهم و تاكلهم شايحين مع عصرة قارص و كعيبات بطاطا.',
    },
    substitutions: [
      {
        fr: 'Sans viande ? Remplacez par une boîte de thon ou de la pomme de terre bouillie écrasée.',
        tn: 'ما عندكش لحم ؟ حط حكة طن معصورة تجي كفتة حوت تعمل الكيف.',
      },
    ],
  },
  ...WORLD_RECIPES_DATA,
];

