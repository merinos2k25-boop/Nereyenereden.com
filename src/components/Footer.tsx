import React from 'react';
import { AppLink } from './AppLink';
import { ROUTE_GUIDES } from '../data/routeGuides';
import { Heart, Navigation } from 'lucide-react';

export const Footer: React.FC = () => {
  const featuredGuides = ROUTE_GUIDES.slice(0, 6);

  return (
    <footer className="w-full border-t border-white/10 bg-slate-950/90 text-slate-400 py-10 mt-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <AppLink to="/" className="inline-flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-blue-600">
                <Navigation className="w-4 h-4 text-white transform -rotate-45" />
              </div>
              <span className="text-white font-black text-base">Nereye Nereden</span>
            </AppLink>
            <p className="text-slate-400 leading-relaxed">
              Türkiye'nin 81 ili ve komşu ülke şehirleri arasında mesafe, sürüş süresi, yakıt maliyeti ve detaylı
              güzergah rehberi sunan bağımsız seyahat planlama platformu.
            </p>
            <div className="text-slate-500 font-mono text-[11px]">iletisim@nereyenereden.com.tr</div>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px] mb-3">Platform</h3>
            <ul className="space-y-2">
              <li><AppLink to="/" className="hover:text-blue-400 transition-colors">Ana Sayfa & Harita</AppLink></li>
              <li><AppLink to="/rotalar" className="hover:text-blue-400 transition-colors">Popüler Rota Rehberleri</AppLink></li>
              <li><AppLink to="/rehber" className="hover:text-blue-400 transition-colors">Yolculuk & Yakıt Rehberi</AppLink></li>
              <li><AppLink to="/mesafe-cetveli" className="hover:text-blue-400 transition-colors">81 İl Mesafe Cetveli</AppLink></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px] mb-3">Öne Çıkan Rotalar</h3>
            <ul className="space-y-2">
              {featuredGuides.map((g) => (
                <li key={g.slug}>
                  <AppLink to={`/rota/${g.slug}`} className="hover:text-blue-400 transition-colors">
                    {g.originName} → {g.destName} (~{g.roadKm} km)
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px] mb-3">Kurumsal & Yasal</h3>
            <ul className="space-y-2">
              <li><AppLink to="/hakkimizda" className="hover:text-blue-400 transition-colors">Hakkımızda</AppLink></li>
              <li><AppLink to="/iletisim" className="hover:text-blue-400 transition-colors">İletişim</AppLink></li>
              <li><AppLink to="/gizlilik-politikasi" className="hover:text-blue-400 transition-colors">Gizlilik Politikası</AppLink></li>
              <li><AppLink to="/kullanim-kosullari" className="hover:text-blue-400 transition-colors">Kullanım Koşulları</AppLink></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div>© {new Date().getFullYear()} Nereye Nereden (nereyenereden.com.tr). Tüm hakları saklıdır.</div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>OpenStreetMap & OSRM açık verileriyle</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};
