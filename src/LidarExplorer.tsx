
import { useState } from 'react'

export default function LidarExplorer({
  lang
}: {
  lang: 'en' | 'it'
}) {

  const [opened, setOpened] = useState(false)
  const it = lang === 'it'

  const viewer =
    import.meta.env.BASE_URL + 'orchard-lidar.html'

  return (
    <section
      id="lidar-lab"
      className="mx-auto mt-16 max-w-[1500px] px-6 lg:px-12"
    >

      <div className="relative isolate overflow-hidden rounded-3xl border border-[#34535F] bg-[#081421] p-6 text-[#F3F4EF] sm:p-10 lg:p-14">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 20%,#297E81,transparent 45%),linear-gradient(#254858 1px,transparent 1px),linear-gradient(90deg,#254858 1px,transparent 1px)',
            backgroundSize: 'auto,48px 48px,48px 48px'
          }}
        />

        <div className="flex flex-wrap justify-between gap-3 text-xs tracking-[.18em]">
          <span className="font-semibold text-[#39B8A0]">
            MG / GEOSPATIAL LAB
          </span>
          <span className="text-[#A7B9C3]">
            EXPERIMENT / 02
          </span>
        </div>

        <h2 className="mt-8 text-[clamp(2rem,4.5vw,4.8rem)] font-semibold leading-tight tracking-[-.05em]">
          {it ? 'Oltre il visibile.' : 'Beyond the visible.'}
        </h2>

        <h3 className="mt-4 text-2xl font-medium text-[#C8AA72]">
          Orchard LiDAR Explorer
        </h3>

        <p className="mt-5 max-w-[750px] text-base leading-relaxed text-[#A7B9C3]">
          {it
            ? 'Esplora una nuvola di punti LiDAR reale del frutteto attraverso una visualizzazione tridimensionale interattiva.'
            : 'Explore real orchard LiDAR data through an interactive three-dimensional visualization environment.'}
        </p>

        {!opened && (
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#34535F] bg-[#0C202C] p-6 sm:p-10">

            <svg
              viewBox="0 0 600 220"
              className="mx-auto max-h-[250px] w-full"
              aria-hidden="true"
            >
              <g stroke="#39B8A0" fill="none" opacity=".3">
                {Array.from({length: 12}, (_, i) => (
                  <path
                    key={i}
                    d={`M${30+i*48} 210 L300 90`}
                    strokeWidth=".6"
                  />
                ))}
                {Array.from({length: 8}, (_, i) => (
                  <path
                    key={i}
                    d={`M20 ${125+i*12} H580`}
                    strokeWidth=".6"
                  />
                ))}
              </g>

              {Array.from({length: 850}, (_, i) => {
                const x = 25 + (i * 73.17) % 550
                const y = 55 + (i * 41.31) % 95
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y + Math.sin(x/22)*19}
                    r={i%4 === 0 ? 1.8 : .9}
                    fill={['#39B8A0','#C8AA72','#6599B7'][i%3]}
                    opacity={.3+(i%7)*.09}
                  />
                )
              })}

              <text
                x="300" y="200"
                fill="#A7B9C3"
                fontSize="10"
                letterSpacing="3"
                textAnchor="middle"
              >
                POINT CLOUD / CONCEPT PREVIEW
              </text>
            </svg>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setOpened(true)}
                className="rounded-xl bg-[#39B8A0] px-8 py-4 font-semibold text-[#081421] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39B8A0]"
              >
                {it
                  ? 'Avvia Explorer 3D'
                  : 'Launch 3D Explorer'} ↗
              </button>

              <p className="mt-4 text-xs text-[#A7B9C3]">
                WebGL · Interactive visualization
              </p>
            </div>

          </div>
        )}

        {opened && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#34535F]">

            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#102632] p-4">

              <span className="text-xs font-medium tracking-widest text-[#39B8A0]">
                LIVE 3D VIEWER
              </span>

              <div className="flex flex-wrap gap-3">

                <a
                  href={viewer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#34535F] px-4 py-2 text-xs hover:border-[#39B8A0]"
                >
                  {it ? 'Apri in nuova scheda' : 'Open in new tab'} ↗
                </a>

                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="rounded-lg border border-[#34535F] px-4 py-2 text-xs hover:border-[#39B8A0]"
                >
                  {it ? 'Chiudi' : 'Close'} ×
                </button>

              </div>

            </div>

            <iframe
              src={viewer}
              title="Interactive Orchard LiDAR Viewer"
              className="block h-[850px] w-full border-0"
              loading="lazy"
              allowFullScreen
            />

          </div>
        )}

        <div className="mt-10 grid grid-cols-2 gap-5 border-t border-[#34535F] pt-8 lg:grid-cols-4">

          {[
            ['198,155', it ? 'Punti LiDAR' : 'LiDAR points'],
            ['4.421 m', it ? 'Intervallo verticale' : 'Vertical range'],
            ['RGB', it ? 'Colore originale' : 'True colour data'],
            ['LAS 1.2', it ? 'Formato originale' : 'Source format']
          ].map(([value,label]) => (

            <div key={label}>
              <p className="text-2xl font-semibold text-[#C8AA72]">
                {value}
              </p>
              <p className="mt-2 text-xs text-[#A7B9C3]">
                {label}
              </p>
            </div>

          ))}

        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#A7B9C3]">
          {it
            ? 'Dati LiDAR originali visualizzati in coordinate locali. Prototipo di ricerca.'
            : 'Original LiDAR points visualized in a local coordinate system. Research prototype.'}
        </p>

      </div>
    </section>
  )
}
