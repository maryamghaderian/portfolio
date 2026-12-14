
import { useState } from 'react'

const stages = [
  {
    en: 'LiDAR Data Preparation',
    it: 'Preparazione dati LiDAR',
    tech: 'LiDAR / GIS',
    metric: '12.3M',
    unit: ['Source LiDAR points', 'Punti LiDAR originali'],
    description: [
      'Preparation of LiDAR-derived orchard spatial data.',
      'Preparazione dei dati spaziali del frutteto derivati da LiDAR.'
    ],
    symbol: '01'
  },
  {
    en: 'Crown Delineation',
    it: 'Delineazione delle chiome',
    tech: 'QGIS / Spatial Analysis',
    metric: '4',
    unit: ['Methods compared', 'Metodi confrontati'],
    description: [
      'Comparison of alternative tree-crown delineation methods against reference crown polygons.',
      'Confronto dei metodi di delineazione delle chiome rispetto ai poligoni di riferimento.'
    ],
    symbol: '02'
  },
  {
    en: 'Spatial Validation',
    it: 'Validazione spaziale',
    tech: 'Object-level QA/QC',
    metric: '0.865',
    unit: ['Best F1-score', 'Miglior F1-score'],
    description: [
      'Object-level and geometric evaluation, followed by selection of a stable layer containing 56 crown polygons.',
      'Valutazione geometrica e a livello di oggetto, con selezione di un layer stabile di 56 poligoni.'
    ],
    symbol: '03'
  },
  {
    en: 'Data Harmonization',
    it: 'Armonizzazione dei dati',
    tech: 'Spatial Integration',
    metric: '103',
    unit: ['Clustered observation points', 'Punti di osservazione aggregati'],
    description: [
      'Harmonization of apple observations and spatial linkage to crown polygons through polygon_id.',
      'Armonizzazione delle osservazioni delle mele e collegamento spaziale alle chiome tramite polygon_id.'
    ],
    symbol: '04'
  },
  {
    en: 'Spatial Database',
    it: 'Database spaziale',
    tech: 'PostgreSQL / PostGIS',
    metric: 'EPSG:32632',
    unit: ['Coordinate reference system', 'Sistema di riferimento'],
    description: [
      'Structuring the harmonized spatial layers in PostgreSQL/PostGIS.',
      'Organizzazione dei layer spaziali armonizzati in PostgreSQL/PostGIS.'
    ],
    symbol: '05'
  },
  {
    en: 'Layer Publication',
    it: 'Pubblicazione dei layer',
    tech: 'GeoServer',
    metric: 'GeoServer',
    unit: ['Spatial data publication', 'Pubblicazione dei dati spaziali'],
    description: [
      'Publication of harmonized orchard layers through the map server.',
      'Pubblicazione dei layer armonizzati del frutteto tramite il map server.'
    ],
    symbol: '06'
  },
  {
    en: 'WebGIS Visualization',
    it: 'Visualizzazione WebGIS',
    tech: 'Leaflet / TypeScript / Vite',
    metric: 'WebGIS',
    unit: ['Local prototype', 'Prototipo locale'],
    description: [
      'Browser-based visualization, Tree ID search, feature inspection, filtering and distance measurement.',
      'Visualizzazione web, ricerca Tree ID, interrogazione, filtri e misurazione delle distanze.'
    ],
    symbol: '07'
  }
]

