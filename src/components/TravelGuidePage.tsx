import React from 'react';
import { BORDER_GATES, REGIONAL_GUIDES, SITE_FAQS } from '../data/routeGuides';
import { AppLink } from './AppLink';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Fuel,
  Globe2,
  HelpCircle,
  Leaf,
  ShieldCheck,
} from 'lucide-react';

export const TravelGuidePage: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>KAPSAMLI YOLCULUK & METODOLOJİ REHBERİ</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
          Karayolu Mesafe Hesaplama, Yakıt Tasarrufu ve Sınır Geçiş Rehberi
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
          Doğru bir seyahat planı yalnızca iki şehir arasındaki kilometreyi bilmekten ibaret değildir.
          Gerçekçi varış süresi tahmini, aracınıza uygun yakıt bütçesi, mevsimsel yol riskleri ve sınır ötesi
          yolculuklarda gereken belgeler bir araya geldiğinde güvenli ve ekonomik bir yolculuk ortaya çıkar.
          Bu sayfada Nereye Nereden'in hesaplama mantığını ve Türkiye ile komşu ülkelerde sürüş için temel
          bilgileri ayrıntılı biçimde derledik.
        </p>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <Calculator className="w-5 h-5 text-cyan-400" />
          <span>1. Mesafe, Süre ve Maliyet Hesaplama Metodolojisi</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-base">Kuş Uçuşu vs. Gerçek Karayolu Mesafesi</h4>
            <p>
              Harita üzerinde iki koordinat arasındaki en kısa yay uzunluğu <strong>Haversine formülü</strong> ile
              hesaplanır. Ancak dağlar, göller, boğazlar ve otoyol kıvrımları nedeniyle gerçek sürüş mesafesi her zaman
              daha uzundur. Bu nedenle sitemiz öncelikle açık kaynaklı <strong>OSRM (Open Source Routing Machine)</strong>
              motorundan gerçek yol geometrisini ister. Bağlantı sağlanamadığında Haversine mesafesine ortalama <strong>1,26</strong>
              kıvrım katsayısı uygulanır.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-base">Ulaşım Modlarına Göre Süre Varsayımları</h4>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Otomobil:</strong> OSRM sürüş süresi (yedek modda ~90 km/s ortalama).</li>
              <li><strong>Otobüs:</strong> Karayolu süresinin 1,2 katı + her 4 saatte 45 dk mola.</li>
              <li><strong>Uçak:</strong> Kuş uçuşu 780 km/s + 90 dk havalimanı/güvenlik payı.</li>
              <li><strong>Tren:</strong> ~110 km/s karma ortalama hız varsayımı.</li>
              <li><strong>Yürüyüş:</strong> ~5 km/s standart yürüyüş temposu.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <Fuel className="w-5 h-5 text-amber-400" />
          <span>2. Yakıt Maliyeti ve Karbon Ayak İzi (CO2) Hesabı</span>
        </h3>
        <div className="text-sm text-slate-300 leading-relaxed space-y-3">
          <p>
            Yakıt masrafı tahmini için temel formül şudur:{' '}
            <code className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
              Toplam Litre = (Mesafe / 100) × Tüketim (L/100 km)
            </code>{' '}
            ve ardından{' '}
            <code className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
              Maliyet (TL) = Toplam Litre × Litre Fiyatı
            </code>.
          </p>
          <p>
            Örneğin 450 km'lik İstanbul-Ankara yolculuğunda 100 km'de 6,5 litre yakıt tüketen bir araç yaklaşık
            <strong> 29,3 litre</strong> yakıt harcar. Şehir içi sıkışık trafik, yüksek hız (120 km/s üzeri), klima
            kullanımı, araç yükü ve tırmanışlı güzergahlar gerçek tüketimi %10-25 oranında artırabilir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sabit Hız & Yumuşak İvmelenme</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Otoyolda ani gaz ve fren hareketlerinden kaçınmak, 90-110 km/s bandında sabit sürüş yapmak ciddi yakıt tasarrufu sağlar.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Lastik Basıncı ve Yük Dengesi</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Yola çıkmadan üretici değerine göre lastik basıncını ayarlamak ve gereksiz tavan yükünü azaltmak tüketimi düşürür.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <Leaf className="w-4 h-4 text-cyan-400" />
              <span>CO2 Karşılaştırması</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Toplu taşıma ve tren, kişi başı karbon salımını bireysel otomobil ve kısa mesafe uçuşlara göre büyük ölçüde azaltır.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-emerald-400" />
          <span>3. Türkiye'nin Komşu Ülkelere Açılan Başlıca Sınır Kapıları</span>
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Kendi aracıyla komşu ülkelere seyahat edecek sürücülerin sınır kapısı yoğunluğunu, pasaport/vize şartlarını,
          Uluslararası Trafik Sigortası (Yeşil Sigorta) ve ilgili ülkenin yol geçiş ücreti (ör. Bulgaristan e-vinyet)
          kurallarını önceden kontrol etmesi gerekir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-900 text-slate-400 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Sınır Kapısı</th>
                <th className="px-4 py-3">Ülke</th>
                <th className="px-4 py-3">Bulunduğu İl</th>
                <th className="px-4 py-3">Genel Kullanım Notu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {BORDER_GATES.map((gate) => (
                <tr key={gate.name} className="hover:bg-slate-900/60 text-slate-300">
                  <td className="px-4 py-3 font-bold text-white">{gate.name}</td>
                  <td className="px-4 py-3">{gate.country}</td>
                  <td className="px-4 py-3">{gate.city}</td>
                  <td className="px-4 py-3">{gate.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-400" />
          <span>4. Uzun Yol Öncesi Güvenlik Kontrol Listesi</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300">
          {[
            'Lastik diş derinliği, stepne ve tüm lastiklerin soğuk hava basıncını kontrol edin.',
            'Motor yağı, soğutma suyu, fren hidroliği ve cam suyu seviyelerini gözden geçirin.',
            'Kış aylarında kış lastiği, zincir, çekme halatı ve buz kazıyıcı bulundurun.',
            'Trafik seti, reflektör, yangın söndürücü ve ilk yardım çantasının tarihlerini kontrol edin.',
            'HGS bakiyenizin güzergah üzerindeki ücretli köprü ve otoyollara yettiğinden emin olun.',
            'Her 2 saatlik sürüş sonrasında en az 15 dakikalık dinlenme molası planlayın.',
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
        <h3 className="text-xl font-black text-white">5. Türkiye'nin 7 Coğrafi Bölgesi Karayolu Profili</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
          {REGIONAL_GUIDES.map((reg) => (
            <div key={reg.name} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-base">
                {reg.emoji} {reg.name}
              </div>
              <p className="leading-relaxed">{reg.summary}</p>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80 text-[11px] text-blue-300">
                {reg.examples.map((ex, i) => (
                  <span key={i} className="px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <span>Sıkça Sorulan Sorular</span>
        </h3>
        <div className="space-y-3">
          {SITE_FAQS.map((faq, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
              <h4 className="font-bold text-white text-sm">{faq.q}</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 px-1">
        <AppLink
          to="/"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition-colors"
        >
          Canlı Haritada Rota Hesapla
        </AppLink>
        <AppLink
          to="/rotalar"
          className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition-colors"
        >
          Popüler Rota Rehberlerini Gör
        </AppLink>
      </div>
    </div>
  );
};
