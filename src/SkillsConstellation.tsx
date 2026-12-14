
type Skill = {
    number: string;
    title: string;
    label: string;
    summary: string;
    tools: string[];
}

const icons = [
    'M12 2 2 7l10 5 10-5-10-5z M2 12l10 5 10-5 M2 17l10 5 10-5',
    'M4 4l5 5 M15 15l5 5 M9 4l11 11-5 5L4 9z M3 21l5-5 M16 3l5 5',
    'M3 5a9 3 0 0 0 18 0 9 3 0 0 0-18 0v14a9 3 0 0 0 18 0V5 M3 12a9 3 0 0 0 18 0',
    'M12 2 2 7v10l10 5 10-5V7L12 2z M2 7l10 5 10-5 M12 12v10',
    'M20 3C7 3 3 8 3 15a6 6 0 0 0 6 6c8 0 11-8 11-18z M3 21l12-12',
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c-7 6-7 14 0 20 7-6 7-14 0-20'
];

export default function SkillsConstellation({
    skills, lang
}: {
    skills: Skill[];
    lang: 'en' | 'it';
}) {
    const it = lang === 'it';
    const skillRows: [string, string, string, string, string[]][] = [
    [
        "GIS & Spatial Analysis",
        "GIS e analisi spaziale",
        "Vector and raster analysis, terrain modeling, geoprocessing, and thematic mapping for spatial assessment.",
        "Analisi vettoriale e raster, modellazione del terreno, geoprocessing e cartografia tematica.",
        [
            "QGIS",
            "ArcGIS Pro",
            "Vector & Raster Analysis",
            "Geoprocessing",
            "Terrain & DEM Analysis",
            "Coordinate Reference Systems (CRS)",
            "Thematic Cartography"
        ]
    ],
    [
        "Remote Sensing & Earth Observation",
        "Telerilevamento e osservazione della Terra",
        "Processing and analyzing optical and radar satellite imagery to monitor environmental and land-cover changes.",
        "Elaborazione e analisi di immagini satellitari ottiche e radar per il monitoraggio ambientale e della copertura del suolo.",
        [
            "Google Earth Engine (GEE)",
            "Sentinel-1 & Sentinel-2",
            "ESA SNAP",
            "SAR & InSAR",
            "SNAPHU",
            "NDVI & NDWI",
            "Change Detection"
        ]
    ],
    [
        "Spatial Databases & Geospatial Programming",
        "Database spaziali e programmazione geospaziale",
        "Integration, validation, and processing of geospatial datasets using spatial databases and Python-based workflows.",
        "Integrazione, validazione ed elaborazione di dati geospaziali mediante database spaziali e flussi di lavoro Python.",
        [
            "PostgreSQL / PostGIS",
            "SQL & Spatial Queries",
            "Python (GIS Workflows)",
            "GeoPandas",
            "Rasterio / GDAL",
            "Spatial Data Harmonization",
            "Geospatial QA/QC"
        ]
    ],
    [
        "LiDAR & Photogrammetry",
        "LiDAR e fotogrammetria",
        "Processing and analyzing 3D point clouds and photogrammetric data for terrain, vegetation, and spatial mapping.",
        "Elaborazione e analisi di nuvole di punti 3D e dati fotogrammetrici per la cartografia del terreno e della vegetazione.",
        [
            "CloudCompare",
            "Agisoft Metashape",
            "LiDAR Point Cloud Processing",
            "Photogrammetric Processing",
            "Individual Tree Segmentation",
            "UAV-Based Surveying",
            "GNSS / RTK"
        ]
    ],
    [
        "WebGIS & Geospatial Services",
        "WebGIS e servizi geospaziali",
        "Developing interactive web maps and publishing spatial data through geospatial web services.",
        "Sviluppo di mappe web interattive e pubblicazione di dati spaziali mediante servizi geospaziali.",
        [
            "GeoServer",
            "Leaflet",
            "OGC Services (WMS / WFS)",
            "TypeScript",
            "Docker / Nginx",
            "Git / GitHub",
            "qgis2web"
        ]
    ],
    [
        "Environmental & Agricultural GIS",
        "GIS ambientale e agricolo",
        "Applying geospatial technologies to environmental assessment, natural resource management, and precision agriculture.",
        "Applicazione delle tecnologie geospaziali alla valutazione ambientale, alla gestione delle risorse naturali e all'agricoltura di precisione.",
        [
            "Watershed Analysis",
            "Land Use / Land Cover",
            "Environmental Monitoring",
            "Land-Use Planning",
            "Water Resources GIS",
            "Precision Agriculture",
            "Vegetation Monitoring"
        ]
    ]
];

    const revisedSkills = skills.slice(0, 6).map((skill, i) => ({
        ...skill,
        number: String(i + 1).padStart(2, '0'),
        title: skillRows[i][it ? 1 : 0],
        summary: skillRows[i][it ? 3 : 2],
        tools: skillRows[i][4]
    }));


    return (
        <section id="skills" className="mg-skills-v4">
            <h2>{it ? 'Competenze tecniche' : 'Technical Skills'}</h2>
            <div className="mg-skills-divider" />

            <div className="mg-skills-grid">
                {revisedSkills.map((skill, i) => (
                    <details className="mg-skills-card" key={skill.number}>
                        <summary>
                            <div className="mg-skills-top">
                                <svg viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true">
                                    <path d={icons[[0, 1, 2, 3, 5, 4][i]]} />
                                </svg>
                                <span>{skill.number}</span>
                            </div>

                            <h3>{skill.title}</h3>

                            <div className="mg-skills-action">
                                <span>{it ? 'Esplora' : 'Explore skills'}</span>
                                <span className="mg-skills-plus" aria-hidden="true"/>
                            </div>
                        </summary>

                        <div className="mg-skills-content">
                            <p>{skill.summary}</p>
                            <ul>
                                {skill.tools.map(tool => (
                                    <li key={tool}>{tool}</li>
                                ))}
                            </ul>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
