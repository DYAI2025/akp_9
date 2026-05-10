export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  location: string;
  description: string;
  images: string[];
  details: {
    area?: string;
    client?: string;
    status?: string;
    scope?: string;
    typology?: string;
  };
}

export interface AboutSection {
  headline: string;
  body: string;
  image?: string;
  imageCaption?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image?: string;
}

export interface ContactBlock {
  label: string;
  lines: string[];
}

export interface VitaStation {
  period: string;
  role: string;
  description: string;
  location: string;
}

export interface Publication {
  year: string;
  title: string;
  publication: string;
  location: string;
  category: string;
}

export interface ServiceItem {
  title: string;
  items: string[];
}

export interface CompetenceCluster {
  label: string;
  description: string;
}

export interface SiteContent {
  brandName: string;
  brandMonogram: string;
  brandDescriptor: string;
  brandClaim: string;
  brandPosition: string;
  brandLogo: string;
  navigationItems: { label: string; href: string }[];
  heroHeadline: string[];
  heroSubline: string;
  heroImages: { src: string; alt: string; size: 'large' | 'medium' | 'small' }[];
  heroStats: { value: string; label: string }[];
  projects: Project[];
  projectCategories: string[];
  aboutSections: AboutSection[];
  philosophyPrinciples: { title: string; body: string }[];
  services: ServiceItem[];
  competenceClusters: CompetenceCluster[];
  processSteps: ProcessStep[];
  vitaStations: VitaStation[];
  vitaAwards: string[];
  publications: Publication[];
  teamPartnerCategories: { category: string; names: string[] }[];
  contactBlocks: ContactBlock[];
  contactAddress: { name: string; street: string; zip: string; city: string; phone: string; fax: string; email: string; web: string; chamber: string };
  footerCta: string[];
  footerNote: string;
  socialLinks: { label: string; href: string }[];
}

// Original Content Images
const IMG_WOOD_COURTYARD = 'https://r.jina.ai/i/669f68798e404b93bd251f158be8a12e';
const IMG_MODERN_QUARTER = 'https://r.jina.ai/i/9950b7301c274191a3299723554e1564';
const IMG_WHITE_VILLA = 'https://r.jina.ai/i/2d7e4860f38b4f749cd9711681a95220';
const IMG_ATRIUM_CONCRETE = 'https://r.jina.ai/i/78e8b233a05943a49725f483758b731f';
const LOGO_AKP = 'https://r.jina.ai/i/26815340645a47e68cfb8da6e38b093f';

