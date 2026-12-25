import React from 'react';
import { type RouteGuide, ROUTE_GUIDES } from '../data/routeGuides';
import { AppLink } from './AppLink';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Clock,
  Coffee,
  Fuel,
  MapPin,
  Navigation,
  Route,
  ShieldCheck,
} from 'lucide-react';

interface RouteGuideDetailPageProps {
  guide: RouteGuide;
}

export const RouteGuideDetailPage: React.FC<RouteGuideDetailPageProps> = ({ guide }) => {
  const related = ROUTE_GUIDES.filter((r) => r.slug !== guide.slug).slice(0, 4);
  const estFuelLiters = Math.round((guide.roadKm / 100) * 6.8 * 10) / 10;
  const estFuelCost = Math.round(estFuelLiters * 43.5);

  return (
    <article className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 px-1">
        <AppLink
          to="/rotalar"
          className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Rota Rehberleri</span>
        </AppLink>
        <span>
          {guide.category === 'international' ? 'Sınır Ötesi Güzergah' : 'Yurt İçi Güzergah'}
        </span>
      </div>

      <header className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3">
          <Route className="w-4 h-4" />
          <span>{guide.originName} → {guide.destName}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-white mb-4 leading-tight">
          {guide.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
          {guide.summary}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <div className="text-[11px] text-slate-400 font-semibold mb-1">KARAYOLU</div>
            <div className="text-2xl font-black text-white">~{guide.roadKm} km</div>
            <div className="text-[11px] text-slate-500 mt-1">Kuş uçuşu: {guide.directKm} km</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <div className="text-[11px] text-slate-400 font-semibold mb-1 flex items-center gap-1">
              <Car className="w-3.5 h-3.5 text-emerald-400" /> OTOMOBİL
            </div>
            <div className="text-base sm:text-lg font-black text-emerald-400">{guide.estimatedDrive}</div>
            <div className="text-[11px] text-slate-500 mt-1">Trafik durumuna göre</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <div className="text-[11px] text-slate-400 font-semibold mb-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-400" /> OTOBÜS
            </div>
            <div className="text-base sm:text-lg font-black text-blue-400">{guide.estimatedBus}</div>
            <div className="text-[11px] text-slate-500 mt-1">Mola süreleri dahil</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <div className="text-[11px] text-slate-400 font-semibold mb-1 flex items-center gap-1">
              <Fuel className="w-3.5 h-3.5 text-amber-400" /> ÖRNEK YAKIT
            </div>
            <div className="text-base sm:text-lg font-black text-amber-400">
              ~{estFuelCost.toLocaleString('tr-TR')} ₺
            </div>
            <div className="text-[11px] text-slate-500 mt-1">{estFuelLiters} L (6,8 L/100 km)</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <AppLink
            to={`/?from=${guide.originId}&to=${guide.destId}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-blue-600/20"
          >
            <Navigation className="w-4 h-4" />
            <span>Bu Rotayı Canlı Haritada Hesapla</span>
          </AppLink>
          <AppLink
            to="/mesafe-cetveli"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>81 İl Mesafe Cetveline Git</span>
          </AppLink>
        </div>
      </header>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <MapPin className="w-5 h-5 text-rose-400" />
          <span>Güzergah ve Yol Profili</span>
        </h3>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          {guide.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <div className="font-bold text-white mb-2">Kullanılan Ana Yollar</div>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {guide.highways.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            {guide.borderGate && (
              <div className="mt-3 pt-3 border-t border-slate-800 text-emerald-300">
                <strong>Sınır Kapısı:</strong> {guide.borderGate}
              </div>
            )}
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="font-bold text-white">Ücretli Geçiş ve Ulaşım Notu</div>
            <p className="text-slate-300 leading-relaxed">{guide.tollInfo}</p>
            <p className="text-slate-400 text-xs pt-2 border-t border-slate-800">
              <strong>Hava Yolu Notu:</strong> {guide.estimatedFlight}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 border border-white/10">
          <h3 className="text-lg font-black text-white mb-4 flex items-center gap-2">
            <Coffee className="w-5 h-5 text-amber-400" />
            <span>Önerilen Mola ve Dinlenme Noktaları</span>
          </h3>
          <div className="space-y-3">
            {guide.restStops.map((stop, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white text-sm">{stop.name}</span>
                  <span className="text-[11px] font-semibold text-blue-400">{stop.kmMark}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{stop.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Sürüş Güvenliği ve İpuçları</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {guide.drivingTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>En Uygun Dönem</span>
            </div>
            <p className="text-slate-300 leading-relaxed">{guide.bestSeason}</p>
            <div className="pt-2 border-t border-slate-800 text-slate-300">
              <strong className="text-white">Alternatif Güzergah:</strong> {guide.alternativeRoute}
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 border border-white/10">
        <h3 className="text-lg font-black text-white mb-4">Diğer Popüler Rota Rehberleri</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {related.map((item) => (
            <AppLink
              key={item.slug}
              to={`/rota/${item.slug}`}
              className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-colors flex items-center justify-between gap-2"
            >
              <div>
                <div className="text-xs font-bold text-white">
                  {item.originName} → {item.destName}
                </div>
                <div className="text-[11px] text-slate-400">~{item.roadKm} km</div>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-400 shrink-0" />
            </AppLink>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-slate-500 px-2 leading-relaxed">
        Not: Bu rehberdeki mesafe, süre ve yakıt değerleri bilgilendirme ve ön planlama amacıyla hazırlanmıştır.
        Yakıt hesabı örnek olarak 6,8 L/100 km tüketim ve 43,50 TL/L fiyatı üzerinden gösterilmiştir. Güncel yol durumu,
        ücretli geçiş tarifeleri ve sınır geçiş şartları için yola çıkmadan önce ilgili resmi kurum duyurularını kontrol ediniz.
      </p>
    </article>
  );
};
