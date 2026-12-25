import React, { useState } from 'react';
import { AppLink } from './AppLink';
import { CheckCircle2, FileText, Globe2, Info, Mail, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => (
  <article className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5 text-sm text-slate-300 leading-relaxed">
    <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest">
      <Info className="w-4 h-4" />
      <span>HAKKIMIZDA</span>
    </div>
    <h2 className="text-2xl sm:text-3xl font-black text-white">
      Nereye Nereden Nedir?
    </h2>
    <p>
      <strong>Nereye Nereden</strong> (nereyenereden.com.tr), Türkiye'nin 81 ili ile yakın çevresindeki komşu ülke
      şehirleri arasında mesafe, tahmini seyahat süresi, yakıt maliyeti ve karbon salımını hızlı, anlaşılır ve ücretsiz
      olarak hesaplamak amacıyla oluşturulmuş bağımsız bir yol ve seyahat rehberi platformudur.
    </p>
    <p>
      Sadece anlık hesaplama aracı sunmakla yetinmeyip sürücülerin gerçekten işine yarayan güzergah rehberleri, mola
      durakları, sınır kapısı bilgileri, bölgesel karayolu profilleri ve şeffaf hesaplama metodolojisi yayınlamaya
      özen gösteriyoruz.
    </p>

    <h3 className="text-xl font-black text-white pt-2">Kullandığımız Veri Kaynakları</h3>
    <ul className="list-disc list-inside space-y-1.5">
      <li><strong>OpenStreetMap:</strong> Sokak ve karayolu altlık haritaları.</li>
      <li><strong>OSRM (Open Source Routing Machine):</strong> Canlı karayolu güzergah ve mesafe hesaplama motoru.</li>
      <li><strong>CartoDB & Esri World Imagery:</strong> Karanlık tema ve uydu harita katmanları.</li>
      <li><strong>Açık Coğrafi Koordinatlar:</strong> İl merkezleri ve komşu şehirlerin konum verileri.</li>
    </ul>

    <h3 className="text-xl font-black text-white pt-2">Yayın ve Doğruluk İlkelerimiz</h3>
    <p>
      İçeriklerimizde yer alan kilometre ve süre bilgileri düzenli olarak gözden geçirilir; ancak trafik yoğunluğu,
      yol yapım çalışmaları, hava durumu ve sınır kapılarındaki bekleme süreleri anlık olarak değişebildiğinden tüm
      veriler bilgilendirme ve ön planlama amacıyla sunulur. Hata veya güncelleme önerilerinizi{' '}
      <AppLink to="/iletisim" className="text-blue-400 underline hover:text-blue-300">
        İletişim sayfamız
      </AppLink>{' '}
      üzerinden bize iletebilirsiniz.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
      <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
        <Globe2 className="w-5 h-5 text-emerald-400 mb-2" />
        <div className="font-bold text-white mb-1">81 İl + Komşu Ülkeler</div>
        <div className="text-slate-400">Yurt içi ve sınır ötesi kapsamlı rota desteği.</div>
      </div>
      <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
        <ShieldCheck className="w-5 h-5 text-blue-400 mb-2" />
        <div className="font-bold text-white mb-1">Gizlilik Odaklı</div>
        <div className="text-slate-400">Arama yaptığınız rotalar sunucularımızda saklanmaz.</div>
      </div>
      <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
        <FileText className="w-5 h-5 text-amber-400 mb-2" />
        <div className="font-bold text-white mb-1">Özgün Rehber İçeriği</div>
        <div className="text-slate-400">Güzergah bazlı gerçekçi sürüş ve mola tavsiyeleri.</div>
      </div>
    </div>
  </article>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Genel Öneri / Geri Bildirim');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Nereye Nereden] ${topic} - ${name}`);
    const body = encodeURIComponent(`Gönderen: ${name} (${email})\n\nMesaj:\n${message}`);
    window.location.href = `mailto:iletisim@nereyenereden.com.tr?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4 text-sm text-slate-300 leading-relaxed">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
          <Mail className="w-4 h-4" />
          <span>İLETİŞİM</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">Bize Ulaşın</h2>
        <p>
          Sitedeki bir rota bilgisinde güncelleme fark ettiyseniz, yeni bir güzergah rehberi eklenmesini istiyorsanız
          veya reklam/iş birliği konularında görüşmek isterseniz aşağıdaki kanallardan bizimle iletişime geçebilirsiniz.
        </p>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2 mt-2">
          <div className="text-xs font-bold text-slate-400 uppercase">E-posta Adresi</div>
          <a
            href="mailto:iletisim@nereyenereden.com.tr"
            className="font-mono text-sm font-bold text-blue-400 hover:text-blue-300 break-all"
          >
            iletisim@nereyenereden.com.tr
          </a>
          <p className="text-xs text-slate-400 pt-2 border-t border-slate-800">
            Mesajlara genellikle 1-3 iş günü içerisinde yanıt verilmektedir.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-xs text-slate-400 space-y-1">
          <div className="font-bold text-white">Veri Düzeltme Talepleri</div>
          <p>
            Bir güzergahtaki kilometre veya mola bilgisini bildirmek için lütfen kalkış/varış şehirlerini ve
            kullandığınız karayolu kodunu (ör. O-4, D400) mesajınıza ekleyin.
          </p>
        </div>
      </section>

      <section className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <h3 className="text-xl font-black text-white mb-4">İletişim Formu</h3>
        {submitted && (
          <div className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              E-posta uygulamanız mesajınızla birlikte açılmak üzere hazırlandı. Açılmazsa doğrudan{' '}
              <strong>iletisim@nereyenereden.com.tr</strong> adresine e-posta gönderebilirsiniz.
            </span>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-slate-300 font-semibold mb-1.5">
                Ad Soyad
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adınız Soyadınız"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-slate-300 font-semibold mb-1.5">
                E-posta
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-slate-300 font-semibold mb-1.5">
              Konu
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
            >
              <option>Genel Öneri / Geri Bildirim</option>
              <option>Rota / Mesafe Düzeltme Talebi</option>
              <option>Reklam & İş Birliği</option>
              <option>Gizlilik / KVKK Başvurusu</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-slate-300 font-semibold mb-1.5">
              Mesajınız
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Görüş, öneri veya bildiriminizi buraya yazabilirsiniz..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors"
          >
            E-posta Uygulamasında Gönder
          </button>
        </form>
      </section>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <article className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5 text-sm text-slate-300 leading-relaxed">
    <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest">
      <ShieldCheck className="w-4 h-4" />
      <span>YASAL BİLGİLENDİRME</span>
    </div>
    <h2 className="text-2xl sm:text-3xl font-black text-white">Gizlilik Politikası</h2>
    <p className="text-xs text-slate-400">Son güncelleme: 2026</p>

    <p>
      <strong>Nereye Nereden</strong> (nereyenereden.com.tr) olarak ziyaretçilerimizin gizliliğine önem veriyoruz.
      Bu sayfa, sitemizi kullandığınızda hangi teknik verilerin nasıl işlendiğini, çerezlerin kullanım amaçlarını ve
      haklarınızı açıklamaktadır.
    </p>

    <h3 className="text-lg font-bold text-white">1. Mesafe Hesaplamaları ve Kişisel Veriler</h3>
    <p>
      Sitemizdeki şehir seçimi, mesafe, süre ve yakıt hesaplamaları doğrudan tarayıcınızda (istemci tarafında) yapılır.
      Bu hesaplamalar için üyelik, ad-soyad, telefon numarası veya cihaz GPS izni talep edilmez; seçtiğiniz rotalar
      sunucularımızda depolanmaz.
    </p>

    <h3 className="text-lg font-bold text-white">2. Çerezler (Cookies) ve Google AdSense</h3>
    <p>
      Sitemiz, ücretsiz olarak sürdürülebilmesi amacıyla Google AdSense reklam hizmetinden yararlanabilir. Google dahil
      üçüncü taraf satıcılar, kullanıcının bu web sitesine veya diğer web sitelerine yaptığı önceki ziyaretlere dayalı
      olarak reklam sunmak için çerezler kullanabilir.
    </p>
    <p>
      Google'ın reklam çerezlerini kullanması, kendisinin ve iş ortaklarının kullanıcılarımıza sitemize ve internet'teki
      diğer sitelere yaptıkları ziyaretlere dayalı reklamlar sunmasına olanak tanır. Kullanıcılar,{' '}
      <a
        href="https://www.google.com/settings/ads"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 underline hover:text-blue-300"
      >
        Google Reklam Ayarları
      </a>{' '}
      sayfasını ziyaret ederek kişiselleştirilmiş reklamcılığı devre dışı bırakabilir. Ayrıca tarayıcı ayarlarınızdan
      çerezleri silebilir veya engelleyebilirsiniz.
    </p>

    <h3 className="text-lg font-bold text-white">3. Üçüncü Taraf Harita ve Yönlendirme Servisleri</h3>
    <p>
      Harita görsellerini ve gerçek karayolu rotasını oluşturmak için OpenStreetMap, CartoDB, Esri World Imagery,
      OpenTopoMap ve OSRM servislerine standart HTTP istekleri gönderilir. Bu sağlayıcılar teknik olarak IP adresinizi
      ve tarayıcı başlık bilgisini kendi gizlilik politikaları çerçevesinde işleyebilir.
    </p>

    <h3 className="text-lg font-bold text-white">4. KVKK ve Kullanıcı Hakları</h3>
    <p>
      6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki sorularınız veya iletişim formundan kendi
      isteğinizle ilettiğiniz bilgilerle ilgili talepleriniz için{' '}
      <a href="mailto:iletisim@nereyenereden.com.tr" className="text-blue-400 underline">
        iletisim@nereyenereden.com.tr
      </a>{' '}
      adresine yazabilirsiniz.
    </p>

    <h3 className="text-lg font-bold text-white">5. Politika Güncellemeleri</h3>
    <p>
      Bu gizlilik politikası yasal gereklilikler veya hizmet güncellemeleri doğrultusunda zaman zaman revize edilebilir.
      Güncel sürüm her zaman bu sayfada yayınlanır.
    </p>
  </article>
);

export const TermsPage: React.FC = () => (
  <article className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5 text-sm text-slate-300 leading-relaxed">
    <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest">
      <FileText className="w-4 h-4" />
      <span>YASAL BİLGİLENDİRME</span>
    </div>
    <h2 className="text-2xl sm:text-3xl font-black text-white">Kullanım Koşulları</h2>
    <p className="text-xs text-slate-400">Son güncelleme: 2026</p>

    <p>
      <strong>nereyenereden.com.tr</strong> web sitesini ziyaret ederek veya sitedeki araç ve rehberleri kullanarak
      aşağıdaki koşulları kabul etmiş sayılırsınız.
    </p>

    <h3 className="text-lg font-bold text-white">1. Hizmetin Amacı ve Niteliği</h3>
    <p>
      Nereye Nereden; mesafe, tahmini seyahat süresi, yakıt masrafı, karbon salımı ve güzergah bilgileri sunan bir
      ön bilgilendirme platformudur. Sunulan hiçbir veri resmi navigasyon, gümrük danışmanlığı veya kesin ulaşım
      taahhüdü yerine geçmez.
    </p>

    <h3 className="text-lg font-bold text-white">2. Doğruluk ve Sorumluluk Sınırı</h3>
    <p>
      Anlık trafik kazaları, yol yapım çalışmaları, hava koşulları, feribot tarifeleri, akaryakıt fiyat değişimleri
      ve sınır kapılarındaki yoğunluklar nedeniyle gerçek mesafe, süre ve maliyetler sitede hesaplanan değerlerden
      farklılık gösterebilir. Bu farklılıklardan doğabilecek gecikme veya zararlardan platform sorumlu tutulamaz.
    </p>

    <h3 className="text-lg font-bold text-white">3. Fikri Mülkiyet</h3>
    <p>
      Sitenin tasarımı, özgün rota rehberi metinleri, bileşen yapısı ve marka kimliği Nereye Nereden'e aittir.
      İzinsiz toplu kopyalama ve yeniden yayınlama yapılamaz. Harita altlıkları ise ilgili açık kaynak ve lisans
      koşulları (© OpenStreetMap katkıda bulunanları, © CARTO, Esri) çerçevesinde atıfla gösterilir.
    </p>

    <h3 className="text-lg font-bold text-white">4. Dış Bağlantılar</h3>
    <p>
      Platformda yer alan üçüncü taraf web sitesi bağlantılarının (ör. Google Reklam Ayarları veya açık harita
      sağlayıcıları) içerik ve gizlilik uygulamalarından ilgili siteler sorumludur.
    </p>

    <h3 className="text-lg font-bold text-white">5. İletişim</h3>
    <p>
      Kullanım koşulları hakkındaki sorularınız için{' '}
      <AppLink to="/iletisim" className="text-blue-400 underline">
        İletişim sayfasını
      </AppLink>{' '}
      ziyaret edebilir veya <strong>iletisim@nereyenereden.com.tr</strong> adresine e-posta gönderebilirsiniz.
    </p>
  </article>
);