export default function WorkflowExplorer({
  lang
}: {
  lang: 'en' | 'it'
}) {

  const [active, setActive] = useState(0)
  const it = lang === 'it'
  const stage = stages[active]

  return (
    <div
      id="geospatial-lab"
      className="mx-auto mt-24 max-w-[1500px] px-6 lg:px-12"
    >
      <div className="relative isolate overflow-hidden rounded-3xl border border-[#34535F] bg-[#081421] p-6 text-[#F3F4EF] sm:p-10 lg:p-14">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 90% 10%,#297E81,transparent 45%),linear-gradient(#254858 1px,transparent 1px),linear-gradient(90deg,#254858 1px,transparent 1px)',
            backgroundSize: 'auto,48px 48px,48px 48px'
          }}
        />

        <div className="flex flex-wrap justify-between gap-3 text-xs tracking-[.18em]">
          <span className="font-semibold text-[#39B8A0]">
            MG / GEOSPATIAL LAB
          </span>
          <span className="text-[#A7B9C3]">
            WORKFLOW / 01
          </span>
        </div>

        <h2 className="mt-7 max-w-[900px] text-[clamp(2rem,4.5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-.05em]">
          {it
            ? 'Dai dati alla conoscenza spaziale.'
            : 'From raw data to spatial intelligence.'}
        </h2>

        <p className="mt-5 max-w-[720px] leading-relaxed text-[#A7B9C3]">
          Orchard WebGIS — Data Harmonization to Publication
        </p>

        <div className="mt-10 h-1 overflow-hidden rounded-full bg-[#29404C]">
          <div
            className="h-full rounded-full bg-[#39B8A0] transition-all duration-500 motion-reduce:transition-none"
            style={{width: `${(active + 1) / stages.length * 100}%`}}
          />
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">

          {stages.map((item, index) => (
            <button
              key={item.symbol}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`min-h-[110px] rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#39B8A0] ${
                active === index
                  ? 'border-[#39B8A0] bg-[#193C45]'
                  : 'border-[#29404C] bg-[#101F2C] hover:border-[#C8AA72]'
              }`}
            >
              <span className="block font-mono text-lg text-[#39B8A0]">
                {item.symbol}
              </span>
              <span className="mt-4 block text-sm font-medium leading-snug">
                {it ? item.it : item.en}
              </span>
            </button>
          ))}

        </div>

        <div
          aria-live="polite"
          className="mt-7 grid gap-8 rounded-2xl border border-[#34535F] bg-[#102632] p-6 sm:p-9 lg:grid-cols-[1.1fr_.9fr]"
        >

          <div>
            <p className="font-mono text-xs tracking-widest text-[#39B8A0]">
              STAGE {stage.symbol} / 07
            </p>

            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              {it ? stage.it : stage.en}
            </h3>

            <p className="mt-3 text-sm text-[#39B8A0]">
              {stage.tech}
            </p>

            <p className="mt-6 max-w-[650px] leading-[1.8] text-[#C6DBE0]">
              {stage.description[it ? 1 : 0]}
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-center rounded-xl border border-[#34535F] bg-[#081421] p-6">

            <p className="text-xs uppercase tracking-widest text-[#A7B9C3]">
              {it ? 'Risultati e dati tecnici' : 'Results & technical data'}
            </p>

            <p className="mt-5 break-words text-[clamp(1.7rem,3.8vw,3.8rem)] font-semibold tracking-tight text-[#C8AA72]">
              {stage.metric}
            </p>

            <p className="mt-3 text-sm text-[#A7B9C3]">
              {stage.unit[it ? 1 : 0]}
            </p>

          </div>

        </div>

        <div className="mt-6 flex items-center justify-between gap-4">

          <button
            type="button"
            disabled={active === 0}
            onClick={() => setActive(v => v - 1)}
            className="rounded-lg border border-[#34535F] px-5 py-3 text-sm hover:border-[#39B8A0] disabled:opacity-30"
          >
            {it ? 'Precedente' : 'Previous'}
          </button>

          <span className="font-mono text-xs text-[#A7B9C3]">
            {stage.symbol} / 07
          </span>

          <button
            type="button"
            disabled={active === stages.length - 1}
            onClick={() => setActive(v => v + 1)}
            className="rounded-lg bg-[#39B8A0] px-5 py-3 text-sm font-semibold text-[#081421] disabled:opacity-30"
          >
            {it ? 'Avanti' : 'Next'} →
          </button>

        </div>

        {active === 6 && (
          <div className="mt-8 overflow-hidden rounded-xl border border-[#34535F]">
            <img
              src="https://raw.githubusercontent.com/maryamghaderian/orchard-webgis-data-harmonization/main/assets/webgis_interface.png"
              alt="Orchard WebGIS interface"
              loading="lazy"
              className="w-full object-contain"
            />
            <p className="p-4 text-xs text-[#A7B9C3]">
              {it
                ? 'Interfaccia originale del prototipo WebGIS locale.'
                : 'Original interface of the local WebGIS prototype.'}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#29404C] pt-6">

          <span className="text-xs text-[#A7B9C3]">
            POLITECNICO DI TORINO · MASTER'S THESIS · 2026
          </span>

          <a
            href="https://github.com/maryamghaderian/orchard-webgis-data-harmonization"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#39B8A0] hover:underline"
          >
            {it ? 'Documentazione del progetto' : 'Project documentation'} ↗
          </a>

        </div>

      </div>
    </div>
  )
}
