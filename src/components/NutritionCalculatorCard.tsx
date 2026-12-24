import React from 'react';
import { Flame, Droplets, Apple } from 'lucide-react';
import {
  UserNutritionProfile,
  CalculatedNutritionNeeds,
  ActivityLevel,
  NutritionGoal,
  Language,
} from '../types';
import { UI_TEXT } from '../utils/translations';
import { calculateNutritionNeeds } from '../utils/nutrition';

interface NutritionCalculatorCardProps {
  profile: UserNutritionProfile;
  language: Language;
  onProfileChange: (newProfile: UserNutritionProfile) => void;
  onFilterHighProtein?: () => void;
  onFilterHighFiber?: () => void;
  activeFilter?: string;
}

export const NutritionCalculatorCard: React.FC<NutritionCalculatorCardProps> = ({
  profile,
  language,
  onProfileChange,
}) => {
  const isTn = language === 'tn';
  const needs: CalculatedNutritionNeeds = calculateNutritionNeeds(profile);

  const activities: { id: ActivityLevel; label: { fr: string; tn: string } }[] = [
    { id: 'sedentary', label: { fr: 'Sédentaire', tn: 'قليل الحركة' } },
    { id: 'light', label: { fr: 'Actif léger', tn: 'خفيف' } },
    { id: 'moderate', label: { fr: 'Modéré (3x/sem)', tn: 'نشيط' } },
    { id: 'very_active', label: { fr: 'Intensif', tn: 'مكثف' } },
  ];

  const goals: { id: NutritionGoal; label: { fr: string; tn: string } }[] = [
    { id: 'maintain', label: { fr: 'Maintien', tn: 'محافظة' } },
    { id: 'lose_weight', label: { fr: 'Perte gras', tn: 'تخفيف' } },
    { id: 'gain_muscle', label: { fr: 'Prise muscle', tn: 'عضلات' } },
  ];

  const proteinCals = needs.proteinsGrams * 4;
  const lipidCals = needs.lipidsGrams * 9;
  const carbCals = needs.carbsGrams * 4;
  const totalCals = Math.max(1, proteinCals + lipidCals + carbCals);

  const proteinPct = Math.round((proteinCals / totalCals) * 100);
  const lipidPct = Math.round((lipidCals / totalCals) * 100);
  const carbPct = Math.max(0, 100 - proteinPct - lipidPct);

  return (
    <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md space-y-2.5 text-stone-100">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-800/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm font-black shadow-xs">
            🥗
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-black text-white">
              {isTn ? 'حاسبة الاحتياجات الغذائية' : 'Besoins Nutritionnels'}
            </h2>
          </div>
        </div>

        {/* Goal Selector (Compact Pills) */}
        <div className="flex items-center gap-1 bg-[#14100D] p-0.5 rounded-lg border border-stone-800">
          {goals.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onProfileChange({ ...profile, goal: g.id })}
              className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition cursor-pointer ${
                profile.goal === g.id
                  ? 'bg-emerald-600 text-white shadow-xs font-black'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {g.label[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Attributes Form: Compact single row / 2 rows */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
        {/* Gender */}
        <div className="space-y-1">
          <label className="text-[10px] text-stone-400 font-bold block">{UI_TEXT.genderLabel[language]}</label>
          <div className="grid grid-cols-2 gap-1 bg-[#14100D] p-0.5 rounded-md border border-stone-800">
            <button
              type="button"
              onClick={() => onProfileChange({ ...profile, gender: 'female' })}
              className={`py-1 text-[10px] font-bold rounded transition cursor-pointer text-center ${
                profile.gender === 'female' ? 'bg-[#C8102E] text-white' : 'text-stone-400'
              }`}
            >
              {isTn ? 'أنثى' : 'Féminin'}
            </button>
            <button
              type="button"
              onClick={() => onProfileChange({ ...profile, gender: 'male' })}
              className={`py-1 text-[10px] font-bold rounded transition cursor-pointer text-center ${
                profile.gender === 'male' ? 'bg-blue-600 text-white' : 'text-stone-400'
              }`}
            >
              {isTn ? 'ذكر' : 'Masculin'}
            </button>
          </div>
        </div>

        {/* Age */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-bold">
            <span>{UI_TEXT.ageLabel[language]}</span>
            <span className="text-white font-mono">{profile.age} ans</span>
          </div>
          <input
            type="range"
            min={16}
            max={85}
            value={profile.age}
            onChange={(e) => onProfileChange({ ...profile, age: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Poids */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-bold">
            <span>{UI_TEXT.weightLabel[language]}</span>
            <span className="text-white font-mono">{profile.weightKg} kg</span>
          </div>
          <input
            type="range"
            min={45}
            max={140}
            value={profile.weightKg}
            onChange={(e) => onProfileChange({ ...profile, weightKg: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Taille */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-bold">
            <span>{UI_TEXT.heightLabel[language]}</span>
            <span className="text-white font-mono">{profile.heightCm} cm</span>
          </div>
          <input
            type="range"
            min={140}
            max={205}
            value={profile.heightCm}
            onChange={(e) => onProfileChange({ ...profile, heightCm: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Activity */}
        <div className="space-y-1 col-span-2 sm:col-span-1">
          <label className="text-[10px] text-stone-400 font-bold block">{UI_TEXT.activityLabel[language]}</label>
          <select
            value={profile.activity}
            onChange={(e) => onProfileChange({ ...profile, activity: e.target.value as ActivityLevel })}
            className="w-full px-2 py-1 rounded-md bg-[#14100D] border border-stone-800 text-stone-200 text-xs focus:outline-hidden focus:border-emerald-600 cursor-pointer"
          >
            {activities.map((act) => (
              <option key={act.id} value={act.id}>
                {act.label[language]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Target Macros Metric Badges */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 pt-1">
        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-amber-400 font-bold block">Calories</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.tdee}</div>
          <span className="text-[9px] text-stone-500">kcal/j</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-blue-400 font-bold block">{UI_TEXT.proteinsLabel[language]}</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.proteinsGrams}g</div>
          <span className="text-[9px] text-stone-500">{proteinPct}%</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-amber-300 font-bold block">{UI_TEXT.lipidsLabel[language]}</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.lipidsGrams}g</div>
          <span className="text-[9px] text-stone-500">{lipidPct}%</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-rose-400 font-bold block">{UI_TEXT.carbsLabel[language]}</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.carbsGrams}g</div>
          <span className="text-[9px] text-stone-500">{carbPct}%</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-emerald-400 font-bold block">{UI_TEXT.fiberLabel[language]}</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.fiberGrams}g</div>
          <span className="text-[9px] text-stone-500">fibres</span>
        </div>

        <div className="p-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-center">
          <span className="text-[10px] text-cyan-400 font-bold block">{UI_TEXT.waterLabel[language]}</span>
          <div className="text-xs sm:text-sm font-black text-white font-mono">{needs.waterLiters}L</div>
          <span className="text-[9px] text-stone-500">eau</span>
        </div>
      </div>

      {/* Compact Macro Distribution Bar */}
      <div className="space-y-1 pt-0.5">
        <div className="h-1.5 w-full bg-stone-900 rounded-full overflow-hidden flex">
          <div style={{ width: `${proteinPct}%` }} className="bg-blue-500" title={`Protéines: ${proteinPct}%`} />
          <div style={{ width: `${lipidPct}%` }} className="bg-amber-500" title={`Lipides: ${lipidPct}%`} />
          <div style={{ width: `${carbPct}%` }} className="bg-rose-500" title={`Glucides: ${carbPct}%`} />
        </div>
      </div>
    </div>
  );
};
