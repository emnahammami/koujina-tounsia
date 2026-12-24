import React, { useState } from 'react';
import { X, MessageCircle, Share2, Copy, Check, Instagram, Facebook, Sparkles, Download } from 'lucide-react';
import { Language } from '../types';
import { soundManager } from '../utils/audio';

interface SocialShareModalProps {
  title: string;
  subtitle?: string;
  shareText: string;
  imageUrl?: string;
  tags?: string[];
  language: Language;
  onClose: () => void;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  title,
  subtitle,
  shareText,
  imageUrl,
  tags = ['#KoujinaTounsia', '#AntiGaspi', '#CuisineTunisienne', '#RecetteFacile'],
  language,
  onClose,
}) => {
  const isTn = language === 'tn';
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'instagram' | 'facebook'>('whatsapp');

  // Partage WhatsApp
  const handleWhatsApp = () => {
    soundManager.playPop(520);
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Partage Facebook
  const handleFacebook = () => {
    soundManager.playPop(520);
    const currentUrl = window.location.href;
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}&quote=${encodeURIComponent(shareText)}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  };

  // Copier pour Story Instagram / Presse-papier
  const handleCopyForInstagram = async () => {
    soundManager.playSuccessChime();
    const instagramCaption = `${title}\n\n${shareText}\n\n${tags.join(' ')}`;
    await navigator.clipboard.writeText(instagramCaption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div
        className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bandeau supérieur aux couleurs de la Tunisie & Méditerranée */}
        <div className="h-1.5 w-full bg-gradient-to-r from-rose-600 via-amber-500 to-sky-600" />

        {/* Modal Header */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-lg">
              📢
            </div>
            <div>
              <h3 className={`text-base sm:text-lg font-black text-stone-900 ${isTn ? "font-['Cairo',sans-serif]" : "font-['Outfit',sans-serif]"}`}>
                {isTn ? 'مشاركة الوصفة مع العائلة والأصحاب' : 'Partage Express sur les Réseaux'}
              </h3>
              <p className="text-xs text-stone-500">WhatsApp • Instagram Story • Facebook</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 space-y-5">
          {/* Tabs des réseaux */}
          <div className="grid grid-cols-3 gap-2 bg-stone-100 p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => setActiveTab('whatsapp')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'whatsapp'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('instagram')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'instagram'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('facebook')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'facebook'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </button>
          </div>

          {/* Contenu de l'onglet actif */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs text-emerald-800">
                  <span>💬 Message WhatsApp formaté et prêt :</span>
                </div>
                <div className="p-3 bg-white rounded-xl text-xs font-mono text-stone-700 whitespace-pre-line max-h-44 overflow-y-auto border border-emerald-150">
                  {shareText}
                </div>
              </div>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm transition cursor-pointer flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{isTn ? 'ابعت توة على الواتساب' : 'Envoyer directement sur WhatsApp'}</span>
              </button>
            </div>
          )}

          {activeTab === 'instagram' && (
            <div className="space-y-4">
              {/* Aperçu de la Story Instagram */}
              <div className="rounded-2xl overflow-hidden border border-stone-200 bg-gradient-to-b from-stone-900 to-stone-950 text-white p-4 relative shadow-md">
                <div className="flex items-center justify-between text-[11px] text-pink-400 font-bold mb-2">
                  <span>📸 STORY INSTAGRAM PRÊTE</span>
                  <span>@KoujinaTounsia</span>
                </div>

                {imageUrl && (
                  <div className="w-full h-36 rounded-xl overflow-hidden mb-3 relative">
                    <img
                      src={imageUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 text-white text-xs font-black drop-shadow-md">
                      {title}
                    </div>
                  </div>
                )}

                <div className="text-xs text-stone-300 font-sans line-clamp-2">
                  {subtitle || shareText.slice(0, 120)}
                </div>

                <div className="mt-2 text-[10px] text-pink-300 font-mono">
                  {tags.join(' ')}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyForInstagram}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black text-sm transition cursor-pointer flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                {copied ? <Check className="w-5 h-5" /> : <Instagram className="w-5 h-5" />}
                <span>
                  {copied
                    ? (isTn ? 'تم النسخ بنجاح ! افتح إنستغرام والصق' : 'Copié ! Ouvrez Instagram et collez en Story')
                    : (isTn ? 'انسخ الستوري لإنستغرام' : 'Copier le texte & tags pour Instagram')}
                </span>
              </button>
            </div>
          )}

          {activeTab === 'facebook' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 space-y-2">
                <div className="font-bold text-xs text-blue-800">
                  <span>Partager sur votre profil ou groupe de cuisine Facebook :</span>
                </div>
                <div className="p-3 bg-white rounded-xl text-xs text-stone-700 line-clamp-4 border border-blue-150">
                  {shareText}
                </div>
              </div>

              <button
                type="button"
                onClick={handleFacebook}
                className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm transition cursor-pointer flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <Facebook className="w-5 h-5" />
                <span>{isTn ? 'انشر على الفايسبوك' : 'Publier sur Facebook'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
