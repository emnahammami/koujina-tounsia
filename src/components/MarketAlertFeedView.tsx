import React, { useState, useMemo, useEffect } from 'react';
import {
  AlertTriangle,
  Plus,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  MapPin,
  Clock,
  Search,
  X,
  Send,
  Map,
} from 'lucide-react';
import { MarketAlert, MarketAlertType, MarketComment, Language } from '../types';
import { INITIAL_MARKET_ALERTS, TUNISIAN_GOVERNORATES } from '../data/initialMarketAlerts';
import { INGREDIENTS_DATA } from '../data/ingredientsData';
import { soundManager } from '../utils/audio';
import { Pagination } from './Pagination';

const STORAGE_KEY = 'koujina_market_alerts_v1';

interface MarketAlertFeedViewProps {
  language: Language;
  onNavigateToMap?: () => void;
}

export const MarketAlertFeedView: React.FC<MarketAlertFeedViewProps> = ({ language, onNavigateToMap }) => {
  const isTn = language === 'tn';

  const [alerts, setAlerts] = useState<MarketAlert[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return INITIAL_MARKET_ALERTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
    } catch (e) {
      // fallback
    }
  }, [alerts]);

  const [selectedGov, setSelectedGov] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [showPostModal, setShowPostModal] = useState<boolean>(false);
  const [formIngredient, setFormIngredient] = useState<string>('');
  const [formType, setFormType] = useState<MarketAlertType>('rupture');
  const [formGov, setFormGov] = useState<string>('Tunis');
  const [formCity, setFormCity] = useState<string>('');
  const [formStore, setFormStore] = useState<string>('');
  const [formPrice, setFormPrice] = useState<string>('');
  const [formComment, setFormComment] = useState<string>('');
  const [formAuthor, setFormAuthor] = useState<string>('');

  const [activeCommentAlertId, setActiveCommentAlertId] = useState<string | null>(null);
  const [commentInputText, setCommentInputText] = useState<string>('');
  const [commentAuthorName, setCommentAuthorName] = useState<string>('');

  const handleVote = (alertId: string, voteType: 'confirm' | 'disagree') => {
    soundManager.playPop(500);
    setAlerts((prev) =>
      prev.map((alert) => {
        if (alert.id !== alertId) return alert;
        const currentVote = alert.userVote;
        let newConfirms = alert.confirmsCount;
        let newDisagrees = alert.disagreesCount;
        let newVote: 'confirm' | 'disagree' | null = voteType;

        if (currentVote === voteType) {
          if (voteType === 'confirm') newConfirms = Math.max(0, newConfirms - 1);
          if (voteType === 'disagree') newDisagrees = Math.max(0, newDisagrees - 1);
          newVote = null;
        } else {
          if (voteType === 'confirm') {
            newConfirms += 1;
            if (currentVote === 'disagree') newDisagrees = Math.max(0, newDisagrees - 1);
          } else {
            newDisagrees += 1;
            if (currentVote === 'confirm') newConfirms = Math.max(0, newConfirms - 1);
          }
        }

        return {
          ...alert,
          confirmsCount: newConfirms,
          disagreesCount: newDisagrees,
          userVote: newVote,
        };
      })
    );
  };

  const handleAddComment = (alertId: string) => {
    if (!commentInputText.trim()) return;
    soundManager.playPop(550);

    const newComment: MarketComment = {
      id: `comm_${Date.now()}`,
      authorName: commentAuthorName.trim() || (isTn ? 'مواطن تونسي' : 'Citoyen'),
      text: commentInputText.trim(),
      createdAt: new Date().toISOString(),
    };

    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, comments: [...(a.comments || []), newComment] } : a))
    );

    setCommentInputText('');
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formIngredient.trim() || !formCity.trim()) return;
    soundManager.playSuccessChime();

    const newAlert: MarketAlert = {
      id: `alert_${Date.now()}`,
      ingredientName: formIngredient.trim(),
      alertType: formType,
      governorate: formGov,
      city: formCity.trim(),
      storeName: formStore.trim() || (isTn ? 'السوق الأسبوعي' : 'Marché local'),
      observedPriceDT: formPrice ? parseFloat(formPrice) : undefined,
      comment: formComment.trim() || undefined,
      author: formAuthor.trim() || (isTn ? 'مواطن' : 'Anonyme'),
      createdAt: new Date().toISOString(),
      confirmsCount: 1,
      disagreesCount: 0,
      userVote: 'confirm',
      comments: [],
    };

    setAlerts((prev) => [newAlert, ...prev]);
    setShowPostModal(false);
    // Reset form
    setFormIngredient('');
    setFormCity('');
    setFormStore('');
    setFormPrice('');
    setFormComment('');
  };

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      if (selectedGov !== 'all' && alert.governorate !== selectedGov) return false;
      if (selectedType !== 'all' && alert.alertType !== selectedType) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const ing = alert.ingredientName.toLowerCase();
        const city = alert.city.toLowerCase();
        const store = alert.storeName.toLowerCase();
        const comment = (alert.comment || '').toLowerCase();
        return ing.includes(q) || city.includes(q) || store.includes(q) || comment.includes(q);
      }
      return true;
    });
  }, [alerts, selectedGov, selectedType, searchQuery]);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. Header Bar: Compact Title + Actions */}
      <div className="bg-[#181310] rounded-2xl border border-stone-800 p-2.5 sm:p-3.5 shadow-md text-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center text-sm font-black shadow-xs">
            📢
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-xs sm:text-sm font-black text-white">
                {isTn ? 'فيل أنفو أسعار وتنبيهات المارشي' : 'Fil Info & Prix du Marché'}
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-md font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                {filteredAlerts.length} {isTn ? 'بلاغ' : 'alertes'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          {onNavigateToMap && (
            <button
              type="button"
              onClick={() => {
                soundManager.playPop(560);
                onNavigateToMap();
              }}
              className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <Map className="w-3 h-3 text-amber-400" />
              <span>{isTn ? 'الخريطة 🇹🇳' : 'Carte'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowPostModal(true);
              soundManager.playPop(520);
            }}
            className="px-2 py-1 rounded-lg text-[10px] sm:text-xs font-bold bg-[#C8102E] hover:bg-rose-700 text-white transition flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
          >
            <Plus className="w-3 h-3" />
            <span>{isTn ? 'انشر تنبيه' : 'Signaler'}</span>
          </button>
        </div>
      </div>

      {/* 2. Fast Search & Filter Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isTn ? 'لوج : سميد، زيت، مونوبري، سوق الحوت...' : 'Filtrer : semoule, huile, Monoprix, marché...'}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-white placeholder-stone-500 text-xs focus:outline-hidden focus:border-rose-600"
          />
        </div>

        {/* Governorate filter */}
        <select
          value={selectedGov}
          onChange={(e) => setSelectedGov(e.target.value)}
          className="px-2 py-1.5 rounded-lg bg-[#14100D] border border-stone-800 text-stone-300 text-xs focus:outline-hidden cursor-pointer"
        >
          <option value="all">{isTn ? '📍 كل الولايات (24)' : '📍 Toutes régions (24)'}</option>
          {TUNISIAN_GOVERNORATES.map((gov) => (
            <option key={gov} value={gov}>
              {gov}
            </option>
          ))}
        </select>
      </div>

      {/* 3. Quick Type Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 text-xs">
        <button
          type="button"
          onClick={() => setSelectedType('all')}
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            selectedType === 'all'
              ? 'bg-[#C8102E] text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          {isTn ? 'الكل' : 'Tous'} ({alerts.length})
        </button>

        <button
          type="button"
          onClick={() => setSelectedType('rupture')}
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            selectedType === 'rupture'
              ? 'bg-rose-600 text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          🛑 {isTn ? 'مقطوع' : 'Ruptures'}
        </button>

        <button
          type="button"
          onClick={() => setSelectedType('high_price')}
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            selectedType === 'high_price'
              ? 'bg-amber-600 text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          📈 {isTn ? 'غالي' : 'Prix élevés'}
        </button>

        <button
          type="button"
          onClick={() => setSelectedType('good_deal')}
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer whitespace-nowrap active:scale-95 ${
            selectedType === 'good_deal'
              ? 'bg-emerald-600 text-white font-black'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          💡 {isTn ? 'بون بلان' : 'Bons plans'}
        </button>
      </div>

      {/* 4. Streamlined Alerts Feed */}
      <div className="space-y-2">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => {
            const isRupture = alert.alertType === 'rupture';
            const isHighPrice = alert.alertType === 'high_price';
            const commentsCount = (alert.comments || []).length;
            const isCommentOpen = activeCommentAlertId === alert.id;

            return (
              <div
                key={alert.id}
                className="bg-[#181310] rounded-xl border border-stone-800 p-2.5 sm:p-3 transition space-y-2 text-stone-100 hover:border-stone-700"
              >
                {/* Top line: Type Badge + Ingredient + Location & Time */}
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-black border ${
                        isRupture
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : isHighPrice
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {isRupture ? '🛑 Rupture' : isHighPrice ? '📈 Prix Élevé' : '💡 Bon Plan'}
                    </span>

                    <h4 className="text-xs sm:text-sm font-black text-white">{alert.ingredientName}</h4>

                    {alert.observedPriceDT !== undefined && (
                      <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                        {alert.observedPriceDT.toFixed(2)} DT
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-stone-400">
                    <span className="flex items-center gap-0.5 text-stone-300 font-medium">
                      <MapPin className="w-3 h-3 text-rose-400" />
                      {alert.governorate} • {alert.city} ({alert.storeName})
                    </span>
                  </div>
                </div>

                {/* Comment / Note */}
                {alert.comment && (
                  <p className="text-xs text-stone-300 bg-[#14100D] p-1.5 rounded-lg border border-stone-800/80 leading-snug">
                    "{alert.comment}"
                  </p>
                )}

                {/* Footer: Votes & Comments */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-stone-800/60 text-xs">
                  <div className="flex items-center gap-2">
                    {/* Confirm vote */}
                    <button
                      type="button"
                      onClick={() => handleVote(alert.id, 'confirm')}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
                        alert.userVote === 'confirm'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-900 text-stone-400 hover:text-white'
                      }`}
                      title="Je confirme"
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{alert.confirmsCount}</span>
                    </button>

                    {/* Disagree vote */}
                    <button
                      type="button"
                      onClick={() => handleVote(alert.id, 'disagree')}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
                        alert.userVote === 'disagree'
                          ? 'bg-rose-700 text-white'
                          : 'bg-stone-900 text-stone-400 hover:text-white'
                      }`}
                      title="Pas d'accord"
                    >
                      <ThumbsDown className="w-3 h-3" />
                      <span>{alert.disagreesCount}</span>
                    </button>
                  </div>

                  {/* Comments toggle */}
                  <button
                    type="button"
                    onClick={() => setActiveCommentAlertId(isCommentOpen ? null : alert.id)}
                    className="flex items-center gap-1 text-[10px] text-stone-400 hover:text-white transition cursor-pointer"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>
                      {commentsCount} {isTn ? 'تعليق' : 'avis'}
                    </span>
                  </button>
                </div>

                {/* Inline Comment Drawer */}
                {isCommentOpen && (
                  <div className="pt-2 border-t border-stone-800 space-y-2">
                    {(alert.comments || []).length > 0 && (
                      <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                        {(alert.comments || []).map((comm) => (
                          <div key={comm.id} className="bg-[#14100D] p-1.5 rounded text-[11px] text-stone-300">
                            <span className="font-bold text-amber-400 mr-1.5">{comm.authorName}:</span>
                            <span>{comm.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={commentInputText}
                        onChange={(e) => setCommentInputText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(alert.id);
                        }}
                        placeholder={isTn ? 'أضف تعليقك أو معلومة جديدة...' : 'Ajouter une précision...'}
                        className="flex-1 px-2 py-1 rounded bg-[#14100D] border border-stone-800 text-xs text-white placeholder-stone-500 focus:outline-hidden focus:border-rose-600"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddComment(alert.id)}
                        className="p-1 rounded bg-[#C8102E] text-white hover:bg-rose-700 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="py-8 px-4 text-center rounded-xl bg-[#14100D] border border-dashed border-stone-800">
            <div className="w-10 h-10 mx-auto rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-center text-xl mb-2">
              🔍
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
              {isTn ? 'لا توجد تنبيهات مطابقة' : 'Aucune alerte correspondante'}
            </h4>
            <button
              type="button"
              onClick={() => {
                setSelectedGov('all');
                setSelectedType('all');
                setSearchQuery('');
              }}
              className="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-stone-800 text-stone-300 hover:text-white transition cursor-pointer"
            >
              {isTn ? 'إعادة ضبط' : 'Réinitialiser'}
            </button>
          </div>
        )}
      </div>

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateAlert}
            className="bg-[#181310] border border-stone-800 rounded-2xl max-w-md w-full p-4 space-y-3 text-stone-100 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-800">
              <h3 className="text-sm font-bold text-white">
                {isTn ? '✍️ نشر تنبيه جديد في المارشي' : '✍️ Nouveau Signalement'}
              </h3>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <label className="text-[10px] text-stone-400 block mb-0.5">Type de signalement</label>
                <div className="grid grid-cols-3 gap-1">
                  {(['rupture', 'high_price', 'good_deal'] as MarketAlertType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormType(t)}
                      className={`py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                        formType === t ? 'bg-[#C8102E] text-white' : 'bg-stone-900 text-stone-400'
                      }`}
                    >
                      {t === 'rupture' ? '🛑 Rupture' : t === 'high_price' ? '📈 Prix élevé' : '💡 Bon plan'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-stone-400 block mb-0.5">Ingrédient / Produit</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Semoule, Huile d'olive, Piment..."
                  value={formIngredient}
                  onChange={(e) => setFormIngredient(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-[#14100D] border border-stone-800 text-white text-xs focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-stone-400 block mb-0.5">Gouvernorat</label>
                  <select
                    value={formGov}
                    onChange={(e) => setFormGov(e.target.value)}
                    className="w-full px-2 py-1.5 rounded bg-[#14100D] border border-stone-800 text-stone-300 text-xs focus:outline-hidden"
                  >
                    {TUNISIAN_GOVERNORATES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-stone-400 block mb-0.5">Ville / Quartier</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ariana, Marsa, Lafayette..."
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#14100D] border border-stone-800 text-white text-xs focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-stone-400 block mb-0.5">Lieu / Magasin</label>
                  <input
                    type="text"
                    placeholder="Ex: Marché Central, Carrefour..."
                    value={formStore}
                    onChange={(e) => setFormStore(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#14100D] border border-stone-800 text-white text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-stone-400 block mb-0.5">Prix constaté (DT)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Optionnel"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#14100D] border border-stone-800 text-white text-xs focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-stone-400 block mb-0.5">Commentaire / Précision</label>
                <textarea
                  rows={2}
                  placeholder="Détails pour aider les familles..."
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-[#14100D] border border-stone-800 text-white text-xs focus:outline-hidden resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-800">
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-stone-400 hover:text-white bg-stone-900 border border-stone-800 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#C8102E] hover:bg-rose-700 cursor-pointer"
              >
                Publier l'alerte
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
