import { useState } from 'react'

const base = 'https://raw.githubusercontent.com/maryamghaderian/water-environmental-geodecision-webgis-turin-po/main/04_outputs/maps/'
const maps = [
  { id: '001', category: 'SAR', en: 'Ground Deformation', it: 'Deformazione del suolo', place: 'Amatrice, Italy', method: 'Sentinel-1 / InSAR', image: 'https://raw.githubusercontent.com/maryamghaderian/sentinel1-insar-amatrice-2016/main/figures/final/amatrice_insar_los_displacement_validation.png' },
  { id: '002', category: 'Optical', en: 'Vegetation Patterns', it: 'Distribuzione della vegetazione', place: 'Turin–Po River, Italy', method: 'Sentinel-2 / NDVI', image: base + 'ndvi_turin_po_portfolio_map_20240729.png' },
  { id: '003', category: 'Optical', en: 'Water Landscapes', it: 'Paesaggi acquatici', place: 'Turin–Po River, Italy', method: 'Sentinel-2 / NDWI', image: base + 'ndwi_turin_po_portfolio_map_20240729.png' },
]

export default function CartographyGallery({ lang }: { lang: 'en' | 'it' }) {
  const it = lang === 'it'
  const [filter, setFilter] = useState<'All' | 'SAR' | 'Optical'>('All')
  const [selected, setSelected] = useState<string | null>(null)
  const [zoom, setZoom] = useState(100)
  const visible = maps.filter(map => filter === 'All' || map.category === filter)
  const active = maps.find(map => map.id === selected)
  const control = 'rounded-lg border bd c-ink px-4 py-3 text-sm hover:border-[#39B8A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]'
  return (
    <section id="cartography" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <p className="c-gold text-xs font-semibold tracking-[.22em]">MG / CARTOGRAPHIC COLLECTION</p>
        <h2 className="c-ink mt-6 text-[clamp(2.4rem,5vw,5.5rem)] font-semibold leading-tight tracking-[-.05em]">{it ? 'L’arte di mappare la Terra.' : 'The Art of Mapping Earth.'}</h2>
        <p className="c-soft mt-5 text-lg">{it ? 'Dove la scienza spaziale incontra la narrazione visiva.' : 'Where spatial science meets visual storytelling.'}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {(['All','SAR','Optical'] as const).map(item => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => {setFilter(item); setSelected(null)}} className={`${control} ${filter === item ? '!bg-[#176B60] !text-white !border-[#39B8A0]' : ''}`}>
              {item === 'All' ? (it ? 'Tutte le mappe' : 'All maps') : item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {visible.map(map => (
            <article key={map.id} className={`group overflow-hidden rounded-2xl border bd bg-[var(--panel)] ${map.id === '001' ? 'lg:col-span-2' : ''}`}>
              <button type="button" onClick={() => {setSelected(map.id); setZoom(100)}} className="relative block w-full overflow-hidden bg-alt p-4 focus-visible:outline-2 focus-visible:outline-[var(--gold)]" aria-label={(it ? 'Esplora ' : 'Explore ') + (it ? map.it : map.en)}>
                <img src={map.image} alt={(it ? map.it : map.en) + ' — ' + map.place} loading="lazy" decoding="async" className="mx-auto max-h-[550px] w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.035]" />
                <span className="absolute right-6 top-6 rounded-lg bg-[#081421] px-4 py-2 text-xs text-[#39B8A0]">{it ? 'Esplora' : 'Explore'} ↗</span>
              </button>
              <div className="p-7 sm:p-9">
                <p className="c-gold font-mono text-xs tracking-widest">EXHIBIT / {map.id}</p>
                <h3 className="c-ink mt-4 text-3xl font-semibold tracking-tight">{it ? map.it : map.en}</h3>
                <p className="c-soft mt-4 text-sm">{map.place}</p>
                <p className="c-gold mt-2 text-sm">{map.method}</p>
              </div>
            </article>
          ))}
        </div>
        {active && <div className="mt-8 overflow-hidden rounded-2xl border bd bg-[var(--panel)] p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><p className="c-gold text-xs tracking-widest">MAP INSPECTOR / {active.id}</p><h3 className="c-ink mt-3 text-2xl font-semibold">{it ? active.it : active.en}</h3></div>
            <button type="button" onClick={() => setSelected(null)} className={control}>{it ? 'Chiudi' : 'Close'} ×</button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <label htmlFor="map-zoom" className="c-ink text-sm">Zoom</label>
            <input id="map-zoom" type="range" min="100" max="300" step="10" value={zoom} onChange={e => setZoom(Number(e.target.value))} className="accent-[#39B8A0]" />
            <span className="c-gold font-mono text-sm">{zoom}%</span>
            <button type="button" onClick={() => setZoom(100)} className={control}>Reset</button>
            <a href={active.image} target="_blank" rel="noopener noreferrer" className="c-gold text-sm underline">{it ? 'Mappa originale' : 'Full-resolution map'} ↗</a>
          </div>
          <div className="mt-6 max-h-[750px] overflow-auto rounded-lg border bd" tabIndex={0} aria-label={it ? 'Mappa ingrandita' : 'Zoomed map'}>
            <img src={active.image} alt={it ? active.it : active.en} style={{width: zoom + '%', maxWidth: 'none'}} className="block h-auto" />
          </div>
        </div>}
        <p className="c-soft mt-8 text-xs leading-relaxed">{it ? 'Mappe originali dei progetti. La funzione zoom ingrandisce la rappresentazione cartografica.' : 'Original project maps. Zoom enlarges the cartographic representation.'}</p>
      </div>
    </section>
  )
}
