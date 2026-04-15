export interface Antibiotic {
  name: string;
  type: "Bactericida" | "Bacteriostático";
  spectrum: string;
  spectrumBars?: number; // 1 to 5
  gram?: "Gram +" | "Gram -" | "Ambos";
  mechanism: string;
  administration: string;
  administrationTypes?: ("IM" | "Oral" | "Tópica" | "IV")[];
}

export interface Family {
  id: string;
  name: string;
  description: string;
  type: "Bactericida" | "Bacteriostático" | "Variable";
  spectrum: "Amplio" | "Reducido" | "Variable";
  clinicalUse: string;
  mechanismOfAction: string;
  antibiotics: Antibiotic[];
  generations?: {
    name: string;
    description?: string;
    antibiotics: Antibiotic[];
  }[];
}

export interface Mnemonic {
  category: string;
  title: string;
  description: string;
  phrase: string;
  breakdown: { key: string; name: string; detail: string }[];
  tip?: string;
}

export const FAMILIES: Family[] = [
  {
    id: "sulfonamidas",
    name: "Sulfonamidas",
    description: "Inhibidores de la síntesis de ácido fólico.",
    type: "Bacteriostático",
    spectrum: "Amplio",
    clinicalUse: "Infecciones urinarias, nocardiosis, toxoplasmosis.",
    mechanismOfAction: "Inhiben competitivamente a la dihidropteroato sintasa.",
    antibiotics: [
      { name: "Sulfadiazina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfametoxazol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfisoxazol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfametizol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfaguanidina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfatalidina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfasalazina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Ftalilsulfatiazol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfacetamida", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Tópica" },
      { name: "Sulfadiazina de plata", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Tópica" },
      { name: "Acetato de mafenida", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Tópica" },
      { name: "Sulfadoxina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfadimetoxina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfametoxipiridazina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
      { name: "Sulfametoxidiazina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidropteroato sintasa", administration: "Oral" },
    ]
  },
  {
    id: "diaminopiridinas",
    name: "Diaminopiridinas",
    description: "Inhibidores de la dihidrofolato reductasa.",
    type: "Bacteriostático",
    spectrum: "Amplio",
    clinicalUse: "Infecciones urinarias, respiratorias.",
    mechanismOfAction: "Inhibe la dihidrofolato reductasa bacteriana.",
    antibiotics: [
      { name: "Trimetoprim", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe dihidrofolato reductasa", administration: "Oral" }
    ]
  },
  {
    id: "cotrimoxazol",
    name: "Asociación de fármacos",
    description: "Sinergia entre Sulfametoxazol y Trimetoprim.",
    type: "Bactericida",
    spectrum: "Amplio",
    clinicalUse: "Pneumocystis jirovecii, ITU, Shigelosis.",
    mechanismOfAction: "Bloqueo secuencial de la síntesis de ácido fólico.",
    antibiotics: [
      { name: "Cotrimoxazol", type: "Bactericida", spectrum: "Amplio", mechanism: "Bloqueo secuencial de folatos", administration: "Oral, IV" }
    ]
  },
  {
    id: "nitrofuranos",
    name: "Nitrofuranos",
    description: "Antisépticos urinarios y gastrointestinales.",
    type: "Bactericida",
    spectrum: "Amplio",
    clinicalUse: "ITU no complicadas, diarreas bacterianas.",
    mechanismOfAction: "Reducción enzimática que genera metabolitos reactivos que dañan el ADN.",
    antibiotics: [
      { name: "Nitrofurantoína", type: "Bactericida", spectrum: "Amplio", mechanism: "Daño al ADN por metabolitos reactivos", administration: "Oral" },
      { name: "Furazolidona", type: "Bactericida", spectrum: "Amplio", mechanism: "Daño al ADN por metabolitos reactivos", administration: "Oral" },
      { name: "Nitrofurazona", type: "Bactericida", spectrum: "Amplio", mechanism: "Daño al ADN por metabolitos reactivos", administration: "Tópica" }
    ]
  },
  {
    id: "quinolonas",
    name: "Quinolonas",
    description: "Inhibidores de las topoisomerasas.",
    type: "Bactericida",
    spectrum: "Variable",
    clinicalUse: "ITU, respiratorias, sistémicas.",
    mechanismOfAction: "Inhiben la ADN girasa (Topoisomerasa II) y Topoisomerasa IV.",
    antibiotics: [],
    generations: [
      {
        name: "1ª Generación (Reducido espectro)",
        antibiotics: [
          { name: "Ácido nalidíxico", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Inhibe ADN girasa", administration: "Oral" },
          { name: "Ácido oxolínico", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Inhibe ADN girasa", administration: "Oral" },
          { name: "Cinoxacino", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Inhibe ADN girasa", administration: "Oral" },
          { name: "Ácido pipemídico", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Inhibe ADN girasa", administration: "Oral" }
        ]
      },
      {
        name: "2ª Generación Clase 1 (Amplio espectro)",
        antibiotics: [
          { name: "Lomefloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" },
          { name: "Norfloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" },
          { name: "Enoxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" }
        ]
      },
      {
        name: "2ª Generación Clase 2 (Amplio espectro)",
        antibiotics: [
          { name: "Ciprofloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral, IV" },
          { name: "Ofloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral, IV" }
        ]
      },
      {
        name: "3ª Generación (Amplio espectro)",
        antibiotics: [
          { name: "Levofloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral, IV" },
          { name: "Gatifloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral, Oftálmica" },
          { name: "Esparfloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" }
        ]
      },
      {
        name: "4ª Generación (Amplio espectro)",
        antibiotics: [
          { name: "Sitafloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" },
          { name: "Trovafloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "IV" },
          { name: "Clinofloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral" },
          { name: "Moxifloxacino", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ADN girasa/IV", administration: "Oral, IV" }
        ]
      }
    ]
  },
  {
    id: "nitroimidazoles",
    name: "Nitroimidazoles",
    description: "Activos contra anaerobios y protozoarios.",
    type: "Bactericida",
    spectrum: "Reducido",
    clinicalUse: "Infecciones anaerobias, amebiasis, giardiasis.",
    mechanismOfAction: "Reducción del grupo nitro genera radicales libres que dañan el ADN.",
    antibiotics: [
      { name: "Metronidazol", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Daño al ADN por radicales libres", administration: "Oral, IV, Tópica" },
      { name: "Tinidazol", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Daño al ADN por radicales libres", administration: "Oral" },
      { name: "Ornitazol", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Daño al ADN por radicales libres", administration: "Oral" }
    ]
  },
  {
    id: "rifamicinas",
    name: "Rifamicinas",
    description: "Inhibidores de la ARN polimerasa.",
    type: "Bactericida",
    spectrum: "Amplio",
    clinicalUse: "Tuberculosis, lepra, profilaxis de meningitis.",
    mechanismOfAction: "Inhibe la ARN polimerasa dependiente de ADN.",
    antibiotics: [
      { name: "Rifampicina", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe ARN polimerasa", administration: "Oral, IV" }
    ]
  },
  {
    id: "lipoglucopeptidos",
    name: "Lipoglucopéptidos",
    description: "Antibióticos lipopeptídicos cíclicos.",
    type: "Bactericida",
    spectrum: "Reducido",
    clinicalUse: "Infecciones por Gram + resistentes (MRSA).",
    mechanismOfAction: "Despolarización de la membrana celular bacteriana.",
    antibiotics: [
      { name: "Daptomicina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Despolarización de membrana", administration: "IV" },
      { name: "Dalbavancina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe síntesis de pared celular", administration: "IV" }
    ]
  },
  {
    id: "peptidicos",
    name: "Peptídicos",
    description: "Antibióticos polipeptídicos.",
    type: "Bactericida",
    spectrum: "Reducido",
    clinicalUse: "Infecciones tópicas, multirresistentes.",
    mechanismOfAction: "Alteración de la permeabilidad de la membrana o inhibición de pared.",
    antibiotics: [
      { name: "Polimixina B", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Detergente de membrana", administration: "IV, Tópica" },
      { name: "Colistín", type: "Bactericida", spectrum: "Reducido", gram: "Gram -", mechanism: "Detergente de membrana", administration: "IV, Inhalada" },
      { name: "Bacitracina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe transporte de precursores de pared", administration: "Tópica" }
    ]
  },
  {
    id: "glucopeptidos",
    name: "Glucopéptidos",
    description: "Inhibidores de la síntesis de pared celular.",
    type: "Bactericida",
    spectrum: "Reducido",
    clinicalUse: "MRSA, Clostridioides difficile.",
    mechanismOfAction: "Se une a la terminación D-Ala-D-Ala del peptidoglicano.",
    antibiotics: [
      { name: "Vancomicina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Se une a D-Ala-D-Ala", administration: "IV, Oral (C. diff)" },
      { name: "Teicoplanina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Se une a D-Ala-D-Ala", administration: "IV, IM" },
      { name: "Telavancina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Se une a D-Ala-D-Ala y daña membrana", administration: "IV" }
    ]
  },
  {
    id: "fosfonatos",
    name: "Fosfonatos",
    description: "Análogo del fosfoenolpiruvato.",
    type: "Bactericida",
    spectrum: "Amplio",
    clinicalUse: "ITU no complicadas.",
    mechanismOfAction: "Inhibe la enolpiruvil transferasa (MurA).",
    antibiotics: [
      { name: "Fosfomicina", type: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe MurA", administration: "Oral, IV" }
    ]
  },
  {
    id: "aminoglucosidos",
    name: "Aminoglucósidos",
    description: "Inhibidores de la síntesis proteica (30S).",
    type: "Bactericida",
    spectrum: "Reducido",
    clinicalUse: "Infecciones graves por Gram - aerobios.",
    mechanismOfAction: "Se unen irreversiblemente a la subunidad 30S.",
    antibiotics: [
      { 
        name: "Estreptomicina", 
        type: "Bactericida", 
        spectrum: "Reducido", 
        spectrumBars: 2,
        mechanism: "Se une a la proteína S12 de la subunidad 30S del ribosoma → causa lectura errónea del ARNm → proteínas aberrantes → muerte celular. Es el prototipo del grupo. Uso principal: tuberculosis y brucelosis.", 
        administration: "IM",
        administrationTypes: ["IM"]
      },
      { 
        name: "Neomicina", 
        type: "Bactericida", 
        spectrum: "Amplio", 
        spectrumBars: 4,
        mechanism: "Inhibe la subunidad 30S ribosomal. Demasiado nefrotóxica para uso sistémico → uso exclusivo tópico o intestinal (descontaminación pre-quirúrgica).", 
        administration: "Oral, Tópica",
        administrationTypes: ["Oral", "Tópica"]
      },
      { 
        name: "Gentamicina", 
        type: "Bactericida", 
        spectrum: "Amplio", 
        spectrumBars: 4,
        mechanism: "Inhibe la subunidad 30S. Es el aminoglucósido de mayor uso clínico para infecciones graves por Gram negativos.", 
        administration: "IV, IM, Tópica",
        administrationTypes: ["IV", "IM", "Tópica"]
      },
      { 
        name: "Amikacina", 
        type: "Bactericida", 
        spectrum: "Muy Amplio", 
        spectrumBars: 5,
        mechanism: "Derivado sintético de la kanamicina. Resistente a muchas enzimas inactivadoras de aminoglucósidos.", 
        administration: "IV, IM",
        administrationTypes: ["IV", "IM"]
      }
    ]
  },
  {
    id: "tetraciclinas",
    name: "Tetraciclinas",
    description: "Inhibidores de la síntesis proteica (30S).",
    type: "Bacteriostático",
    spectrum: "Amplio",
    clinicalUse: "Rickettsias, Chlamydia, acné.",
    mechanismOfAction: "Se unen reversiblemente a la subunidad 30S.",
    antibiotics: [],
    generations: [
      {
        name: "1ª Generación",
        antibiotics: [
          { name: "Tetraciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Oxitetraciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Clortetraciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Tópica" },
          { name: "Demeclociclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Limeciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Metaciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Clomociclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" },
          { name: "Rolitetraciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "IV" }
        ]
      },
      {
        name: "2ª Generación",
        antibiotics: [
          { name: "Doxiciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral, IV" },
          { name: "Minociclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral, IV" },
          { name: "Metaciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral" }
        ]
      },
      {
        name: "3ª Generación",
        antibiotics: [
          { name: "Glicilciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "IV" },
          { name: "Tigeciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "IV" },
          { name: "Omadaciclina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 30S", administration: "Oral, IV" }
        ]
      }
    ]
  },
  {
    id: "macrolidos",
    name: "Macrólidos",
    description: "Inhibidores de la síntesis proteica (50S).",
    type: "Bacteriostático",
    spectrum: "Amplio",
    clinicalUse: "Infecciones respiratorias, Chlamydia.",
    mechanismOfAction: "Se unen a la subunidad 50S (ARNr 23S).",
    antibiotics: [
      { name: "Eritromicina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 50S", administration: "Oral, IV, Tópica" },
      { name: "Azitromicina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 50S", administration: "Oral, IV" },
      { name: "Claritromicina", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe síntesis proteica 50S", administration: "Oral" },
      { name: "Fidaxomicina", type: "Bactericida", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe ARN polimerasa (específico C. diff)", administration: "Oral" }
    ]
  },
  {
    id: "fenicoles",
    name: "Fenicoles",
    description: "Inhibidores de la síntesis proteica (50S).",
    type: "Bacteriostático",
    spectrum: "Amplio",
    clinicalUse: "Fiebre tifoidea, meningitis (en alergias).",
    mechanismOfAction: "Inhiben la peptidil transferasa en la subunidad 50S.",
    antibiotics: [
      { name: "Cloranfenicol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe peptidil transferasa 50S", administration: "Oral, IV, Oftálmica" },
      { name: "Tianfenicol", type: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibe peptidil transferasa 50S", administration: "Oral" }
    ]
  },
  {
    id: "lincosamidas",
    name: "Lincosamidas",
    description: "Inhibidores de la síntesis proteica (50S).",
    type: "Bacteriostático",
    spectrum: "Reducido",
    clinicalUse: "Infecciones por anaerobios, Gram +.",
    mechanismOfAction: "Se unen a la subunidad 50S.",
    antibiotics: [
      { name: "Lincomicina", type: "Bacteriostático", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe síntesis proteica 50S", administration: "IM, IV" },
      { name: "Clindamicina", type: "Bacteriostático", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe síntesis proteica 50S", administration: "Oral, IV, Tópica" }
    ]
  },
  {
    id: "oxazolidinonas",
    name: "Oxazolidinonas",
    description: "Inhibidores de la síntesis proteica (50S).",
    type: "Bacteriostático",
    spectrum: "Reducido",
    clinicalUse: "MRSA, VRE.",
    mechanismOfAction: "Inhiben la formación del complejo de iniciación 70S.",
    antibiotics: [
      { name: "Linezolid", type: "Bacteriostático", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe complejo iniciación 70S", administration: "Oral, IV" },
      { name: "Tedizolid", type: "Bacteriostático", spectrum: "Reducido", gram: "Gram +", mechanism: "Inhibe complejo iniciación 70S", administration: "Oral, IV" }
    ]
  }
];

export const MNEMONICS: Mnemonic[] = [
  {
    category: 'SÍNTESIS DE PROTEÍNAS',
    title: 'Inhibidores Ribosomales',
    description: 'Divide los inhibidores de síntesis proteica según la subunidad ribosomal que bloquean.',
    phrase: 'CLIMA TE AMO',
    breakdown: [
      { key: 'C', name: 'Cloranfenicol', detail: 'inhibe peptidiltransferasa' },
      { key: 'LI', name: 'Lincosamidas', detail: 'bloquean la elongación (Clindamicina, Lincomicina)' },
      { key: 'MA', name: 'Macrólidos', detail: 'bloquean la translocación (Azitromicina, Eritromicina...)' },
      { key: 'TE', name: 'Tetraciclinas', detail: 'bloquean la entrada del aminoacil-ARNt al sitio A' },
      { key: 'AMO', name: 'Aminoglucósidos', detail: 'causan lectura errónea del ARNm (Gentamicina, Amikacina...)' }
    ],
    tip: 'El ribosoma tiene dos partes: el piso (30S) y el techo (50S). TE AMO vive en el piso, CLIMA en el techo.'
  },
  {
    category: 'PARED CELULAR',
    title: 'Inhibidores de Pared',
    description: 'Antibióticos que actúan sobre la síntesis de la pared celular.',
    phrase: 'BETA VAN A LA PARED',
    breakdown: [
      { key: 'BETA', name: 'Betalactámicos', detail: 'Penicilinas, Cefalosporinas, Carbapenémicos' },
      { key: 'VAN', name: 'Vancomicina', detail: 'Glucopéptido que inhibe la transpeptidación' },
      { key: 'PARED', name: 'Pared Celular', detail: 'Lugar de acción de estos fármacos' }
    ],
    tip: 'Recuerda que los betalactámicos son bactericidas.'
  },
  {
    category: 'MACRÓLIDOS',
    title: 'Los Clásicos',
    description: 'Los tres macrólidos más utilizados en la clínica.',
    phrase: 'ACE',
    breakdown: [
      { key: 'A', name: 'Azitromicina', detail: 'Gran vida media, dosis única diaria' },
      { key: 'C', name: 'Claritromicina', detail: 'Efectiva contra H. pylori' },
      { key: 'E', name: 'Eritromicina', detail: 'El prototipo, causa motilidad gástrica' }
    ],
    tip: 'Todos se unen a la subunidad 50S del ribosoma.'
  },
  {
    category: 'QUINOLONAS',
    title: 'Mecanismo de Acción',
    description: 'Cómo recordar qué hacen las quinolonas.',
    phrase: 'FLOXACINO CORTA EL ADN',
    breakdown: [
      { key: 'FLOXACINO', name: 'Sufijo común', detail: 'Ciprofloxacino, Levofloxacino, Moxifloxacino' },
      { key: 'CORTA', name: 'Inhibición', detail: 'Bloquean la replicación del ADN bacteriano' },
      { key: 'ADN', name: 'ADN Girasa', detail: 'Actúan sobre la Topoisomerasa II y IV' }
    ],
    tip: 'Son bactericidas potentes de amplio espectro.'
  },
  {
    category: 'AMINOGLUCÓSIDOS',
    title: 'Nemotecnia GATA',
    description: 'Recuerda los principales aminoglucósidos y su espectro.',
    phrase: 'GATA',
    breakdown: [
      { key: 'G', name: 'Gentamicina', detail: 'Prototipo de uso común' },
      { key: 'A', name: 'Amikacina', detail: 'Mayor espectro, resistente a enzimas' },
      { key: 'T', name: 'Tobramicina', detail: 'Especialmente activa contra Pseudomonas' },
      { key: 'A', name: 'Amplio espectro', detail: 'Principalmente contra Gram negativos' }
    ],
    tip: 'Los aminoglucósidos son bactericidas que inhiben la subunidad 30S.'
  }
];

export const QUIZ_QUESTIONS = [
  {
    question: "¿Qué antibiótico inhibe la dihidrofolato reductasa?",
    options: ["Sulfadiazina", "Trimetoprim", "Vancomicina", "Rifampicina"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál de estos es un aminoglucósido?",
    options: ["Eritromicina", "Amikacina", "Doxiciclina", "Linezolid"],
    correct: 1,
    topic: "Familias"
  },
  {
    question: "Mecanismo de acción de las Quinolonas:",
    options: ["Inhiben síntesis de pared", "Inhiben a las topoisomerasas", "Inhiben subunidad 50S", "Dañan la membrana"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "La Vancomicina pertenece a la familia de:",
    options: ["Lincosamidas", "Glucopéptidos", "Macrólidos", "Fosfonatos"],
    correct: 1,
    topic: "Familias"
  },
  {
    question: "¿Qué familia inhibe la subunidad 30S de forma irreversible?",
    options: ["Lincosamidas", "Aminoglucósidos", "Macrólidos", "Fenicoles"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál es el efecto principal de las Sulfonamidas?",
    options: ["Bactericida", "Bacteriostático", "Fungicida", "Virucida"],
    correct: 1,
    topic: "Efecto"
  },
  {
    question: "El Cotrimoxazol es una asociación de:",
    options: ["Sulfadiazina + Trimetoprim", "Sulfametoxazol + Trimetoprim", "Sulfisoxazol + Amoxicilina", "Gentamicina + Vancomicina"],
    correct: 1,
    topic: "Asociación"
  },
  {
    question: "¿Qué generación de Quinolonas incluye al Ácido Nalidíxico?",
    options: ["1ª Generación", "2ª Generación", "3ª Generación", "4ª Generación"],
    correct: 0,
    topic: "Generaciones"
  },
  {
    question: "¿Cuál es el mecanismo de los Nitrofuranos?",
    options: ["Inhiben ARN polimerasa", "Generan metabolitos reactivos que dañan el ADN", "Inhiben síntesis de pared", "Inhiben subunidad 50S"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "El Metronidazol es especialmente activo contra:",
    options: ["Aerobios estrictos", "Anaerobios y protozoarios", "Virus", "Hongos"],
    correct: 1,
    topic: "Espectro"
  },
  {
    question: "¿Qué antibiótico inhibe la ARN polimerasa dependiente de ADN?",
    options: ["Rifampicina", "Ciprofloxacino", "Tetraciclina", "Cloranfenicol"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "La Daptomicina actúa mediante:",
    options: ["Inhibición de pared", "Despolarización de la membrana", "Inhibición de 30S", "Inhibición de folatos"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Qué familia de antibióticos puede causar el 'Síndrome del Niño Gris'?",
    options: ["Macrólidos", "Fenicoles (Cloranfenicol)", "Tetraciclinas", "Quinolonas"],
    correct: 1,
    topic: "Efectos Adversos"
  },
  {
    question: "Las Tetraciclinas se unen a la subunidad:",
    options: ["30S", "50S", "70S", "60S"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál de estos es un macrólido de 15 átomos?",
    options: ["Eritromicina", "Azitromicina", "Claritromicina", "Fidaxomicina"],
    correct: 1,
    topic: "Familias"
  },
  {
    question: "La Clindamicina pertenece a la familia de las:",
    options: ["Lincosamidas", "Macrólidos", "Tetraciclinas", "Aminoglucósidos"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "El Linezolid es un ejemplo de:",
    options: ["Oxazolidinonas", "Glucopéptidos", "Lipopéptidos", "Quinolonas"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "¿Qué antibiótico es un análogo del fosfoenolpiruvato?",
    options: ["Fosfomicina", "Vancomicina", "Bacitracina", "Colistín"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "La Polimixina B actúa como:",
    options: ["Inhibidor de 50S", "Detergente de membrana", "Inhibidor de ADN girasa", "Inhibidor de folatos"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál es el espectro de la Vancomicina?",
    options: ["Gram negativos", "Gram positivos (incluyendo MRSA)", "Amplio espectro", "Solo anaerobios"],
    correct: 1,
    topic: "Espectro"
  },
  {
    question: "Mecanismo de la Estreptomicina:",
    options: ["Inhibe 30S", "Inhibe 50S", "Inhibe pared", "Inhibe ARN polimerasa"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "¿Qué generación de Tetraciclinas incluye a la Tigeciclina?",
    options: ["1ª Generación", "2ª Generación", "3ª Generación", "4ª Generación"],
    correct: 2,
    topic: "Generaciones"
  },
  {
    question: "Efecto adverso común de los Aminoglucósidos:",
    options: ["Ototoxicidad y nefrotoxicidad", "Coloración de dientes", "Tendinitis", "Fotosensibilidad"],
    correct: 0,
    topic: "Efectos Adversos"
  },
  {
    question: "¿Qué antibiótico se une a la terminación D-Ala-D-Ala?",
    options: ["Vancomicina", "Penicilina", "Fosfomicina", "Bacitracina"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "La Fidaxomicina se usa principalmente para:",
    options: ["Tuberculosis", "Clostridioides difficile", "Acné", "Sifilis"],
    correct: 1,
    topic: "Uso Clínico"
  },
  {
    question: "¿Cuál es una Quinolona de 4ª generación?",
    options: ["Ciprofloxacino", "Levofloxacino", "Moxifloxacino", "Norfloxacino"],
    correct: 2,
    topic: "Generaciones"
  },
  {
    question: "Las Lincosamidas inhiben la síntesis proteica en:",
    options: ["30S", "50S", "Pared celular", "Membrana"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Qué fármaco es un nitroimidazol?",
    options: ["Tinidazol", "Sulfadoxina", "Amikacina", "Doxiciclina"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "La Bacitracina inhibe:",
    options: ["La síntesis de folatos", "El transporte de precursores de pared", "La ADN girasa", "La subunidad 30S"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál es la vía de administración típica de la Neomicina para efecto local intestinal?",
    options: ["Intravenosa", "Oral (no se absorbe)", "Intramuscular", "Inhalada"],
    correct: 1,
    topic: "Vía"
  },
  {
    question: "La nemotecnia 'CLIMA' se refiere a inhibidores de:",
    options: ["30S", "50S", "Pared", "ADN"],
    correct: 1,
    topic: "Nemotecnias"
  },
  {
    question: "¿Qué antibiótico puede causar tendinitis o rotura de tendón?",
    options: ["Tetraciclinas", "Quinolonas", "Macrólidos", "Sulfonamidas"],
    correct: 1,
    topic: "Efectos Adversos"
  },
  {
    question: "La Nitrofurantoína se concentra principalmente en:",
    options: ["Pulmón", "Vías urinarias", "Hígado", "Cerebro"],
    correct: 1,
    topic: "Uso Clínico"
  },
  {
    question: "¿Qué antibiótico es un lipoglucopéptido?",
    options: ["Dalbavancina", "Gentamicina", "Eritromicina", "Linezolid"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "El cloranfenicol actúa inhibiendo la:",
    options: ["ADN girasa", "Peptidil transferasa", "ARN polimerasa", "Dihidropteroato sintasa"],
    correct: 1,
    topic: "Mecanismo"
  },
  {
    question: "¿Cuál es el espectro del Colistín?",
    options: ["Gram positivos", "Gram negativos multirresistentes", "Solo anaerobios", "Hongos"],
    correct: 1,
    topic: "Espectro"
  },
  {
    question: "La Doxiciclina pertenece a la generación:",
    options: ["1ª de Tetraciclinas", "2ª de Tetraciclinas", "3ª de Tetraciclinas", "4ª de Tetraciclinas"],
    correct: 1,
    topic: "Generaciones"
  },
  {
    question: "¿Qué antibiótico inhibe la formación del complejo de iniciación 70S?",
    options: ["Linezolid", "Eritromicina", "Tetraciclina", "Estreptomicina"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "La Sulfasalazina se usa frecuentemente en:",
    options: ["Neumonía", "Enfermedad inflamatoria intestinal", "Meningitis", "Infecciones de piel"],
    correct: 1,
    topic: "Uso Clínico"
  },
  {
    question: "Mecanismo de la Rifampicina:",
    options: ["Inhibe ARN polimerasa", "Inhibe ADN girasa", "Inhibe 30S", "Inhibe 50S"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "¿Qué fármaco es una diaminopiridina?",
    options: ["Trimetoprim", "Sulfametoxazol", "Nitrofurantoína", "Ciprofloxacino"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "La Vancomicina es inactiva contra:",
    options: ["Staphylococcus aureus", "Gram negativos", "Enterococcus", "Streptococcus"],
    correct: 1,
    topic: "Espectro"
  },
  {
    question: "¿Cuál de estos es un efecto adverso de las Tetraciclinas en niños?",
    options: ["Sordera", "Hipoplasia y coloración dental", "Insuficiencia renal", "Artritis"],
    correct: 1,
    topic: "Efectos Adversos"
  },
  {
    question: "La Gentamicina es un:",
    options: ["Macrólido", "Aminoglucósido", "Fenicol", "Sulfonamida"],
    correct: 1,
    topic: "Familias"
  },
  {
    question: "¿Qué antibiótico inhibe la enzima MurA?",
    options: ["Fosfomicina", "Vancomicina", "Bacitracina", "Cicloserina"],
    correct: 0,
    topic: "Mecanismo"
  },
  {
    question: "La Azitromicina tiene una vida media:",
    options: ["Muy corta", "Muy larga", "Moderada", "No tiene vida media"],
    correct: 1,
    topic: "Farmacocinética"
  },
  {
    question: "¿Qué antibiótico es un glucopéptido?",
    options: ["Teicoplanina", "Daptomicina", "Polimixina", "Linezolid"],
    correct: 0,
    topic: "Familias"
  },
  {
    question: "El mecanismo de las Quinolonas es:",
    options: ["Bacteriostático", "Bactericida", "Depende de la dosis", "Solo contra virus"],
    correct: 1,
    topic: "Efecto"
  },
  {
    question: "La nemotecnia 'BETA VAN A LA PARED' incluye:",
    options: ["Betalactámicos y Vancomicina", "Betalactámicos y Tetraciclinas", "Vancomicina y Macrólidos", "Aminoglucósidos"],
    correct: 0,
    topic: "Nemotecnias"
  },
  {
    question: "¿Qué antibiótico es de elección para profilaxis de meningitis por meningococo?",
    options: ["Rifampicina", "Penicilina", "Gentamicina", "Tetraciclina"],
    correct: 0,
    topic: "Uso Clínico"
  }
];
