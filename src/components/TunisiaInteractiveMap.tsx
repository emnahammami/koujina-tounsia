import React, { useState, useMemo } from 'react';
import {
  MapPin,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Code,
  Copy,
  Check,
  X,
  Cpu,
  Activity,
  Layers,
  ZoomIn,
  ZoomOut,
  Eye,
  Filter,
  Brain,
  ArrowRight,
} from 'lucide-react';
import { MarketAlert, MarketAlertType, Language } from '../types';
import {
  TUNISIAN_MARKET_LOCATIONS,
  getRegionHuggingFaceMetrics,
  RegionHuggingFaceMetrics,
} from '../utils/huggingFaceAntiSpam';
import { soundManager } from '../utils/audio';

interface TunisiaInteractiveMapProps {
  category: MarketAlertType | 'all';
  alerts: MarketAlert[];
  selectedGov: string;
  selectedAlertId: string | null;
  onSelectGov: (gov: string) => void;
  onSelectAlert: (alert: MarketAlert | null) => void;
  onSelectCategory?: (category: MarketAlertType | 'all') => void;
  language: Language;
}

// Projection function converting GPS (lat, lng) to SVG coordinates on viewBox 0 0 520 780
export function projectCoords(lat: number, lng: number): { x: number; y: number } {
  const minLat = 30.0;
  const maxLat = 37.6;
  const minLng = 7.4;
  const maxLng = 11.8;

  const y = 730 - ((lat - minLat) / (maxLat - minLat)) * 680;
  const x = 50 + ((lng - minLng) / (maxLng - minLng)) * 420;

  return { x: Math.round(x), y: Math.round(y) };
}

// Nettoyage et raccourci du nom du produit pour l'étiquette sur la carte
export function getProductMapLabel(fullName: string): string {
  if (!fullName) return 'Produit';
  const clean = fullName.split('(')[0].trim();
  if (clean.length > 18) {
    return clean.slice(0, 16) + '…';
  }
  return clean;
}

// Configuration visuelle du statut : Rupture (🔴), Élevé (🟠), Bon Plan (🟢)
export function getAlertStatusConfig(type: MarketAlertType, isTn: boolean) {
  switch (type) {
    case 'rupture':
      return {
        key: 'rupture',
        label: isTn ? 'نفاد' : 'RUPTURE',
        fullLabel: isTn ? 'نقص / نفاد' : 'Rupture de Stock',
        badgeBg: '#DC2626', // rouge vif
        badgeBorder: '#EF4444',
        accentColor: '#EF4444',
        glowColor: 'rgba(239, 68, 68, 0.7)',
        textColor: '#FECACA',
        dotColor: '#EF4444',
        tagText: isTn ? 'نقص' : 'RUPTURE',
      };
    case 'high_price':
      return {
        key: 'high_price',
        label: isTn ? 'غلاء' : 'ÉLEVÉ',
        fullLabel: isTn ? 'سعر مرتفع' : 'Prix Élevé',
        badgeBg: '#D97706', // ambre / orange
        badgeBorder: '#F59E0B',
        accentColor: '#F59E0B',
        glowColor: 'rgba(245, 158, 11, 0.7)',
        textColor: '#FDE68A',
        dotColor: '#F59E0B',
        tagText: isTn ? 'غلاء' : 'ÉLEVÉ',
      };
    case 'good_deal':
      return {
        key: 'good_deal',
        label: isTn ? 'فرصة' : 'BON PLAN',
        fullLabel: isTn ? 'فرصة ممتازة' : 'Bon Plan',
        badgeBg: '#059669', // vert émeraude
        badgeBorder: '#10B981',
        accentColor: '#10B981',
        glowColor: 'rgba(16, 185, 129, 0.7)',
        textColor: '#A7F3D0',
        dotColor: '#10B981',
        tagText: isTn ? 'فرصة' : 'BON PLAN',
      };
  }
}

// 24 Official Tunisian Governorates + Djerba & Kerkennah with precise contiguous SVG polygons
export interface GovernorateShapeData {
  name: string;
  code: string;
  nameAr: string;
  region: 'Nord' | 'Centre' | 'Sahel' | 'Sud';
  center: { lat: number; lng: number };
  labelPos: { x: number; y: number };
  svgPath: string;
}

