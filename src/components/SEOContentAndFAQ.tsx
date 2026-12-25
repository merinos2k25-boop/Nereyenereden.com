import React from 'react';
import { REGIONAL_GUIDES, ROUTE_GUIDES, SITE_FAQS } from '../data/routeGuides';
import { AppLink } from './AppLink';
import { ArrowRight, BookOpen, Car, Fuel, Globe2, HelpCircle, MapPin, Navigation, ShieldCheck } from 'lucide-react';

export const SEOContentAndFAQ: React.FC = () => {
  return (
    <section className="mt-12 space-y-8">
      {/* Popular Routes Table with Real Links */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-widest mb-2">
              <Navigation className="w-4 h-4 text-rose-400" />
              <span>POPÜLER ROTALAR VE SÜRÜŞ REHBERLERİ</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Türkiye ve Komşu Ülkelerde En Çok Araştırılan Güzergahlar
            </h2>
          </div>
          <AppLink
            to="/rotalar"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Tüm Rehberleri Gör</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-900 text-slate-400 font-semibold uppercase text-[11px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Güzergah</th>
                <th className="px-4 py-3">Ana Yol / Sınır Kapısı</th>
                <th className="px-4 py-3 text-right">Yaklaşık Mesafe</th>
                <th className="px-4 py-3 text-right">Tahmini Sürüş</th>
                <th className="px-4 py-3 text-center">Rehber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {ROUTE_GUIDES.map((r) => (
                <tr key={r.slug} className="hover:bg-slate-900/60 transition-colors text-slate-300">
                  <td className="px-4 py-3 font-bold text-white whitespace-nowrap">
                    {r.originName} → {r.destName}
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    {r.borderGate ? r.borderGate.split(' ')[0] + ' • ' + r.highways[0] : r.highways[0]}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-blue-400 whitespace-nowrap">
                    ~{r.roadKm} km
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-400 whitespace-nowrap">
                    {r.estimatedDrive}
                  </td>
                  <td className="px-4 py-3 text-center whitespace-nowrap">
                    <AppLink
                      to={`/rota/${r.slug}`}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 underline"
                    >
                      İncele
                    </AppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500 mt-3">
          * Mesafeler ve süreler olağan yol koşullarına göre yaklaşık değerlerdir. Trafik, mevsim ve sınır yoğunluğu süreyi etkileyebilir.
        </p>
      </div>

      {/* Editorial Guide Overview */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>BİLGİ REHBERİ</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white mb-4">
          Türkiye ve Komşu Ülkeler Arası Mesafe ve Rota Planlama Rehberi
        </h2>
        <div className="text-slate-300 text-xs sm:text-sm leading-relaxed space-y-4">
          <p>
            <strong>Nereye Nereden</strong>, seyahat planlayan sürücüler, yolcular ve gezginler için hazırlanmış kapsamlı
            bir rota ve mesafe analiz platformudur. Türkiye'nin Adana'dan Zonguldak'a kadar tüm 81 ili ile Yunanistan,
            Bulgaristan, Romanya, Gürcistan, Ermenistan, Azerbaycan, İran, Irak, Suriye, Kıbrıs, Lübnan ve Mısır'daki
            büyük şehirler arasında anlık karayolu ve kuş uçuşu mesafesi hesaplayabilirsiniz.
          </p>
          <p>
            Sitemiz yalnızca kilometre bilgisini değil; otomobil, otobüs, uçak, tren ve yürüyüş seçeneklerine göre
            tahmini seyahat sürelerini, özelleştirilebilir yakıt maliyeti simülasyonunu (litre ve ₺) ve ulaşım moduna
            göre ortalama karbon salımını (CO2 kg) şeffaf bir metodolojiyle sunar.
          </p>
          <p>
            Hesaplama araçlarının yanı sıra her popüler güzergah için otoyol ve ücretsiz alternatif karşılaştırmaları,
            önerilen dinlenme tesisleri, sınır kapısı evrak listeleri ve mevsimsel sürüş uyarıları içeren özgün rehber
            sayfaları yayınlıyoruz.{' '}
            <AppLink to="/rehber" className="text-blue-400 underline hover:text-blue-300 font-semibold">
              Yolculuk ve Metodoloji Rehberimizi
            </AppLink>{' '}
            inceleyerek tüm formül ve güvenlik tavsiyelerini okuyabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800 text-xs">
          <div className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <MapPin className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-1">81 İl + 29 Komşu Şehir</div>
              <div className="text-slate-400">Türkiye'nin tüm illeri ve yakın çevredeki ülkelerin başlıca merkezleri.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <Fuel className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-1">Özelleştirilebilir Yakıt Hesabı</div>
              <div className="text-slate-400">Aracınızın L/100 km tüketimi ve güncel pompa fiyatıyla tahmini maliyet.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <Car className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-1">5 Ulaşım Modu</div>
              <div className="text-slate-400">Otomobil, otobüs, uçak, tren ve yürüyüş için ayrı süre ve CO2 hesabı.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-1">Açık Veri & OSRM</div>
              <div className="text-slate-400">OpenStreetMap ve OSRM ile şeffaf, canlı karayolu çizimleri.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Profiles */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
          <Globe2 className="w-4 h-4 text-emerald-400" />
          <span>TÜRKİYE BÖLGELER ARASI MESAFE REHBERİ</span>
        </div>
        <h2 className="text-xl font-black text-white mb-5">
          Türkiye'nin 7 Coğrafi Bölgesinde Karayolu Profili
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {REGIONAL_GUIDES.map((reg) => (
            <div key={reg.name} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">
                {reg.emoji} {reg.name}
              </div>
              <p>{reg.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80 text-[11px] text-blue-300">
                {reg.examples.map((ex, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fully visible crawlable FAQ section */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>SIKÇA SORULAN SORULAR (SSS)</span>
        </div>
        <h2 className="text-xl font-black text-white mb-6">
          Mesafe ve Rota Hesaplama Hakkında Merak Edilenler
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SITE_FAQS.map((faq, idx) => (
            <article
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2"
            >
              <h3 className="text-sm font-bold text-white">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
