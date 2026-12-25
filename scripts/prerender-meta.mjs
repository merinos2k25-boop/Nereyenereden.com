import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

const SITE_URL = 'https://nereyenereden.com.tr';
const TODAY = new Date().toISOString().slice(0, 10);

const content = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'data', 'siteContent.json'), 'utf8')
);
const { ROUTE_GUIDES, BORDER_GATES, REGIONAL_GUIDES, SITE_FAQS } = content;

const baseTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function layoutHtml(bodyHtml) {
  return `
  <div class="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col">
    <header style="border-bottom:1px solid rgba(255,255,255,0.1);padding:16px 24px;max-width:1200px;margin:0 auto;width:100%">
      <nav aria-label="Ana menü" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">
        <a href="/" style="color:#fff;font-weight:900;font-size:18px;text-decoration:none">Nereye Nereden</a>
        <div style="display:flex;flex-wrap:wrap;gap:14px;font-size:14px">
          <a href="/" style="color:#cbd5e1;text-decoration:none">Ana Sayfa</a>
          <a href="/rotalar" style="color:#cbd5e1;text-decoration:none">Rota Rehberleri</a>
          <a href="/rehber" style="color:#cbd5e1;text-decoration:none">Yolculuk Rehberi</a>
          <a href="/mesafe-cetveli" style="color:#cbd5e1;text-decoration:none">Mesafe Cetveli</a>
          <a href="/hakkimizda" style="color:#cbd5e1;text-decoration:none">Hakkımızda</a>
          <a href="/iletisim" style="color:#cbd5e1;text-decoration:none">İletişim</a>
        </div>
      </nav>
    </header>
    <main style="max-width:1100px;margin:0 auto;padding:24px;line-height:1.7;width:100%">
      ${bodyHtml}
    </main>
    <footer style="border-top:1px solid rgba(255,255,255,0.1);max-width:1200px;margin:24px auto 0;padding:24px;font-size:13px;color:#94a3b8;width:100%">
      <div style="display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between">
        <span>© ${new Date().getFullYear()} Nereye Nereden (nereyenereden.com.tr) — iletisim@nereyenereden.com.tr</span>
        <div style="display:flex;flex-wrap:wrap;gap:12px">
          <a href="/hakkimizda" style="color:#94a3b8">Hakkımızda</a>
          <a href="/iletisim" style="color:#94a3b8">İletişim</a>
          <a href="/gizlilik-politikasi" style="color:#94a3b8">Gizlilik Politikası</a>
          <a href="/kullanim-kosullari" style="color:#94a3b8">Kullanım Koşulları</a>
        </div>
      </div>
    </footer>
  </div>`;
}