export const GOVERNORATE_SHAPES: GovernorateShapeData[] = [
  // 1. Bizerte
  {
    name: 'Bizerte',
    code: 'BIZ',
    nameAr: 'بنزرت',
    region: 'Nord',
    center: { lat: 37.27, lng: 9.87 },
    labelPos: { x: 275, y: 78 },
    svgPath:
      'M 185 78 C 220 58 250 46 265 48 C 285 52 295 62 312 72 C 322 85 325 95 305 108 C 288 116 270 120 245 118 C 220 115 195 105 185 78 Z',
  },
  // 2. Ariana
  {
    name: 'Ariana',
    code: 'ARI',
    nameAr: 'أريانة',
    region: 'Nord',
    center: { lat: 36.87, lng: 10.16 },
    labelPos: { x: 308, y: 114 },
    svgPath:
      'M 305 108 C 318 108 326 114 322 125 C 318 132 308 135 298 134 C 290 128 288 120 305 108 Z',
  },
  // 3. Tunis (Capitale)
  {
    name: 'Tunis',
    code: 'TUN',
    nameAr: 'تونس',
    region: 'Nord',
    center: { lat: 36.81, lng: 10.18 },
    labelPos: { x: 318, y: 135 },
    svgPath:
      'M 298 134 C 308 135 324 130 334 132 C 330 144 322 150 310 148 C 298 146 292 140 298 134 Z',
  },
  // 4. Ben Arous
  {
    name: 'Ben Arous',
    code: 'BEN',
    nameAr: 'بن عروس',
    region: 'Nord',
    center: { lat: 36.75, lng: 10.22 },
    labelPos: { x: 325, y: 154 },
    svgPath:
      'M 310 148 C 322 150 334 146 345 155 C 338 168 325 174 312 170 C 304 162 305 155 310 148 Z',
  },
  // 5. Manouba
  {
    name: 'Manouba',
    code: 'MAN',
    nameAr: 'منوبة',
    region: 'Nord',
    center: { lat: 36.81, lng: 10.10 },
    labelPos: { x: 288, y: 134 },
    svgPath:
      'M 270 120 C 288 116 298 126 298 134 C 292 140 286 150 274 152 C 258 148 252 135 270 120 Z',
  },
  // 6. Nabeul (Cap Bon)
  {
    name: 'Nabeul',
    code: 'NAB',
    nameAr: 'نابل',
    region: 'Nord',
    center: { lat: 36.65, lng: 10.74 },
    labelPos: { x: 385, y: 135 },
    svgPath:
      'M 334 132 C 345 115 385 85 415 88 C 428 108 425 125 408 152 C 392 172 375 184 355 186 C 344 175 345 155 334 132 Z',
  },
  // 7. Béja
  {
    name: 'Béja',
    code: 'BEJ',
    nameAr: 'باجة',
    region: 'Nord',
    center: { lat: 36.73, lng: 9.18 },
    labelPos: { x: 220, y: 125 },
    svgPath:
      'M 185 78 C 195 105 220 115 245 118 C 252 135 242 165 225 175 C 205 168 185 158 182 138 C 178 115 175 92 185 78 Z',
  },
  // 8. Jendouba
  {
    name: 'Jendouba',
    code: 'JEN',
    nameAr: 'جندوبة',
    region: 'Nord',
    center: { lat: 36.50, lng: 8.78 },
    labelPos: { x: 155, y: 125 },
    svgPath:
      'M 135 88 C 160 82 175 80 185 78 C 178 115 182 138 180 152 C 162 158 140 162 125 158 C 118 135 122 108 135 88 Z',
  },
  // 9. Le Kef
  {
    name: 'Le Kef',
    code: 'KEF',
    nameAr: 'الكاف',
    region: 'Nord',
    center: { lat: 36.18, lng: 8.71 },
    labelPos: { x: 145, y: 185 },
    svgPath:
      'M 125 158 C 140 162 180 152 185 178 C 182 205 165 225 145 228 C 120 225 102 205 105 182 C 112 168 118 162 125 158 Z',
  },
  // 10. Siliana
  {
    name: 'Siliana',
    code: 'SIL',
    nameAr: 'سليانة',
    region: 'Nord',
    center: { lat: 36.08, lng: 9.37 },
    labelPos: { x: 225, y: 190 },
    svgPath:
      'M 225 175 C 242 165 260 178 265 198 C 260 225 242 245 220 242 C 195 238 185 215 185 178 C 205 168 215 172 225 175 Z',
  },
  // 11. Zaghouan
  {
    name: 'Zaghouan',
    code: 'ZAG',
    nameAr: 'زغوان',
    region: 'Nord',
    center: { lat: 36.40, lng: 10.14 },
    labelPos: { x: 305, y: 180 },
    svgPath:
      'M 274 152 C 286 150 312 170 325 174 C 330 195 320 215 305 222 C 285 220 270 212 265 198 C 260 178 265 162 274 152 Z',
  },
  // 12. Sousse
  {
    name: 'Sousse',
    code: 'SOU',
    nameAr: 'سوسة',
    region: 'Sahel',
    center: { lat: 35.83, lng: 10.64 },
    labelPos: { x: 355, y: 215 },
    svgPath:
      'M 355 186 C 368 195 378 215 385 235 C 375 250 358 258 345 252 C 338 238 335 218 340 205 C 344 195 350 188 355 186 Z',
  },
  // 13. Monastir
  {
    name: 'Monastir',
    code: 'MON',
    nameAr: 'المنستير',
    region: 'Sahel',
    center: { lat: 35.78, lng: 10.83 },
    labelPos: { x: 395, y: 235 },
    svgPath:
      'M 385 235 C 398 238 408 248 405 262 C 395 268 382 262 375 250 C 378 242 382 238 385 235 Z',
  },
  // 14. Mahdia
  {
    name: 'Mahdia',
    code: 'MAH',
    nameAr: 'المهدية',
    region: 'Sahel',
    center: { lat: 35.50, lng: 11.06 },
    labelPos: { x: 392, y: 280 },
    svgPath:
      'M 375 250 C 388 260 415 268 418 288 C 415 310 395 320 375 318 C 362 300 355 278 375 250 Z',
  },
  // 15. Kairouan
  {
    name: 'Kairouan',
    code: 'KAI',
    nameAr: 'القيروان',
    region: 'Centre',
    center: { lat: 35.68, lng: 10.10 },
    labelPos: { x: 295, y: 245 },
    svgPath:
      'M 265 198 C 285 212 305 222 340 205 C 345 228 355 255 350 285 C 325 298 295 305 270 288 C 255 268 250 235 265 198 Z',
  },
  // 16. Kasserine
  {
    name: 'Kasserine',
    code: 'KAS',
    nameAr: 'القصرين',
    region: 'Centre',
    center: { lat: 35.17, lng: 8.84 },
    labelPos: { x: 150, y: 275 },
    svgPath:
      'M 145 228 C 165 225 195 238 215 258 C 210 292 188 322 155 330 C 122 325 95 298 85 265 C 95 240 120 230 145 228 Z',
  },
  // 17. Sidi Bouzid
  {
    name: 'Sidi Bouzid',
    code: 'SID',
    nameAr: 'سيدي بوزيد',
    region: 'Centre',
    center: { lat: 35.04, lng: 9.48 },
    labelPos: { x: 235, y: 295 },
    svgPath:
      'M 215 258 C 245 250 270 288 275 315 C 265 348 235 365 208 358 C 195 335 202 295 215 258 Z',
  },
  // 18. Sfax
  {
    name: 'Sfax',
    code: 'SFA',
    nameAr: 'صفاقس',
    region: 'Sahel',
    center: { lat: 34.74, lng: 10.76 },
    labelPos: { x: 355, y: 340 },
    svgPath:
      'M 375 318 C 395 320 405 345 398 375 C 382 405 355 422 332 425 C 315 398 312 365 335 335 C 352 322 368 318 375 318 Z',
  },
  // 19. Îles Kerkennah (Archipel rattaché à Sfax)
  {
    name: 'Kerkennah',
    code: 'KER',
    nameAr: 'قرقنة',
    region: 'Sahel',
    center: { lat: 34.70, lng: 11.20 },
    labelPos: { x: 425, y: 348 },
    svgPath:
      'M 420 342 C 435 338 448 345 442 355 C 430 360 418 352 420 342 Z',
  },
  // 20. Gafsa
  {
    name: 'Gafsa',
    code: 'GAF',
    nameAr: 'قفصة',
    region: 'Sud',
    center: { lat: 34.43, lng: 8.78 },
    labelPos: { x: 165, y: 360 },
    svgPath:
      'M 155 330 C 188 322 208 358 208 385 C 195 415 165 425 135 418 C 105 405 92 375 110 352 C 128 340 142 335 155 330 Z',
  },
  // 21. Tozeur
  {
    name: 'Tozeur',
    code: 'TOZ',
    nameAr: 'توزر',
    region: 'Sud',
    center: { lat: 33.92, lng: 8.13 },
    labelPos: { x: 95, y: 410 },
    svgPath:
      'M 110 352 C 135 418 128 440 98 450 C 65 442 45 410 55 385 C 72 365 92 355 110 352 Z',
  },
  // 22. Kébili
  {
    name: 'Kébili',
    code: 'KEB',
    nameAr: 'قبلي',
    region: 'Sud',
    center: { lat: 33.70, lng: 8.97 },
    labelPos: { x: 175, y: 460 },
    svgPath:
      'M 135 418 C 165 425 208 385 235 425 C 242 475 220 545 175 550 C 135 530 115 480 128 440 C 130 428 132 422 135 418 Z',
  },
  // 23. Gabès
  {
    name: 'Gabès',
    code: 'GAB',
    nameAr: 'قابس',
    region: 'Sud',
    center: { lat: 33.88, lng: 10.10 },
    labelPos: { x: 295, y: 425 },
    svgPath:
      'M 332 425 C 355 422 355 450 345 475 C 325 495 295 500 275 480 C 265 455 295 435 332 425 Z',
  },
  // 24. Île de Djerba (Zone insulaire majeure)
  {
    name: 'Djerba',
    code: 'DJE',
    nameAr: 'جربة',
    region: 'Sud',
    center: { lat: 33.88, lng: 10.86 },
    labelPos: { x: 385, y: 472 },
    svgPath:
      'M 370 468 C 388 460 405 472 398 488 C 385 498 368 492 365 480 C 364 474 368 470 370 468 Z',
  },
  // 25. Médenine (Littoral sud & Zarzis)
  {
    name: 'Médenine',
    code: 'MED',
    nameAr: 'مدنين',
    region: 'Sud',
    center: { lat: 33.35, lng: 10.49 },
    labelPos: { x: 345, y: 520 },
    svgPath:
      'M 345 475 C 365 480 408 505 415 540 C 395 565 355 572 325 560 C 295 545 295 500 325 495 C 335 485 342 478 345 475 Z',
  },
  // 26. Tataouine (Grand Sud saharien jusqu'à Borj El Khadra)
  {
    name: 'Tataouine',
    code: 'TAT',
    nameAr: 'تطاوين',
    region: 'Sud',
    center: { lat: 32.93, lng: 10.45 },
    labelPos: { x: 285, y: 620 },
    svgPath:
      'M 275 480 C 295 545 325 560 355 572 C 345 625 315 675 255 725 C 220 705 185 645 175 550 C 220 545 242 475 275 480 Z',
  },
];

