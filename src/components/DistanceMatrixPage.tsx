import React, { useState } from 'react';
import type { City } from '../data/citiesData';
import { calculateHaversineDistance, formatMinutes } from '../utils/distanceCalculator';
import { AppLink } from './AppLink';
import { ArrowUpDown, Compass, Search } from 'lucide-react';

interface DistanceMatrixPageProps {
  cities: City[];
}

export const DistanceMatrixPage: React.FC<DistanceMatrixPageProps> = ({ cities }) => {
  const [selectedCenter, setSelectedCenter] = useState<City>(
    cities.find((c) => c.plateCode === 6) || cities[0]
  );
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<'dist-asc' | 'dist-desc' | 'plate'>('plate');

  const matrixData = cities
    .filter((c) => c.id !== selectedCenter.id)
    .map((target) => {
      const directDist = calculateHaversineDistance(
        selectedCenter.lat,
        selectedCenter.lng,
        target.lat,
        target.lng
      );
      const roadDist = Math.round(directDist * 1.26);
      const durationMins = (roadDist / 90) * 60;

      return {
        target,
        directDist,
        roadDist,
        formattedDuration: formatMinutes(durationMins),
      };
    });

  const filteredData = matrixData.filter((item) => {
    const matchesSearch =
      item.target.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.target.plateCode && item.target.plateCode.toString().includes(search));
    const matchesRegion = regionFilter === 'ALL' || item.target.region === regionFilter;
    return matchesSearch && matchesRegion;
  });

  filteredData.sort((a, b) => {
    if (sortOrder === 'dist-asc') return a.roadDist - b.roadDist;
    if (sortOrder === 'dist-desc') return b.roadDist - a.roadDist;
    return (a.target.plateCode || 999) - (b.target.plateCode || 999);
  });

  const regions = Array.from(new Set(cities.map((c) => c.region)));

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              81 İl ve Komşu Ülkeler Mesafe Cetveli
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Merkez şehri seçin; Türkiye'nin tüm illeri ve komşu şehirler arasındaki tahmini karayolu ve kuş uçuşu mesafelerini karşılaştırın.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
          Bu cetveldeki değerler, seçtiğiniz merkez ile diğer tüm şehirler arasındaki küresel kuş uçuşu (Haversine) mesafesi
          ve ortalama 1,26 kıvrım katsayısıyla üretilen tahmini karayolu mesafesini gösterir. Gerçek karayolu güzergahını,
          yakıt masrafını ve mola hesabını görmek için herhangi bir satırdaki <strong>Haritada Aç</strong> bağlantısına tıklayabilirsiniz.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-6">
          <div className="sm:col-span-5">
            <label htmlFor="matrix-center" className="block text-xs font-semibold text-blue-400 mb-1">
              MERKEZ ŞEHİR SEÇİN:
            </label>
            <select
              id="matrix-center"
              value={selectedCenter.id}
              onChange={(e) => {
                const found = cities.find((c) => c.id === e.target.value);
                if (found) setSelectedCenter(found);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white font-bold focus:outline-none focus:border-blue-500"
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flagEmoji} {c.name} {c.plateCode ? `(${c.plateCode.toString().padStart(2, '0')})` : ''} - {c.region}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="matrix-search" className="block text-xs font-semibold text-slate-400 mb-1">
              HEDEF ŞEHİR ARA:
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                id="matrix-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Şehir veya plaka (ör. 34)..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="matrix-region" className="block text-xs font-semibold text-slate-400 mb-1">
              BÖLGE / ÜLKE:
            </label>
            <select
              id="matrix-region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">Tüm Bölgeler</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-4 sm:p-6 border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-slate-400">
          <span>
            <strong className="text-white">{selectedCenter.name}</strong> merkezinden{' '}
            <strong className="text-white">{filteredData.length}</strong> hedef şehir listeleniyor.
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSortOrder('plate')}
              className={`px-2.5 py-1 rounded-lg border transition-colors ${
                sortOrder === 'plate'
                  ? 'bg-blue-600/30 border-blue-500/50 text-blue-300 font-semibold'
                  : 'bg-slate-900 border-slate-700 hover:text-white'
              }`}
            >
              Plakaya Göre
            </button>
            <button
              onClick={() => setSortOrder(sortOrder === 'dist-asc' ? 'dist-desc' : 'dist-asc')}
              className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 transition-colors ${
                sortOrder !== 'plate'
                  ? 'bg-blue-600/30 border-blue-500/50 text-blue-300 font-semibold'
                  : 'bg-slate-900 border-slate-700 hover:text-white'
              }`}
            >
              <span>Mesafeye Göre</span>
              <ArrowUpDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-800 rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[11px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Plaka</th>
                <th className="px-4 py-3">Hedef Şehir</th>
                <th className="px-4 py-3">Bölge / Ülke</th>
                <th className="px-4 py-3 text-right">Tahmini Karayolu</th>
                <th className="px-4 py-3 text-right">Kuş Uçuşu</th>
                <th className="px-4 py-3 text-right">Tahmini Süre</th>
                <th className="px-4 py-3 text-center">Harita</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredData.map((row) => (
                <tr key={row.target.id} className="hover:bg-slate-900/70 transition-colors">
                  <td className="px-4 py-2.5 font-bold whitespace-nowrap">
                    <span className="mr-2">{row.target.flagEmoji}</span>
                    {row.target.plateCode ? (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-blue-300 text-[10px]">
                        {row.target.plateCode.toString().padStart(2, '0')}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">INT</span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 font-bold text-white whitespace-nowrap">{row.target.name}</td>
                  <td className="px-4 py-2.5 text-slate-400">{row.target.region}</td>
                  <td className="px-4 py-2.5 text-right font-black text-blue-400 whitespace-nowrap">
                    ~{row.roadDist} km
                  </td>
                  <td className="px-4 py-2.5 text-right text-slate-400 whitespace-nowrap">
                    {row.directDist} km
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold text-emerald-400 whitespace-nowrap">
                    {row.formattedDuration}
                  </td>
                  <td className="px-4 py-2.5 text-center whitespace-nowrap">
                    <AppLink
                      to={`/?from=${selectedCenter.id}&to=${row.target.id}`}
                      className="inline-block px-3 py-1 rounded-lg bg-blue-600/25 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 text-[11px] font-semibold transition-all"
                    >
                      Haritada Aç
                    </AppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500 mt-3">
          * Tahmini karayolu sütunu hızlı karşılaştırma için Haversine × 1,26 formülüyle üretilmiştir. OSRM canlı rota
          hesabı için ilgili satırdan haritayı açabilirsiniz.
        </p>
      </section>
    </div>
  );
};