function buildPageHtml({ routePath, title, description, ogType = 'website', jsonLd, bodyHtml }) {
  const canonicalUrl = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
  let html = baseTemplate;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`
  );
  html = html.replace(
    /<meta name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );

  const extraHead = [
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n  ');

  html = html.replace('</head>', `  ${extraHead}\n</head>`);
  html = html.replace('<!--PRERENDER_CONTENT-->', layoutHtml(bodyHtml));

  const outFile =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\//, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  return canonicalUrl;
}

const sitemapEntries = [];

function addEntry(loc, priority = '0.8', changefreq = 'monthly') {
  sitemapEntries.push({ loc, lastmod: TODAY, priority, changefreq });
}

// 1. Home page
{
  const routesRows = ROUTE_GUIDES.map(
    (r) =>
      `<tr><td><a href="/rota/${escapeHtml(r.slug)}" style="color:#60a5fa">${escapeHtml(r.originName)} → ${escapeHtml(r.destName)}</a></td><td>~${r.roadKm} km</td><td>${escapeHtml(r.estimatedDrive)}</td></tr>`
  ).join('');

  const regionsHtml = REGIONAL_GUIDES.map(
    (reg) =>
      `<article><h3>${escapeHtml(reg.name)}</h3><p>${escapeHtml(reg.summary)}</p><p>${reg.examples.map(escapeHtml).join(' • ')}</p></article>`
  ).join('');

  const faqHtml = SITE_FAQS.map(
    (f) => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`
  ).join('');

  const loc = buildPageHtml({
    routePath: '/',
    title: 'Nereye Nereden | Türkiye & Komşu Ülkeler Mesafe, Rota ve Sürüş Rehberi',
    description:
      "Türkiye'nin 81 ili ve komşu ülke şehirleri arasında karayolu mesafesi, kuş uçuşu uzaklık, tahmini süre, yakıt hesabı, canlı harita ve detaylı rota rehberleri.",
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Nereye Nereden',
        url: `${SITE_URL}/`,
        inLanguage: 'tr-TR',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: SITE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    bodyHtml: `
      <article>
        <h1>Nereye Nereden — Türkiye ve Komşu Ülkeler Mesafe ve Rota Rehberi</h1>
        <p>Türkiye'nin 81 ili ile Yunanistan, Bulgaristan, Romanya, Gürcistan, Ermenistan, Azerbaycan, İran, Irak, Suriye, Kıbrıs, Lübnan ve Mısır şehirleri arasında canlı harita rotası, karayolu ve kuş uçuşu mesafesi, tahmini seyahat süresi, yakıt maliyeti ve karbon ayak izi hesaplama platformu.</p>
        <h2>Popüler Karayolu Mesafeleri ve Sürüş Rehberleri</h2>
        <table style="width:100%;border-collapse:collapse">
          <thead><tr><th align="left">Güzergah</th><th align="left">Yaklaşık Mesafe</th><th align="left">Tahmini Sürüş</th></tr></thead>
          <tbody>${routesRows}</tbody>
        </table>
        <h2>Türkiye'nin 7 Coğrafi Bölgesinde Karayolu Profili</h2>
        ${regionsHtml}
        <h2>Sıkça Sorulan Sorular</h2>
        ${faqHtml}
      </article>`,
  });
  addEntry(loc, '1.0', 'weekly');
}

// 2. /rotalar
{
  const listHtml = ROUTE_GUIDES.map(
    (r) =>
      `<article><h2><a href="/rota/${escapeHtml(r.slug)}" style="color:#60a5fa">${escapeHtml(r.title)}</a></h2><p>${escapeHtml(r.summary)}</p><p>Karayolu: ~${r.roadKm} km • Tahmini Sürüş: ${escapeHtml(r.estimatedDrive)}</p></article>`
  ).join('');

  const loc = buildPageHtml({
    routePath: '/rotalar',
    title: 'Popüler Rota Rehberleri | Nereye Nereden',
    description:
      'İstanbul-Ankara, İstanbul-İzmir, İzmir-Antalya, İstanbul-Sofya, İstanbul-Atina ve daha fazla güzergah için detaylı mesafe, otoyol ve sürüş rehberleri.',
    bodyHtml: `
      <article>
        <h1>Türkiye ve Komşu Ülkeler Rota Rehberleri</h1>
        <p>En sık araştırılan yurt içi ve sınır ötesi güzergahlar için gerçekçi karayolu mesafesi, sürüş süresi, otoyol/ücretli geçiş bilgileri, mola noktaları ve sürüş uyarıları.</p>
        ${listHtml}
      </article>`,
  });
  addEntry(loc, '0.9', 'weekly');
}

