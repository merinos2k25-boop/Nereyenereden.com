import React, { useState, useEffect } from 'react';
import { CITIES, type City } from './data/citiesData';
import { ROUTE_GUIDES } from './data/routeGuides';
import { type TransportMode, type RouteResult, computeRoute } from './utils/distanceCalculator';
import { useLocationState, updatePageMeta } from './utils/router';
import { Header } from './components/Header';
import { RouteSelector } from './components/RouteSelector';
import { MapComponent } from './components/MapComponent';
import { RouteSummaryCard } from './components/RouteSummaryCard';
import { SEOContentAndFAQ } from './components/SEOContentAndFAQ';
import { RouteGuidesPage } from './components/RouteGuidesPage';
import { RouteGuideDetailPage } from './components/RouteGuideDetailPage';
import { TravelGuidePage } from './components/TravelGuidePage';
import { DistanceMatrixPage } from './components/DistanceMatrixPage';
import { AboutPage, ContactPage, PrivacyPolicyPage, TermsPage } from './components/StaticLegalPages';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { AppLink } from './components/AppLink';

export const App: React.FC = () => {
  const { pathname, search } = useLocationState();

  const [origin, setOrigin] = useState<City>(
    CITIES.find((c) => c.plateCode === 34) || CITIES[0]
  );
  const [destination, setDestination] = useState<City>(
    CITIES.find((c) => c.plateCode === 6) || CITIES[1]
  );

  const [waypoints, setWaypoints] = useState<City[]>([]);
  const [mode, setMode] = useState<TransportMode>('car');
  const [fuelPriceTL, setFuelPriceTL] = useState<number>(43.5);
  const [fuelConsumption, setFuelConsumption] = useState<number>(6.8);

  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState<boolean>(false);

  // Sync query parameters (?from=tr-34&to=tr-06) when opening home page from guides/matrix
  useEffect(() => {
    if (pathname !== '/') return;
    const params = new URLSearchParams(search);
    const fromId = params.get('from');
    const toId = params.get('to');
    if (fromId) {
      const foundFrom = CITIES.find((c) => c.id === fromId);
      if (foundFrom) setOrigin(foundFrom);
    }
    if (toId) {
      const foundTo = CITIES.find((c) => c.id === toId);
      if (foundTo) setDestination(foundTo);
    }
  }, [pathname, search]);

  // Match route guide detail page
  const activeRouteGuide = pathname.startsWith('/rota/')
    ? ROUTE_GUIDES.find((r) => `/rota/${r.slug}` === pathname)
    : undefined;

  // Update document title, description, canonical per page
  useEffect(() => {
    if (pathname === '/') {
      updatePageMeta(
        'Nereye Nereden | Türkiye & Komşu Ülkeler Mesafe, Rota ve Sürüş Rehberi',
        'Türkiye\'nin 81 ili ve komşu ülke şehirleri arasında karayolu mesafesi, kuş uçuşu uzaklık, tahmini süre, yakıt hesabı, canlı harita ve detaylı rota rehberleri.',
        '/'
      );
    } else if (pathname === '/rotalar') {
      updatePageMeta(
        'Popüler Rota Rehberleri | Nereye Nereden',
        'İstanbul-Ankara, İstanbul-İzmir, İzmir-Antalya, İstanbul-Sofya, İstanbul-Atina ve daha fazla güzergah için detaylı mesafe, otoyol ve sürüş rehberleri.',
        '/rotalar'
      );
    } else if (activeRouteGuide) {
      updatePageMeta(
        `${activeRouteGuide.title} | Nereye Nereden`,
        activeRouteGuide.metaDescription,
        `/rota/${activeRouteGuide.slug}`
      );
    } else if (pathname === '/rehber') {
      updatePageMeta(
        'Yolculuk, Yakıt Tasarrufu ve Sınır Kapıları Rehberi | Nereye Nereden',
        'Mesafe hesaplama metodolojisi, yakıt maliyeti ve CO2 formülleri, Türkiye sınır kapıları listesi, uzun yol güvenlik kontrol listesi ve bölgesel karayolu profilleri.',
        '/rehber'
      );
    } else if (pathname === '/mesafe-cetveli') {
      updatePageMeta(
        '81 İl ve Komşu Ülkeler Mesafe Cetveli | Nereye Nereden',
        'Seçtiğiniz merkez ilden Türkiye\'nin 81 iline ve komşu ülke şehirlerine tahmini karayolu ve kuş uçuşu mesafe tablosu.',
        '/mesafe-cetveli'
      );
    } else if (pathname === '/hakkimizda') {
      updatePageMeta(
        'Hakkımızda | Nereye Nereden',
        'Nereye Nereden platformunun amacı, kullandığı açık harita veri kaynakları ve yayın ilkeleri hakkında bilgiler.',
        '/hakkimizda'
      );
    } else if (pathname === '/iletisim') {
      updatePageMeta(
        'İletişim | Nereye Nereden',
        'Nereye Nereden ile iletişime geçin; veri düzeltme talepleri, öneriler ve iş birliği başvuruları.',
        '/iletisim'
      );
    } else if (pathname === '/gizlilik-politikasi') {
      updatePageMeta(
        'Gizlilik Politikası | Nereye Nereden',
        'Nereye Nereden gizlilik politikası, çerez kullanımı, Google AdSense ve KVKK bilgilendirmesi.',
        '/gizlilik-politikasi'
      );
    } else if (pathname === '/kullanim-kosullari') {
      updatePageMeta(
        'Kullanım Koşulları | Nereye Nereden',
        'Nereye Nereden kullanım koşulları, sorumluluk sınırı, fikri mülkiyet ve dış bağlantı politikaları.',
        '/kullanim-kosullari'
      );
    } else {
      updatePageMeta(
        'Sayfa Bulunamadı | Nereye Nereden',
        'Aradığınız sayfa bulunamadı. Ana sayfa ve rota rehberlerimize göz atın.',
        pathname
      );
    }
  }, [pathname, activeRouteGuide]);

  // Compute route only on home page
  useEffect(() => {
    if (pathname !== '/') return;
    let isSubscribed = true;

    async function calculate() {
      setIsLoadingRoute(true);
      const result = await computeRoute(
        origin,
        destination,
        waypoints,
        mode,
        fuelPriceTL,
        fuelConsumption,
        CITIES
      );
      if (isSubscribed) {
        setRouteResult(result);
        setIsLoadingRoute(false);
      }
    }

    calculate();

    return () => {
      isSubscribed = false;
    };
  }, [pathname, origin, destination, waypoints, mode, fuelPriceTL, fuelConsumption]);

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const renderContent = () => {
    if (pathname === '/') {
      return (
        <>
          <RouteSelector
            cities={CITIES}
            origin={origin}
            destination={destination}
            waypoints={waypoints}
            mode={mode}
            onOriginChange={setOrigin}
            onDestinationChange={setDestination}
            onWaypointsChange={setWaypoints}
            onModeChange={setMode}
            onSwap={handleSwap}
          />

          <section className="my-6 relative">
            <MapComponent
              origin={origin}
              destination={destination}
              waypoints={waypoints}
              routeResult={routeResult}
              allCities={CITIES}
              onSelectCityFromMap={(city) => setDestination(city)}
              isLoadingRoute={isLoadingRoute}
            />
          </section>

          {routeResult && (
            <RouteSummaryCard
              origin={origin}
              destination={destination}
              mode={mode}
              routeResult={routeResult}
              fuelPriceTL={fuelPriceTL}
              fuelConsumption={fuelConsumption}
              onFuelPriceChange={setFuelPriceTL}
              onFuelConsumptionChange={setFuelConsumption}
            />
          )}

          <SEOContentAndFAQ />
        </>
      );
    }

    if (pathname === '/rotalar') return <RouteGuidesPage />;
    if (activeRouteGuide) return <RouteGuideDetailPage guide={activeRouteGuide} />;
    if (pathname === '/rehber') return <TravelGuidePage />;
    if (pathname === '/mesafe-cetveli') return <DistanceMatrixPage cities={CITIES} />;
    if (pathname === '/hakkimizda') return <AboutPage />;
    if (pathname === '/iletisim') return <ContactPage />;
    if (pathname === '/gizlilik-politikasi') return <PrivacyPolicyPage />;
    if (pathname === '/kullanim-kosullari') return <TermsPage />;

    return (
      <section className="glass-panel rounded-3xl p-8 border border-white/10 text-center space-y-4">
        <h2 className="text-3xl font-black text-white">Sayfa Bulunamadı (404)</h2>
        <p className="text-sm text-slate-300 max-w-lg mx-auto">
          Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfadan harita aracımıza ya da popüler
          rota rehberlerimize ulaşabilirsiniz.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <AppLink
            to="/"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm"
          >
            Ana Sayfaya Dön
          </AppLink>
          <AppLink
            to="/rotalar"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm"
          >
            Rota Rehberleri
          </AppLink>
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-blue-500 selection:text-white">
      <Header currentPath={pathname} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
};

export default App;
