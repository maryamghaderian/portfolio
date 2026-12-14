import './education-v3.css';
import './hero-final.css'
import ProjectLabHub from './ProjectLabHub'
import CartographyGallery from './CartographyGallery'
import SkillsConstellation from './SkillsConstellation'
import SatelliteStudio from './SatelliteStudio'
import LidarExplorer from './LidarExplorer'
import WorkflowExplorer from './WorkflowExplorer'
import EarthExplorer from './EarthExplorer'
import { useEffect, useRef, useState, type FormEvent, type MouseEvent as RMouseEvent, type ReactNode } from 'react'

/* ==================================================================== */
/*  SETTINGS                                                             */
/* ==================================================================== */

/**
 * Contact form powered by FormSubmit (free third-party email delivery).
 * REQUIRED ONCE: submit a test message, then click the FormSubmit activation link
 * sent to the destination inbox. A test submission before activation is NOT delivered.
 * Keep the endpoint constant in source; FormSubmit will handle delivery after activation.
 */
const FORM_ENDPOINT = 'https://formspree.io/f/mzegrywj'

// Vite public assets must use the configured deployment base path.
// Works in development and when hosted at /portfolio/ on GitHub Pages.
const publicAsset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

type Lang = 'en' | 'it'
type Theme = 'dark' | 'light'

/* ==================================================================== */
/*  STATIC DATA (language independent)                                   */
/* ==================================================================== */

const contact = {
  email: 'maryam.ghaderian.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maryamghaderian',
  github: 'https://github.com/maryamghaderian',
}

const navHrefs = ['#home', '#about', '#education', '#projects', '#experience', '#certificates', '#skills', '#contact']

type CompareImages = { before: string; after: string }

type ProjectBase = {
  index: string
  linkedinPost: string
  link: string
  image: string
  tools: string[]
  /**
   * Optional before/after slider. Fill this in when you have two images, e.g.
   *   compare: { before: '/projects/amatrice-before.jpg', after: '/projects/amatrice-after.jpg' }
   * and the project image is replaced by a draggable comparison slider.
   */
  compare?: CompareImages
}

const projectsBase: ProjectBase[] = [
  {
    index: '01',
    linkedinPost: 'https://lnkd.in/p/diUkxrmd',
    link: 'https://github.com/maryamghaderian/orchard-webgis-data-harmonization',
    image: 'https://raw.githubusercontent.com/maryamghaderian/orchard-webgis-data-harmonization/main/assets/webgis_interface.png',
    tools: ['LiDAR', 'PostGIS', 'GeoServer', 'Leaflet'],
  },
  {
    index: '02',
    linkedinPost: 'https://lnkd.in/p/dCvbYZKg',
    link: 'https://github.com/maryamghaderian/sentinel1-insar-amatrice-2016',
    image: 'https://raw.githubusercontent.com/maryamghaderian/sentinel1-insar-amatrice-2016/main/figures/final/amatrice_insar_los_displacement_validation.png',
    tools: ['SAR', 'InSAR', 'Earth Observation'],
  },
  {
    index: '03',
    linkedinPost: 'https://lnkd.in/p/d7NiS_af',
    link: 'https://github.com/maryamghaderian/water-environmental-geodecision-webgis-turin-po',
    image: 'https://raw.githubusercontent.com/maryamghaderian/water-environmental-geodecision-webgis-turin-po/main/04_outputs/screenshots/webgis_ndvi_overview_screenshot.png',
    tools: ['Sentinel-2', 'QGIS', 'Spatial Analysis'],
  },
]

const experienceBase = [
  { period: '2015–2019', organization: 'Range and Watershed Management Organization' },
    { period: '2011–2013', organization: 'Abnemood Shomal Shargh' },
]

type CertBaseItem = { title: string; issuer: string; image: string; file?: string }
type CertBaseAlbum = { id: string; cover: string; issuer: string; items: CertBaseItem[] }

const certBase: CertBaseAlbum[] = [
  {
    id: 'geospatial-remote-sensing',
    issuer: 'NASA ARSET · Esri · Politecnico di Torino',
    cover: publicAsset('/certificates/nasa-fundamentals-remote-sensing.jpg'),
    items: [
      { title: 'Fundamentals of Remote Sensing', issuer: 'NASA Applied Remote Sensing Training (ARSET) Program', image: publicAsset('/certificates/nasa-fundamentals-remote-sensing.jpg') },
      { title: 'Processing SAR Data in ArcGIS Notebooks', issuer: 'Esri Training', image: publicAsset('/certificates/esri-processing-sar-arcgis-notebooks.jpg') },
      { title: 'Geo²Plan – Geomatics for Geology and Planning', issuer: 'Politecnico di Torino · International Summer School', image: publicAsset('/certificates/geo2plan-polito.jpg'), file: publicAsset('/certificates/GHADERIAN_GEO2PLAN_polito_certificate.pdf') },
    ],
  },
  {
    id: 'environment-water-climate',
    issuer: 'UNU-INWEH · FAO · EDHEC / Coursera',
    cover: publicAsset('/certificates/fao-sdg15-land-cover.jpg'),
    items: [
      { title: 'Unconventional Water Resources', issuer: 'United Nations University Institute for Water, Environment and Health (UNU-INWEH)', image: publicAsset('/certificates/unu-unconventional-water-resources.jpg') },
      { title: 'Using Land-Cover Information to Monitor Progress on Sustainable Development Goal 15', issuer: 'FAO eLearning Academy', image: publicAsset('/certificates/fao-sdg15-land-cover.jpg') },
      { title: 'Science and Engineering of Climate Change', issuer: 'EDHEC Business School · Coursera', image: publicAsset('/certificates/science-engineering-climate-change.jpg'), file: publicAsset('/certificates/Science and Engineering of Climate Change.pdf') },
    ],
  },
  {
    id: 'academic-agritech',
    issuer: 'Politecnico di Torino · Università di Torino',
    cover: publicAsset('/certificates/nanotechnologies-agriculture-summer-school.jpg'),
    items: [
      { title: 'Nanotechnologies in Agriculture – 3rd Summer School', issuer: 'Politecnico di Torino · Università di Torino', image: publicAsset('/certificates/nanotechnologies-agriculture-summer-school.jpg') },
    ],
  },
]


/**
 * Representative project-location markers, not precise site polygons.
 * Agrion coordinates identify the Manta fruit research centre (Regione Piemonte);
 * they do not claim to locate the precise surveyed orchard footprint.
 */
const SITES = [
  { id: 'agrion', lat: 44.608889, lng: 7.507778, zoom: 13 },
  { id: 'amatrice', lat: 42.6283, lng: 13.2917, zoom: 10 },
  { id: 'turin', lat: 45.0703, lng: 7.6869, zoom: 10 },
]


/* ==================================================================== */
/*  TRANSLATIONS                                                         */
/* ==================================================================== */

interface ProjectCopy { field: string; title: string; description: string; detail: string; context: string; data: string; method: string; output: string }
interface ExperienceCopy { title: string; arrangement: string; description: string; highlight?: string }
interface SkillCopy { number: string; title: string; label: string; summary: string; tools: string[] }
interface CertAlbumCopy { badge: string; title: string; description: string; items: { date: string; note: string }[] }
interface Copy {
  ui: Record<string, string>
  nav: string[]
  chips: string[]
  projects: Record<string, ProjectCopy>
  experience: ExperienceCopy[]
  skills: SkillCopy[]
  about: { title: string; text: string }[]
  certs: Record<string, CertAlbumCopy>
  sites: Record<string, { name: string; note: string }>
}

const en: Copy = {
  ui: {
    skip: 'Skip to content',
    portfolio: 'Portfolio', credentialEducation: 'MSc · 2026', credentialFoundation: 'MSc · 2021', credentialFocus: 'BSc · 2007',
    role: 'GIS & Geospatial Analyst',
    sub1: 'Remote Sensing', sub2: 'Earth Observation', sub3: 'Environmental GIS',
    tagline: 'Evidence-driven maps. Practical geospatial insight.',
    heroText: 'I use GIS, satellite imagery, and LiDAR data to analyze environmental and territorial challenges. My work focuses on spatial data quality, remote sensing, and producing reliable maps that support practical decision-making.',
    downloadCv: 'Download CV',
    statProjects: 'Selected projects', statRoles: 'Professional roles', statCerts: 'Certificates',
    openRemote: 'Open to remote',
    projectsEyebrow: 'Selected work', projectsTitle: 'Projects',
    caseStudy: 'Case study', linkedin: 'LinkedIn', github: 'GitHub',
    mapEyebrow: 'Where the work happens', mapTitle: 'Study Areas',
    mapHint: 'Interactive map of study areas. Use the +/− controls or pick a site below.',
    mapOverview: 'Italy overview', mapFail: 'The map could not be loaded. Please check your connection.',
    expEyebrow: 'Career', expTitle: 'Experience',
    certEyebrow: 'Credentials', certTitle: 'Certificates',
    issuedBy: 'Issued by', preview: 'Preview', certificate: 'Certificate', certificates: 'Certificates',
    albumContents: 'Album contents', openOriginal: 'View original certificate', closeCerts: 'Close certificates preview',
    skillsEyebrow: 'Expertise', skillsTitle: 'Technical Skills',
    aboutEyebrow: 'The story', aboutTitle: 'About Me',
    availTitle: 'Availability', availRoles: 'GIS, Remote Sensing and Geospatial Analysis roles',
    contactEyebrow: 'Get in touch', contactTitle: 'Contact Me',
    email: 'Email',
    phName: 'Full Name', phEmail: 'Email Address', phSubject: 'Subject', phMessage: 'Your Message',
    aName: 'Full name', aEmail: 'Email address', aSubject: 'Subject', aMessage: 'Message',
    send: 'Send Message', sending: 'Sending…',
    sent: 'Thank you — your message has been sent.',
    error: 'Something went wrong. Please email me directly.',
    toTop: 'Back to top ↑',
    csContext: 'Context', csData: 'Data', csMethod: 'Method', csOutput: 'Output', csTools: 'Tools',
    csClose: 'Close case study', csNote: 'Project overview',
    themeToLight: 'Switch to light theme', themeToDark: 'Switch to dark theme', langLabel: 'Language',
    formNote: 'Opens your email application to send the message.', menu: 'Toggle navigation', cmpBefore: 'Before', cmpAfter: 'After', cmpAria: 'Before and after comparison slider',
    metaDesc: 'GIS & Geospatial Analyst specializing in remote sensing, Earth observation and environmental spatial analysis.',
  },
  nav: ['Home', 'About', 'Education', 'Projects', 'Experience', 'Certificates', 'Skills', 'Contact'],
  chips: ['On-site', 'Hybrid', 'Remote', 'Relocation within Italy', 'International teams'],
  projects: {
    '01': {
      field: 'LIDAR / GEOSPATIAL DATA', title: 'Orchard WebGIS',
      description: 'From point clouds and field observations to validated orchard layers and a local WebGIS prototype.',
      detail: '56 validated crown polygons · 103 apple observations',
      context: 'Turning raw LiDAR point clouds and field observations into harmonized, validated orchard layers that can be explored on the web.',
      data: 'LiDAR point clouds and 103 apple observations collected in the field.',
      method: 'Point-cloud processing and crown delineation, validation against field observations and harmonization into a spatial database (PostGIS).',
      output: '56 validated crown polygons and a local, read-only WebGIS prototype published with GeoServer and Leaflet.',
    },
    '02': {
      field: 'REMOTE SENSING / INSAR', title: 'Amatrice Earthquake InSAR',
      description: 'Sentinel-1 interferometry and qualitative validation of line-of-sight ground deformation.',
      detail: 'Sentinel-1 · SNAP · SNAPHU · QGIS',
      context: 'Measuring from space the ground deformation caused by the 2016 Amatrice earthquake.',
      data: 'Sentinel-1 radar acquisitions covering the event.',
      method: 'Interferometric processing in ESA SNAP, phase unwrapping with SNAPHU, mapping and validation in QGIS.',
      output: 'A line-of-sight displacement map with qualitative validation of the deformation pattern.',
    },
    '03': {
      field: 'ENVIRONMENTAL GIS / EO', title: 'Turin–Po River GeoDecision',
      description: 'An exploratory environmental mapping workflow combining Sentinel-2 indicators and spatial datasets.',
      detail: 'NDVI · NDWI · QGIS · Interactive maps',
      context: 'An exploratory look at vegetation and water conditions along the Po River near Turin.',
      data: 'Sentinel-2 imagery and complementary spatial datasets.',
      method: 'Computation of NDVI and NDWI indicators and spatial analysis in QGIS.',
      output: 'Environmental maps and an interactive WebGIS overview of the indicators.',
    },
  },
 experience: [
  {
    title: 'GIS Specialist',
    arrangement: 'Part-time / Project-based',
    highlight: '45+ thematic maps · 7,920 ha',
    description: 'Produced more than 45 thematic GIS maps for rangeland and watershed management studies covering over 7,920 hectares. Organized and analyzed spatial datasets, delivering clear cartographic outputs for land and water assessments, technical reporting, and planning.'
  },
  {
    title: 'Technical & GIS Analyst',
    arrangement: 'Full-time',
    highlight: '10 sub-basins · 6,755 ha',
    description: 'Supported spatial assessment of a 6,755-hectare watershed divided into ten sub-basins. Prepared and interpreted GIS datasets and thematic maps to characterize the area and inform watershed evaluation, technical reporting, and planning.'
  },
],
  skills: [
    { number: '01', title: 'GIS & Spatial Analysis', label: 'Core expertise', summary: 'Spatial data processing, analysis and thematic mapping for environmental and territorial applications.', tools: ['QGIS', 'ArcGIS Pro', 'Spatial data processing', 'Thematic cartography', 'Coordinate systems & projections', 'Spatial data harmonization'] },
    { number: '02', title: 'Remote Sensing & EO', label: 'Core expertise', summary: 'Processing and interpretation of optical and radar imagery for environmental monitoring and spatial analysis.', tools: ['Sentinel-1 / Sentinel-2', 'ESA SNAP', 'SNAPHU', 'SAR / InSAR workflows', 'NDVI / NDWI', 'Raster analysis'] },
    { number: '03', title: 'Spatial Data Management', label: 'Technical workflow', summary: 'Geospatial data organization, validation and harmonization for reliable analysis and publication.', tools: ['PostgreSQL / PostGIS', 'Python-assisted GIS workflows', 'GeoPandas', 'Rasterio / GDAL', 'Vector & raster QA/QC', 'Spatial database preparation'] },
    { number: '04', title: 'Geomatics & LiDAR', label: 'Applied project experience', summary: 'Field-survey and LiDAR data processing for mapping and spatial assessment.', tools: ['LiDAR point clouds', 'CloudCompare', 'GNSS / RTK', 'UAV-based surveying', 'Point-cloud processing', 'Field geospatial data', 'Agisoft Metashape', 'Photogrammetric processing'] },
    { number: '05', title: 'Environmental GIS', label: 'Domain expertise', summary: 'Spatial analysis for watershed management, environmental monitoring and territorial planning.', tools: ['Watershed analysis', 'Land use / land cover', 'Territorial assessment', 'Environmental monitoring', 'Water resources GIS', 'Decision-support maps'] },
    { number: '06', title: 'WebGIS & Publication', label: 'Supporting capability', summary: 'Web mapping and publication of GIS outputs, including local read-only prototypes.', tools: ['GeoServer', 'WMS / WFS', 'Leaflet', 'TypeScript / Vite', 'Docker / Nginx', 'QGIS2Web'] },
  ],
  about: [
    { title: 'Who I Am', text: 'I am a GIS and Geospatial Analyst with a background in environmental and water engineering. My work focuses on spatial data analysis, remote sensing and thematic mapping for environmental monitoring, watershed studies and territorial assessment. I combine technical GIS workflows with clear cartographic communication to make geographic information useful for practical decisions.' },
    { title: 'My Professional Journey', text: 'My professional experience began with GIS mapping and analysis for water resources, watershed management and environmental studies. I later completed an MSc in Environmental Engineering and an MSc in Agritech Engineering at Politecnico di Torino in 2026. Recent projects have focused on Sentinel-1 InSAR, LiDAR-based orchard mapping, geospatial data harmonization and interactive environmental mapping.' },
    { title: 'What I Bring', text: 'I bring experience preparing, validating and interpreting geospatial datasets, producing thematic maps and supporting technical assessments. My strengths include attention to spatial data quality, multidisciplinary problem-solving and clear communication of analysis results. I contribute a practical perspective to GIS, Remote Sensing and Geospatial Analysis projects, including work with international teams.' },
  ],
  certs: {
    'geospatial-remote-sensing': {
      badge: 'Geospatial / Remote Sensing', title: 'Geospatial & Remote Sensing',
      description: 'Professional training in remote sensing, SAR processing, and applied geomatics.',
      items: [
        { date: 'Awarded on 22 December 2025', note: 'Introductory remote sensing training focused on Earth observation principles and practical interpretation of remotely sensed data.' },
        { date: 'Completed on 1 January 2026', note: 'Focused on processing SAR data in the ArcGIS ecosystem, reinforcing skills relevant to radar-based geospatial workflows.' },
        { date: '30 August – 6 September 2026', note: 'Field-based international summer school on geomatics, geology, spatial planning and mountain territories.' },
      ],
    },
    'environment-water-climate': {
      badge: 'Environment / Water / Climate', title: 'Environment, Water & Climate',
      description: 'Complementary training in water resources, environmental monitoring, and climate science.',
      items: [
        { date: 'Completed on 29 October 2024', note: 'Short course on unconventional water resources, relevant to environmental engineering and water-related sustainability topics.' },
        { date: 'Completed on 7 August 2026', note: 'Focused on land-cover information for monitoring SDG 15, linking geospatial data to sustainability and environmental reporting.' },
        { date: 'Completed on 24 October 2022', note: 'Coursework on climate-change science and engineering concepts, adding broader context to environmental and geospatial analysis.' },
      ],
    },
    'academic-agritech': {
      badge: 'Academic / Agritech', title: 'Academic & Agritech Training',
      description: 'University-based training in agricultural innovation and applied science.',
      items: [
        { date: 'Attended on 19–20 September 2024', note: 'Certificate of attendance for a summer school linked to innovation in agriculture and applied agritech topics.' },
      ],
    },
  },
  sites: {
    amatrice: { name: 'Amatrice', note: '2016 earthquake area · Sentinel-1 InSAR deformation study' },
    turin: { name: 'Turin–Po River', note: 'Sentinel-2 NDVI / NDWI environmental mapping (approximate location)' },
  },
}

