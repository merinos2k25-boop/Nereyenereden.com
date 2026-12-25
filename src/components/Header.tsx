import React from 'react';
import { AppLink } from './AppLink';
import { BookOpen, Compass, Globe2, Home, Info, Mail, MapPin, Navigation, Route, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
}

const NAV_ITEMS = [
  { to: '/', label: 'Ana Sayfa', icon: Home },
  { to: '/rotalar', label: 'Rota Rehberleri', icon: Route },
  { to: '/rehber', label: 'Yolculuk Rehberi', icon: BookOpen },
  { to: '/mesafe-cetveli', label: 'Mesafe Cetveli', icon: Compass },
  { to: '/hakkimizda', label: 'Hakkımızda', icon: Info },
  { to: '/iletisim', label: 'İletişim', icon: Mail },
];

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const isHome = currentPath === '/';

  return (
    <header className="relative z-20 w-full border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-24 bg-gradient-to-r from-blue-600/20 via-indigo-500/30 to-emerald-500/20 blur-3xl pointer-events-none -z-10" />

      {/* Primary navigation bar */}
      <div className="border-b border-white/5 bg-slate-950/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <AppLink to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="p-1.5 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-md shadow-blue-500/20">
              <Navigation className="w-4 h-4 text-white transform -rotate-45" />
            </div>
            <span className="font-black text-white text-sm sm:text-base tracking-tight group-hover:text-blue-300 transition-colors">
              Nereye Nereden
            </span>
          </AppLink>

          <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.to === '/'
                  ? currentPath === '/'
                  : currentPath === item.to ||
                    (item.to === '/rotalar' && currentPath.startsWith('/rota/'));
              return (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </AppLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Hero banner shown fully on Home, compact on inner pages */}
      {isHome && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-medium mb-3 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>Türkiye & Komşu Ülkeler Mesafe, Rota ve Sürüş Rehberi</span>
              <span className="bg-blue-500/20 text-blue-300 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                81 İl + 29 Komşu Şehir
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/30">
                <Navigation className="w-8 h-8 sm:w-10 sm:h-10 text-white transform -rotate-45" />
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200 drop-shadow-sm">
                Nereye Nereden
              </h1>
            </div>

            <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl font-normal leading-relaxed">
              Türkiye'nin 81 ili ve yakın çevresindeki komşu ülkeler arasında canlı harita rotası,
              karayolu mesafesi, tahmini seyahat süresi, yakıt maliyeti ve detaylı güzergah rehberlerini keşfedin.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <AppLink
                to="/mesafe-cetveli"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 text-slate-200 border border-slate-700/60 transition-all shadow-sm font-medium hover:border-blue-500/50"
              >
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>81 İl Mesafe Cetveli</span>
              </AppLink>
              <AppLink
                to="/rotalar"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all font-medium"
              >
                <Route className="w-4 h-4 text-emerald-400" />
                <span>Popüler Rota Rehberleri</span>
              </AppLink>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400">
                <Globe2 className="w-4 h-4 text-emerald-400" />
                <span>OSRM & OpenStreetMap</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>Koordinat Tabanlı Hesaplama</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