// 3. Individual /rota/<slug> pages
for (const guide of ROUTE_GUIDES) {
  const loc = buildPageHtml({
    routePath: `/rota/${guide.slug}`,
    title: `${guide.title} | Nereye Nereden`,
    description: guide.metaDescription,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      inLanguage: 'tr-TR',
      mainEntityOfPage: `${SITE_URL}/rota/${guide.slug}`,
      publisher: { '@type': 'Organization', name: 'Nereye Nereden', url: `${SITE_URL}/` },
    },
    bodyHtml: `
      <article>
        <h1>${escapeHtml(guide.title)}</h1>
        <p>${escapeHtml(guide.summary)}</p>
        <ul>
          <li><strong>Yaklaşık Karayolu Mesafesi:</strong> ~${guide.roadKm} km (Kuş uçuşu: ${guide.directKm} km)</li>
          <li><strong>Otomobil Süresi:</strong> ${escapeHtml(guide.estimatedDrive)}</li>
          <li><strong>Otobüs Süresi:</strong> ${escapeHtml(guide.estimatedBus)}</li>
          <li><strong>Ana Yollar:</strong> ${guide.highways.map(escapeHtml).join(', ')}</li>
          ${guide.borderGate ? `<li><strong>Sınır Kapısı:</strong> ${escapeHtml(guide.borderGate)}</li>` : ''}
          <li><strong>Ücretli Geçiş Notu:</strong> ${escapeHtml(guide.tollInfo)}</li>
        </ul>
        <h2>Güzergah ve Yol Profili</h2>
        ${guide.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <h2>Önerilen Mola Noktaları</h2>
        <ul>
          ${guide.restStops.map((s) => `<li><strong>${escapeHtml(s.name)} (${escapeHtml(s.kmMark)}):</strong> ${escapeHtml(s.note)}</li>`).join('')}
        </ul>
        <h2>Sürüş İpuçları ve Güvenlik</h2>
        <ul>
          ${guide.drivingTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
        </ul>
        <p><strong>En Uygun Dönem:</strong> ${escapeHtml(guide.bestSeason)}</p>
        <p><strong>Alternatif Güzergah:</strong> ${escapeHtml(guide.alternativeRoute)}</p>
        <p><a href="/?from=${encodeURIComponent(guide.originId)}&amp;to=${encodeURIComponent(guide.destId)}" style="color:#60a5fa">Bu rotayı canlı haritada aç ve yakıt maliyetini hesapla</a></p>
      </article>`,
  });
  addEntry(loc, '0.8', 'monthly');
}

// 4. /rehber
{
  const gatesRows = BORDER_GATES.map(
    (g) => `<tr><td>${escapeHtml(g.name)}</td><td>${escapeHtml(g.country)}</td><td>${escapeHtml(g.city)}</td><td>${escapeHtml(g.usage)}</td></tr>`
  ).join('');

  const regionsHtml = REGIONAL_GUIDES.map(
    (reg) => `<article><h3>${escapeHtml(reg.name)}</h3><p>${escapeHtml(reg.summary)}</p></article>`
  ).join('');

  const loc = buildPageHtml({
    routePath: '/rehber',
    title: 'Yolculuk, Yakıt Tasarrufu ve Sınır Kapıları Rehberi | Nereye Nereden',
    description:
      'Mesafe hesaplama metodolojisi, yakıt maliyeti ve CO2 formülleri, Türkiye sınır kapıları listesi, uzun yol güvenlik kontrol listesi ve bölgesel karayolu profilleri.',
    bodyHtml: `
      <article>
        <h1>Karayolu Mesafe Hesaplama, Yakıt Tasarrufu ve Sınır Geçiş Rehberi</h1>
        <h2>1. Mesafe, Süre ve Maliyet Hesaplama Metodolojisi</h2>
        <p>Nereye Nereden öncelikle açık kaynaklı OSRM (Open Source Routing Machine) motoruyla gerçek sürüş rotasını hesaplar. Bağlantı kurulamadığında Haversine küresel kuş uçuşu formülü üzerine 1,26 kıvrım katsayısı uygulanır.</p>
        <h2>2. Yakıt Maliyeti ve Karbon Ayak İzi Hesabı</h2>
        <p>Toplam Litre = (Mesafe / 100) × Tüketim (L/100 km). Maliyet (TL) = Toplam Litre × Litre Fiyatı. Karbon salımı ise ulaşım moduna göre kilometre başına ortalama emisyon katsayılarıyla (otomobil ~120 g/km, otobüs ~35 g/km, uçak ~175 g/km, tren ~14 g/km, yürüyüş 0 g/km) hesaplanır.</p>
        <h2>3. Türkiye'nin Başlıca Sınır Kapıları</h2>
        <table style="width:100%;border-collapse:collapse">
          <thead><tr><th align="left">Kapı</th><th align="left">Ülke</th><th align="left">İl</th><th align="left">Kullanım Notu</th></tr></thead>
          <tbody>${gatesRows}</tbody>
        </table>
        <h2>4. Türkiye'nin 7 Coğrafi Bölgesi Karayolu Profili</h2>
        ${regionsHtml}
      </article>`,
  });
  addEntry(loc, '0.9', 'monthly');
}

