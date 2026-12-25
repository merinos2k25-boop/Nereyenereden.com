import React from 'react';
import { ROUTE_GUIDES } from '../data/routeGuides';
import { AppLink } from './AppLink';
import { ArrowRight, Clock, Globe2, MapPin, Navigation } from 'lucide-react';

export const RouteGuidesPage: React.FC = () => {
  const domestic = ROUTE_GUIDES.filter((r) => r.category === 'domestic');
  const international = ROUTE_GUIDES.filter((r) => r.category === 'international');

  return (
    <div className="space-y-8">
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">
          <Navigation className="w-4 h-4 text-cyan-400" />
          <span>DETAYLI GÜZERGAH ARŞİVİ</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
          Türkiye ve Komşu Ülkeler Rota Rehberleri
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          En sık araştırılan yurt içi ve sınır ötesi güzergahlar için hazırlanan bu rehberlerde; gerçekçi karayolu kilometrelerini,
          ortalama sürüş sürelerini, otoyol ve ücretli geçiş bilgilerini, önerilen mola duraklarını ve mevsimsel sürüş uyarılarını
          bir arada bulabilirsiniz. Her rehberin içinden ilgili rotayı tek tıkla canlı haritada açabilirsiniz.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-black text-white px-1">
          <MapPin className="w-5 h-5 text-rose-400" />
          <h2>Yurt İçi Popüler Karayolu Rotaları ({domestic.length})</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {domestic.map((guide) => (
            <article
              key={guide.slug}
              className="glass-panel glass-card-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-blue-400 mb-2">
                  <span>YURT İÇİ ROTA</span>
                  <span className="bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 rounded-full">
                    ~{guide.roadKm} km
                  </span>
                </div>
                <h3 className="text-lg font-black text-white mb-2">
                  {guide.originName} → {guide.destName}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {guide.summary}
                </p>
                <div className="text-[11px] text-slate-400 space-y-1 mb-4 border-t border-slate-800 pt-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{guide.estimatedDrive}</span>
                  </div>
                  <div className="truncate">
                    <strong className="text-slate-300">Güzergah:</strong> {guide.highways[0]}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <AppLink
                  to={`/rota/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Rehberi Oku</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>
                <AppLink
                  to={`/?from=${guide.originId}&to=${guide.destId}`}
                  className="text-[11px] font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Haritada Aç
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-black text-white px-1">
          <Globe2 className="w-5 h-5 text-emerald-400" />
          <h2>Sınır Ötesi Uluslararası Rotalar ({international.length})</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {international.map((guide) => (
            <article
              key={guide.slug}
              className="glass-panel glass-card-hover rounded-2xl p-5 border border-emerald-500/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400 mb-2">
                  <span>SINIR ÖTESİ</span>
                  <span className="bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    ~{guide.roadKm} km
                  </span>
                </div>
                <h3 className="text-lg font-black text-white mb-2">
                  {guide.originName} → {guide.destName}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {guide.summary}
                </p>
                <div className="text-[11px] text-slate-400 space-y-1 mb-4 border-t border-slate-800 pt-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{guide.estimatedDrive}</span>
                  </div>
                  {guide.borderGate && (
                    <div className="truncate">
                      <strong className="text-slate-300">Sınır Kapısı:</strong> {guide.borderGate}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <AppLink
                  to={`/rota/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>Geçiş Rehberini Oku</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>
                <AppLink
                  to={`/?from=${guide.originId}&to=${guide.destId}`}
                  className="text-[11px] font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Haritada Aç
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
