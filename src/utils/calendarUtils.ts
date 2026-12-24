import { LocalizedText, BudgetPeriod } from '../types';

const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

const MONTHS_TN = [
  'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان',
  'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const DAYS_FR = [
  'Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'
];

const DAYS_TN = [
  'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'
];

/**
 * Returns formatted calendar date for a given day offset from today
 */
export function getCalendarDayInfo(dayOffset: number): {
  date: Date;
  isoDate: string;
  dayNumber: number;
  monthName: LocalizedText;
  dayName: LocalizedText;
  relativeBadge: LocalizedText | null;
  fullDateLabel: LocalizedText;
  shortLabel: LocalizedText;
} {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + dayOffset);

  const dayOfWeekIndex = targetDate.getDay();
  const monthIndex = targetDate.getMonth();
  const dayOfMonth = targetDate.getDate();
  const year = targetDate.getFullYear();

  const dayName: LocalizedText = {
    fr: DAYS_FR[dayOfWeekIndex],
    tn: DAYS_TN[dayOfWeekIndex],
  };

  const monthName: LocalizedText = {
    fr: MONTHS_FR[monthIndex],
    tn: MONTHS_TN[monthIndex],
  };

  let relativeBadge: LocalizedText | null = null;
  if (dayOffset === 0) {
    relativeBadge = { fr: "Aujourd'hui", tn: 'اليوم' };
  } else if (dayOffset === 1) {
    relativeBadge = { fr: 'Demain', tn: 'غدوة' };
  } else if (dayOfWeekIndex === 5) {
    relativeBadge = { fr: 'Vendredi Couscous', tn: 'جمعة الكسكسي' };
  } else if (dayOfWeekIndex === 0) {
    relativeBadge = { fr: 'Dimanche Famille', tn: 'أحد العائلة' };
  }

  const fullDateLabel: LocalizedText = {
    fr: relativeBadge
      ? `${relativeBadge.fr} • ${dayName.fr} ${dayOfMonth} ${monthName.fr} ${year}`
      : `${dayName.fr} ${dayOfMonth} ${monthName.fr} ${year}`,
    tn: relativeBadge
      ? `${relativeBadge.tn} • ${dayName.tn} ${dayOfMonth} ${monthName.tn} ${year}`
      : `${dayName.tn} ${dayOfMonth} ${monthName.tn} ${year}`,
  };

  const shortLabel: LocalizedText = {
    fr: `${dayName.fr.slice(0, 3)}. ${dayOfMonth} ${monthName.fr.slice(0, 3)}.`,
    tn: `${dayName.tn} ${dayOfMonth} ${monthName.tn}`,
  };

  const isoDate = targetDate.toISOString().split('T')[0];

  return {
    date: targetDate,
    isoDate,
    dayNumber: dayOfMonth,
    monthName,
    dayName,
    relativeBadge,
    fullDateLabel,
    shortLabel,
  };
}

/**
 * Returns summary string of current calendar period
 */
export function getCurrentCalendarPeriodLabel(period: BudgetPeriod): LocalizedText {
  const now = new Date();
  const currentMonth = MONTHS_FR[now.getMonth()];
  const currentMonthTn = MONTHS_TN[now.getMonth()];
  const year = now.getFullYear();

  if (period === 'meal' || period === 'day') {
    const today = getCalendarDayInfo(0);
    return today.fullDateLabel;
  }

  if (period === 'week') {
    const start = getCalendarDayInfo(0);
    const end = getCalendarDayInfo(6);
    return {
      fr: `Semaine du ${start.dayNumber} au ${end.dayNumber} ${end.monthName.fr} ${year}`,
      tn: `أسبوع من ${start.dayNumber} إلى ${end.dayNumber} ${end.monthName.tn} ${year}`,
    };
  }

  // Month
  return {
    fr: `Mois de ${currentMonth} ${year} (30 Jours)`,
    tn: `شهر ${currentMonthTn} ${year} (30 يوم)`,
  };
}