// 5. /mesafe-cetveli
{
  const loc = buildPageHtml({
    routePath: '/mesafe-cetveli',
    title: '81 İl ve Komşu Ülkeler Mesafe Cetveli | Nereye Nereden',
    description:
      "Seçtiğiniz merkez ilden Türkiye'nin 81 iline ve komşu ülke şehirlerine tahmini karayolu ve kuş uçuşu mesafe tablosu.",
    bodyHtml: `
      <article>
        <h1>81 İl ve Komşu Ülkeler Mesafe Cetveli</h1>
        <p>Seçtiğiniz merkez şehirden Türkiye'nin tüm 81 iline ve yakın çevresindeki komşu ülke şehirlerine olan kuş uçuşu ve tahmini karayolu mesafelerini tek tabloda karşılaştırabilirsiniz. İnteraktif filtreleme ve sıralama için tarayıcınızda JavaScript etkin olmalıdır.</p>
        <p>Popüler rotaların ayrıntılı rehberleri için <a href="/rotalar" style="color:#60a5fa">Rota Rehberleri</a> sayfamızı ziyaret edebilirsiniz.</p>
      </article>`,
  });
  addEntry(loc, '0.8', 'monthly');
}

// 6. /hakkimizda
{
  const loc = buildPageHtml({
    routePath: '/hakkimizda',
    title: 'Hakkımızda | Nereye Nereden',
    description:
      'Nereye Nereden platformunun amacı, kullandığı açık harita veri kaynakları ve yayın ilkeleri hakkında bilgiler.',
    bodyHtml: `
      <article>
        <h1>Hakkımızda — Nereye Nereden</h1>
        <p>Nereye Nereden (nereyenereden.com.tr), Türkiye'nin 81 ili ile yakın çevresindeki komşu ülke şehirleri arasında mesafe, tahmini seyahat süresi, yakıt maliyeti ve karbon salımını ücretsiz olarak hesaplamak amacıyla oluşturulmuş bağımsız bir yol ve seyahat rehberi platformudur.</p>
        <h2>Kullandığımız Veri Kaynakları</h2>
        <ul>
          <li>OpenStreetMap: Sokak ve karayolu altlık haritaları.</li>
          <li>OSRM (Open Source Routing Machine): Canlı karayolu güzergah ve mesafe motoru.</li>
          <li>CartoDB &amp; Esri World Imagery: Harita katmanları ve uydu görüntüleri.</li>
        </ul>
        <p>Öneri ve düzeltme bildirimleriniz için <a href="/iletisim" style="color:#60a5fa">İletişim</a> sayfamızdan bize ulaşabilirsiniz.</p>
      </article>`,
  });
  addEntry(loc, '0.6', 'yearly');
}