const it: Copy = {
  ui: {
    skip: 'Vai al contenuto',
    portfolio: 'Portfolio', credentialEducation: 'Laurea magistrale · 2026', credentialFoundation: 'Laurea magistrale · 2021', credentialFocus: 'Laurea triennale · 2007',
    role: 'GIS & Geospatial Analyst',
    sub1: 'Telerilevamento', sub2: 'Osservazione della Terra', sub3: 'GIS ambientale',
    tagline: 'Mappe basate sui dati. Analisi geospaziali concrete.',
    heroText: 'Utilizzo GIS, immagini satellitari e dati LiDAR per analizzare problematiche ambientali e territoriali. Mi occupo di qualità dei dati spaziali, telerilevamento e produzione di mappe affidabili a supporto delle decisioni operative.',
    downloadCv: 'Scarica il CV',
    statProjects: 'Progetti selezionati', statRoles: 'Ruoli professionali', statCerts: 'Certificati',
    openRemote: 'Disponibile da remoto',
    projectsEyebrow: 'Lavori selezionati', projectsTitle: 'Progetti',
    caseStudy: 'Case study', linkedin: 'LinkedIn', github: 'GitHub',
    mapEyebrow: 'Dove nasce il lavoro', mapTitle: 'Aree di studio',
    mapHint: 'Mappa interattiva delle aree di studio. Usa i controlli +/− o scegli un sito qui sotto.',
    mapOverview: 'Panoramica Italia', mapFail: 'Impossibile caricare la mappa. Controlla la connessione.',
    expEyebrow: 'Carriera', expTitle: 'Esperienza',
    certEyebrow: 'Credenziali', certTitle: 'Certificati',
    issuedBy: 'Rilasciato da', preview: 'Anteprima', certificate: 'Certificato', certificates: 'Certificati',
    albumContents: "Contenuto dell'album", openOriginal: "Visualizza il certificato originale", closeCerts: "Chiudi l'anteprima dei certificati",
    skillsEyebrow: 'Know-how', skillsTitle: 'Competenze tecniche',
    aboutEyebrow: 'La mia storia', aboutTitle: 'Chi sono',
    availTitle: 'Disponibilità', availRoles: 'Ruoli in ambito GIS, Remote Sensing e Analisi Geospaziale',
    contactEyebrow: 'Parliamone', contactTitle: 'Contattami',
    email: 'Email',
    phName: 'Nome e cognome', phEmail: 'Indirizzo email', phSubject: 'Oggetto / Opportunità', phMessage: 'Il tuo messaggio',
    aName: 'Nome e cognome', aEmail: 'Indirizzo email', aSubject: 'Oggetto', aMessage: 'Messaggio',
    send: 'Invia messaggio', sending: 'Invio in corso…',
    sent: 'Grazie — il tuo messaggio è stato inviato.',
    error: 'Qualcosa è andato storto. Scrivimi direttamente via email.',
    toTop: 'Torna su ↑',
    csContext: 'Contesto', csData: 'Dati', csMethod: 'Metodo', csOutput: 'Risultato', csTools: 'Strumenti',
    csClose: 'Chiudi il case study', csNote: 'Panoramica del progetto',
    themeToLight: 'Passa al tema chiaro', themeToDark: 'Passa al tema scuro', langLabel: 'Lingua',
    formNote: 'Apre la tua app email per inviare il messaggio.', menu: 'Apri/chiudi menu', cmpBefore: 'Prima', cmpAfter: 'Dopo', cmpAria: 'Cursore di confronto prima e dopo',
    metaDesc: 'GIS e Geospatial Analyst specializzata in telerilevamento, osservazione della Terra e analisi spaziale ambientale.',
  },
  nav: ['Home', 'Chi sono', 'Formazione', 'Progetti', 'Esperienza', 'Certificati', 'Competenze', 'Contatti'],
  chips: ['In sede', 'Ibrido', 'Da remoto', 'Trasferimento in Italia', 'Team internazionali'],
  projects: {
    '01': {
      field: 'LIDAR / DATI GEOSPAZIALI', title: 'Orchard WebGIS',
      description: 'Da nuvole di punti e osservazioni di campo a livelli validati del frutteto e a un prototipo WebGIS locale.',
      detail: '56 poligoni di chioma validati · 103 osservazioni di mele',
      context: 'Trasformare nuvole di punti LiDAR grezze e osservazioni di campo in livelli armonizzati e validati del frutteto, esplorabili sul web.',
      data: 'Nuvole di punti LiDAR e 103 osservazioni di mele raccolte sul campo.',
      method: 'Elaborazione della nuvola di punti e delineazione delle chiome, validazione con le osservazioni di campo e armonizzazione in un database spaziale (PostGIS).',
      output: '56 poligoni di chioma validati e un prototipo WebGIS locale in sola lettura pubblicato con GeoServer e Leaflet.',
    },
    '02': {
      field: 'TELERILEVAMENTO / INSAR', title: 'Terremoto di Amatrice – InSAR',
      description: 'Interferometria Sentinel-1 e validazione qualitativa della deformazione del suolo lungo la linea di vista (LOS).',
      detail: 'Sentinel-1 · SNAP · SNAPHU · QGIS',
      context: 'Misurare dallo spazio la deformazione del suolo causata dal terremoto di Amatrice del 2016.',
      data: "Acquisizioni radar Sentinel-1 relative all'evento.",
      method: 'Elaborazione interferometrica con ESA SNAP, unwrapping di fase con SNAPHU, mappatura e validazione in QGIS.',
      output: 'Una mappa di spostamento lungo la linea di vista con validazione qualitativa dello schema di deformazione.',
    },
    '03': {
      field: 'GIS AMBIENTALE / EO', title: 'Torino–Po GeoDecision',
      description: 'Un flusso di mappatura ambientale esplorativo che combina indicatori Sentinel-2 e dataset spaziali.',
      detail: 'NDVI · NDWI · QGIS · Mappe interattive',
      context: "Uno sguardo esplorativo alle condizioni di vegetazione e acqua lungo il Po nei pressi di Torino.",
      data: 'Immagini Sentinel-2 e dataset spaziali complementari.',
      method: 'Calcolo degli indicatori NDVI e NDWI e analisi spaziale in QGIS.',
      output: 'Mappe ambientali e una panoramica WebGIS interattiva degli indicatori.',
    },
  },
experience: [
  {
    title: 'Specialista GIS',
    arrangement: 'Part-time / Su progetto',
    highlight: '45+ mappe tematiche · 7.920 ha',
    description: "Ho prodotto oltre 45 mappe tematiche GIS per studi sulla gestione di pascoli e bacini idrografici relativi a più di 7.920 ettari. Ho organizzato e analizzato dati spaziali, realizzando elaborati cartografici per valutazioni territoriali e idriche, relazioni tecniche e pianificazione."
  },
  {
    title: 'Analista Tecnico e GIS',
    arrangement: 'Tempo pieno',
    highlight: '10 sottobacini · 6.755 ha',
    description: "Ho contribuito alla valutazione spaziale di un bacino idrografico di 6.755 ettari suddiviso in dieci sottobacini. Ho preparato e interpretato dataset GIS e mappe tematiche per descrivere il territorio e supportare valutazioni del bacino, relazioni tecniche e pianificazione."
  },
],
  skills: [
    { number: '01', title: 'GIS e analisi spaziale', label: 'Competenza chiave', summary: 'Elaborazione e analisi dei dati spaziali e cartografia tematica per applicazioni ambientali e territoriali.', tools: ['QGIS', 'ArcGIS Pro', 'Elaborazione di dati spaziali', 'Cartografia tematica', 'Sistemi di coordinate e proiezioni', 'Armonizzazione dei dati spaziali'] },
    { number: '02', title: 'Telerilevamento e EO', label: 'Competenza chiave', summary: "Elaborazione e interpretazione di immagini ottiche e radar per il monitoraggio ambientale e l'analisi spaziale.", tools: ['Sentinel-1 / Sentinel-2', 'ESA SNAP', 'SNAPHU', 'Flussi di lavoro SAR / InSAR', 'NDVI / NDWI', 'Analisi raster'] },
    { number: '03', title: 'Gestione dei dati spaziali', label: 'Flusso di lavoro tecnico', summary: "Organizzazione, validazione e armonizzazione di dati geospaziali per analisi e pubblicazione affidabili.", tools: ['PostgreSQL / PostGIS', 'Flussi GIS con Python', 'GeoPandas', 'Rasterio / GDAL', 'QA/QC di vettori e raster', 'Preparazione di database spaziali'] },
    { number: '04', title: 'Geomatica e LiDAR', label: 'Esperienza applicata ai progetti', summary: 'Elaborazione di rilievi sul campo e dati LiDAR per cartografia e valutazioni spaziali.', tools: ['Nuvole di punti LiDAR', 'CloudCompare', 'GNSS / RTK', 'Rilievi con UAV', 'Elaborazione di nuvole di punti', 'Dati geospaziali di campo', 'Agisoft Metashape', 'Photogrammetric processing'] },
    { number: '05', title: 'GIS ambientale', label: 'Competenza di dominio', summary: 'Analisi spaziale per la gestione dei bacini, il monitoraggio ambientale e la pianificazione territoriale.', tools: ['Analisi di bacino', 'Uso / copertura del suolo', 'Valutazione territoriale', 'Monitoraggio ambientale', 'GIS per le risorse idriche', 'Mappe di supporto alle decisioni'] },
    { number: '06', title: 'WebGIS e pubblicazione', label: 'Competenza di supporto', summary: 'Pubblicazione di risultati GIS su mappe web e prototipi locali in sola lettura.', tools: ['GeoServer', 'WMS / WFS', 'Leaflet', 'TypeScript / Vite', 'Docker / Nginx', 'QGIS2Web'] },
  ],
  about: [
    { title: 'Chi sono', text: 'Sono una GIS e Geospatial Analyst con una formazione in ingegneria ambientale e delle risorse idriche. Mi occupo di analisi dei dati spaziali, telerilevamento e cartografia tematica per il monitoraggio ambientale, gli studi di bacino e la valutazione territoriale. Unisco flussi di lavoro GIS tecnici e una comunicazione cartografica chiara per rendere le informazioni geografiche utili alle decisioni pratiche.' },
    { title: 'Il mio percorso professionale', text: 'Ho iniziato il mio percorso professionale con la cartografia e l’analisi GIS per le risorse idriche, la gestione dei bacini e gli studi ambientali. Ho poi conseguito una laurea magistrale in Ingegneria Ambientale e un MSc in Agritech Engineering al Politecnico di Torino nel 2026. I progetti più recenti riguardano InSAR con Sentinel-1, mappatura di frutteti con LiDAR, armonizzazione di dati geospaziali e cartografia ambientale interattiva.' },
    { title: 'Cosa porto', text: 'Ho esperienza nella preparazione, validazione e interpretazione di dataset geospaziali, nella produzione di carte tematiche e nel supporto alle valutazioni tecniche. I miei punti di forza comprendono l’attenzione alla qualità dei dati spaziali, un approccio multidisciplinare e la comunicazione chiara dei risultati. Porto una prospettiva pratica nei progetti GIS, di telerilevamento e di analisi geospaziale, anche in team internazionali.' },
  ],
  certs: {
    'geospatial-remote-sensing': {
      badge: 'Geospaziale / Telerilevamento', title: 'Geospaziale e Telerilevamento',
      description: "Formazione in telerilevamento, elaborazione SAR e geomatica applicata.",
      items: [
        { date: 'Conseguito il 22 dicembre 2025', note: "Formazione introduttiva sul telerilevamento, incentrata sui principi dell'osservazione della Terra e sull'interpretazione pratica dei dati telerilevati." },
        { date: 'Completato il 1° gennaio 2026', note: "Incentrato sull'elaborazione di dati SAR nell'ecosistema ArcGIS, rafforzando competenze utili per i flussi di lavoro geospaziali basati su radar." },
        { date: '30 agosto – 6 settembre 2026', note: 'Scuola estiva internazionale sul campo su geomatica, geologia, pianificazione territoriale e territori montani.' },
      ],
    },
    'environment-water-climate': {
      badge: 'Ambiente / Acqua / Clima', title: 'Ambiente, Acqua e Clima',
      description: 'Formazione complementare in risorse idriche, monitoraggio ambientale e scienze del clima.',
      items: [
        { date: 'Completato il 29 ottobre 2024', note: "Breve corso sulle risorse idriche non convenzionali, rilevante per l'ingegneria ambientale e i temi di sostenibilità legati all'acqua." },
        { date: 'Completato il 7 agosto 2026', note: "Incentrato sull'uso delle informazioni sulla copertura del suolo per monitorare l'SDG 15, collegando dati geospaziali, sostenibilità e rendicontazione ambientale." },
        { date: 'Completato il 24 ottobre 2022', note: "Corso su scienza e ingegneria del cambiamento climatico, che aggiunge un contesto più ampio all'analisi ambientale e geospaziale." },
      ],
    },
    'academic-agritech': {
      badge: 'Accademico / Agritech', title: 'Formazione accademica e Agritech',
      description: "Formazione universitaria in innovazione agricola e scienze applicate.",
      items: [
        { date: 'Frequentato il 19–20 settembre 2024', note: "Attestato di partecipazione a una scuola estiva legata all'innovazione in agricoltura e ai temi applicati dell'agritech." },
      ],
    },
  },
  sites: {
    amatrice: { name: 'Amatrice', note: 'Area del terremoto del 2016 · studio di deformazione InSAR con Sentinel-1' },
    turin: { name: 'Torino–Po', note: 'Mappatura ambientale NDVI / NDWI con Sentinel-2 (posizione approssimativa)' },
  },
}

