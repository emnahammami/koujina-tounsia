import React, { useState } from 'react';
import { X, Plus, Sparkles, Trash2, ChefHat, Clock, Coins, Flame } from 'lucide-react';
import { Recipe, Language } from '../types';
import { INGREDIENTS_DATA } from '../data/ingredientsData';
import { soundManager } from '../utils/audio';

interface CreateRecipeModalProps {
  language: Language;
  onSave: (recipe: Recipe) => void;
  onClose: () => void;
}

export const CreateRecipeModal: React.FC<CreateRecipeModalProps> = ({
  language,
  onSave,
  onClose,
}) => {
  const isTn = language === 'tn';

  const [titleFr, setTitleFr] = useState('');
  const [titleTn, setTitleTn] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<Recipe['category']>('ojja_poelee');
  const [prepTime, setPrepTime] = useState(10);
  const [cookTime, setCookTime] = useState(15);
  const [costDT, setCostDT] = useState(3.0);
  const [spiciness, setSpiciness] = useState<0 | 1 | 2 | 3>(1);
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>(['oeufs', 'tomates']);
  const [stepInput, setStepInput] = useState('');
  const [steps, setSteps] = useState<string[]>([
    'Préparer et découper les ingrédients frais.',
    'Faire revenir les aromates dans l’huile d’olive tunisienne.',
  ]);

  const handleToggleIngredient = (id: string) => {
    setSelectedIngredientIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
    soundManager.playPop(480);
  };

  const handleAddStep = () => {
    if (!stepInput.trim()) return;
    setSteps((prev) => [...prev, stepInput.trim()]);
    setStepInput('');
    soundManager.playPop(520);
  };

  const handleRemoveStep = (index: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== index));
    soundManager.playPop(320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleFr.trim()) return;

    const newRecipe: Recipe = {
      id: `custom_${Date.now()}`,
      title: {
        fr: titleFr.trim(),
        tn: titleTn.trim() || titleFr.trim(),
      },
      tagline: {
        fr: tagline.trim() || 'Recette maison créée sur mesure.',
        tn: tagline.trim() || 'دبارة خاصة ومميزة معمولة في الدار.',
      },
      category,
      prepTimeMinutes: Number(prepTime) || 10,
      cookTimeMinutes: Number(cookTime) || 15,
      difficulty: { fr: 'Facile', tn: 'ساهلة' },
      defaultServings: 2,
      caloriesPerServing: 350,
      costPerServingDT: Math.max(0.5, Number(costDT) || 2.5),
      nutritionPerServing: {
        calories: 350,
        proteins: 18,
        lipids: 15,
        carbs: 25,
        fiber: 4,
      },
      spiciness,
      antiGaspiBadge: {
        fr: 'Recette personnalisée du foyer',
        tn: 'دبارة خاصة بالعائلة',
      },
      antiGaspiTip: {
        fr: 'Astuce : utilisez ce que vous avez déjà dans le frigo pour limiter les courses.',
        tn: 'استعمل اللي عندك في الفريجيدار باش توفر في المصروف.',
      },
      requiredIngredientIds: selectedIngredientIds.length > 0 ? selectedIngredientIds : ['oeufs'],
      staples: [
        { fr: 'Huile d’olive', tn: 'زيت زيتونة' },
        { fr: 'Sel & Poivre', tn: 'ملح و فلفل أكحل' },
      ],
      ingredientsList: selectedIngredientIds.map((id) => {
        const found = INGREDIENTS_DATA.find((i) => i.id === id);
        return {
          name: {
            fr: found ? found.name.fr : id,
            tn: found ? found.name.tn : id,
          },
          amount: 1,
          unit: { fr: 'portion', tn: 'كمية' },
          ingredientId: id,
        };
      }),
      steps: {
        fr: steps.length > 0 ? steps : ['Cuire et servir bien chaud avec du pain frais.'],
        tn: steps.length > 0 ? steps : ['طيّب وقدّم سخون مع خبز طازج.'],
      },
      chefNote: {
        fr: 'Idée de recette créée avec soin dans votre carnet.',
        tn: 'دبارة مسجلة في كراسة الطبخ الخاصة بك.',
      },
      substitutions: [],
    };

    onSave(newRecipe);
    soundManager.playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 border border-stone-200 shadow-2xl relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center text-2xl">
            👩‍🍳
          </div>
          <div>
            <h3 className={`text-lg sm:text-xl font-black text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
              {isTn ? 'أضف فكرة أكلة جديدة (دبارتي)' : 'Ajouter une Idée de Recette'}
            </h3>
            <p className="text-xs text-stone-500">
              {isTn
                ? 'سجّل دبارتك التونسية في الذاكرة لتظهر في دليلك اليومي.'
                : 'Enregistrez votre recette de famille dans votre carnet d’idées.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          {/* Titre FR & TN */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-stone-700 block mb-1">
                {isTn ? 'اسم الأكلة (فرنسي أو دارجة) *' : 'Nom de la recette (FR) *'}
              </label>
              <input
                type="text"
                required
                value={titleFr}
                onChange={(e) => setTitleFr(e.target.value)}
                placeholder="Ex: Kafteji au four de Maman"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20"
              />
            </div>
            <div>
              <label className="text-stone-700 block mb-1">
                {isTn ? 'الاسم بالدارجة (اختياري)' : 'Nom en Tunisien (Optionnel)'}
              </label>
              <input
                type="text"
                value={titleTn}
                onChange={(e) => setTitleTn(e.target.value)}
                placeholder="مثال: كفتاجي أمي في الفور"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 font-['Cairo',sans-serif]"
              />
            </div>
          </div>

          {/* Description rapide */}
          <div>
            <label className="text-stone-700 block mb-1">
              {isTn ? 'وصف قصير أو لمسة خاصة' : 'Court descriptif ou secret de chef'}
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Ex: Savoureux et léger, sans friture grasse."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20"
            />
          </div>

          {/* Category & Temps & Coût */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-stone-700 block mb-1">
                {isTn ? 'الصنف :' : 'Catégorie :'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Recipe['category'])}
                className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 cursor-pointer"
              >
                <option value="ojja_poelee">🍳 Ojja & Poêlée</option>
                <option value="plat_sauce">🍲 Plat en sauce / Couscous</option>
                <option value="tajine_four">🥮 Tajine au four</option>
                <option value="kafteji_friture">🍟 Kafteji & Friture</option>
                <option value="salades_entrees">🥗 Salade & Entrée</option>
                <option value="saveurs_du_monde">🌍 Saveurs du Monde (Goût Tunisien)</option>
              </select>
            </div>

            <div>
              <label className="text-stone-700 block mb-1">
                {isTn ? 'وقت الطبخ (دقائق) :' : 'Temps total (min) :'}
              </label>
              <input
                type="number"
                min={5}
                max={180}
                value={prepTime + cookTime}
                onChange={(e) => {
                  const val = Number(e.target.value) || 20;
                  setPrepTime(Math.round(val / 3));
                  setCookTime(Math.round((val * 2) / 3));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900"
              />
            </div>

            <div>
              <label className="text-stone-700 block mb-1">
                {isTn ? 'الكلفة بالدينار للشخص :' : 'Coût estimé DT / pers :'}
              </label>
              <input
                type="number"
                step="0.5"
                min={0.5}
                max={50}
                value={costDT}
                onChange={(e) => setCostDT(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900"
              />
            </div>
          </div>

          {/* Sélection des Ingrédients Requis */}
          <div>
            <label className="text-stone-700 block mb-1.5">
              {isTn ? 'المكونات الأساسية المطلوبة :' : 'Ingrédients principaux requis :'}
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 rounded-xl bg-stone-50 border border-stone-200 scrollbar-thin">
              {INGREDIENTS_DATA.slice(0, 24).map((ing) => {
                const isSelected = selectedIngredientIds.includes(ing.id);
                return (
                  <button
                    key={ing.id}
                    type="button"
                    onClick={() => handleToggleIngredient(ing.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#C8102E] text-white shadow-2xs'
                        : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <span>{ing.emoji}</span>
                    <span>{ing.name[language]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Étapes de préparation */}
          <div className="space-y-2">
            <label className="text-stone-700 block">
              {isTn ? 'مراحل التحضير :' : 'Étapes de préparation :'}
            </label>
            <div className="space-y-1.5">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-800 text-xs"
                >
                  <span className="font-bold text-[#C8102E]">{idx + 1}.</span>
                  <span className="flex-1 text-[11px]">{step}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveStep(idx)}
                    className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={stepInput}
                onChange={(e) => setStepInput(e.target.value)}
                placeholder="Ajouter une étape..."
                className="flex-1 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddStep();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddStep}
                className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter</span>
              </button>
            </div>
          </div>

          {/* Boutons d'Action */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-stone-600 hover:bg-stone-100 text-xs font-bold transition cursor-pointer"
            >
              {isTn ? 'إلغاء' : 'Annuler'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#C8102E] hover:bg-rose-800 text-white text-xs font-black transition cursor-pointer flex items-center gap-2 shadow-xs active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isTn ? 'حفظ الدبارة' : 'Enregistrer l’Idée'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
