
import { useState } from 'react'

const repository =
  'https://github.com/maryamghaderian/water-environmental-geodecision-webgis-turin-po'

const base =
  'https://raw.githubusercontent.com/maryamghaderian/water-environmental-geodecision-webgis-turin-po/main/04_outputs/maps/'

const live =
  'https://maryamghaderian.github.io/water-environmental-geodecision-webgis-turin-po/04_outputs/webgis/qgis2web_2026_07_26-12_49_54_181945/index.html'

const layers = [
  {
    id: 'NDVI',
    title: 'Normalized Difference Vegetation Index',
    image: base + 'ndvi_turin_po_portfolio_map_20240729.png',
    formula: '(B08 − B04) / (B08 + B04)',
    color: '#82D5A1',
    en: 'Spatial variation in vegetation greenness across the Turin–Po River corridor.',
    it: 'Variazione spaziale della vegetazione lungo il corridoio Torino–Po.'
  },
  {
    id: 'NDWI',
    title: 'Normalized Difference Water Index',
    image: base + 'ndwi_turin_po_portfolio_map_20240729.png',
    formula: '(B03 − B08) / (B03 + B08)',
    color: '#70C4F3',
    en: 'Visualization of water-related spectral patterns across the study area.',
    it: 'Visualizzazione dei pattern spettrali legati all’acqua nell’area di studio.'
  }
]

export default function SatelliteStudio({
  lang
}: {
  lang: 'en' | 'it'
}) {

  const it = lang === 'it'

  const [mode, setMode] =
    useState<'NDVI' | 'NDWI' | 'compare'>('NDVI')

  const visible = mode === 'compare'
    ? layers
    : layers.filter(layer => layer.id === mode)

  return (
    <section
      id="satellite-studio"
      className="mx-auto mb-24 max-w-[1500px] px-6 lg:px-12"
    >

      <div className="relative isolate overflow-hidden rounded-3xl border border-[#34535F] bg-[#081421] p-6 text-[#F3F4EF] sm:p-10 lg:p-14">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 15%,#297E81,transparent 45%),linear-gradient(#254858 1px,transparent 1px),linear-gradient(90deg,#254858 1px,transparent 1px)',
            backgroundSize: 'auto,48px 48px,48px 48px'
          }}
        />

        <div className="flex flex-wrap justify-between gap-4 text-xs tracking-[.15em]">

          <span className="font-semibold text-[#39B8A0]">
            MG / EARTH OBSERVATION LAB
          </span>

          <span className="text-[#A7B9C3]">
            EXPERIMENT / 03
          </span>

        </div>

        <h2 className="mt-8 text-[clamp(2rem,4.5vw,4.8rem)] font-semibold leading-tight tracking-[-.05em]">
          {it
            ? "Vedere oltre l’occhio umano."
            : 'See what the eye cannot.'}
        </h2>

        <h3 className="mt-4 text-2xl font-medium text-[#C8AA72]">
          Satellite Intelligence Studio
        </h3>

        <p className="mt-5 max-w-[750px] leading-relaxed text-[#A7B9C3]">
          {it
            ? 'Esplora gli indicatori ambientali derivati da Sentinel-2 lungo il corridoio Torino–Po.'
            : 'Explore Sentinel-2 derived environmental indicators across the Turin–Po River corridor.'}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">

          {(['NDVI','NDWI','compare'] as const).map(item => (

            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className={`min-h-[48px] rounded-lg border px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#39B8A0] ${
                mode === item
                  ? 'border-[#39B8A0] bg-[#39B8A0] text-[#081421]'
                  : 'border-[#34535F] text-[#C6DBE0] hover:border-[#39B8A0]'
              }`}
            >
              {item === 'compare'
                ? (it ? 'Confronta' : 'Compare')
                : item}
            </button>

          ))}

        </div>

        <div className={`mt-8 grid gap-6 ${
          mode === 'compare' ? 'xl:grid-cols-2' : ''
        }`}>

          {visible.map(layer => (

            <article
              key={layer.id}
              className="min-w-0 overflow-hidden rounded-2xl border border-[#34535F] bg-[#102632]"
            >

              <div className="flex items-center justify-between gap-3 p-5">

                <span
                  className="text-lg font-semibold"
                  style={{color: layer.color}}
                >
                  {layer.id}
                </span>

                <span className="font-mono text-xs text-[#A7B9C3]">
                  2024-07-29
                </span>

              </div>

              <a
                href={layer.image}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block bg-[#081421] p-3"
                aria-label={layer.id + ' original map'}
              >

                <img
                  src={layer.image}
                  alt={layer.title + ' — Turin Po River Corridor'}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[650px] w-full object-contain"
                />

                <span className="absolute right-5 top-5 rounded-lg border border-[#34535F] bg-[#081421] px-4 py-2 text-xs text-[#C6DBE0]">
                  {it ? 'Mappa originale' : 'Full-resolution map'} ↗
                </span>

              </a>

              <div className="p-6">

                <h4 className="text-lg font-semibold">
                  {layer.title}
                </h4>

                <p className="mt-4 leading-relaxed text-[#A7B9C3]">
                  {it ? layer.it : layer.en}
                </p>

                <div className="mt-6 rounded-xl border border-[#34535F] bg-[#081421] p-4">

                  <p className="text-xs tracking-widest text-[#A7B9C3]">
                    SPECTRAL INDEX
                  </p>

                  <p
                    className="mt-3 break-words font-mono text-sm sm:text-base"
                    style={{color:layer.color}}
                  >
                    {layer.id} = {layer.formula}
                  </p>

                </div>

              </div>

            </article>

          ))}

        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#34535F] pt-8 lg:grid-cols-4">

          {[
            ['Sentinel-2', it ? 'Satellite' : 'Satellite'],
            ['Level-2A', it ? 'Prodotto' : 'Product'],
            ['29.07.2024', it ? 'Acquisizione' : 'Acquisition'],
            ['QGIS / Leaflet', it ? 'Tecnologia' : 'Technology']
          ].map(([value,label]) => (

            <div key={label}>
              <p className="text-lg font-semibold text-[#C8AA72]">
                {value}
              </p>

              <p className="mt-2 text-xs text-[#A7B9C3]">
                {label}
              </p>
            </div>

          ))}

        </div>

        <p className="mt-8 max-w-[900px] text-xs leading-relaxed text-[#A7B9C3]">
          {it
            ? 'Gli indici rappresentano una singola data di acquisizione. Il confronto non costituisce un’analisi temporale.'
            : 'Both indices represent a single acquisition date. This comparison does not constitute temporal change analysis.'}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-xl bg-[#39B8A0] px-7 font-semibold text-[#081421] hover:brightness-110"
          >
            {it
              ? 'Avvia WebGIS ambientale'
              : 'Launch Environmental WebGIS'} ↗
          </a>

          <a
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-xl border border-[#34535F] px-7 text-sm hover:border-[#39B8A0]"
          >
            {it ? 'Documentazione' : 'Project documentation'} ↗
          </a>

        </div>

      </div>
    </section>
  )
}