export const siteContent: SiteContent = {
  brandName: 'AKP Architekten',
  brandMonogram: 'AKP',
  brandLogo: LOGO_AKP,
  brandDescriptor: 'Kauschke + Partner · Berlin',
  brandClaim: 'Architektur aus Kontext, Wirtschaftlichkeit und technischer Präzision',
  brandPosition: 'Seit 1991 entwickelt AKP Architektur aus Bestand, Ort und Aufgabe. Unsere Arbeit verbindet Berliner Planungserfahrung, technische Präzision und wirtschaftliche Verantwortung mit einem offenen Blick auf Material, Nutzung und Stadt.',

  navigationItems: [
    { label: 'Projekte', href: '#projekte' },
    { label: 'Büro', href: '#buero' },
    { label: 'Leistungen', href: '#leistungen' },
    { label: 'Kontakt', href: '#kontakt' },
  ],

  heroHeadline: ['Kontext.', 'Präzision.'],
  heroSubline: 'Wir planen Architektur als verantwortlichen Prozess: vom städtebaulichen Kontext über wirtschaftliche Konstruktion und technische Ausführung bis zur langfristigen Nutzbarkeit. Seit 1991 begleitet AKP private, gewerbliche und öffentliche Bauherren durch alle Leistungsphasen.',

  heroStats: [
    { value: '1991', label: 'Gegründet in Berlin' },
    { value: '9', label: 'Leistungsphasen' },
    { value: '200+', label: 'Realisierte Projekte' },
  ],

  heroImages: [
    { src: IMG_MODERN_QUARTER, alt: 'Moderner Wohnungsbau Ensemble', size: 'large' },
    { src: IMG_ATRIUM_CONCRETE, alt: 'Minimalistisches Atrium Beton', size: 'medium' },
    { src: IMG_WOOD_COURTYARD, alt: 'Holzfassade Innenhof Detail', size: 'small' },
  ],

  projectCategories: [
    'Wohnungsbau',
    'Sozial- / Gesundheits- / Pflegebau',
    'Verwaltungsbau',
    'Gewerbe- / Industriebau',
    'Sanierungs- / Modernisierungsbau',
    'Wettbewerbe',
  ],

  projects: [
    {
      id: 'pestalozzistrasse',
      title: 'Pestalozzistraße',
      subtitle: 'Stadtreparatur\nCharlottenburg',
      category: 'Wohnungsbau',
      year: '2003',
      location: 'Berlin-Charlottenburg',
      description: 'Ein siebengeschossiges straßenseitiges Wohn- und Geschäftshaus und zwei viergeschossige gartenseitige Stadtvillen mit gemeinsamer Tiefgarage reparieren eine städtebauliche Brache in der Charlottenburger Blockstruktur. Loftwohnungen mit zweigeschossigen Lufträumen, Stahltreppe mit Ahorn-Holzbohlenstufen und Stahl-Glas-Brückengalerie. Fassadenmaterial: rot-bunt geflammter Kohlebrandklinker, akzentuiert mit Glasbausteinen. Ökologie: Solarkollektoren, Brennwerttechnik, Regenwasserversickerung, gesundheitlich unbedenkliche Materialien.',
      images: [IMG_MODERN_QUARTER, IMG_WHITE_VILLA, IMG_WOOD_COURTYARD],
      details: {
        typology: 'Wohn- und Geschäftshaus, Loftwohnungen, Stadtvillen',
        area: '19 Wohneinheiten in 3 Gebäuden',
        status: 'Realisiert',
        scope: 'Alle Leistungsphasen, Generalplanung',
      },
    },
    {
      id: 'atrium-pavilion',
      title: 'Atriumhaus',
      subtitle: 'Licht als\nMaterial',
      category: 'Kultur / Wettbewerb',
      year: '2024',
      location: 'München, DE',
      description: 'Ein kultureller Pavillon, in dem Beton schwerelos wird. Die schwebenden Volumina erzeugen eine meditative Atmosphäre, während sich kreuzende Rampen die Besucher durch eine Choreografie aus Licht und Schatten führen.',
      images: [IMG_ATRIUM_CONCRETE, IMG_WOOD_COURTYARD, IMG_WHITE_VILLA],
      details: {
        typology: 'Kulturbau, Museumserweiterung',
        area: 'Alt-Neu-Verzahnung',
        status: 'Wettbewerb',
        scope: 'Entwurf, Energiekonzept',
      },
    },
    {
      id: 'weissgaerten',
      title: 'Weißgärten',
      subtitle: 'Moderne\nVilla',
      category: 'Wohnungsbau',
      year: '2023',
      location: 'Berlin, DE',
      description: 'Repräsentatives Wohnen mit privatem Garten, Sicherheit, Komfort und Klimabezug. Das Solitärgebäude folgt den Nachbarfluchten. Apartments sind in öffentliche und private Zonen gegliedert, Bäder im Kern. Extensive Dachbegrünung verbessert das Kleinklima.',
      images: [IMG_WHITE_VILLA, IMG_ATRIUM_CONCRETE, IMG_MODERN_QUARTER],
      details: {
        typology: 'Wohn- und Geschäftshaus, Stadtreparatur',
        area: '11 Wohneinheiten + Gewerbe',
        status: 'Realisiert',
        scope: 'Entwurf bis Schlüsselübergabe',
      },
    },
    {
      id: 'holzquartier',
      title: 'Holzquartier',
      subtitle: 'Material\nAuthentizität',
      category: 'Mixed Use',
      year: '2023',
      location: 'Berlin, DE',
      description: 'Ein Stadtquartier, das sich dem Einsatz natürlicher Materialien verschrieben hat. Horizontale Holzlamellen schaffen Rhythmus und Privatsphäre und pflegen gleichzeitig einen offenen Dialog mit der umgebenden Landschaft.',
      images: [IMG_WOOD_COURTYARD, IMG_MODERN_QUARTER, IMG_ATRIUM_CONCRETE],
      details: {
        typology: 'Gewerbe, Logistik, Ausstellung, Verwaltung',
        area: 'Verwaltung + Lagerhalle',
        status: 'Realisiert',
        scope: 'Generalplanung, alle LP',
      },
    },
  ],

  aboutSections: [
    {
      headline: 'Kontext statt\nStilvorgabe',
      body: 'Hinsichtlich Materialität gibt es keine philosophischen Beschränkungen. Wir verwenden bei jeder Bauaufgabe jene Materialien und Techniken, die den ästhetisch-kulturellen Ansprüchen der Örtlichkeit, den funktionalen, ökonomischen und ökologischen Parametern sowie den Interessen der Bauherren entsprechen.',
      image: IMG_WHITE_VILLA,
      imageCaption: 'Architektur-Studie, Berlin',
    },
    {
      headline: 'Erfahrung seit\n1991',
      body: 'AKP Architekten Kauschke + Partner wurde 1991 in Berlin gegründet. Unter Einbeziehung von mehr als 30 Jahren Entwurfs-, Planungs- und Bauleitungserfahrung konzentriert sich das Büro auf Kostenminimierung durch Vorfertigung bauphysikalisch und konstruktiv bewährter Lösungen.',
      image: IMG_MODERN_QUARTER,
      imageCaption: 'Städtebauliches Ensemble',
    },
  ],

  philosophyPrinciples: [
    {
      title: 'Kontext statt Stilvorgabe',
      body: 'Die städtebauliche Situation und die ortstypische Architektur bestimmen Material und Technik.',
    },
    {
      title: 'Wirtschaftlichkeit als Entwurfsfaktor',
      body: 'Kostenminimierung durch Vorfertigung, intelligente Haustechnik und optimierte Baufirmenauswahl.',
    },
    {
      title: 'Technische Planungssicherheit',
      body: 'Digitale Planungskompetenz seit den 1980er Jahren. Alle 9 Leistungsphasen aus einer Hand.',
    },
    {
      title: 'Material nach Aufgabe und Ort',
      body: 'Keine Materialdogmen. Jedes Material wird nach Eignung für Ort, Funktion und Budget gewählt.',
    },
    {
      title: 'Grundrisse als ordnendes Werkzeug',
      body: 'Klare, ordnende und innovative Grundrissansätze unterstützen den Anspruch an behutsame Stadterneuerung.',
    },
  ],

  services: [
    {
      title: 'Generalplanung',
      items: ['Entwurf', 'Genehmigungsplanung', 'Ausführungsplanung', 'Ausschreibung', 'Vergabe', 'Bauleitung', 'Abrechnung', 'Schlüsselübergabe'],
    },
    {
      title: 'Beratung',
      items: ['Grundstücksanalyse', 'Kaufverhandlungen', 'Finanzierung', 'Investitionsförderung', 'Arbeitsschutz- und Sicherheitstechnik', 'Energieausweise'],
    },
    {
      title: 'Bauaufgaben',
      items: ['Wohnungsbau', 'Gesundheits- und Pflegebauten', 'Verwaltungsbauten', 'Gewerbe- und Industriebauten', 'Sanierung und Modernisierung', 'Neubau und Bestand'],
    },
    {
      title: 'Nachhaltigkeit',
      items: ['Energieeffiziente Planung', 'Solarkollektoren und Geothermie', 'Regenwasserversickerung', 'Extensive Dachbegrünung', 'Vorfertigung zur Kostenreduktion', 'Energie-Recycling'],
    },
  ],

  competenceClusters: [
    { label: 'Stadtreparatur', description: 'Baulücken, Blockränder, Arrondierung, kontextsensible Nachverdichtung' },
    { label: 'Wirtschaftlichkeit', description: 'Vorfertigung, Kostenminimierung, Betriebskostensenkung, robuste Materialien' },
    { label: 'Energie & Ökologie', description: 'Geothermie, Solarkollektoren, Dachbegrünung, Hanfdämmung, Green Building' },
    { label: 'Digitale Planung', description: 'CAD seit den 1980ern, 3D-Datentransfer, AVA, frühe Computerexpertise' },
    { label: 'Netzwerkkompetenz', description: 'Tragwerk, TGA, Brandschutz, Vermessung, Landschaft, Energieberatung' },
    { label: 'Barrierefreiheit', description: 'Rollstuhlgerechte Erschließung, seniorengerechtes Wohnen, inklusive Planung' },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Analyse',
      description: 'Grundstücksanalyse, städtebauliche Einordnung, Bestandsaufnahme. Jedes Projekt beginnt mit dem Verständnis von Ort und Kontext.',
      image: IMG_MODERN_QUARTER,
    },
    {
      number: '02',
      title: 'Entwurf',
      description: 'Konzeptentwicklung aus funktionalen, ökonomischen und ökologischen Parametern. Materialwahl nach Aufgabe und Ort.',
      image: IMG_ATRIUM_CONCRETE,
    },
    {
      number: '03',
      title: 'Planung',
      description: 'Genehmigungsplanung, Ausführungsplanung, Ausschreibung. Kostenminimierung durch Vorfertigung und bewährte Konstruktionen.',
      image: IMG_WOOD_COURTYARD,
    },
    {
      number: '04',
      title: 'Realisierung',
      description: 'Bauleitung, Abrechnung und Schlüsselübergabe. Unabhängige, konsequente Interessenvertretung für die Bauherrenschaft.',
      image: IMG_WHITE_VILLA,
    },
  ],

  vitaStations: [
    { period: 'Seit 1994', role: 'AKP Architekten Kauschke + Partner', description: 'Architekturbüro in Berlin. Wohnungs-, Verwaltungs-, Gesundheits-, Gewerbe- und Industriebauten.', location: 'Berlin' },
    { period: '1991–1994', role: 'Architektenpartnerschaft', description: 'Partnerschaft mit zwei Partnern und Assoziationsbüro aus London.', location: 'Berlin / London' },
    { period: '1989–1991', role: 'Dozent & Freischaffender Architekt', description: 'Akquisitions- und Präsentationsberatung. Projekte in Berlin, Bremen, Tokyo.', location: 'Berlin / Tokyo' },
    { period: '1987–1989', role: 'Architekt in San Francisco', description: 'Integration CAD-System, Ausführungspläne für Einkaufszentren.', location: 'San Francisco' },
  ],

  vitaAwards: [
    'DEUBAU-Preis Nominierung 2003',
    '21 Wettbewerbe, 2 erste Preise, 1 Ankauf',
    'Mehr als 20 Veröffentlichungen in internationaler Fachpresse',
  ],

  publications: [
    { year: '2003', title: 'Pestalozzistraße 45–46, Berlin-Charlottenburg', publication: 'Architektur in Berlin, Jahrbuch', location: 'Berlin', category: 'Eigene Projekte' },
    { year: '1997', title: 'Industrielle Vorfertigung zur orthopädischen Anfertigung', publication: 'architektur aktuell', location: 'Frankfurt am Main', category: 'Eigene Projekte' },
    { year: '1986', title: 'Eine neue Generation von Wolkenkratzern', publication: 'Bauwelt (Titelgeschichte)', location: 'Berlin', category: 'Hochhausarchitektur' },
  ],

  teamPartnerCategories: [
    { category: 'Tragwerksplanung', names: ['PKG PLAN KON GMBH', 'CSZ Ingenieurconsult', 'pba Ingenieurbüro', 'Dr. Fischer & Co.'] },
    { category: 'Technische Ausrüstung', names: ['Spreeteam Ingenieurgesellschaft', 'total consult GmbH', 'kaiser developments'] },
    { category: 'Brandschutz', names: ['HHP Berlin', 'Kersken + Kirchner', 'Prüfingenieur VPI'] },
  ],

  contactBlocks: [
    { label: 'Studio', lines: ['AKP Architekten', 'Hohenzollerndamm 12', '10717 Berlin'] },
    { label: 'Kontakt', lines: ['info@architekten-kauschke.de', '+49 (0)30 862 20-51'] },
    { label: 'Anfragen', lines: ['Grundstücksanalyse', 'Sanierungsberatung', 'Generalplanung'] },
  ],

  contactAddress: {
    name: 'AKP Architekten Kauschke + Partner',
    street: 'Hohenzollerndamm 12',
    zip: '10717',
    city: 'Berlin',
    phone: '+49 (0)30 862 20-51',
    fax: '+49 (0)30 862 20-60',
    email: 'info@architekten-kauschke.de',
    web: 'www.architekten-kauschke.de',
    chamber: 'Architektenkammer-Nr. 06750',
  },

  footerCta: ['Projekt', 'besprechen.'],
  footerNote: '© 1991–2025 AKP Architekten Kauschke + Partner.',

  socialLinks: [
    { label: 'E-Mail', href: 'mailto:info@architekten-kauschke.de' },
    { label: 'Telefon', href: 'tel:+493086220051' },
  ],
};
