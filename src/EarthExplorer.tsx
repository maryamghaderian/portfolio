
import { useEffect, useRef, useState } from 'react'

type Point = [number, number]

type Site = {
  id: string
  lat: number
  lng: number
}

type Props = {
  site: Site
  sites: Site[]
  lang: 'en' | 'it'
}

const rad = Math.PI / 180

const grid: Point[][] = [
  ...Array.from({ length: 12 }, (_, i) =>
    Array.from({ length: 91 }, (_, j): Point =>
      [i * 30 - 180, j * 2 - 90]
    )
  ),
  ...Array.from({ length: 11 }, (_, i) =>
    Array.from({ length: 181 }, (_, j): Point =>
      [j * 2 - 180, i * 15 - 75]
    )
  )
]

export default function EarthExplorer({
  site, sites, lang
}: Props) {

  const it = lang === 'it'

  const [land, setLand] = useState<Point[][]>([])
  const [failed, setFailed] = useState(false)

  const [view, setView] = useState({
    lon: site.lng,
    lat: site.lat
  })

  const [zoom, setZoom] = useState(1)

  const drag = useRef<{
    x: number
    y: number
    lon: number
    lat: number
  } | null>(null)

  useEffect(() => {
    let active = true

    fetch(import.meta.env.BASE_URL + 'geo-land.json')
      .then(response => {
        if (!response.ok) throw new Error('Map unavailable')
        return response.json()
      })
      .then(data => {
        if (active) setLand(data)
      })
      .catch(() => {
        if (active) setFailed(true)
      })

    return () => { active = false }
  }, [])

  useEffect(() => {
    setView({ lon: site.lng, lat: site.lat })
  }, [site.lng, site.lat])

  const radius = 172 * zoom

  const project = ([lon, lat]: Point) => {
    const phi = lat * rad
    const lambda = (lon - view.lon) * rad
    const phi0 = view.lat * rad

    const x = Math.cos(phi) * Math.sin(lambda)

    const y =
      Math.cos(phi0) * Math.sin(phi) -
      Math.sin(phi0) * Math.cos(phi) * Math.cos(lambda)

    const z =
      Math.sin(phi0) * Math.sin(phi) +
      Math.cos(phi0) * Math.cos(phi) * Math.cos(lambda)

    return {
      x: 320 + radius * x,
      y: 205 - radius * y,
      visible: z >= 0
    }
  }

  const drawPath = (points: Point[]) => {
    let d = ''
    let drawing = false

    for (const point of points) {
      const p = project(point)

      if (!p.visible) {
        drawing = false
        continue
      }

      d += `${drawing ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)} `
      drawing = true
    }

    return d
  }

  const focusSite = () => {
    setView({ lon: site.lng, lat: site.lat })
    setZoom(5)
  }

  const reset = () => {
    setView({ lon: site.lng, lat: site.lat })
    setZoom(1)
  }

  const selected = project([site.lng, site.lat])

  const control =
    'rounded-lg border border-[#34535F] px-3 py-2 text-xs text-[#C6DBE0] hover:border-[#39B8A0] focus-visible:outline-2 focus-visible:outline-[#39B8A0]'

  return (
    <div className="overflow-hidden rounded-2xl border border-[#34535F] bg-[#081421]">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#29404C] px-5 py-4">
        <span className="text-xs font-semibold tracking-[.18em] text-[#39B8A0]">
          EARTH EXPLORER
        </span>
        <span className="text-xs text-[#91AAB5]">
          ORTHOGRAPHIC
        </span>
      </div>

      <svg
        viewBox="0 0 640 410"
        role="img"
        aria-label={it ? 'Globo interattivo' : 'Interactive geographic globe'}
        className="block w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}

        onPointerDown={e => {
          e.currentTarget.setPointerCapture(e.pointerId)

          drag.current = {
            x: e.clientX,
            y: e.clientY,
            lon: view.lon,
            lat: view.lat
          }
        }}

        onPointerMove={e => {
          if (!drag.current) return

          setView({
            lon: drag.current.lon -
              (e.clientX - drag.current.x) * .5 / zoom,

            lat: Math.max(-85, Math.min(85,
              drag.current.lat +
              (e.clientY - drag.current.y) * .5 / zoom
            ))
          })
        }}

        onPointerUp={() => { drag.current = null }}
        onPointerCancel={() => { drag.current = null }}
        onLostPointerCapture={() => { drag.current = null }}
      >

        <defs>
          <radialGradient id="earth-ocean" cx="35%" cy="28%">
            <stop offset="0%" stopColor="#214957" />
            <stop offset="65%" stopColor="#102D3B" />
            <stop offset="100%" stopColor="#081421" />
          </radialGradient>

          <radialGradient id="earth-halo">
            <stop offset="55%" stopColor="#39B8A0" stopOpacity=".09" />
            <stop offset="100%" stopColor="#39B8A0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="320" cy="205"
          r={radius + 28}
          fill="url(#earth-halo)"
        />

        <circle
          cx="320" cy="205"
          r={radius}
          fill="url(#earth-ocean)"
          stroke="#39B8A0"
          strokeOpacity=".65"
        />

        <path
          d={grid.map(drawPath).join(' ')}
          stroke="#75A9B6"
          strokeWidth=".55"
          opacity=".22"
          fill="none"
        />

        <path
          d={land.map(drawPath).join(' ')}
          fill="none"
          stroke="#39B8A0"
          strokeWidth="1.1"
          strokeLinejoin="round"
          opacity=".85"
        />

        {sites.filter(s => s.id !== site.id).map(s => {
          const p = project([s.lng, s.lat])

          if (!p.visible) return null

          return (
            <circle
              key={s.id}
              cx={p.x} cy={p.y}
              r="3.5"
              fill="#C8AA72"
              stroke="#081421"
            />
          )
        })}

        {selected.visible && (
          <g>
            <circle
              cx={selected.x}
              cy={selected.y}
              r="13"
              fill="none"
              stroke="#C8AA72"
              opacity=".7"
            />
            <circle
              cx={selected.x}
              cy={selected.y}
              r="6"
              fill="#C8AA72"
              stroke="#F3F4EF"
              strokeWidth="1.5"
            />
          </g>
        )}

        <text x="20" y="28"
          fill="#91AAB5"
          fontSize="10">
          WGS 84 / GEOGRAPHIC COORDINATES
        </text>

        <text x="20" y="390"
          fill="#39B8A0"
          fontSize="11">
          {zoom.toFixed(1)}x
        </text>

      </svg>

      <div className="border-t border-[#29404C] p-5">

        <div className="flex flex-wrap items-center gap-2">

          <button type="button" className={control}
            onClick={() => setView(v => ({
              ...v, lon: v.lon - 20
            }))}>
            ←
          </button>

          <button type="button" className={control}
            onClick={() => setView(v => ({
              ...v, lon: v.lon + 20
            }))}>
            →
          </button>

          <button type="button" className={control}
            aria-label="Zoom in"
            onClick={() => setZoom(z => Math.min(5, z + .5))}>
            +
          </button>

          <button type="button" className={control}
            aria-label="Zoom out"
            onClick={() => setZoom(z => Math.max(1, z - .5))}>
            −
          </button>

          <button type="button"
            onClick={focusSite}
            className="rounded-lg bg-[#39B8A0] px-4 py-2 text-xs font-semibold text-[#081421]">
            {it ? 'Area di studio' : 'Focus on study area'}
          </button>

          <button type="button" className={control}
            onClick={reset}>
            Reset
          </button>

        </div>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs">

          <span className="text-[#C8AA72]">
            {site.lat.toFixed(4)}° N /
            {' '}{site.lng.toFixed(4)}° E
          </span>

          <span className="text-[#91AAB5]">
            {it ? 'Trascina per ruotare' : 'Drag to rotate'}
          </span>

        </div>

        <p className="mt-3 text-[10px] text-[#91AAB5]">
          Natural Earth · 1:110m · Orthographic projection
        </p>

        {failed && (
          <p className="mt-2 text-xs text-[#C8AA72]">
            {it ? 'Dati geografici non disponibili' : 'Geographic data unavailable'}
          </p>
        )}

      </div>
    </div>
  )
}
