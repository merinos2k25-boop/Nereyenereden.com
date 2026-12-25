import React, { useState, useEffect } from 'react';
import { AppLink } from './AppLink';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'nn_cookie_notice_dismissed_v1';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 max-w-3xl mx-auto">
      <div className="glass-panel rounded-2xl p-4 border border-white/15 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
        <div className="flex items-start gap-2.5 leading-relaxed">
          <Cookie className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            Deneyiminizi iyileştirmek ve reklam hizmetleri (Google AdSense) için çerezler kullanılabilir.
            Detaylı bilgi için{' '}
            <AppLink to="/gizlilik-politikasi" className="text-blue-400 underline hover:text-blue-300">
              Gizlilik Politikası
            </AppLink>{' '}
            sayfamızı inceleyebilirsiniz.
          </p>
        </div>
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shrink-0 transition-colors"
        >
          Anladım
        </button>
      </div>
    </div>
  );
};