const COPY: Record<Lang, Copy> = { en, it }

/* ==================================================================== */
/*  HELPERS                                                              */
/* ==================================================================== */

function readStore(key: string): string | null {
  try { return window.localStorage.getItem(key) } catch { return null }
}
function writeStore(key: string, value: string) {
  try { window.localStorage.setItem(key, value) } catch { /* storage unavailable */ }
}

let leafletPromise: Promise<any> | null = null
function loadLeaflet(): Promise<any> {
  const w = window as any
  if (w.L) return Promise.resolve(w.L)
  if (leafletPromise) return leafletPromise
  leafletPromise = new Promise((resolve, reject) => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link')
      link.id = 'leaflet-css'
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      document.head.appendChild(link)
    }
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
    script.async = true
    script.onload = () => resolve((window as any).L)
    script.onerror = () => { leafletPromise = null; reject(new Error('leaflet failed to load')) }
    document.body.appendChild(script)
  })
  return leafletPromise
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/* ==================================================================== */
/*  SMALL COMPONENTS                                                     */
/* ==================================================================== */

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  )
}

function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const move = (e: RMouseEvent<HTMLSpanElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.3
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return (
    <span ref={ref} onMouseMove={move} onMouseLeave={leave} className={`inline-block transition-transform duration-300 ease-out ${className}`}>
      {children}
    </span>
  )
}

function SectionHeading({ eyebrow, title, small = false }: { eyebrow: string; title: string; small?: boolean }) {
  return (
    <Reveal className={small ? 'mb-8 lg:mb-10' : 'mb-14 lg:mb-20'}>
      {eyebrow && (
        <div className="flex items-center gap-5">
          <span className="font-display c-gold text-[15px] italic tracking-[.08em]">{eyebrow}</span>
          <span aria-hidden="true" className="h-px w-24 bg-gradient-to-r from-[var(--gold)] to-transparent opacity-70" />
        </div>
      )}
      {small ? (
        <h3 className="font-display c-ink mt-3 text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.05] tracking-[-.02em]">{title}</h3>
      ) : (
        <h2 className={`font-display c-ink ${eyebrow ? 'mt-4' : 'mt-0'} text-[clamp(2.8rem,6vw,5.6rem)] font-medium leading-[1.02] tracking-[-.02em]`}>{title}</h2>
      )}
    </Reveal>
  )
}

function IconArrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-px">{diagonal ? '↗' : '→'}</span>
}

type SocialName = 'linkedin' | 'github'
function SocialIcon({ name }: { name: SocialName }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true as const }
  if (name === 'linkedin') return <svg {...common}><path d="M4.6 3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM3.3 8h2.6v12H3.3V8Zm5 0h2.5v1.7c.6-1.1 1.7-1.9 3.6-1.9 3 0 4.1 1.9 4.1 5V20h-2.7v-6.4c0-1.5-.3-3-2.1-3-1.9 0-2.7 1.5-2.7 3V20H8.3V8Z" /></svg>
  return <svg {...common}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.21.68-.48v-1.7c-2.77.6-3.35-1.18-3.35-1.18-.46-1.16-1.12-1.47-1.12-1.47-.91-.63.07-.62.07-.62 1 .07 1.54 1.03 1.54 1.03.89 1.52 2.34 1.08 2.91.82.09-.65.35-1.08.64-1.32-2.21-.25-4.53-1.1-4.53-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.32 4.69-4.54 4.94.36.31.69.92.69 1.85v2.73c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
}