// 7. /iletisim
{
  const loc = buildPageHtml({
    routePath: '/iletisim',
    title: 'İletişim | Nereye Nereden',
    description:
      'Nereye Nereden ile iletişime geçin; veri düzeltme talepleri, öneriler ve iş birliği başvuruları.',
    bodyHtml: `
      <article>
        <h1>İletişim</h1>
        <p>Rota bilgisi güncelleme talepleri, öneriler, gizlilik başvuruları veya iş birliği görüşmeleri için bize e-posta ile ulaşabilirsiniz.</p>
        <p><strong>E-posta:</strong> <a href="mailto:iletisim@nereyenereden.com.tr" style="color:#60a5fa">iletisim@nereyenereden.com.tr</a></p>
        <p>Mesajlara genellikle 1-3 iş günü içerisinde yanıt verilmektedir.</p>
      </article>`,
  });
  addEntry(loc, '0.6', 'yearly');
}

// 8. /gizlilik-politikasi
{
  const loc = buildPageHtml({
    routePath: '/gizlilik-politikasi',
    title: 'Gizlilik Politikası | Nereye Nereden',
    description:
      'Nereye Nereden gizlilik politikası, çerez kullanımı, Google AdSense ve KVKK bilgilendirmesi.',
    bodyHtml: `
      <article>
        <h1>Gizlilik Politikası</h1>
        <p>Nereye Nereden (nereyenereden.com.tr) olarak ziyaretçilerimizin gizliliğine önem veriyoruz. Mesafe ve rota hesaplamaları doğrudan tarayıcınızda yapılır ve kişisel konum verileriniz sunucularımızda saklanmaz.</p>
        <h2>Çerezler ve Google AdSense</h2>
        <p>Sitemiz Google AdSense reklam hizmetini kullanabilir. Google ve üçüncü taraf reklam sağlayıcılar, ziyaretçilerin önceki ziyaretlerine dayalı reklam sunmak için çerezler kullanabilir. Kullanıcılar Google Reklam Ayarları sayfasından kişiselleştirilmiş reklamları devre dışı bırakabilir.</p>
        <h2>Üçüncü Taraf Harita Servisleri</h2>
        <p>Harita görselleri ve rota çizimleri için OpenStreetMap, CartoDB, Esri World Imagery, OpenTopoMap ve OSRM servisleri kullanılır.</p>
        <h2>KVKK ve İletişim</h2>
        <p>Gizlilik talepleriniz için: <a href="mailto:iletisim@nereyenereden.com.tr" style="color:#60a5fa">iletisim@nereyenereden.com.tr</a></p>
      </article>`,
  });
  addEntry(loc, '0.5', 'yearly');
}

// 9. /kullanim-kosullari
{
  const loc = buildPageHtml({
    routePath: '/kullanim-kosullari',
    title: 'Kullanım Koşulları | Nereye Nereden',
    description:
      'Nereye Nereden kullanım koşulları, sorumluluk sınırı, fikri mülkiyet ve dış bağlantı politikaları.',
    bodyHtml: `
      <article>
        <h1>Kullanım Koşulları</h1>
        <p>nereyenereden.com.tr web sitesini kullanarak bu koşulları kabul etmiş sayılırsınız. Sitede yer alan mesafe, süre, yakıt ve karbon verileri bilgilendirme ve ön planlama amaçlıdır; resmi navigasyon yerine geçmez.</p>
        <h2>Sorumluluk Sınırı</h2>
        <p>Trafik, hava durumu, yol çalışması ve sınır yoğunluğu gibi değişkenlerden kaynaklı farklardan platform sorumlu tutulamaz.</p>
        <h2>Fikri Mülkiyet</h2>
        <p>Sitenin özgün rehber metinleri ve arayüz tasarımı Nereye Nereden'e aittir. Harita altlıkları ilgili açık lisans koşulları çerçevesinde atıfla kullanılır.</p>
      </article>`,
  });
  addEntry(loc, '0.5', 'yearly');
}

// Generate sitemap.xml in both dist/ and public/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Prerendered ${sitemapEntries.length} pages and generated sitemap.xml.`);