export const TunisiaInteractiveMap: React.FC<TunisiaInteractiveMapProps> = ({
  category,
  alerts,
  selectedGov,
  selectedAlertId,
  onSelectGov,
  onSelectAlert,
  onSelectCategory,
  language,
}) => {
  const isTn = language === 'tn';
  const [hoveredGov, setHoveredGov] = useState<string | null>(null);
  const [hoveredAlertId, setHoveredAlertId] = useState<string | null>(null);
  const [sidePanelTab, setSidePanelTab] = useState<'raw_hf' | 'market'>('raw_hf');
  const [copiedJson, setCopiedJson] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [mapRegionFocus, setMapRegionFocus] = useState<'all' | 'Nord' | 'Centre' | 'Sahel' | 'Sud'>('all');
  const [showAllLabels, setShowAllLabels] = useState<boolean>(true);
  const [mobileTab, setMobileTab] = useState<'map' | 'details'>('map');

  const selectedAlert = useMemo(() => {
    return alerts.find((a) => a.id === selectedAlertId) || null;
  }, [alerts, selectedAlertId]);

  // Filter alerts by active category (or show all if category === 'all')
  const visibleAlerts = useMemo(() => {
    if (category === 'all') return alerts;
    return alerts.filter((a) => a.alertType === category);
  }, [alerts, category]);

  // Sorted alerts so hovered or selected alert is rendered last (on top) in SVG
  const sortedVisibleAlerts = useMemo(() => {
    return [...visibleAlerts].sort((a, b) => {
      if (a.id === selectedAlertId || a.id === hoveredAlertId) return 1;
      if (b.id === selectedAlertId || b.id === hoveredAlertId) return -1;
      return 0;
    });
  }, [visibleAlerts, selectedAlertId, hoveredAlertId]);

  // Compute specific Hugging Face telemetry & market metrics for selected region
  const regionMetrics: RegionHuggingFaceMetrics | null = useMemo(() => {
    if (selectedGov === 'all') return null;
    return getRegionHuggingFaceMetrics(selectedGov, alerts);
  }, [selectedGov, alerts]);

  // Copy raw JSON to clipboard
  const handleCopyJson = () => {
    if (!regionMetrics) return;
    navigator.clipboard.writeText(JSON.stringify(regionMetrics.rawPayload, null, 2));
    setCopiedJson(true);
    soundManager.playSuccessChime();
    setTimeout(() => setCopiedJson(false), 2000);
  };

  // Styling properties depending on category
  const theme = {
    all: {
      title: isTn ? 'خريطة تونس: النقص، الغلاء والفرص' : 'Carte Tunisie : Ruptures, Prix Élevés & Bons Plans',
      subtitle: isTn
        ? 'كل منتوج معروض بحالته المباشرة: نفاد (أحمر)، غلاء (برتقالي)، فرصة (أخضر)'
        : 'Nom de chaque produit identifié : Rupture 🔴, Prix Élevé 🟠, Bon Plan 🟢',
      badgeColor: 'bg-amber-600 text-white',
      accentColor: '#F59E0B',
      pinGlow: 'rgba(245,158,11,0.7)',
      svgFillDefault: '#261E1A',
      svgFillActive: '#542E18',
      svgStrokeActive: '#FDE68A',
      icon: Layers,
    },
    rupture: {
      title: isTn ? 'خريطة النقص ونفاد المواد' : 'Carte des Produits en Rupture de Stock',
      subtitle: isTn
        ? 'المواد المفقودة ونقاط التموين الحساسة مع بدائل الطبخ'
        : 'Produits en rupture certifiés IA et alternatives de cuisine anti-gaspillage',
      badgeColor: 'bg-[#C8102E] text-white',
      accentColor: '#EF4444',
      pinGlow: 'rgba(239,68,68,0.7)',
      svgFillDefault: '#32191B',
      svgFillActive: '#7F1D1D',
      svgStrokeActive: '#FCA5A5',
      icon: AlertTriangle,
    },
    high_price: {
      title: isTn ? 'خريطة الغلاء والأسعار المرتفعة' : 'Carte des Produits à Prix Élevé',
      subtitle: isTn
        ? 'المنتوجات التي تشهد أسعاراً مشتعلة مقارنة بالتسعيرة الرسمية'
        : 'Produits en surcoût et flambées des cours vs tarifs réglementés',
      badgeColor: 'bg-amber-600 text-white',
      accentColor: '#F59E0B',
      pinGlow: 'rgba(245,158,11,0.7)',
      svgFillDefault: '#352514',
      svgFillActive: '#78350F',
      svgStrokeActive: '#FDE68A',
      icon: TrendingUp,
    },
    good_deal: {
      title: isTn ? 'خريطة الفرص والأسعار الممتازة' : 'Carte des Produits en Bons Plans',
      subtitle: isTn
        ? 'وصول الأسماك والخضر الطازجة بأسعار منخفضة من المنتج للمستهلك'
        : 'Produits en arrivage direct, circuits courts et prix économiques',
      badgeColor: 'bg-[#15803D] text-white',
      accentColor: '#10B981',
      pinGlow: 'rgba(16,185,129,0.7)',
      svgFillDefault: '#172E1F',
      svgFillActive: '#14532D',
      svgStrokeActive: '#A7F3D0',
      icon: Sparkles,
    },
  }[category];

  // Calculate dynamic viewBox according to zoom or region focus
  const currentViewBox = useMemo(() => {
    if (mapRegionFocus === 'Nord') return '100 30 350 250';
    if (mapRegionFocus === 'Centre' || mapRegionFocus === 'Sahel') return '120 160 330 250';
    if (mapRegionFocus === 'Sud') return '50 330 380 430';
    if (zoomLevel === 1.5) return '80 80 360 540';
    if (zoomLevel === 2) return '120 100 280 420';
    return '0 0 520 780';
  }, [mapRegionFocus, zoomLevel]);

  return (
    <div className="bg-[#181310] rounded-xl border border-stone-800 shadow-md overflow-hidden p-1.5 sm:p-2.5 text-stone-200">
      {/* Mobile Tab Switcher: Carte vs Détails & IA */}
      <div className="flex lg:hidden items-center p-0.5 rounded-lg bg-stone-900 border border-stone-800 mb-2 w-full">
        <button
          type="button"
          onClick={() => {
            soundManager.playPop(420);
            setMobileTab('map');
          }}
          className={`flex-1 py-1 px-2.5 rounded-md text-[11px] font-black transition flex items-center justify-center gap-1 active:scale-95 ${
            mobileTab === 'map' ? 'bg-[#C8102E] text-white shadow-xs' : 'text-stone-400 hover:text-white'
          }`}
        >
          <Navigation className="w-3 h-3" />
          <span>{isTn ? 'الخريطة' : 'Carte Tunisie'}</span>
          <span className="text-[9px] px-1 py-0.2 rounded-full bg-white/20 text-white font-mono">
            {visibleAlerts.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            soundManager.playPop(420);
            setMobileTab('details');
          }}
          className={`flex-1 py-1 px-2.5 rounded-md text-[11px] font-black transition flex items-center justify-center gap-1 active:scale-95 ${
            mobileTab === 'details' ? 'bg-amber-600 text-white shadow-xs' : 'text-stone-400 hover:text-white'
          }`}
        >
          <Brain className="w-3 h-3" />
          <span>{isTn ? 'التحليل' : 'Détails & IA'}</span>
          {selectedGov !== 'all' && (
            <span className="text-[9px] px-1 py-0.2 rounded-full bg-white/20 text-white font-bold">
              {selectedGov}
            </span>
          )}
        </button>
      </div>

      {/* Main Grid: Interactive Vector Map (Col 7) + Detailed Side Panel (Col 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-3 items-start">
        {/* Left Side: Unmistakable Tunisia Vector Map */}
        <div className={`lg:col-span-7 bg-[#0B1220] rounded-xl border border-stone-800 p-1.5 sm:p-2 relative flex flex-col items-center shadow-[inset_0_4px_20px_rgba(0,0,0,0.6)] ${mobileTab === 'details' ? 'hidden lg:flex' : 'flex'}`}>
          {/* Top Controls Bar on Map */}
          <div className="w-full flex flex-wrap items-center justify-between gap-1 text-[11px] text-stone-400 mb-1 px-0.5 pb-1 border-b border-stone-800/80">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-white flex items-center gap-1 text-[11px]">
                <Navigation className="w-3 h-3 text-amber-400" />
                <span>{isTn ? 'الخريطة' : 'Carte'}</span>
              </span>
              {selectedGov !== 'all' && (
                <span className="px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold border border-amber-500/40">
                  {selectedGov}
                </span>
              )}
            </div>

            {/* Region Focus Filters & Reset */}
            <div className="flex items-center gap-1 flex-wrap">
              <div className="flex items-center p-0.5 rounded-md bg-stone-900/90 border border-stone-800 text-[9px]">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(400);
                    setMapRegionFocus('Nord');
                  }}
                  className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                    mapRegionFocus === 'Nord' ? 'bg-amber-600 text-white' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Nord
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(400);
                    setMapRegionFocus('Centre');
                  }}
                  className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                    mapRegionFocus === 'Centre' ? 'bg-amber-600 text-white' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Centre
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(400);
                    setMapRegionFocus('Sud');
                  }}
                  className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                    mapRegionFocus === 'Sud' ? 'bg-amber-600 text-white' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Sud
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.playPop(400);
                  setMapRegionFocus('all');
                  onSelectGov('all');
                  setZoomLevel(1);
                }}
                className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition cursor-pointer ${
                  mapRegionFocus === 'all' && selectedGov === 'all'
                    ? 'bg-stone-700 text-white'
                    : 'bg-stone-900 text-stone-400 hover:text-white'
                }`}
              >
                {isTn ? 'إعادة' : 'Reset'}
              </button>

              {/* Toggle product name labels */}
              <button
                type="button"
                onClick={() => {
                  soundManager.playPop(440);
                  setShowAllLabels((prev) => !prev);
                }}
                className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition flex items-center gap-0.5 cursor-pointer ${
                  showAllLabels ? 'bg-stone-800 text-amber-300 border border-amber-500/30' : 'bg-stone-900 text-stone-400'
                }`}
                title="Afficher/masquer les étiquettes de produits sur la carte"
              >
                <Eye className="w-2.5 h-2.5" />
                <span>{showAllLabels ? 'Noms ON' : 'Noms OFF'}</span>
              </button>

              {/* Zoom Buttons */}
              <div className="flex items-center ml-0.5 border-l border-stone-800 pl-0.5 gap-0.5">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(460);
                    setZoomLevel((z) => Math.min(2, z + 0.5));
                  }}
                  className="p-0.5 rounded bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white cursor-pointer"
                  title="Zoomer"
                >
                  <ZoomIn className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(460);
                    setZoomLevel((z) => Math.max(1, z - 0.5));
                  }}
                  className="p-0.5 rounded bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white cursor-pointer"
                  title="Dézoomer"
                >
                  <ZoomOut className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* SVG Map Canvas with High-Contrast Mediterranean Sea and Real Outline (Compact & Responsive) */}
          <div className="relative w-full max-w-[270px] sm:max-w-[310px] md:max-w-[340px] aspect-[520/780] max-h-[250px] sm:max-h-[300px] md:max-h-[330px] mx-auto overflow-hidden rounded-xl bg-gradient-to-b from-[#091529] via-[#071120] to-[#040913] border border-blue-950/60 shadow-lg">
            <svg
              viewBox={currentViewBox}
              className="w-full h-full select-none transition-all duration-500 ease-out"
              style={{ filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.9))' }}
            >
              <defs>
                {/* Sea depth gradient */}
                <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0B1A33" />
                  <stop offset="50%" stopColor="#081427" />
                  <stop offset="100%" stopColor="#050C17" />
                </linearGradient>

                {/* Coastal radar glow filter */}
                <filter id="radarGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Mediterranean Sea Background with Maritime Graticule */}
              <rect x="0" y="0" width="520" height="780" fill="url(#seaGrad)" />

              {/* Subtle Nautical Coordinate Grid Lines */}
              <g opacity="0.15" stroke="#38BDF8" strokeWidth="0.5" strokeDasharray="4 6">
                <line x1="0" y1="80" x2="520" y2="80" />
                <line x1="0" y1="210" x2="520" y2="210" />
                <line x1="0" y1="340" x2="520" y2="340" />
                <line x1="0" y1="470" x2="520" y2="470" />
                <line x1="0" y1="600" x2="520" y2="600" />
                <line x1="140" y1="0" x2="140" y2="780" />
                <line x1="260" y1="0" x2="260" y2="780" />
                <line x1="380" y1="0" x2="380" y2="780" />
              </g>

              {/* Geographic Maritime Watermark Labels */}
              <text
                x="440"
                y="55"
                fill="#38BDF8"
                opacity="0.35"
                fontSize="11"
                fontWeight="900"
                letterSpacing="2"
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                MER MÉDITERRANÉE
              </text>
              <text
                x="440"
                y="68"
                fill="#38BDF8"
                opacity="0.25"
                fontSize="8"
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                البحر الأبيض المتوسط
              </text>

              <text
                x="375"
                y="110"
                fill="#38BDF8"
                opacity="0.3"
                fontSize="8"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Golfe de Tunis
              </text>
              <text
                x="410"
                y="200"
                fill="#38BDF8"
                opacity="0.3"
                fontSize="8"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Golfe d'Hammamet
              </text>
              <text
                x="370"
                y="435"
                fill="#38BDF8"
                opacity="0.35"
                fontSize="9"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Golfe de Gabès
              </text>

              {/* Island Labels */}
              <text
                x="400"
                y="464"
                fill="#FBBF24"
                opacity="0.75"
                fontSize="8"
                fontWeight="900"
                fontFamily="sans-serif"
              >
                🏝️ Djerba
              </text>
              <text
                x="430"
                y="336"
                fill="#38BDF8"
                opacity="0.6"
                fontSize="7"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Kerkennah
              </text>

              {/* Algeria & Libya Border Indicator texts */}
              <text
                x="60"
                y="200"
                fill="#94A3B8"
                opacity="0.25"
                fontSize="10"
                fontWeight="900"
                transform="rotate(-90 60 200)"
                letterSpacing="3"
                fontFamily="sans-serif"
              >
                ALGÉRIE / الجزائر
              </text>
              <text
                x="420"
                y="630"
                fill="#94A3B8"
                opacity="0.25"
                fontSize="9"
                fontWeight="900"
                letterSpacing="2"
                fontFamily="sans-serif"
              >
                LIBYE / ليبيا
              </text>

              {/* Governorates Geometries - All 24 Governorates Rendered with High Contrast */}
              {GOVERNORATE_SHAPES.map((gov) => {
                const isSelected = selectedGov === gov.name;
                const isHovered = hoveredGov === gov.name;
                const countInGov = visibleAlerts.filter((a) => a.governorate === gov.name).length;

                // Contrast-rich color palette
                const fillColor = isSelected
                  ? theme.svgFillActive
                  : isHovered
                  ? '#4A3428'
                  : countInGov > 0
                  ? theme.svgFillDefault
                  : '#221B17';

                const strokeColor = isSelected
                  ? '#FFFFFF'
                  : isHovered
                  ? '#F59E0B'
                  : countInGov > 0
                  ? theme.accentColor
                  : '#544136';

                const strokeWidth = isSelected ? 2.5 : isHovered ? 2 : countInGov > 0 ? 1.5 : 1;

                return (
                  <g key={gov.code} className="cursor-pointer group">
                    {/* Main Governorate Polygon */}
                    <path
                      d={gov.svgPath}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeLinejoin="round"
                      className="transition-all duration-200 hover:brightness-125"
                      onClick={() => {
                        soundManager.playPop(520);
                        onSelectGov(selectedGov === gov.name ? 'all' : gov.name);
                      }}
                      onMouseEnter={() => setHoveredGov(gov.name)}
                      onMouseLeave={() => setHoveredGov(null)}
                    />

                    {/* Governorate Code Label */}
                    <text
                      x={gov.labelPos.x}
                      y={gov.labelPos.y}
                      fill={isSelected ? '#FFFFFF' : isHovered ? '#FDE68A' : countInGov > 0 ? '#F3F4F6' : '#9CA3AF'}
                      fontSize="9"
                      fontWeight="900"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                      pointerEvents="none"
                      className="select-none"
                    >
                      {gov.code}
                    </text>

                    {/* Alert Badge Indicator on Map if governorate has alerts */}
                    {countInGov > 0 && (
                      <g
                        transform={`translate(${gov.labelPos.x + 8}, ${gov.labelPos.y - 12})`}
                        pointerEvents="none"
                      >
                        <circle
                          cx="5"
                          cy="5"
                          r="6.5"
                          fill={theme.accentColor}
                          stroke="#181310"
                          strokeWidth="1.5"
                        />
                        <text
                          x="5"
                          y="8"
                          fill="#FFFFFF"
                          fontSize="7"
                          fontWeight="bold"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          {countInGov}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* REAL-TIME PRODUCT PINS & LABELS: NOM DU PRODUIT + STATUT (RUPTURE / ÉLEVÉ / BON PLAN) */}
              {sortedVisibleAlerts.map((alert, index) => {
                const location = TUNISIAN_MARKET_LOCATIONS[alert.governorate] || {
                  lat: alert.coordinates?.lat || 36.8,
                  lng: alert.coordinates?.lng || 10.18,
                };
                const { x, y } = projectCoords(
                  alert.coordinates?.lat || location.lat,
                  alert.coordinates?.lng || location.lng
                );

                const isAlertSelected = selectedAlertId === alert.id;
                const isAlertHovered = hoveredAlertId === alert.id;
                const statusCfg = getAlertStatusConfig(alert.alertType, isTn);
                const shortProduct = getProductMapLabel(alert.ingredientName);

                // Dimensioning the product badge (compact & refined)
                // Status badge width: RUPTURE ~ 38px, ÉLEVÉ ~ 30px, BON PLAN ~ 38px
                const statusBadgeWidth =
                  alert.alertType === 'rupture' ? 38 : alert.alertType === 'high_price' ? 30 : 38;
                const productTextWidth = Math.max(40, Math.min(80, shortProduct.length * 5.0 + 4));
                const totalWidth = statusBadgeWidth + productTextWidth + 6;
                const pillHeight = 16;

                // Smart positioning: if near eastern border (x > 330), place badge on left side of pin
                const placeLeft = x > 330;
                const pillX = placeLeft ? x - totalWidth - 8 : x + 8;

                // Stagger vertical offsets so nearby pins in Tunis/Sfax don't collide
                const isEven = index % 2 === 0;
                const pillY = isEven ? y - 22 : y + 3;

                return (
                  <g
                    key={alert.id}
                    className="cursor-pointer group"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playPop(580);
                      onSelectGov(alert.governorate);
                      onSelectAlert(alert);
                    }}
                    onMouseEnter={() => setHoveredAlertId(alert.id)}
                    onMouseLeave={() => setHoveredAlertId(null)}
                  >
                    {/* Animated Radar Pulse Circle */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isAlertSelected || isAlertHovered ? '16' : '10'}
                      fill={statusCfg.accentColor}
                      opacity={isAlertSelected || isAlertHovered ? '0.6' : '0.25'}
                      className="animate-ping"
                    />

                    {/* Connecting leader line from pin to badge if visible */}
                    {showAllLabels && (
                      <line
                        x1={x}
                        y1={y}
                        x2={placeLeft ? pillX + totalWidth : pillX}
                        y2={pillY + 10}
                        stroke={statusCfg.accentColor}
                        strokeWidth="1"
                        strokeDasharray="2 2"
                        opacity={isAlertSelected || isAlertHovered ? '0.9' : '0.45'}
                      />
                    )}

                    {/* Pin Outer Ring */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isAlertSelected || isAlertHovered ? '10' : '6.5'}
                      fill="#0B1220"
                      stroke={statusCfg.accentColor}
                      strokeWidth={isAlertSelected || isAlertHovered ? '2.5' : '1.8'}
                      className="transition-transform group-hover:scale-125 origin-center"
                    />

                    {/* Pin Inner Core Dot */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isAlertSelected || isAlertHovered ? '5' : '3'}
                      fill={statusCfg.dotColor}
                    />

                    {/* BADGE ÉTIQUETTE SUR LA CARTE : NOM DU PRODUIT + STATUT (RUPTURE / ÉLEVÉ / BON PLAN) */}
                    {(showAllLabels || isAlertHovered || isAlertSelected) && (
                      <g
                        transform={`translate(${pillX}, ${pillY})`}
                        className="transition-all duration-200"
                        style={{
                          filter:
                            isAlertSelected || isAlertHovered
                              ? `drop-shadow(0 0 8px ${statusCfg.glowColor})`
                              : 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
                        }}
                      >
                        {/* Background pill frame */}
                        <rect
                          x="0"
                          y="0"
                          width={totalWidth}
                          height={pillHeight}
                          rx="3"
                          ry="3"
                          fill="#09101E"
                          fillOpacity="0.96"
                          stroke={isAlertSelected ? '#FFFFFF' : statusCfg.badgeBorder}
                          strokeWidth={isAlertSelected || isAlertHovered ? '1.8' : '1'}
                        />

                        {/* Status colored capsule (RUPTURE / ÉLEVÉ / BON PLAN) */}
                        <rect
                          x="1.5"
                          y="1.5"
                          width={statusBadgeWidth}
                          height={pillHeight - 3}
                          rx="2"
                          ry="2"
                          fill={statusCfg.badgeBg}
                        />

                        {/* Status text label */}
                        <text
                          x={1.5 + statusBadgeWidth / 2}
                          y="10.8"
                          fill="#FFFFFF"
                          fontSize="6.2"
                          fontWeight="900"
                          textAnchor="middle"
                          letterSpacing="0.2"
                          fontFamily="sans-serif"
                        >
                          {statusCfg.tagText}
                        </text>

                        {/* Product Name text */}
                        <text
                          x={statusBadgeWidth + 4.5}
                          y="11.2"
                          fill="#FFFFFF"
                          fontSize="7.2"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {shortProduct}
                        </text>
                      </g>
                    )}

                    {/* Additional Tooltip Card on Hover/Selected */}
                    {(isAlertSelected || isAlertHovered) && (
                      <g
                        transform={`translate(${placeLeft ? x - 150 : x + 10}, ${y + (isEven ? 8 : -38)})`}
                        pointerEvents="none"
                      >
                        <rect
                          width="140"
                          height="32"
                          rx="6"
                          ry="6"
                          fill="#050A14"
                          stroke="#FFFFFF"
                          strokeWidth="1.2"
                          opacity="0.98"
                        />
                        <text
                          x="7"
                          y="12"
                          fill={statusCfg.textColor}
                          fontSize="8"
                          fontWeight="900"
                          fontFamily="sans-serif"
                        >
                          {statusCfg.fullLabel} • {alert.city}
                        </text>
                        <text
                          x="7"
                          y="24"
                          fill="#E2E8F0"
                          fontSize="7.5"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {alert.observedPriceDT
                            ? `Prix : ${alert.observedPriceDT.toFixed(3)} DT`
                            : alert.storeName.slice(0, 24)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Compass Rose (Rose des Vents) */}
              <g transform="translate(465, 45)" pointerEvents="none" opacity="0.8">
                <circle cx="0" cy="0" r="18" fill="#0B1424" stroke="#38BDF8" strokeWidth="1" />
                <path d="M 0 -14 L 4 -3 L 0 0 L -4 -3 Z" fill="#EF4444" />
                <path d="M 0 14 L 4 3 L 0 0 L -4 3 Z" fill="#94A3B8" />
                <path d="M -14 0 L -3 4 L 0 0 L -3 -4 Z" fill="#94A3B8" />
                <path d="M 14 0 L 3 4 L 0 0 L 3 -4 Z" fill="#94A3B8" />
                <text x="0" y="-18" fill="#EF4444" fontSize="9" fontWeight="900" textAnchor="middle">
                  N
                </text>
              </g>

              {/* Scale Bar (100 km) */}
              <g transform="translate(30, 740)" pointerEvents="none" opacity="0.75">
                <line x1="0" y1="0" x2="65" y2="0" stroke="#F8FAFC" strokeWidth="2.5" />
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#F8FAFC" strokeWidth="2" />
                <line x1="65" y1="-4" x2="65" y2="4" stroke="#F8FAFC" strokeWidth="2" />
                <text x="32" y="-6" fill="#F8FAFC" fontSize="8" fontWeight="bold" textAnchor="middle">
                  100 km
                </text>
              </g>
            </svg>
          </div>

          {/* Bottom Legend Bar (Placed outside SVG canvas to keep Tataouine/South unobstructed) */}
          <div className="w-full max-w-[340px] mt-1.5 px-2 py-1 rounded-lg bg-stone-900/90 border border-stone-800 text-[9px] flex flex-wrap items-center justify-between gap-1 shadow-xs">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse" />
                <span className="font-extrabold text-white text-[9px]">
                  🔴 {isTn ? 'نفاد' : 'RUPTURE'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                <span className="font-extrabold text-white text-[9px]">
                  🟠 {isTn ? 'غلاء' : 'ÉLEVÉ'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="font-extrabold text-white text-[9px]">
                  🟢 {isTn ? 'فرصة' : 'BON PLAN'}
                </span>
              </div>
            </div>

            <div className="text-stone-400 text-[8px] flex items-center gap-1">
              <span>💡</span>
              <span className="truncate">{isTn ? 'انقر للمعاينة' : 'Touchez pour inspecter'}</span>
            </div>
          </div>

          {/* Mobile Quick Inspection Banner */}
          {selectedAlert && (
            <div className="w-full max-w-[340px] mt-1.5 p-1.5 rounded-lg bg-[#14100E] border border-amber-600/50 flex items-center justify-between gap-1.5 shadow-md animate-fadeIn lg:hidden">
              <div className="flex items-center gap-1.5 overflow-hidden">
                <span className="text-sm flex-shrink-0">
                  {selectedAlert.alertType === 'rupture' ? '🔴' : selectedAlert.alertType === 'high_price' ? '🟠' : '🟢'}
                </span>
                <div className="min-w-0">
                  <div className="font-extrabold text-[11px] text-white truncate">
                    {selectedAlert.ingredientName} ({selectedAlert.governorate})
                  </div>
                  <div className="text-[9px] text-stone-400 truncate">
                    {selectedAlert.storeName}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundManager.playPop(480);
                  setMobileTab('details');
                }}
                className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[9px] font-bold whitespace-nowrap active:scale-95 cursor-pointer flex items-center gap-0.5"
              >
                <span>{isTn ? 'تفاصيل الـ IA' : 'Voir IA'}</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Mini-Panneau Latéral with Hugging Face Raw Data & Regional Market Analysis */}
        <div className={`lg:col-span-5 space-y-2.5 ${mobileTab === 'map' ? 'hidden lg:block' : 'block'}`}>
          {selectedGov !== 'all' && regionMetrics ? (
            /* Mini-Panneau Latéral Spécifique Région */
            <div className="bg-[#14100E] rounded-xl border border-amber-600/50 p-2.5 sm:p-3 shadow-lg space-y-2.5 animate-fadeIn">
              {/* Header Mini-Panneau */}
              <div className="flex items-start justify-between gap-2 pb-2 border-b border-stone-800">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-base sm:text-lg font-black text-white flex items-center gap-1">
                      <span>🇹🇳</span>
                      <span>{selectedGov}</span>
                    </span>
                    <span className="px-1.5 py-0.2 rounded bg-stone-800 text-amber-400 text-[10px] font-mono font-bold border border-stone-700">
                      {regionMetrics.isoCode}
                    </span>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 text-[9px] font-extrabold border border-emerald-800">
                      BERT-TINY
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-amber-500 flex-shrink-0" />
                    <span>{regionMetrics.defaultSouk}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(400);
                    onSelectGov('all');
                  }}
                  className="p-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white transition cursor-pointer"
                  title="Fermer le panneau régional"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Subheader Switcher: Données Brutes Hugging Face vs Analyse Marché */}
              <div className="flex p-0.5 rounded-lg bg-[#1C1613] border border-stone-800 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(440);
                    setSidePanelTab('raw_hf');
                  }}
                  className={`flex-1 py-1 px-1.5 rounded-md transition flex items-center justify-center gap-1 cursor-pointer ${
                    sidePanelTab === 'raw_hf'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Cpu className="w-3 h-3" />
                  <span>Données Brutes HF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playPop(440);
                    setSidePanelTab('market');
                  }}
                  className={`flex-1 py-1 px-1.5 rounded-md transition flex items-center justify-center gap-1 cursor-pointer ${
                    sidePanelTab === 'market'
                      ? 'bg-[#C8102E] text-white shadow-xs'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Activity className="w-3 h-3" />
                  <span>
                    Marché ({regionMetrics.cleanSignalsCount})
                  </span>
                </button>
              </div>

              {/* TAB 1: DONNÉES BRUTES HUGGING FACE & TÉLÉMÉTRIE ANTI-SPAM */}
              {sidePanelTab === 'raw_hf' && (
                <div className="space-y-2 animate-fadeIn">
                  {/* Key Telemetry Metrics Grid */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="p-2 rounded-lg bg-[#181310] border border-stone-800">
                      <span className="text-[10px] text-stone-400 block">Classification HF</span>
                      <div className="text-sm font-black text-emerald-400 flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>HAM (Vérifié)</span>
                      </div>
                      <span className="text-[9px] text-stone-500">Observation citoyenne certifiée</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#181310] border border-stone-800">
                      <span className="text-[10px] text-stone-400 block">Probabilité Spam</span>
                      <div className="text-sm font-black text-white mt-0.5">
                        {(regionMetrics.spamRiskScore * 100).toFixed(2)}%
                      </div>
                      <span className="text-[9px] text-emerald-400 font-bold">Risque Négligeable</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#181310] border border-stone-800">
                      <span className="text-[10px] text-stone-400 block">Confiance Modèle</span>
                      <div className="text-sm font-black text-amber-400 mt-0.5">
                        {regionMetrics.confidenceScore}%
                      </div>
                      <span className="text-[9px] text-stone-500">Précision BERT Tiny SMS</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#181310] border border-stone-800">
                      <span className="text-[10px] text-stone-400 block">Filtre Anti-Spam Actif</span>
                      <div className="text-sm font-black text-red-400 mt-0.5">
                        {regionMetrics.rejectedSpamCount} rejetés
                      </div>
                      <span className="text-[9px] text-stone-500">Bots & pubs interceptés</span>
                    </div>
                  </div>

                  {/* Inference Meta details */}
                  <div className="p-2.5 rounded-xl bg-[#181310] border border-stone-800 flex items-center justify-between text-[11px] text-stone-300">
                    <span className="text-stone-400 font-mono text-[10px]">
                      latence : {regionMetrics.latencyMs}ms • 24 tokens
                    </span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1 text-[10px]">
                      <ShieldCheck className="w-3 h-3" />
                      Garde HF Active
                    </span>
                  </div>

                  {/* Raw JSON Payload Viewer with One-Click Copy */}
                  <div className="rounded-xl border border-stone-800 bg-[#070D18] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-stone-900 border-b border-stone-800 text-[11px]">
                      <div className="flex items-center gap-1.5 text-stone-400 font-mono text-[10px]">
                        <Code className="w-3.5 h-3.5 text-amber-400" />
                        <span>huggingface_payload_{regionMetrics.code.toLowerCase()}.json</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyJson}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-200 text-[10px] font-bold transition cursor-pointer"
                      >
                        {copiedJson ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copié !</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-stone-400" />
                            <span>Copier JSON</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="p-3 text-[10px] font-mono text-emerald-300 overflow-x-auto max-h-[220px] overflow-y-auto leading-relaxed select-all">
                      {JSON.stringify(regionMetrics.rawPayload, null, 2)}
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 2: ANALYSE MARCHÉ SPÉCIFIQUE À LA RÉGION */}
              {sidePanelTab === 'market' && (
                <div className="space-y-3 animate-fadeIn">
                  {/* Regional Status Summary */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-red-950/40 border border-red-900/50">
                      <span className="text-[10px] text-red-300 font-bold block">Ruptures</span>
                      <span className="text-base font-black text-red-400">
                        {regionMetrics.ruptures.length}
                      </span>
                    </div>
                    <div className="p-2 rounded-xl bg-amber-950/40 border border-amber-900/50">
                      <span className="text-[10px] text-amber-300 font-bold block">Prix Élevés</span>
                      <span className="text-base font-black text-amber-400">
                        {regionMetrics.highPrices.length}
                      </span>
                    </div>
                    <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-900/50">
                      <span className="text-[10px] text-emerald-300 font-bold block">Bons Plans</span>
                      <span className="text-base font-black text-emerald-400">
                        {regionMetrics.goodDeals.length}
                      </span>
                    </div>
                  </div>

                  {/* List of active alerts in this region */}
                  <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {/* Ruptures */}
                    {regionMetrics.ruptures.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-[#1C1613] border border-red-900/40 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-white">{item.ingredientName}</span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-red-950 text-red-400 border border-red-800">
                            🔴 RUPTURE
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-red-400" />
                          <span>{item.storeName}</span>
                        </div>
                        {item.alternativeTip && (
                          <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-900/30 text-[10px] text-amber-200">
                            <strong>Alternative : </strong>
                            {item.alternativeTip}
                          </div>
                        )}
                      </div>
                    ))}

                    {/* High prices */}
                    {regionMetrics.highPrices.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-[#1C1613] border border-amber-900/40 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-white">{item.ingredientName}</span>
                          <span className="text-amber-400 font-black">
                            {item.observedPriceDT?.toFixed(3)} DT
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          <span>{item.storeName}</span>
                        </div>
                        {item.referencePriceDT && item.observedPriceDT && (
                          <div className="text-[10px] text-red-400 font-bold">
                            +
                            {Math.round(
                              ((item.observedPriceDT - item.referencePriceDT) /
                                item.referencePriceDT) *
                                100
                            )}
                            % vs prix plafond ({item.referencePriceDT.toFixed(3)} DT)
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Good deals */}
                    {regionMetrics.goodDeals.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-[#1C1613] border border-emerald-900/40 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-white">{item.ingredientName}</span>
                          <span className="text-emerald-400 font-black">
                            {item.observedPriceDT?.toFixed(3)} DT
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{item.storeName}</span>
                        </div>
                        {item.comment && (
                          <p className="text-[10px] text-stone-300 italic">« {item.comment} »</p>
                        )}
                      </div>
                    ))}

                    {regionMetrics.cleanSignalsCount === 0 && (
                      <div className="p-4 rounded-xl bg-[#181310] border border-stone-800 text-center space-y-1">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto" />
                        <p className="text-xs font-bold text-stone-200">
                          Approvisionnement Régulier
                        </p>
                        <p className="text-[11px] text-stone-400">
                          Aucune anomalie critique ni surcoût majeur dans ce gouvernorat.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Panneau par Défaut si aucune région n'est sélectionnée */
            <div className="bg-[#14100E] rounded-2xl border border-stone-800 p-4 sm:p-5 shadow-xl space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-800">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white">
                    {isTn ? 'مرصد المنتوجات والأسواق التونسية' : 'Observatoire Produits & Cours du Marché'}
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    {isTn ? 'انقر على أي نقطة أو ولاية لتكبير التفاصيل' : 'Cliquez sur un marqueur ou gouvernorat pour inspecter'}
                  </p>
                </div>
              </div>

              {/* Status summary of current visible products */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                  {isTn ? 'توزيع المواد المعروضة على الخريطة' : 'Répartition des produits sur la carte'}
                </div>

                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-red-950/20 border border-red-900/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <span className="text-xs font-bold text-red-200">
                        🔴 {isTn ? 'مواد في حالة نفاد (Rupture)' : 'Produits en Rupture'}
                      </span>
                    </div>
                    <span className="text-xs font-black text-red-400">
                      {alerts.filter((a) => a.alertType === 'rupture').length}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="text-xs font-bold text-amber-200">
                        🟠 {isTn ? 'مواد بأسعار مرتفعة (Élevé)' : 'Produits à Prix Élevé'}
                      </span>
                    </div>
                    <span className="text-xs font-black text-amber-400">
                      {alerts.filter((a) => a.alertType === 'high_price').length}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-emerald-200">
                        🟢 {isTn ? 'فرص وأسعار منخفضة (Bon Plan)' : 'Produits en Bons Plans'}
                      </span>
                    </div>
                    <span className="text-xs font-black text-emerald-400">
                      {alerts.filter((a) => a.alertType === 'good_deal').length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Governorates Selector Pills */}
              <div className="pt-2">
                <span className="text-[11px] font-bold text-stone-400 block mb-2">
                  {isTn ? 'فحص سريع لأهم الولايات :' : 'Inspection rapide par région :'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Tunis', 'Sfax', 'Sousse', 'Bizerte', 'Nabeul', 'Kairouan', 'Djerba', 'Gabès'].map(
                    (gov) => (
                      <button
                        key={gov}
                        type="button"
                        onClick={() => {
                          soundManager.playPop(500);
                          onSelectGov(gov);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 text-[11px] font-bold transition cursor-pointer"
                      >
                        {gov}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Hugging Face AI Guarantee Box */}
              <div className="p-3 rounded-xl bg-[#1C1613] border border-amber-900/40 text-xs space-y-1">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{isTn ? 'فلترة الذكاء الاصطناعي الفوري' : 'Modèle Hugging Face Anti-Spam'}</span>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  {isTn
                    ? 'كل منتوج على الخريطة خضع لاختبار التصنيف الآلي بنموذج BERT للتأكد من مصداقية الإشارة وعزل الشائعات.'
                    : 'Chaque produit affiché sur la carte est vérifié par le micro-modèle BERT pour filtrer les faux signalements et publicités.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