function CompareSlider({ before, after, alt, labels }: { before: string; after: string; alt: string; labels: { before: string; after: string; aria: string } }) {
  const [pos, setPos] = useState(50)
  return (
    <div className="relative h-full w-full select-none overflow-hidden">
      <img src={after} alt={`${alt} — ${labels.after}`} className="absolute inset-0 h-full w-full object-contain" decoding="async" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${alt} — ${labels.before}`} className="h-full w-full object-contain" decoding="async" />
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-[var(--hdr)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.2em] c-gold">{labels.before}</span>
      <span className="absolute right-3 top-3 rounded-full bg-[var(--hdr)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.2em] c-gold">{labels.after}</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-[var(--gold)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bd-x bg-[var(--bg)] c-gold">↔</span>
      </div>
      <input type="range" min={0} max={100} value={pos} aria-label={labels.aria} onChange={e => setPos(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  )
}

/* Each project keeps its geographical context beside its own case study. */
function ProjectLocationMap({ siteId, lang }: { siteId: 'agrion' | 'amatrice' | 'turin'; lang: Lang }) {
  const mapElement = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const site = SITES.find(s => s.id === siteId)!
  useEffect(() => {
    let stopped = false
    let map: any = null
    loadLeaflet().then(L => {
      if (stopped || !mapElement.current) return
      map = L.map(mapElement.current, { scrollWheelZoom: false, zoomControl: true, dragging: true })
        .setView([site.lat, site.lng], site.zoom)
      
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  referrerPolicy: 'strict-origin-when-cross-origin',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
}).addTo(map)

      L.circleMarker([site.lat, site.lng], {
        radius: 9, color: '#d6b87a', weight: 2, fillColor: '#d6b87a', fillOpacity: .65,
      }).addTo(map)
      // Location is representative of the study area, not an exact project boundary.
      requestAnimationFrame(() => { if (!stopped) map.invalidateSize() })
    }).catch(() => { if (!stopped) setFailed(true) })
    return () => { stopped = true; if (map) map.remove() }
  }, [siteId])
  const name = siteId === 'agrion' ? 'Fondazione Agrion · Manta (CN)' : siteId === 'amatrice' ? 'Amatrice' : (lang === 'it' ? 'Torino–Po' : 'Turin–Po River')
  return (
    <div className="mt-8 overflow-hidden rounded-[8px] border bd-s bg-alt">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="c-gold text-[11px] font-semibold uppercase tracking-[.12em]">{lang === 'it' ? 'Area di studio' : 'Study area'} · {name}</span>
        <span className="c-mute text-[11px]">{siteId === 'agrion' ? (lang === 'it' ? 'Centro di ricerca · non il perimetro del meleto' : 'Research centre · not orchard boundary') : (lang === 'it' ? 'Posizione indicativa' : 'Approximate location')}</span>
      </div>
      {failed ? <div className="c-soft grid h-[195px] place-items-center text-[13px]">{lang === 'it' ? 'Mappa non disponibile' : 'Map unavailable'}</div>
        : <div ref={mapElement} role="region" aria-label={`${name} study area map`} className="relative z-0 h-[195px] w-full" />}
    </div>
  )
}

/* ==================================================================== */
/*  APP                                                                  */
/* ==================================================================== */

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = readStore('mg-lang')
    if (saved === 'en' || saved === 'it') return saved
    return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('it') ? 'it' : 'en'
  })
  const [theme, setTheme] = useState<Theme>(() => (readStore('mg-theme') === 'dark' ? 'dark' : 'light'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(() => window.location.hash || '#home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [photoFailed, setPhotoFailed] = useState(false)
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null)
  const [selectedCertificateIndex, setSelectedCertificateIndex] = useState(0)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [atlasSite, setAtlasSite] = useState<'agrion' | 'amatrice' | 'turin'>('agrion')
  const [showAtlasMap, setShowAtlasMap] = useState(false)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'activation' | 'timeout' | 'error'>('idle')

  const t = COPY[lang]

  /* ---- merged, language-resolved data ---- */
  const projects = projectsBase.map(p => ({ ...p, ...t.projects[p.index] }))
  const experience = experienceBase.map((e, i) => ({ ...e, ...t.experience[i] }))
  const albums = certBase.map(a => {
    const c = t.certs[a.id]
    return { ...a, badge: c.badge, title: c.title, description: c.description, items: a.items.map((item, i) => ({ ...item, ...c.items[i] })) }
  })
  const selectedAlbum = albums.find(a => a.id === selectedAlbumId) ?? null
  const selectedCertificate = selectedAlbum ? selectedAlbum.items[selectedCertificateIndex] : null
  const selectedProject = projects.find(p => p.index === selectedProjectId) ?? null

  /* ---- persistence, theme, language, SEO ---- */
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStore('mg-theme', theme)
    setMeta('name', 'theme-color', theme === 'dark' ? '#050b09' : '#f6f1e7')
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    writeStore('mg-lang', lang)
    const title = `Maryam Ghaderian — ${t.ui.role}`
    document.title = title
    setMeta('name', 'description', t.ui.metaDesc)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', t.ui.metaDesc)
    setMeta('property', 'og:type', 'website')
    setMeta('name', 'twitter:card', 'summary_large_image')
  }, [lang, t])

  useEffect(() => {
    let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!icon) {
      icon = document.createElement('link')
      icon.rel = 'icon'
      document.head.appendChild(icon)
    }
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='32' fill='#07120e'/><text x='32' y='41' font-size='26' text-anchor='middle' fill='#d6b87a' font-family='Georgia,serif' font-style='italic'>MG</text></svg>"
    icon.type = 'image/svg+xml'
    icon.href = `data:image/svg+xml,${encodeURIComponent(svg)}`

    const ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Maryam Ghaderian',
      jobTitle: 'GIS & Geospatial Analyst',
      email: `mailto:${contact.email}`,
      sameAs: [contact.linkedin, contact.github],
      knowsAbout: ['GIS', 'Remote Sensing', 'Earth Observation', 'InSAR', 'LiDAR', 'WebGIS', 'Environmental spatial analysis'],
    })
    document.head.appendChild(ld)
    return () => { ld.remove() }
  }, [])

  
/* ---- scroll tracking ---- */
useEffect(() => {
    let lockedSection: string | null = null

    const getSections = () => {
        const links = Array.from(
            document.querySelectorAll<HTMLAnchorElement>(
                'nav[aria-label="Main navigation"] a[href^="#"]'
            )
        )

        const hrefs = links.length
            ? links.map(link => link.hash)
            : [...navHrefs, '#education']

        return hrefs
            .map(h => document.getElementById(h.slice(1)))
            .filter((el): el is HTMLElement => el !== null)
            .sort((a, b) =>
                a.getBoundingClientRect().top -
                b.getBoundingClientRect().top
            )
    }

    const update = () => {
        if (lockedSection) {
            setActiveSection(lockedSection)
        } else {
            let current = '#home'

            for (const section of getSections()) {
                if (section.getBoundingClientRect().top <= 160) {
                    current = '#' + section.id
                }
            }

            if (
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 5
            ) {
                current = '#contact'
            }

            setActiveSection(current)
        }

        setScrolled(window.scrollY > 30)

        const max =
            document.documentElement.scrollHeight -
            window.innerHeight

        setProgress(max > 0
            ? Math.min(100, window.scrollY / max * 100)
            : 0)
    }

    const selectSection = (event: MouseEvent) => {
        const target = event.target as Element
        const link = target.closest<HTMLAnchorElement>(
            'a[href^="#"]'
        )

        if (!link || !getSections().some(
            section => '#' + section.id === link.hash
        )) return

        lockedSection = link.hash
        setActiveSection(link.hash)
    }

    const unlock = () => {
        lockedSection = null
    }

    const unlockKeyboard = (event: KeyboardEvent) => {
        if (['ArrowDown', 'ArrowUp', 'PageDown',
             'PageUp', 'Home', 'End', ' '].includes(event.key)) {
            unlock()
        }
    }

    const unlockScrollbar = (event: PointerEvent) => {
        if (event.target === document.documentElement) {
            unlock()
        }
    }

    document.addEventListener('click', selectSection, true)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('wheel', unlock, { passive: true })
    window.addEventListener('touchstart', unlock, { passive: true })
    window.addEventListener('keydown', unlockKeyboard)
    window.addEventListener('pointerdown', unlockScrollbar)

    update()

    return () => {
        document.removeEventListener('click', selectSection, true)
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
        window.removeEventListener('wheel', unlock)
        window.removeEventListener('touchstart', unlock)
        window.removeEventListener('keydown', unlockKeyboard)
        window.removeEventListener('pointerdown', unlockScrollbar)
    }
}, [])

/* ---- scroll lock + keyboard for overlays ---- */
  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedAlbumId || selectedProjectId ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen, selectedAlbumId, selectedProjectId])

  useEffect(() => {
    if (!selectedAlbumId && !selectedProjectId && !menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAlbumId(null)
        setSelectedProjectId(null)
        setMenuOpen(false)
      }
      if (selectedAlbumId) {
        const count = certBase.find(a => a.id === selectedAlbumId)?.items.length ?? 1
        if (event.key === 'ArrowRight') setSelectedCertificateIndex(prev => Math.min(prev + 1, count - 1))
        if (event.key === 'ArrowLeft') setSelectedCertificateIndex(prev => Math.max(prev - 1, 0))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedAlbumId, selectedProjectId, menuOpen])

  /* ---- contact form ---- */
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const values = new FormData(form)
    if (String(values.get('_gotcha') || '')) return
    const name = String(values.get('fullName') || '').trim()
    const email = String(values.get('email') || '').trim()
    const subject = String(values.get('subject') || '').trim()
    const message = String(values.get('message') || '').trim()
    if (!name || !email || !subject || !message) { setFormStatus('error'); return }

    setFormStatus('sending')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 30000)
    try {
      const res = await fetch(FORM_ENDPOINT, {
          signal: controller.signal,
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message
          })
        })

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }

        setFormStatus('sent')
        form.reset()

    } catch (error) {
      setFormStatus(error instanceof DOMException && error.name === 'AbortError' ? 'timeout' : 'error')
    } finally {
      window.clearTimeout(timeout)
    }
  }

  const inputClass = 'contact-field w-full border-0 border-b bd bg-transparent px-0 py-4 text-[18px] c-ink outline-none transition-colors duration-300 placeholder:text-[var(--mute)] focus:border-[var(--gold)]'


  return (
    <div className="relative min-h-screen overflow-x-hidden bg-page font-body c-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap');

        :root {
          --bg:#050b09; --bg-alt:#07120e; --panel:#0b1d17;
          --ink:#f3ecdc; --body:#c9c4b6; --soft:#9db2a8; --mute:#7f8d86;
          --gold:#d6b87a; --gold-hi:#ecd9ab; --on-gold:#07120e;
          --g1:#b8955a; --g2:#ecd9ab; --g3:#c9a45f;
          --line:rgba(214,184,122,.25); --line-s:rgba(214,184,122,.15); --line-x:rgba(214,184,122,.5);
          --grid:rgba(214,184,122,.045); --glow:rgba(15,107,77,.2); --glow2:rgba(184,149,90,.1);
          --shadow:rgba(0,0,0,.9); --glow-gold:rgba(214,184,122,.35);
          --hdr:rgba(5,11,9,.82); --overlay:rgba(2,6,5,.9); --grain:.055;
        }
        :root[data-theme='light'] {
          --bg:#f6f1e7; --bg-alt:#efe8da; --panel:#fbf8f1;
          --ink:#14201b; --body:#3a443f; --soft:#55655d; --mute:#6f7b74;
          --gold:#8a6a2f; --gold-hi:#6b4f1d; --on-gold:#fffaf0;
          --g1:#7a5c25; --g2:#b08a45; --g3:#8a6a2f;
          --line:rgba(138,106,47,.32); --line-s:rgba(138,106,47,.18); --line-x:rgba(138,106,47,.6);
          --grid:rgba(138,106,47,.08); --glow:rgba(15,107,77,.1); --glow2:rgba(184,149,90,.16);
          --shadow:rgba(60,45,20,.45); --glow-gold:rgba(138,106,47,.3);
          --hdr:rgba(246,241,231,.86); --overlay:rgba(20,24,20,.72); --grain:.035;
        }

        html {scroll-behavior:smooth;scroll-padding-top:90px}
        body {margin:0;background:var(--bg)}
        .font-display {font-family:'Cormorant Garamond','Playfair Display',Georgia,serif}
        .font-body {font-family:'Inter',ui-sans-serif,system-ui,sans-serif}
        ::selection {background:var(--gold);color:var(--on-gold)}

        .bg-page {background:var(--bg)} .bg-alt {background:var(--bg-alt)} .bg-g {background:var(--gold)}
        .panel {background:linear-gradient(160deg,var(--panel),var(--bg-alt))}
        .c-ink {color:var(--ink)} .c-body {color:var(--body)} .c-soft {color:var(--soft)} .c-mute {color:var(--mute)}
        .c-gold {color:var(--gold)} .c-hi {color:var(--gold-hi)} .c-on {color:var(--on-gold)}
        .bd {border-color:var(--line)} .bd-s {border-color:var(--line-s)} .bd-x {border-color:var(--line-x)}
        .hv-gold:hover {color:var(--gold)} .hv-hi:hover {color:var(--gold-hi)} .hv-bd:hover {border-color:var(--gold)}
        .hv-fill:hover,.group:hover .gh-fill {background:var(--gold);color:var(--on-gold);border-color:var(--gold)}
        .rule {height:1px;background:linear-gradient(90deg,transparent,var(--line-x),transparent)}

        .gold-text {background:linear-gradient(110deg,var(--g1) 0%,var(--g2) 38%,var(--g3) 62%,var(--g2) 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:none}
        .hero-name-line {white-space:nowrap; text-wrap:nowrap}
        .hero-name-effect {display:inline-block; animation:sheen 8s linear infinite, heroGlow 4.8s ease-in-out infinite; transform-origin:left center; will-change:transform,filter,background-position}
        @keyframes sheen {to {background-position:200% center}}
        @keyframes heroGlow {0%,100% {transform:translateY(0) scale(1); filter:drop-shadow(0 0 0 rgba(176,138,69,0))} 50% {transform:translateY(-2px) scale(1.01); filter:drop-shadow(0 0 16px rgba(176,138,69,.28))}}

        /* Keep contact fields consistent in typing, focus and browser autofill states. */
        #contact .contact-field,
        #contact .contact-field:focus,
        #contact .contact-field:hover {
          background: transparent !important;
          background-color: transparent !important;
          color: var(--ink) !important;
          -webkit-text-fill-color: var(--ink) !important;
          caret-color: var(--gold);
          color-scheme: dark;
          border-radius: 0;
        }
        :root[data-theme='light'] #contact .contact-field { color-scheme: light; }
        #contact .contact-field::placeholder { color: var(--mute) !important; opacity: 1; }
        #contact .contact-field:-webkit-autofill,
        #contact .contact-field:-webkit-autofill:hover,
        #contact .contact-field:-webkit-autofill:focus,
        #contact .contact-field:autofill {
          -webkit-box-shadow: 0 0 0 1000px var(--panel) inset !important;
          box-shadow: 0 0 0 1000px var(--panel) inset !important;
          -webkit-text-fill-color: var(--ink) !important;
          caret-color: var(--gold);
          border-radius: 0;
        }

        .btn-gold {background:linear-gradient(120deg,var(--g1) 0%,var(--g2) 45%,var(--g3) 100%);color:var(--on-gold);box-shadow:0 12px 40px -14px var(--glow-gold);transition:box-shadow .4s ease,filter .4s ease}
        .btn-gold:hover {box-shadow:0 18px 50px -10px var(--glow-gold);filter:brightness(1.07)}
        .btn-gold:focus-visible,.btn-ghost:focus-visible {outline:2px solid var(--gold-hi);outline-offset:4px}
        .btn-ghost {border:1px solid var(--line-x);color:var(--gold);transition:all .4s ease}
        .btn-ghost:hover {background:var(--gold);color:var(--on-gold);border-color:var(--gold);box-shadow:0 10px 34px -10px var(--glow-gold)}

        .grain::after {content:"";position:fixed;inset:0;pointer-events:none;z-index:90;opacity:var(--grain);mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
        /* Hero: exactly one plain green gradient, with no imagery, contours or ornaments. */
        #home {
          background: linear-gradient(118deg, #071611 0%, #0b1f18 55%, #10261d 100%);
        }
        :root[data-theme='light'] #home {
          background: linear-gradient(118deg, #f6f1e7 0%, #edf1e9 55%, #e5eee5 100%);
        }

        /* Technical Skills: restrained, high-contrast card hover (no layout shift). */
        .skill-card {
          isolation:isolate;
          background:var(--bg-alt);
          box-shadow:inset 0 0 0 0 transparent;
          transition:background-color .32s ease,box-shadow .32s ease;
        }
        .skill-card::before {
          content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
          background:radial-gradient(ellipse at 85% 12%,rgba(214,184,122,.095),transparent 65%);
          opacity:0;transition:opacity .32s ease;
        }
        .skill-card:hover {
          background:var(--panel);
          box-shadow:inset 0 0 0 1px var(--gold),inset 0 0 36px rgba(214,184,122,.055);
          z-index:1;
        }
        .skill-card:hover::before {opacity:1}
        .skill-card-title {transition:color .32s ease}
        .skill-card:hover .skill-card-title {color:var(--gold-hi)}
        .skill-card:hover .skill-card-chip {border-color:var(--line-x)}
        :root[data-theme='light'] .skill-card::before {
          background:radial-gradient(ellipse at 85% 12%,rgba(138,106,47,.075),transparent 65%);
        }
        @media (prefers-reduced-motion:reduce) {
          .skill-card,.skill-card::before,.skill-card-title {transition:none}
        }

        .reveal {opacity:0;transform:translateY(34px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}
        .reveal.is-in {opacity:1;transform:none}
        .char {display:inline-block;opacity:0;transform:translateY(55%) rotate(5deg);animation:charIn .95s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes charIn {to {opacity:1;transform:none}}
        .line-in {display:block;opacity:0;transform:translateY(40px);animation:lineIn 1.1s .55s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes lineIn {to {opacity:1;transform:none}}

        @keyframes marquee {from {transform:translateX(0)}to {transform:translateX(-50%)}}
        .marquee-track {display:flex;width:max-content;animation:marquee 42s linear infinite}
        .marquee:hover .marquee-track {animation-play-state:paused}
        @keyframes floaty {0%,100% {transform:translateY(0)}50% {transform:translateY(-10px)}}
        .floaty {animation:floaty 7s ease-in-out infinite}
        @keyframes spin-slow {to {transform:rotate(360deg)}}
        .spin-slow {animation:spin-slow 140s linear infinite}
        @keyframes spin-rev {to {transform:rotate(-360deg)}}
        .spin-rev {animation:spin-rev 200s linear infinite}

        .shot {transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
        .shot-wrap:hover .shot {transform:scale(1.035)}
        .cursor-ring {border-color:var(--gold);box-shadow:0 0 18px -4px var(--glow-gold)}

        .leaflet-container {background:var(--bg-alt);font-family:'Inter',system-ui,sans-serif}
        .leaflet-popup-content-wrapper,.leaflet-popup-tip {background:var(--panel);color:var(--ink);border:1px solid var(--line)}
        .leaflet-bar a,.leaflet-bar a:hover {background:var(--panel);color:var(--gold);border-color:var(--line)}
        .leaflet-control-attribution {background:var(--hdr) !important;color:var(--mute) !important}
        .leaflet-control-attribution a {color:var(--gold) !important}

        @media (prefers-reduced-motion:reduce){
          html{scroll-behavior:auto}
          .reveal{opacity:1;transform:none;transition:none}
          .char,.line-in{opacity:1;transform:none;animation:none}
          .marquee-track,.floaty,.spin-slow,.spin-rev,.gold-text,.hero-name-effect{animation:none;filter:none;transform:none}
        }
      
        /* Custom geospatial navigation */

        .geo-navbar {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--line-s);
          box-shadow: 0 8px 32px rgba(0,0,0,.06);
        }

        .geo-brand-icon {
          transition: transform .6s ease;
        }

        .geo-brand:hover .geo-brand-icon {
          transform: rotate(-12deg) scale(1.05);
        }

        .geo-nav-link {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: .06em;
          text-transform: none;
          padding: 10px 5px;
        }

        .geo-nav-link:hover,
        .geo-nav-link[aria-current='location'] {
          color: var(--accent,#39B8A0);
        }

        .geo-nav-link > span {
          background: var(--accent,#39B8A0);
          height: 2px;
        }

        :root[data-theme='light'] .geo-nav-link:hover,
        :root[data-theme='light'] .geo-nav-link[aria-current='location'] {
          color: #176B60;
        }

        :root[data-theme='light'] .geo-nav-link > span {
          background: #176B60;
        }

        @media (prefers-reduced-motion: reduce) {
          .geo-brand-icon {
            transition: none;
          }

          .geo-brand:hover .geo-brand-icon {
            transform: none;
          }
        }


        .geo-project-card {
          transition: border-color .3s ease,
                      box-shadow .3s ease,
                      transform .3s ease;
        }

        .geo-project-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent,#39B8A0);
          box-shadow: 0 24px 60px -30px rgba(0,0,0,.4);
        }

        .geo-project-button {
          background: #39B8A0;
          color: #0B1422;
          transition: filter .2s ease;
        }

        :root[data-theme='light'] .geo-project-button {
          background: #176B60;
          color: white;
        }

        .geo-project-button:hover {
          filter: brightness(1.08);
        }

        .geo-atlas-option:hover,
        .geo-atlas-option[aria-pressed='true'] {
          border-color: var(--accent,#39B8A0);
          background: var(--panel);
        }

        .geo-atlas [role='region'] {
          height: 350px;
        }

        .geo-project-button:focus-visible,
        .geo-atlas-option:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .geo-project-card,
          .geo-project-card img {
            transition: none;
          }
          .geo-project-card:hover,
          .geo-project-card:hover img {
            transform: none;
          }
        }

        /* MG editorial system: quiet, readable, personal. */
        :root {
          --bg:#111c24; --bg-alt:#16232b; --panel:#1b2b34;
          --ink:#f4f4ef; --body:#d4dcd9; --soft:#b0c0bb; --mute:#a3b2b0;
          --gold:#a9d8c8; --gold-hi:#d2ede1; --on-gold:#10242a; --accent:#9ad5c3;
          --g1:#96cbb9; --g2:#c8eadc; --g3:#96cbb9;
          --line:rgba(193,215,208,.20); --line-s:rgba(193,215,208,.12); --line-x:rgba(193,215,208,.45);
          --hdr:rgba(17,28,36,.97); --overlay:rgba(10,18,24,.9); --grain:0;
        }
        :root[data-theme='light'] {
          --bg:#fafaf7; --bg-alt:#f0f2ed; --panel:#ffffff;
          --ink:#172823; --body:#394b44; --soft:#52665e; --mute:#52665e;
          --gold:#236b58; --gold-hi:#195845; --on-gold:#ffffff; --accent:#236b58;
          --g1:#236b58; --g2:#236b58; --g3:#236b58;
          --line:rgba(23,40,35,.18); --line-s:rgba(23,40,35,.10); --line-x:rgba(23,40,35,.35);
          --hdr:rgba(250,250,247,.97); --overlay:rgba(14,26,23,.78); --grain:0;
        }
        html {scroll-padding-top:84px}
        .font-display {font-family:'Inter',ui-sans-serif,system-ui,sans-serif}
        .mg-editorial-nav {background:var(--hdr);box-shadow:none;border-bottom:1px solid var(--line-s);backdrop-filter:blur(16px)}
        .mg-editorial-nav>div {max-width:1440px;height:76px}
        .mg-wordmark {font-size:clamp(1.35rem,2.4vw,1.8rem);font-weight:700;letter-spacing:-.075em;line-height:1;color:var(--ink);white-space:nowrap}
        .mg-wordmark span {color:var(--accent)}
        .mg-editorial-nav nav a {text-transform:none;font-size:14px;letter-spacing:0;font-weight:500}
        .mg-editorial-nav a:focus-visible,.mg-editorial-home a:focus-visible,.mg-editorial-work button:focus-visible,.mg-qualification-links a:focus-visible {outline:2px solid currentColor;outline-offset:5px}
        #home.mg-editorial-home, :root[data-theme='light'] #home.mg-editorial-home {position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 12% 100%,#28544f 0%,transparent 55%),linear-gradient(120deg,#13262d,#0c1c26 78%);color:#f5f5ee;padding:122px max(5vw,24px) 25px;min-height:min(940px,100svh);display:flex;flex-direction:column;justify-content:center}
        .mg-hero-inner {width:100%;max-width:1350px;margin:auto;display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:clamp(32px,6.2vw,100px);align-items:center}
        .mg-portrait {position:relative;min-width:0;max-width:490px;width:100%;margin-inline:auto}
        .mg-portrait img,.mg-portrait-fallback {width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 25%;display:block;background:#dfe4df;border-radius:2px}
        .mg-portrait-fallback {display:grid;place-items:center;color:#193e37;font-size:5rem;font-weight:700}
        .mg-portrait-caption {display:flex;justify-content:space-between;gap:12px;padding-top:14px;color:#c0d0ca;font-size:10px;letter-spacing:.11em;text-transform:uppercase}
        .mg-hero-copy {min-width:0;padding:16px 0}
        .mg-kicker {display:flex;align-items:center;gap:10px;color:#a9d8c8;font-size:12px;text-transform:uppercase;letter-spacing:.15em;font-weight:600;line-height:1.6;margin:0 0 25px}
        .mg-kicker span {height:7px;width:7px;flex-shrink:0;background:#a9d8c8;border-radius:50%}
        .mg-name {font-size:clamp(2.6rem,6.3vw,7.2rem);font-weight:650;line-height:.96;letter-spacing:-.072em;margin:0;color:#f5f5ee}
        .mg-name>span {display:block;white-space:nowrap}
        .mg-name-dot {color:#9ed6c4}
        .mg-role {font-size:clamp(1.15rem,2vw,1.8rem);font-weight:550;margin:30px 0 0;color:#f5f5ee}
        .mg-hero-message {font-size:clamp(1rem,1.6vw,1.3rem);line-height:1.6;color:#c0d0ca;max-width:540px;margin:12px 0 0}
        .mg-hero-actions {display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
        .mg-primary,.mg-secondary {display:inline-flex;align-items:center;justify-content:center;gap:15px;min-height:50px;padding:12px 20px;font-size:14px;font-weight:600;border:1px solid #a9d8c8;border-radius:3px;transition:background .2s,color .2s}
        .mg-primary {background:#a9d8c8;color:#142b2b}.mg-primary:hover {background:#d2ede1}
        .mg-secondary {color:#e2eee8;border-color:#78948e}.mg-secondary:hover {background:#294b4b}
        .mg-hero-social {display:flex;gap:18px;margin-top:24px;color:#c0d0ca}.mg-hero-social a {padding:5px}.mg-hero-social a:hover {color:#fff}
        .mg-hero-bottom {width:100%;max-width:1350px;margin:32px auto 0;border-top:1px solid rgba(220,240,230,.18);padding-top:16px;display:flex;justify-content:space-between;align-items:center;gap:16px;color:#b8cec7;font-size:10px;letter-spacing:.1em;line-height:1.5}
        .mg-hero-bottom a {padding:8px;color:#e3f2ea}
        .mg-editorial-work {padding:clamp(64px,8vw,120px) max(5vw,24px)}
        .mg-work-inner {max-width:1350px;margin:auto}
        .mg-section-label {color:var(--accent);font-size:11px;letter-spacing:.13em;text-transform:uppercase;font-weight:600;line-height:1.6}
        .mg-work-heading {display:grid;grid-template-columns:1.5fr 1fr;align-items:end;gap:30px;margin-bottom:44px}
        .mg-work-heading h2 {font-size:clamp(2.4rem,5vw,5rem);color:var(--ink);font-weight:600;letter-spacing:-.06em;line-height:1.05;margin:12px 0 0}
        .mg-work-heading>p {font-size:16px;line-height:1.7;color:var(--soft);max-width:440px}
        .mg-work-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 28px}
        .mg-work-item {min-width:0;display:grid;align-content:start;gap:20px}
        .mg-work-featured {grid-column:1/-1;grid-template-columns:1.4fr 1fr;align-items:center;gap:clamp(28px,5vw,76px);border-bottom:1px solid var(--line);padding-bottom:40px}
        .mg-work-image {display:block;overflow:hidden;background:var(--bg-alt);aspect-ratio:16/10;width:100%;cursor:pointer;padding:12px;border:0;border-radius:2px}
        .mg-work-image img {width:100%;height:100%;object-fit:contain;transition:transform .35s ease;display:block}
        .mg-work-image:hover img {transform:scale(1.025)}
        .mg-work-caption h3 {font-size:clamp(1.6rem,2.7vw,2.9rem);color:var(--ink);letter-spacing:-.045em;line-height:1.12;font-weight:600;margin:10px 0}
        .mg-work-description {color:var(--soft);font-size:15px;line-height:1.65;max-width:520px;margin:0 0 17px}
        .mg-text-link {display:inline-flex;align-items:center;gap:12px;color:var(--accent);font-size:14px;font-weight:600;background:none;border:0;border-bottom:1px solid var(--accent);padding:5px 0;cursor:pointer}
        #project-lab {margin-top:58px;padding:25px 0;border:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);border-radius:0;background:transparent}
        #project-lab>h3, #project-lab>div:first-child>h3 {color:var(--ink);font-size:1.65rem;letter-spacing:-.04em;font-weight:600;margin:8px 0}
        #project-lab>p {color:var(--soft);font-size:14px;line-height:1.6}
        #project-lab .mg-section-label {color:var(--accent)}
        .mg-lab-tabs {display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
        .mg-lab-tabs button {padding:9px 13px;border:1px solid var(--line-x);border-radius:3px;font-size:13px;color:var(--ink);cursor:pointer}
        .mg-lab-tabs button[aria-expanded=true] {background:var(--accent);color:var(--on-gold)}
        .mg-lab-content {margin-top:20px}
        .mg-lab-content>#geospatial-lab,.mg-lab-content>#lidar-lab,.mg-lab-content>#satellite-studio,.mg-lab-content>#cartography {margin:0;padding:0;max-width:none}
        .mg-lab-content>#cartography>div:first-child {padding:0}
        .mg-qualification-links {max-width:1350px;margin:24px auto 0;padding:0 24px;display:flex;flex-wrap:wrap;gap:22px}
        .mg-qualification-links a {display:inline-flex;gap:8px;align-items:center;color:var(--accent);font-size:14px;text-decoration:underline;text-underline-offset:4px}
        @media(max-width:900px){
          #home.mg-editorial-home, :root[data-theme='light'] #home.mg-editorial-home {min-height:0;padding-top:110px}
          .mg-hero-inner {grid-template-columns:1fr;gap:28px;max-width:660px}
          .mg-hero-copy {grid-row:1;padding:0}.mg-name {font-size:clamp(2.8rem,10vw,6.2rem)}
          .mg-portrait {max-width:380px;margin-inline:0}.mg-hero-bottom{max-width:660px}
          .mg-work-heading {grid-template-columns:1fr;gap:15px}
          .mg-work-featured {grid-template-columns:1fr;gap:18px}
        }
        @media(max-width:540px){
          .mg-name {font-size:clamp(2.15rem,9.3vw,3.8rem);letter-spacing:-.06em}
          .mg-work-grid {grid-template-columns:1fr;gap:34px}
          .mg-hero-bottom {font-size:9px}.mg-portrait-caption{font-size:9px}
          .mg-primary,.mg-secondary{font-size:13px;padding:10px 14px}
          .mg-editorial-nav>div{padding-inline:16px;gap:8px}
        }
        @media(prefers-reduced-motion:reduce){.mg-work-image img,.mg-primary,.mg-secondary{transition:none}.mg-work-image:hover img{transform:none}}

        /* Signature v3 — editorial cover, restrained color, no dashboard chrome. */
        :root {
          --bg:#14221f;--bg-alt:#1b2b26;--panel:#21332d;--ink:#f2f1e8;--body:#d4ded4;--soft:#b8c8bc;--mute:#a9bdb0;
          --gold:#c9e69c;--gold-hi:#e2f5c5;--on-gold:#182c22;--accent:#c9e69c;
          --g1:#c9e69c;--g2:#dceebd;--g3:#c9e69c;--line:rgba(222,239,222,.2);--line-s:rgba(222,239,222,.11);--line-x:rgba(222,239,222,.4);--hdr:rgba(20,34,31,.97);--grain:0;
        }
        :root[data-theme='light'] {
          --bg:#f4f2e9;--bg-alt:#e8ebe1;--panel:#faf9f2;--ink:#172a22;--body:#334a3e;--soft:#52665a;--mute:#52665a;
          --gold:#2d6549;--gold-hi:#1f5138;--on-gold:#fff;--accent:#2d6549;--g1:#2d6549;--g2:#2d6549;--g3:#2d6549;
          --line:rgba(23,42,34,.21);--line-s:rgba(23,42,34,.12);--line-x:rgba(23,42,34,.42);--hdr:rgba(244,242,233,.97);--grain:0;
        }
        .mg-editorial-nav>div{max-width:1700px;padding-inline:clamp(20px,4vw,70px)}
        .mg-wordmark{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:600;letter-spacing:-.08em;font-size:2rem}
        .mg-editorial-nav nav a{font-size:15px;letter-spacing:0}
        #home.mg-cover,:root[data-theme='light'] #home.mg-cover{--cover-paper:#f1efe4;--cover-ink:#172a22;--cover-muted:#43594b;background:var(--cover-paper);color:var(--cover-ink);padding:clamp(110px,10vh,150px) clamp(22px,5vw,86px) 25px;min-height:100svh;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
        .mg-cover-grid{max-width:1600px;margin:auto;width:100%;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:clamp(22px,4vw,75px);align-items:center}
        .mg-cover-copy{min-width:0;padding:24px 0 34px}
        .mg-cover-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid #87978a;padding-top:14px;font-size:11px;font-weight:650;letter-spacing:.13em;color:#43594b}
        .mg-cover-coordinate{font-variant-numeric:tabular-nums;letter-spacing:.03em}
        .mg-cover-name{font-family:Arial,Helvetica,sans-serif;font-size:clamp(3.2rem,8.6vw,9rem);line-height:.89;letter-spacing:-.088em;font-weight:750;margin:clamp(32px,5vw,80px) 0 0;color:#172a22}
        .mg-cover-name>span,.mg-cover-name>em{display:block;white-space:nowrap}
        .mg-cover-name>em{font-family:Georgia,'Times New Roman',serif;font-size:.94em;letter-spacing:-.072em;font-weight:400;font-style:italic;line-height:1.04}
        .mg-cover-name em span{color:#4b815b}
        .mg-cover-role{font-size:clamp(1.05rem,2.1vw,1.8rem);font-weight:600;margin:clamp(22px,3vw,42px) 0 0;letter-spacing:-.025em}
        .mg-cover-intro{font-size:clamp(1rem,1.6vw,1.25rem);max-width:490px;line-height:1.6;color:var(--cover-muted);margin:10px 0 0}
        .mg-cover-actions{display:flex;flex-wrap:wrap;align-items:center;gap:24px;margin-top:30px}
        .mg-cover-cta,.mg-cover-cv{display:inline-flex;align-items:center;justify-content:center;gap:18px;font-size:14px;font-weight:650;min-height:50px}
        .mg-cover-cta{padding:12px 23px;background:#1e422f;color:#fff;border-radius:999px;transition:background .2s ease}.mg-cover-cta:hover{background:#356247}
        .mg-cover-cv{color:#213e2f;border-bottom:1px solid #87978a;min-height:44px}.mg-cover-cv:hover{border-color:#213e2f}
        .mg-cover-figure{margin:0;min-width:0;position:relative;max-width:520px;justify-self:end;width:100%}
        .mg-cover-photo{position:relative;background:#d9e3ce;overflow:hidden;aspect-ratio:4/5.15;border-radius:48% 48% 2px 2px / 34% 34% 2px 2px;border:1px solid #d5d9cd}
        .mg-cover-photo img{width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block}
        .mg-cover-fallback{height:100%;display:grid;place-items:center;font-size:6rem;color:#31543d;font-family:Georgia,serif}
        .mg-cover-figure figcaption{display:flex;justify-content:space-between;padding-top:13px;font-size:10px;color:#43594b;letter-spacing:.12em;text-transform:uppercase}
        .mg-cover-footer{max-width:1600px;width:100%;margin:clamp(28px,5vh,65px) auto 0;border-top:1px solid #aeb8a9;display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:17px;font-size:10px;letter-spacing:.1em;color:#43594b}
        .mg-cover-fields,.mg-cover-social{display:flex;align-items:center;gap:15px}.mg-cover-fields i{width:3px;height:3px;background:#62816b;border-radius:50%}.mg-cover-social a{padding:7px}.mg-cover-scroll{display:grid;place-items:center;width:45px;height:45px;border:1px solid #87978a;border-radius:50%;color:#213e2f}.mg-cover-scroll:hover{background:#dce4d5}
        .mg-cover a:focus-visible,.mg-skill-list summary:focus-visible{outline:2px solid currentColor;outline-offset:5px}
        .mg-editorial-work{background:var(--bg);padding:clamp(60px,7vw,105px) clamp(22px,5vw,86px)}.mg-work-inner,.mg-section-shell{max-width:1600px;margin-inline:auto}
        .mg-work-heading h2,.mg-editorial-section-head h2{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(2.6rem,6vw,6rem);letter-spacing:-.055em;line-height:1.04;color:var(--ink)}
        .mg-work-heading{border-top:1px solid var(--line);padding-top:24px;margin-bottom:clamp(30px,5vw,70px)}
        .mg-work-grid{gap:clamp(30px,5vw,72px) clamp(22px,4vw,60px)}.mg-work-featured{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(25px,5vw,75px);padding-bottom:clamp(35px,5vw,70px)}
        .mg-work-image{padding:0;background:var(--bg-alt);border-radius:0;aspect-ratio:16/10}.mg-work-image img{object-fit:contain}.mg-work-featured .mg-work-image{aspect-ratio:16/11}
        .mg-work-caption h3{font-weight:550;letter-spacing:-.04em}.mg-text-link{font-size:15px;padding-bottom:7px}.mg-work-item:not(.mg-work-featured) .mg-work-caption{border-bottom:1px solid var(--line);padding-bottom:20px}
        #project-lab{margin-top:42px;padding:24px 0}.mg-lab-tabs button,#project-lab button[aria-controls='mg-lab-panel']{border-radius:999px}
        .mg-career-editorial,.mg-skills-editorial{padding:clamp(60px,7vw,105px) clamp(22px,5vw,86px);background:var(--bg-alt)}.mg-skills-editorial{background:var(--bg)}
        .mg-editorial-section-head{border-top:1px solid var(--line);padding-top:24px;margin-bottom:38px}.mg-editorial-section-head h2{margin:12px 0 0}.mg-editorial-section-head>p:not(.mg-section-label){color:var(--soft);margin-top:16px;line-height:1.6}
        .mg-career-row{display:grid;grid-template-columns:minmax(0,.6fr) minmax(0,1fr) minmax(0,1.35fr);gap:clamp(18px,3vw,45px);padding:35px 0;border-top:1px solid var(--line)}.mg-career-row:last-child{border-bottom:1px solid var(--line)}
        .mg-career-date{font-size:clamp(1.2rem,2.2vw,2rem);font-weight:600;color:var(--accent);letter-spacing:-.04em}.mg-career-arrangement{color:var(--soft);font-size:11px;line-height:1.5;margin-top:10px;text-transform:uppercase;letter-spacing:.1em}
        .mg-career-row h3{font-size:clamp(1.4rem,2.4vw,2rem);font-weight:600;line-height:1.15;letter-spacing:-.03em}.mg-career-org,.mg-career-description{color:var(--body);font-size:15px;line-height:1.75}.mg-career-org{margin-top:10px}.mg-career-highlight{margin-top:15px;color:var(--accent);font-weight:600;font-size:13px}
        .mg-skill-list details{border-top:1px solid var(--line)}.mg-skill-list details:last-child{border-bottom:1px solid var(--line)}.mg-skill-list summary{display:grid;grid-template-columns:45px 1fr 30px;align-items:center;gap:14px;padding:21px 0;cursor:pointer;list-style:none;color:var(--ink);font-weight:550;font-size:clamp(1.05rem,2.4vw,1.65rem)}.mg-skill-list summary::-webkit-details-marker{display:none}.mg-skill-number{font-size:12px;color:var(--accent);font-variant-numeric:tabular-nums}.mg-skill-expand{color:var(--accent);text-align:center}.mg-skill-expand:before{content:'+'}.mg-skill-list details[open] .mg-skill-expand:before{content:'−'}
        .mg-skill-body{padding:5px 0 28px 59px;display:grid;grid-template-columns:1fr 1fr;gap:30px;color:var(--body);font-size:15px;line-height:1.7}.mg-skill-body p+p{margin-top:8px}.mg-skill-body ul{display:flex;flex-wrap:wrap;gap:7px 18px;align-content:start}.mg-skill-body li{border-bottom:1px solid var(--line);padding:3px 0}
        #certificates,#about,#contact{padding-top:clamp(55px,7vw,100px);padding-bottom:clamp(55px,7vw,100px)}
        #certificates article{border-radius:0;box-shadow:none;background:transparent}#certificates article .btn-gold{border-radius:999px;box-shadow:none}
        #about .panel,#contact form{box-shadow:none;border-radius:0}
        @media(min-width:1000px){#home.mg-cover,:root[data-theme='light'] #home.mg-cover{min-height:100svh}}
        @media(max-width:900px){#home.mg-cover,:root[data-theme='light'] #home.mg-cover{min-height:0;padding-top:108px}.mg-cover-grid{grid-template-columns:1fr;max-width:680px}.mg-cover-copy{padding:0}.mg-cover-name{font-size:clamp(3.2rem,13vw,7.2rem)}.mg-cover-figure{justify-self:start;max-width:400px}.mg-cover-footer{max-width:680px}.mg-work-featured{grid-template-columns:1fr}.mg-career-row{grid-template-columns:1fr 2fr}.mg-career-row>div:last-child{grid-column:2}.mg-skill-body{grid-template-columns:1fr;gap:14px}}
        @media(max-width:540px){.mg-cover-name{font-size:clamp(2.7rem,12.4vw,4.7rem)}.mg-cover-coordinate{display:none}.mg-cover-footer{flex-wrap:wrap}.mg-cover-fields{font-size:9px;gap:7px}.mg-cover-social{gap:7px}.mg-cover-actions{gap:14px}.mg-work-grid{grid-template-columns:1fr}.mg-career-row{grid-template-columns:1fr;gap:12px}.mg-career-row>div:last-child{grid-column:1}.mg-skill-list summary{grid-template-columns:25px 1fr 22px;gap:8px}.mg-skill-body{padding-left:33px}}
        @media(prefers-reduced-motion:reduce){.mg-cover-cta,.mg-work-image img{transition:none}.mg-work-image:hover img{transform:none}}
`}</style>

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-g focus:px-5 focus:py-3 focus:text-sm focus:font-semibold c-on">{t.ui.skip}</a>

      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[90]" />
      {/* Standard cursor */}

      {/* scroll progress */}
      <div aria-hidden="true" className="fixed left-0 top-0 z-[70] h-[2px] w-full">
        <div className="h-full bg-gradient-to-r from-[var(--g1)] via-[var(--g2)] to-[var(--g3)]" style={{ width: `${progress}%` }} />
      </div>

      {/* ------------------------------ HEADER ------------------------------ */}
      <header className={`mg-final-nav mg-editorial-nav geo-navbar fixed inset-x-0 top-0 z-[60] border-b transition-all duration-500 ${scrolled ? 'bd-s backdrop-blur-xl' : 'border-transparent'}`} style={{ background: 'var(--hdr)' }}>
        <div className={`mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-6 transition-all duration-500 lg:px-12 ${scrolled ? 'h-[72px]' : 'h-[96px]'}`}>
          <a href="#home" className="mg-final-brand" aria-label="Geospatial Portfolio — Home"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="20" cy="20" r="16"/><ellipse cx="20" cy="20" rx="8" ry="16"/><path d="M4 20h32M8 11h24M8 29h24"/></svg><span>GEOSPATIAL<small>PORTFOLIO</small></span></a>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
            {[
    ['#home', 'Home'],
    ['#about', lang === 'it' ? 'Chi sono' : 'About'],
    ['#education', lang === 'it' ? 'Formazione' : 'Education'],
    ['#projects', lang === 'it' ? 'Progetti' : 'Projects'],
    ['#experience', lang === 'it' ? 'Esperienza' : 'Experience'],
    ['#skills', lang === 'it' ? 'Competenze tecniche' : 'Technical Skills'],
    ['#certificates', lang === 'it' ? 'Certificati' : 'Certificates'],
    ['#contact', lang === 'it' ? 'Contatti' : 'Contact']
].map(([href, label]) => (
    <a
                key={href}
                href={href}
                onClick={() => setActiveSection(href)}
                aria-current={activeSection === href ? 'location' : undefined}
                className={`geo-nav-link group relative py-2 text-[14px] font-medium uppercase tracking-[.09em] transition-colors duration-300 hv-hi focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${activeSection === href ? 'c-gold' : 'c-soft'}`}
              >
                {label}
                <span aria-hidden="true" className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-g transition-all duration-500 ${activeSection === href ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'}`} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div role="group" aria-label={t.ui.langLabel} className="flex overflow-hidden rounded-full border bd">
              {(['en', 'it'] as Lang[]).map(l => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-3 py-2 text-[11px] font-semibold uppercase tracking-[.18em] transition-colors duration-300 ${lang === l ? 'bg-g c-on' : 'c-soft hv-gold'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
              title={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
              className="grid h-10 w-10 place-items-center rounded-full border bd c-gold transition-all duration-300 hv-fill"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
              )}
            </button>
            <button
              className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full border bd xl:hidden"
              aria-expanded={menuOpen}
              aria-label={t.ui.menu}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={`h-px w-5 bg-g transition-transform duration-300 ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-g transition-transform duration-300 ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div className={`fixed inset-0 z-[55] flex flex-col justify-center px-10 backdrop-blur-2xl transition-all duration-500 xl:hidden ${menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`} style={{ background: 'var(--hdr)' }}>
        <nav className="flex flex-col gap-2">
          {navHrefs.map((href, i) => ({ href, i })).filter(({ href }) => ['#home', '#projects', '#about', '#experience', '#contact'].includes(href)).map(({ href, i }) => (
            <a
              key={href}
              href={href}
              onClick={() => { setActiveSection(href); setMenuOpen(false) }}
              aria-current={activeSection === href ? 'location' : undefined}
              className={`font-display flex items-baseline gap-5 border-b bd-s py-3 text-[clamp(2.2rem,9vw,3.4rem)] ${activeSection === href ? 'c-gold' : 'c-ink'}`}
            >
              <span className="font-body text-[12px] tracking-[.2em] c-gold opacity-60">0{i + 1}</span>
              {t.nav[i]}
            </a>
          ))}
        </nav>
      </div>

      <main id="main">
        {/* ------------------------------ HERO ------------------------------ */}
        <section id="home" data-final-hero="true" className="mg-final-hero">
  <div className="mg-final-grid">
    <figure className="mg-final-photo">
      <div className="mg-final-photo-stage">
        {!photoFailed ? <img src={publicAsset('/maryam-profile.png')} alt="Maryam Ghaderian" fetchPriority="high" decoding="async" onError={() => setPhotoFailed(true)} /> : <div className="mg-final-fallback">MG</div>}
      </div>
    </figure>
    <div className="mg-final-copy">
      <h1 className="mg-final-name"><span>Maryam</span><span>Ghaderian</span></h1>
      <p className="mg-final-role">{lang === 'it' ? 'Analista GIS e telerilevamento' : 'GIS & Remote Sensing Analyst'}</p>
      <p className="mg-final-message">{lang === 'it' ? 'Dai dati geospaziali alla comprensione ambientale' : 'Turning geospatial data into environmental insights'}</p>
      
<div className="mg-final-actions">
  <a className="mg-final-secondary"
     href={publicAsset('/Maryam_Ghaderian_CV.pdf')}
     download="Maryam_Ghaderian_CV.pdf">
    {t.ui.downloadCv}
  </a>
  <a className="mg-social-button"
     href={contact.linkedin}
     target="_blank"
     rel="noopener noreferrer">
    <SocialIcon name="linkedin" /> LinkedIn
  </a>
  <a className="mg-social-button"
     href={contact.github}
     target="_blank"
     rel="noopener noreferrer">
    <SocialIcon name="github" /> GitHub
  </a>
</div>

    </div>
  </div>
  <a className="mg-final-scroll" href="#about">{lang === 'it' ? 'Scorri per esplorare' : 'Scroll to explore'}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 3v17M5 13l7 7 7-7"/></svg></a>
</section>

<section id="about" className="relative py-20 lg:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[520px] w-[520px] rounded-full blur-[140px]" style={{ background: 'var(--glow)' }} />
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            
<div className="mx-auto max-w-[1050px] py-10 lg:py-16">

  

  <h2 className="c-ink text-center font-bold"
      style={{
        fontFamily: 'Sora, Inter, sans-serif',
        fontSize: 'clamp(32px, 4vw, 64px)',
        lineHeight: 1.15,
        letterSpacing: '-0.04em'
      }}>
    {lang === 'it'
      ? 'Scienze geospaziali e ingegneria ambientale'
      : 'Connecting geospatial science and environmental engineering'}
  </h2>

  <div className="mx-auto mt-8 h-[2px] w-[320px] max-w-full"
       style={{background: theme === 'dark' ? '#8FD3B6' : '#24654F'}} />

  <div className="c-body mx-auto mt-10 max-w-[820px] space-y-6 text-left"
       style={{
         fontFamily: 'Inter, sans-serif',
         fontSize: 'clamp(16px, 1.25vw, 20px)',
         lineHeight: 1.8
       }}>

    <p>{lang === 'it' ? "Utilizzo GIS e telerilevamento per affrontare problemi concreti legati al territorio, alle risorse idriche e all'ambiente. Lavoro con dati spaziali provenienti da diverse fonti per valutare le condizioni ambientali, individuare i cambiamenti nell'uso del suolo, analizzare i bacini idrografici e rappresentare i fenomeni spaziali." : "I am a GIS and Remote Sensing Analyst with a background in agritech, environmental, and water engineering. I use geospatial data to solve practical problems, monitor environmental changes, analyze watersheds, assess land use, and support agricultural applications."}</p>

    <p>{lang === 'it' ? "Utilizzando immagini satellitari, LiDAR e database spaziali, realizzo mappe affidabili, analisi spaziali e applicazioni WebGIS interattive. La mia formazione in ingegneria ambientale e delle risorse idriche mi aiuta a comprendere i problemi alla base dei dati e a fornire informazioni utili per la gestione ambientale, la pianificazione territoriale e i processi decisionali." : "I work with satellite imagery, photogrammetric imagery, LiDAR point clouds, and spatial databases to process and integrate geospatial data, create accurate maps, and develop interactive WebGIS applications. My engineering background helps me apply geospatial technology to environmental management, land-use planning, precision agriculture, and natural resource management."}</p>

  </div>
</div>


            
          </div>
        
</section>

<section id="geospatial-motion" className="mg-earth-motion">

  <video
    className="mg-earth-video"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    poster={import.meta.env.BASE_URL + 'geospatial-earth.jpg'}
    aria-hidden="true"
  >
    <source
      src={import.meta.env.BASE_URL + 'geospatial-earth.webm'}
      type="video/webm"
    />
  </video>

  <div className="mg-earth-overlay" />

  <div className="mg-earth-content">
    
<h2
  className="mg-earth-animated-title"
  ref={(node) => {
    if (!node || node.dataset.revealReady) return;
    node.dataset.revealReady = 'true';

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
  }}
>
  <span>
    {lang === 'it'
      ? 'Comprendere la Terra'
      : 'Understanding the Earth'}
  </span>

  <span className="mg-earth-highlight">
    {lang === 'it'
      ? 'attraverso i dati geospaziali'
      : 'through geospatial data'}
  </span>

  <span>
    {lang === 'it'
      ? 'per decisioni migliori'
      : 'for better decisions'}
  </span>
</h2>

    <div className="mg-earth-line" />
  </div>

  <button
    type="button"
    className="mg-earth-control"
    onClick={(e) => {
      const video = e.currentTarget.parentElement?.querySelector('video');
      if (!video) return;
      if (video.paused) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }}
  >
    {lang === 'it' ? 'Riproduci / Pausa' : 'Play / Pause'}
  </button>

  <a
    className="mg-earth-credit"
    href="https://svs.gsfc.nasa.gov/3639"
    target="_blank"
    rel="noopener noreferrer"
  >
    NASA / GSFC Scientific Visualization Studio
  </a>

</section>

<section id="education" className="mg-edu-v3 c-ink">
  <h2>{lang === 'it' ? 'Formazione' : 'Education'}</h2>
  <div className="mg-edu-divider" />

  <div className="mg-edu-grid">
    {[
      ['2023–2026', 'MSc', 'Agritech Engineering',
       'Politecnico di Torino', 'Turin, Italy'],
      ['2018–2021', 'MSc', 'Environmental Engineering',
       'Gorgan University of Agricultural Sciences & Natural Resources', 'Gorgan, Iran'],
      ['2002–2007', 'BSc', 'Water Engineering',
       'Gorgan University of Agricultural Sciences & Natural Resources', 'Gorgan, Iran']
    ].map(([year, degree, name, university, location]) => (
      <article className="mg-edu-card" key={year}>
        <svg className="mg-edu-icon" viewBox="0 0 24 24"
          fill="none" stroke="currentColor"
          strokeWidth="1.4" aria-hidden="true">
          <path d="M2 9l10-5 10 5-10 5L2 9z"/>
          <path d="M6 11v6c4 3 8 3 12 0v-6"/>
          <path d="M22 9v8"/>
        </svg>
        <div className="mg-edu-year">{year}</div>
        <div className="mg-edu-card-line" />
        <p className="mg-edu-degree">
          {degree === 'MSc' ? 'Master of Science' : 'Bachelor of Science'}
        </p>
        <h3>{name}</h3>
        <p className="mg-edu-university">{university}</p>
        <p className="mg-edu-location">{location}</p>
      </article>
    ))}
  </div>
</section>




        {/* Education — three verified degrees. The university names stay on one line on desktop. */}
        

        {/* ----------------------------- PROJECTS ----------------------------- */}
        <section id="projects" data-geo-gallery="true" className="mg-editorial-work">
  <div className="mg-work-inner">
    <div className="mg-work-heading">
      <div><p className="mg-section-label">01 / {lang === 'it' ? 'Progetti' : 'Selected work'}</p>
      <h2>{lang === 'it' ? 'Progetti' : 'Projects'}</h2></div>
      <p>{lang === 'it' ? 'Analisi spaziale, osservazione della Terra e applicazioni WebGIS.' : 'Spatial analysis, Earth observation and WebGIS applications.'}</p>
    </div>
    

<div className="mg-work-grid">
      {projects.map((project, i) => (
        <article className={`mg-work-item ${i === 0 ? 'mg-work-featured' : ''}`} key={project.index}>
          <button type="button" className="mg-work-image" onClick={() => setSelectedProjectId(project.index)} aria-label={t.ui.caseStudy + ': ' + project.title}>
            <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
          </button>
          <div className="mg-work-caption">
            <p className="mg-section-label">{project.index} / {project.field}</p>
            <h3>{project.title}</h3>
            <p className="mg-work-description">{project.description}</p>
            <button type="button" className="mg-text-link" onClick={() => setSelectedProjectId(project.index)}>
<span className="mg-case-label">
  {lang === 'it' ? 'Vedi il progetto' : 'View case study'}
  <span className="mg-case-arrow" aria-hidden="true">→</span>
</span>
</button>
          </div>
        
{i === 0 && (
  <details id="mg-project-lidar">
    <summary>Interactive 3D LiDAR Explorer</summary>

    <iframe
      src={import.meta.env.BASE_URL + 'orchard-lidar.html'}
      title="Orchard LiDAR Explorer"
      loading="lazy"
      allowFullScreen
    />
  </details>
)}
</article>
      ))}
    </div>
    <ProjectLabHub lang={lang} entries={[
{ id: 'atlas', label: lang === 'it' ? 'Atlante digitale' : 'Digital Atlas', content: (
<div className="geo-atlas mt-0 rounded-2xl border bd bg-alt p-6 sm:p-10">

      <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">

        <div>
          <p className="c-gold text-xs font-semibold uppercase tracking-[.2em]">
            {lang === 'it' ? 'Atlante digitale' : 'Digital Atlas'}
          </p>

          <h3 className="font-body c-ink mt-4 text-3xl font-semibold tracking-tight">
            {lang === 'it' ? 'Geografia dei progetti' : 'Geography of my work'}
          </h3>

          <p className="c-soft mt-4 text-sm leading-relaxed">
            {lang === 'it'
              ? 'Seleziona un progetto per esplorare la sua area di studio.'
              : 'Select a project to explore its study area.'}
          </p>

          <div className="mt-8 grid gap-3">

            {([
              {id:'agrion', name:'Orchard WebGIS', place:'Manta, Cuneo'},
              {id:'amatrice', name:'Amatrice InSAR', place:'Amatrice, Lazio'},
              {id:'turin', name:'Turin–Po River', place:'Torino, Piemonte'}
            ] as const).map(site => (

              <button
                key={site.id}
                type="button"
                aria-pressed={atlasSite === site.id}
                onClick={() => setAtlasSite(site.id)}
                className="geo-atlas-option flex items-center justify-between gap-4 rounded-xl border bd p-4 text-left transition"
              >
                <span>
                  <span className="c-ink block text-sm font-semibold">
                    {site.name}
                  </span>
                  <span className="c-soft mt-1 block text-xs">
                    {site.place}
                  </span>
                </span>

                <span className="c-gold">
                  <IconArrow diagonal />
                </span>
              </button>

            ))}
          </div>
        </div>

        <div className="min-w-0">
          
          <EarthExplorer
            site={SITES.find(site => site.id === atlasSite)!}
            sites={SITES}
            lang={lang}
          />

          <button
            type="button"
            onClick={() => setShowAtlasMap(v => !v)}
            aria-expanded={showAtlasMap}
            className="btn-ghost mt-4 rounded-lg px-5 py-3 text-sm"
          >
            {showAtlasMap
              ? (lang === 'it' ? 'Nascondi mappa' : 'Hide detailed map')
              : (lang === 'it' ? 'Mostra mappa' : 'Explore detailed map')}
          </button>

          {showAtlasMap && (
            <ProjectLocationMap
              key={atlasSite}
              siteId={atlasSite}
              lang={lang}
            />
          )}


          <a
            href={'https://www.openstreetmap.org/?mlat=' +
              SITES.find(site => site.id === atlasSite)!.lat +
              '&mlon=' +
              SITES.find(site => site.id === atlasSite)!.lng +
              '#map=12/' +
              SITES.find(site => site.id === atlasSite)!.lat +
              '/' +
              SITES.find(site => site.id === atlasSite)!.lng}
            target="_blank"
            rel="noopener noreferrer"
            className="c-soft hv-gold mt-4 inline-flex items-center gap-2 text-xs"
          >
            {lang === 'it' ? 'Apri in OpenStreetMap' : 'Open in OpenStreetMap'}
            <IconArrow diagonal />
          </a>
        </div>

      </div>
    </div>
) },
{ id: 'workflow', label: lang === 'it' ? 'Flusso di ricerca' : 'Research workflow', content: (
<WorkflowExplorer lang={lang} />
) },
{ id: 'satellite', label: lang === 'it' ? 'Analisi satellitare' : 'Satellite analysis', content: (
<SatelliteStudio lang={lang} />
) },
{ id: 'maps', label: lang === 'it' ? 'Collezione cartografica' : 'Map collection', content: (
<CartographyGallery lang={lang} />
) },
...(import.meta.env.DEV ? [{ id: 'lidar', label: 'LiDAR Explorer', content: <LidarExplorer lang={lang} /> }] : [])
]} />

  </div>




</section>

        {/* ---------------------------- EXPERIENCE ---------------------------- */}
        


<section id="experience" className="mg-career-editorial">
  <div className="mg-section-shell">
    <div className="mg-editorial-section-head"><p className="mg-section-label">02 / {lang === 'it' ? 'Percorso professionale' : 'Professional journey'}</p><h2>{lang === 'it' ? 'Esperienza professionale' : 'Professional Experience'}</h2></div>
    <div className="mg-career-list">
      {experience.map(job => <article key={job.period} className="mg-career-row">
        <div><p className="mg-career-date">{job.period}</p><p className="mg-career-arrangement">{job.arrangement}</p></div>
        <div><h3>{job.title}</h3><p className="mg-career-org">{job.organization}</p>
<span className="mg-career-location">
  <svg width="15" height="15" viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    strokeWidth="1.7" aria-hidden="true">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
  Iran
</span>
</div>
        <div><p className="mg-career-description">{job.description}</p>{job.highlight && <p className="mg-career-highlight">{job.highlight}</p>}</div>
      </article>)}
    </div>
  </div>
</section>


        {/* --------------------------- CERTIFICATES --------------------------- */}
        <SkillsConstellation skills={t.skills} lang={lang} />

<section id="certificates" className="relative py-20 lg:py-28">
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            <SectionHeading eyebrow="" title={t.ui.certTitle} />
            <div className="grid gap-8 lg:grid-cols-3">
              {albums.map((album, i) => (
                <Reveal key={album.id} delay={i * 120} className="h-full">
                  <article className="group panel flex h-full flex-col overflow-hidden rounded-[6px] border bd transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--line-x)] hover:shadow-[0_18px_42px_-30px_var(--shadow)]">
                    <div className="flex aspect-[16/10] items-center justify-center overflow-hidden border-b bd-s bg-[#e8e8e4] p-3 sm:p-4">
                      <img src={album.cover} alt={`${album.title} — certificate album cover`} loading="lazy" decoding="async" className="block h-full w-full object-contain object-center" />
                    </div>
                    <div className="flex flex-1 flex-col px-7 pb-8 pt-8">
                      <span className="c-gold w-fit border-b bd-x pb-1 text-[11px] font-semibold uppercase tracking-[.24em]">{album.badge}</span>
                      <h3 className="font-display c-ink mt-6 text-[clamp(1.8rem,2.2vw,2.3rem)] font-medium leading-[1.12]">{album.title}</h3>
                      <p className="c-hi mt-4 text-[14px] leading-[1.7]">{t.ui.issuedBy}: {album.issuer}</p>
                      <p className="c-soft mt-4 text-[15px] font-light leading-[1.8]">{album.description}</p>
                      <button
                        type="button"
                        onClick={() => { setSelectedAlbumId(album.id); setSelectedCertificateIndex(0) }}
                        className="btn-gold mt-10 inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full px-5 text-[12px] font-semibold uppercase tracking-[.2em]"
                      >
                        {t.ui.preview} ({album.items.length} {album.items.length === 1 ? t.ui.certificate : t.ui.certificates})
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ SKILLS ------------------------------ */}
        

        {/* ------------------------------ ABOUT ------------------------------ */}
        

        {/* ----------------------------- CONTACT ----------------------------- */}
        <section id="contact" className="bg-alt relative py-20 lg:py-28">
          <div aria-hidden="true" className="rule absolute inset-x-0 top-0" />
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            <SectionHeading eyebrow="" title={t.ui.contactTitle} />
            <div className="grid gap-16 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-24">
              <Reveal>
                <div className="flex flex-col gap-6">
                  <a href={`mailto:${contact.email}`} className="group flex items-center gap-6 border-b bd pb-8 transition-colors duration-300 hv-bd">
                    <span className="gh-fill c-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-full border bd-x transition-all duration-500">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    </span>
                    <span className="min-w-0">
                      <span className="c-gold block text-[11px] font-semibold uppercase tracking-[.3em]">{t.ui.email}</span>
                      <span className="font-display c-ink hv-hi mt-2 block break-all text-[clamp(1.25rem,1.8vw,1.7rem)] transition-colors">{contact.email}</span>
                    </span>
                  </a>
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 border-b bd pb-8 transition-colors duration-300 hv-bd">
                    <span className="gh-fill c-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-full border bd-x transition-all duration-500"><SocialIcon name="linkedin" /></span>
                    <span className="min-w-0">
                      <span className="c-gold block text-[11px] font-semibold uppercase tracking-[.3em]">LinkedIn</span>
                      <span className="font-display c-ink hv-hi mt-2 block break-all text-[clamp(1.25rem,1.8vw,1.7rem)] transition-colors">linkedin.com/in/maryamghaderian</span>
                    </span>
                  </a>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 border-b bd pb-8 transition-colors duration-300 hv-bd">
                    <span className="gh-fill c-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-full border bd-x transition-all duration-500"><SocialIcon name="github" /></span>
                    <span className="min-w-0">
                      <span className="c-gold block text-[11px] font-semibold uppercase tracking-[.3em]">GitHub</span>
                      <span className="font-display c-ink hv-hi mt-2 block break-all text-[clamp(1.25rem,1.8vw,1.7rem)] transition-colors">github.com/maryamghaderian</span>
                    </span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={150}>
                <form onSubmit={onSubmit} className="panel flex flex-col gap-4 rounded-[6px] border bd p-8 sm:p-12">
                  <div className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
                    <input aria-label={t.ui.aName} name="fullName" type="text" autoComplete="name" required maxLength={120} placeholder={t.ui.phName} className={inputClass} />
                    <input aria-label={t.ui.aEmail} name="email" type="email" autoComplete="email" required maxLength={254} placeholder={t.ui.phEmail} className={inputClass} />
                  </div>
                  <input aria-label={t.ui.aSubject} name="subject" type="text" required maxLength={160} placeholder={t.ui.phSubject} className={inputClass} />
                  <textarea aria-label={t.ui.aMessage} name="message" required maxLength={4000} rows={6} placeholder={t.ui.phMessage} className={`${inputClass} resize-y leading-7`} />
                  {/* honeypot: hidden from people, bots fill it in */}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <Magnetic>
                      <button type="submit" disabled={formStatus === 'sending'} className="btn-gold group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full px-10 text-[12px] font-semibold uppercase tracking-[.24em] disabled:opacity-60">
                        {formStatus === 'sending' && <span aria-hidden="true" className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />}
                        {formStatus === 'sending' ? t.ui.sending : t.ui.send} {formStatus !== 'sending' && <IconArrow />}
                      </button>
                    </Magnetic>
                    <p role="status" aria-live="polite" className={`text-[14px] ${formStatus === 'error' || formStatus === 'activation' || formStatus === 'timeout' ? 'text-[#e7bd79]' : 'c-gold'}`}>
                      {formStatus === 'sent' ? t.ui.sent : formStatus === 'activation' ? (lang === 'it' ? 'Per attivare il modulo, controlla la tua email e conferma il link ricevuto da FormSubmit. Poi riprova.' : 'Activation required: check your inbox for the FormSubmit confirmation link, activate the form, then try again.') : formStatus === 'timeout' ? (lang === 'it' ? 'La risposta sta impiegando troppo tempo. Controlla la tua email prima di riprovare, per evitare messaggi duplicati.' : 'The server is taking too long to respond. Check your inbox before retrying to avoid duplicate messages.') : formStatus === 'error' ? t.ui.error : ''}
                    </p>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      
<footer aria-label="Site footer" className="mg-final-footer">
    <div className="mg-footer-inner">
        <p>© {new Date().getFullYear()} Maryam Ghaderian</p>
        <a href="#home">
            {lang === 'it' ? 'Torna in alto' : 'Back to top'}
            <span aria-hidden="true">↑</span>
        </a>
    </div>
</footer>


      {/* ------------------------- CASE STUDY MODAL ------------------------- */}
      {selectedProject && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 backdrop-blur-md" style={{ background: 'var(--overlay)' }} role="dialog" aria-modal="true" data-project-case-study="true" aria-label={`${selectedProject.title} — ${t.ui.caseStudy}`} onClick={() => setSelectedProjectId(null)}>
          <div className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[10px] border bd-x bg-alt shadow-[0_40px_120px_var(--shadow)]" onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => setSelectedProjectId(null)} className="c-gold hv-fill absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border bd-x bg-alt text-[24px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-hi)]" aria-label={t.ui.csClose}>×</button>
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="bg-page flex items-center justify-center p-4 sm:p-8">
                <div className="bg-alt w-full overflow-hidden rounded-[6px] border bd p-3">
                  <div className="relative aspect-[16/10] w-full">
                    {selectedProject.compare ? (
                      <CompareSlider before={selectedProject.compare.before} after={selectedProject.compare.after} alt={selectedProject.title} labels={{ before: t.ui.cmpBefore, after: t.ui.cmpAfter, aria: t.ui.cmpAria }} />
                    ) : (
                      <img src={selectedProject.image} alt={selectedProject.title} className="h-full w-full object-contain" decoding="async" />
                    )}
                  </div>
                </div>
              </div>
              <div className="border-t bd p-8 sm:p-12 lg:border-l lg:border-t-0">
                <p className="c-gold text-[11px] font-semibold uppercase tracking-[.3em]">{t.ui.csNote} · {selectedProject.index}</p>
                <h3 className="font-display c-ink mt-4 text-[clamp(2rem,3vw,3rem)] font-medium leading-[1.08]">{selectedProject.title}</h3>
                <p className="c-soft mt-3 text-[11px] font-semibold uppercase tracking-[.26em]">{selectedProject.field}</p>
                <dl className="mt-8 space-y-6">
                  {([
                    [t.ui.csContext, selectedProject.context],
                    [t.ui.csData, selectedProject.data],
                    [t.ui.csMethod, selectedProject.method],
                    [t.ui.csOutput, selectedProject.output],
                  ] as [string, string][]).map(([label, text]) => (
                    <div key={label} className="grid gap-2 border-t bd pt-5 sm:grid-cols-[120px_minmax(0,1fr)]">
                      <dt className="font-display c-gold text-[1.25rem] italic">{label}</dt>
                      <dd className="c-body text-[15px] font-light leading-[1.8]">{text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="c-mute mt-8 text-[11px] font-semibold uppercase tracking-[.26em]">{t.ui.csTools}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.tools.map(tool => (
                    <li key={tool} className="c-hi rounded-full border bd px-4 py-1.5 text-[11px] font-medium uppercase tracking-[.16em]">{tool}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={selectedProject.linkedinPost} target="_blank" rel="noopener noreferrer" className="btn-ghost group inline-flex min-h-[48px] items-center gap-3 rounded-full px-7 text-[12px] font-semibold uppercase tracking-[.22em]">{t.ui.linkedin} <IconArrow diagonal /></a>
                  <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn-gold group inline-flex min-h-[48px] items-center gap-3 rounded-full px-7 text-[12px] font-semibold uppercase tracking-[.22em]">{t.ui.github} <IconArrow diagonal /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------- CERTIFICATE MODAL --------------------------- */}
      {selectedAlbum && selectedCertificate && (
        <div data-certificate-modal="true" className="fixed inset-0 z-[80] flex items-center justify-center p-4 backdrop-blur-md" style={{ background: 'var(--overlay)' }} role="dialog" aria-modal="true" aria-label={`${selectedAlbum.title} — ${t.ui.certTitle}`} onClick={() => setSelectedAlbumId(null)}>
          <div className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[10px] border bd-x bg-alt shadow-[0_40px_120px_var(--shadow)]" onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => setSelectedAlbumId(null)} className="c-gold hv-fill absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border bd-x bg-alt text-[24px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-hi)]" aria-label={t.ui.closeCerts}>×</button>
            <div className="grid max-h-[92vh] grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_390px]">
              <div className="bg-page flex min-h-[340px] items-center justify-center p-4 sm:p-6 lg:min-h-[640px]">
                <div className="bg-alt flex h-full w-full items-center justify-center overflow-hidden rounded-[6px] border bd p-3 sm:p-4">
                  <img src={selectedCertificate.image} alt={selectedCertificate.title} className="max-h-[74vh] w-full rounded-[4px] object-contain" decoding="async" />
                </div>
              </div>
              <div className="flex max-h-[92vh] flex-col border-l bd" style={{ background: 'var(--panel)' }}>
                <div className="border-b bd px-7 py-8">
                  <p className="c-gold text-[11px] font-bold uppercase tracking-[.26em]">{selectedAlbum.badge}</p>
                  <h3 className="font-display c-ink mt-4 text-[31px] font-medium leading-[1.14]">{selectedCertificate.title}</h3>
                  <p className="c-body mt-4 text-[15px] leading-7">{selectedCertificate.issuer}</p>
                  <p className="c-mute text-[13px] leading-6">{selectedCertificate.date}</p>
                  {selectedCertificate.note && <p className="c-soft mt-4 text-[14px] font-light leading-7">{selectedCertificate.note}</p>}
                  <a href={selectedCertificate.file ?? selectedCertificate.image} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-6 text-[11px] font-bold uppercase tracking-[.2em]">{t.ui.openOriginal}</a>
                </div>
                <div className="overflow-y-auto px-4 py-5">
                  <p className="c-mute px-2 text-[11px] font-bold uppercase tracking-[.24em]">{t.ui.albumContents}</p>
                  <div className="mt-4 space-y-3">
                    {selectedAlbum.items.map((item, index) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setSelectedCertificateIndex(index)}
                        className={`flex w-full items-center gap-3 rounded-[6px] border p-3 text-left transition ${selectedCertificateIndex === index ? 'border-[var(--gold)] bg-[var(--line-s)]' : 'bd hv-bd'}`}
                      >
                        <img src={item.image} alt="" className="h-16 w-20 flex-none rounded-[3px] object-cover object-center" decoding="async" />
                        <span className="min-w-0">
                          <span className="c-ink block text-[14px] font-semibold leading-6">{item.title}</span>
                          <span className="c-mute mt-1 block text-[12px] leading-5">{item.date}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
