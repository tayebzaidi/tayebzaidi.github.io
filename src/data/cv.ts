// src/data/cv.ts
// Single source of truth for /cv and the homepage.
// Edit this file; never edit the markup in cv.astro.

import type { Publication } from "../lib/cv";

export const profile = {
  name: "Tayeb Zaidi",
  tagline:
    "PhD student in biomedical engineering at Northwestern, working on MRI safety for patients with implanted devices.",
  location: "Evanston, Illinois",
  email: "tayebzaidi@gmail.com", // consider a forwarding alias — see note in handoff
  pdf: "/cv.pdf",
  links: [
    { label: "GitHub", url: "https://github.com/tayebzaidi" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=D81Y2ZoAAAAJ" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-9617-8505" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tayeb-zaidi-b66b21132/" },
  ],
};

export const summary = `PhD student in Biomedical Engineering at Northwestern University with a research focus on MRI safety for patients with implantable devices. My background spans physics, astronomy, and regulatory science at the FDA, and I bring a hands-on approach to research grounded in computational electromagnetics, prototyping, and experimental validation. Outside the lab, I enjoy teaching and mentoring, tinkering and building community at makerspaces, and running competitively.`;

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const education = [
  {
    institution: "Northwestern University",
    location: "Evanston, IL",
    credential: "PhD Student in the Department of Biomedical Engineering",
    start: "2022-09",
    end: "present",
    detail: "",
  },
  {
    institution: "Bryn Mawr College",
    location: "Bryn Mawr, PA",
    credential: "Post-baccalaureate Premedical Program",
    start: "2018-06",
    end: "2019-05",
    detail: "Organic Chemistry, Biochemistry, and Biology",
  },
  {
    institution: "Macalester College",
    location: "St. Paul, MN",
    credential: "B.A., Physics and Geography Double Major with Astronomy Emphasis",
    start: "2013-09",
    end: "2017-05",
    detail: "Graduated with Honors from Physics Department",
  },
];

// ---------------------------------------------------------------------------
// Experience
// Organisations group multiple roles so the FDA years read as one arc.
// ---------------------------------------------------------------------------

export const experience = [
  {
    org: "Northwestern University",
    location: "Evanston, IL",
    roles: [
      {
        title: "Graduate Research Assistant, Department of Biomedical Engineering",
        start: "2022-09",
        end: "present",
        bullets: [
          "Research in the laboratory of Dr. Laleh Golestanirad on MRI safety and compatibility of active implantable medical devices.",
          "Work includes computational electromagnetics modeling of RF-induced heating, design and prototyping of novel metamaterial-based leads, experimental validation of lead heating at 1.5 T and 3 T, and development of AI-driven MR thermometry methods for individualized risk prediction.",
        ],
      },
    ],
  },
  {
    org: "Tunnell Consulting",
    location: "Remote",
    roles: [
      {
        title: "MRI Safety Subject Matter Expert, US FDA/CDRH",
        start: "2022-06",
        end: "2026-02",
        bullets: [
          "Regulatory consultant for medical device submissions on MRI compatibility, reviewing 25+ device submissions per year.",
        ],
      },
    ],
  },
  {
    org: "FDA Division of Biomedical Physics",
    location: "Silver Spring, MD",
    roles: [
      {
        title: "Staff Fellow",
        start: "2020-03",
        end: "2022-05",
        bullets: [
          "Development of a 3D MRI scanning protocol for breast implant rupture screenings, as well as assisting on a project to evaluate neonatal acoustic safety during MRI scans.",
          "Regulatory consultant for medical device submissions on MRI compatibility, reviewing 25+ device submissions per year.",
        ],
      },
      {
        title: "ORISE Fellow",
        start: "2019-06",
        end: "2020-03",
        bullets: [
          "Development of an MRI 3D scanning protocol for breast implant rupture screenings, as well as assisting on a project to evaluate neonatal acoustic safety during MRI scans.",
        ],
      },
      {
        title: "ORISE Fellow",
        start: "2017-09",
        end: "2018-05",
        bullets: [
          "Continuation of neurostimulator research from time as guest researcher, as well as investigation of MRI heating effects on stents through electromagnetic simulations and physical testing.",
        ],
      },
      {
        title: "Guest Researcher",
        start: "2017-06",
        end: "2017-08",
        bullets: [
          "Testing neurostimulators under the effects of Electronic Article Surveillance (EAS) systems to understand their impact on device malfunctions.",
        ],
      },
    ],
  },
  {
    org: "Kitt Peak National Observatory",
    location: "Tucson, AZ",
    roles: [
      {
        title: "Astronomy Research Experience for Undergraduates (REU) student",
        start: "2015-06",
        end: "2015-08",
        bullets: [
          "Worked on the Python implementation of the ANTARES pipeline for analysis of upcoming LSST survey data.",
          "Developed a system for classification of supernovae based upon photometric light curves.",
        ],
      },
    ],
  },
  {
    org: "Macalester College",
    location: "St. Paul, MN",
    roles: [
      {
        title: "Public Observing",
        start: "2014-09",
        end: "2017-05",
        bullets: ["Worked as manager of the Macalester Observatory during Public Observing nights."],
      },
      {
        title: "Astronomy Research Assistant",
        start: "2014-09",
        end: "2015-05",
        bullets: [
          "Worked with VLA observations of UCHVCs to determine gas morphology.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Publications
// `authors` is a plain string; cv.astro bolds profile.name at render time.
// ---------------------------------------------------------------------------

export const publications = {
  refereed: [
    {
      authors:
        "Marturano F, Zaidi T, Tummala A, Pantazopoulos P, Aronson JP, Golestanirad L, Ay I, Bonmassar G",
      title:
        "Fabrication and biocompatibility testing of thin-film metamaterial neurostimulation leads for magnetic resonance imaging",
      venue: "IEEE Transactions on Biomedical Engineering (early access)",
      year: 2026,
      url: "https://doi.org/10.1109/TBME.2026.3723341",
    },
    {
      authors:
        "Zaidi T, Marturano F, Sanpitak P, Ullah S, Bhusal B, Tummala A, Bonmassar G, Golestanirad L",
      title:
        "A novel lead construct to reduce MRI-induced RF heating: construction, in vitro validation, and in vivo predictions",
      venue: "IEEE Transactions on Biomedical Engineering (early access)",
      year: 2026,
      url: "https://doi.org/10.1109/TBME.2026.3713812",
    },
    {
      authors: "Ardeshirpour Y, Cohen ED, Seidman SJ, Taddese B, Zaidi T, Bassen H",
      title:
        "Effect of direct voltage induction by low-frequency security systems on neurostimulator lead",
      venue: "Bioelectromagnetics, 45(2), 70–81",
      year: 2024,
      url: "https://doi.org/10.1002/bem.22485",
    },
    {
      authors: "Bassen H, Zaidi T",
      title:
        "Parameters affecting worst-case gradient-field heating of passive conductive implants",
      venue: "Journal of Magnetic Resonance Imaging, 56, 1197–1204",
      year: 2022,
      url: "https://doi.org/10.1002/jmri.28321",
    },
    {
      authors:
        "Fujimoto K, Zaidi TA, Lampman D, Guag JW, Etheridge S, Habara H, Rajan SS",
      title:
        "Comparison of SAR distribution of hip and knee implantable devices in 1.5 T conventional cylindrical-bore and 1.2 T open-bore vertical MRI systems",
      venue: "Magnetic Resonance in Medicine",
      year: 2021,
      url: "https://doi.org/10.1002/mrm.29007",
    },
    {
      authors:
        "Makarov S, Wartman W, Noetscher G, Fujimoto K, Zaidi T, Burnham E, Daneshzand M, Nummenmaa A",
      title:
        "Degree of improving TMS focality through a geometrically stable solution of an inverse TMS problem",
      venue: "NeuroImage, 241",
      year: 2021,
      url: "",
    },
    {
      authors: "Kurdila H, Zaidi T, Zhang T, Maruvada S, Rajan S",
      title: "Survey of acoustic output in neonatal brain protocols",
      venue: "Journal of Magnetic Resonance Imaging, 54(4), 1119–1125",
      year: 2021,
      url: "",
    },
    {
      authors: "Narayan G, Zaidi T, Soraisam MD, Wang Z, Lochner M, Matheson T, Zhu S",
      title:
        "Machine-learning-based brokers for real-time classification of the LSST alert stream",
      venue: "The Astrophysical Journal Supplement Series, 236(1), 9",
      year: 2018,
      url: "https://doi.org/10.3847/1538-4365/aab781",
    },
    {
      authors:
        "Adams EAK, Cannon JM, Rhode KL, Janesh WF, Janowiecki S, Leisman L, Zaidi T",
      title: "AGC 226067: A possible interacting low-mass system",
      venue: "Astronomy & Astrophysics, 580",
      year: 2015,
      url: "https://doi.org/10.1051/0004-6361/201526857",
    },
  ],

  // Empty sections are hidden on /cv; add entries here when you submit.
  underReview: [] as Publication[],

  proceedings: [
    {
      authors:
        "Zaidi T, Marturano F, Sanpitak P, Ullah S, Bhusal B, Bonmassar G, Golestanirad L",
      title:
        "Design and evaluation of resistively tapered cylindrical leads to mitigate MRI-induced RF heating: construction, in vitro validation, and in vivo predictions",
      venue: "Engineering in Medicine and Biology Conference (EMBC)",
      year: 2025,
      note: "Oral talk",
      url: "",
    },
    {
      authors:
        "Sanpitak P, Bhusal B, Pilitsis J, Seiberlich N, Jiang F, Zaidi T, Richardson J, Golestanirad L",
      title:
        "RF heating of vagus nerve stimulation devices in low-field (0.55 T) vs high-field (1.5 T) MRI",
      venue: "Engineering in Medicine and Biology Conference (EMBC)",
      year: 2025,
      note: "",
      url: "",
    },
    {
      authors: "Zaidi T, Marturano F, Bonmassar G, Golestanirad L",
      title:
        "A resistive tapered cylindrical conductor can substantially reduce RF heating of implanted leads during MRI: a simulation study of helical wire structures",
      venue: "Engineering in Medicine and Biology Conference (EMBC)",
      year: 2024,
      note: "",
      url: "",
    },
    {
      authors: "Zaidi T, Marturano F, Bonmassar G, Golestanirad L",
      title:
        "Reduction of medical device heating during MRI at 1.5 T and 3 T: design and experimental validation of a new lead construct",
      venue: "IEEE International Symposium on Biomedical Imaging (ISBI)",
      year: 2024,
      note: "Oral talk",
      url: "",
    },
    {
      authors: "Zaidi T, Golestanirad L, Bonmassar G",
      title:
        "Multi-segment leads to reduce RF heating in MRI: a computational evaluation at 1.5 T and 3 T",
      venue: "Engineering in Medicine and Biology Conference (EMBC)",
      year: 2023,
      note: "",
      url: "",
    },
    {
      authors: "Zaidi T, Makarov S, Fujimoto K",
      title:
        "Electric field comparison for TMS using different neuroimaging segmentation methods",
      venue: "Engineering in Medicine and Biology Conference (EMBC)",
      year: 2021,
      note: "Presented virtually",
      url: "",
    },
  ],

  bookChapters: [
    {
      authors: "Zaidi T, Fujimoto K",
      title:
        "Evaluation and comparison of simulated electric field differences using three image segmentation methods for TMS",
      venue:
        "Brain and Human Body Modelling 2021 (Makarov S, Noetscher G, Nummenmaa A, eds.), Springer, 75–87",
      year: 2023,
      url: "https://doi.org/10.1007/978-3-031-15451-5_5",
    },
    {
      authors:
        "Rajan S, Serano P, Guag J, Zaidi T, Fujimoto K, Iacono MI, Angelone LM",
      title:
        "RF-induced heating in bare and covered stainless steel rods: effect of length, covering, and diameter",
      venue: "eMagRes",
      year: 2019,
      url: "https://doi.org/10.1002/9780470034590.emrstm1630",
    },
  ],

  abstracts: [
    {
      authors:
        "Zaidi T, Bonmassar G, Marturano F, Sanpitak P, Bhusal B, Golestanirad L",
      title:
        "Design and construction of resistive tapered cylindrical leads to reduce RF-induced heating during MRI",
      venue: "33rd Annual Meeting of ISMRM",
      year: 2025,
      note: "Oral talk",
    },
    {
      authors:
        "Sanpitak P, Bhusal B, Pilitsis J, Seiberlich N, Jiang F, Zaidi T, Richardson J, Golestanirad L",
      title:
        "Keeping a low (temperature) profile: an analysis of in vivo RF heating of vagus nerve stimulation devices in low (0.55 T) vs. high-field (1.5 T) MRI",
      venue: "33rd Annual Meeting of ISMRM",
      year: 2025,
      note: "",
    },
    {
      authors: "Marturano F, Zaidi T, Tummala A, Golestanirad L, Bonmassar G",
      title:
        "MRI-conditional deep brain stimulation (DBS) implants: a new engineered design for enhanced safety",
      venue: "32nd Annual Meeting of ISMRM",
      year: 2024,
      note: "",
    },
    {
      authors:
        "Fujimoto K, Zaidi T, Lampman D, Guag JW, Etheridge S, Habara H, Rajan SS",
      title:
        "Radio-frequency induced heating of hip and knee implants in the cylindrical and planar systems",
      venue: "29th Annual Meeting of ISMRM",
      year: 2021,
      note: "",
    },
    {
      authors: "Fujimoto K, Zaidi T, Lampman D, Guag JW, Habara H, Rajan SS",
      title:
        "Specific absorption rate (SAR) comparison in the conventional and open MRI systems utilising an anatomical human computational model",
      venue: "29th Annual Meeting of ISMRM",
      year: 2021,
      note: "",
    },
    {
      authors: "Zaidi T, Mugler J, Hood M, Garra B, Kelly E, Do H, Kadbi M, Rajan S",
      title:
        "Initial results of a novel high resolution 3D-based FSE protocol for silicone breast implant screening",
      venue: "Annual Meeting of ISMRM, abstract 1450",
      year: 2021,
      note: "Virtual poster",
    },
    {
      authors: "Kurdila H, Zaidi T, Zhang T, Rajan S, Maruvada S",
      title: "Acoustic noise measurements during neonatal magnetic resonance scans",
      venue:
        "The Journal of the Acoustical Society of America, 148(4 Supplement), 2752",
      year: 2020,
      note: "",
    },
    {
      authors: "Zaidi T, Guag J, Angelone L, Rajan S",
      title:
        "On the effect of air bubbles in gel on RF-induced heating using the ASTM F2182 phantom",
      venue:
        "FDA Biomedical Engineering Society (BMES): Frontiers in Medical Devices, 63",
      year: 2019,
      note: "Poster",
    },
    {
      authors: "Narayan G, Zaidi T, Soraisam M, and the ANTARES Collaboration",
      title:
        "Machine learning-based transient brokers for real-time classification of the LSST alert stream",
      venue: "American Astronomical Society Meeting 231, id. 332.08",
      year: 2018,
      note: "Poster",
    },
    {
      authors: "Zaidi T, Narayan G",
      title: "Supernova photometric lightcurve classification",
      venue: "American Astronomical Society Meeting 227, id. 348.20",
      year: 2016,
      note: "Poster",
    },
    {
      authors: "Zaidi T, Miller BP, Gallo E, Alfvin E, Martinkus C, Molter E",
      title:
        "Star formation and nuclear activity in the blue early-type galaxy NGC 5373",
      venue: "American Astronomical Society Meeting 225, id. 249.02",
      year: 2015,
      note: "Poster",
    },
  ],
};

// ---------------------------------------------------------------------------
// Awards, service, skills, activities
// ---------------------------------------------------------------------------

export const awards = [
  {
    title: "ISMRM Magna Cum Laude Merit Award",
    body: "33rd Annual Meeting of the International Society for Magnetic Resonance in Medicine",
    year: 2025,
  },
  {
    title: "Toolbox Award",
    body: "For the Demonstration of Exceptional Teamwork and Collaboration in the Functioning of the Electromagnetic Compatibility and Magnetic Resonance Imaging (EMC-MRI) research programs (presented by Division of Biomedical Physics, FDA)",
    year: null,
  },
  {
    title:
      "Sherman W. Schultz Award for Academic Excellence and Outstanding Research in Astronomy",
    body: "Presented by Macalester Physics Department",
    year: null,
  },
];

export const service = [
  { role: "Reviewer", body: "Journal of Magnetic Resonance Imaging", period: "" },
  {
    role: "Science Olympiad coach",
    body: "Marie Murphy School for Crave the Wave",
    period: "2022–2023",
  },
];

export const skills = [
  {
    group: "Programming Languages (in order of fluency)",
    items: ["Python", "JavaScript", "MATLAB", "R", "C/C++", "HTML/CSS"],
  },
  {
    group: "Software Tools",
    items: ["ANSYS HFSS and Circuit Simulator", "National Instruments LabVIEW", "ArcGIS", "QGIS"],
  },
  {
    group: "Languages",
    items: ["English (native language)", "Spanish (proficient, DELE B2 certified)"],
  },
];

export const activities = [
  {
    title: "HacDC",
    body: "President (2021–2022) and Secretary (2020–2021) of HacDC, a non-profit makerspace in Washington DC.",
  },
  {
    title: "ECEDHA 2022",
    body: "Invited panelist at ECEDHA 2022 as a HacDC representative on the present and future of making and the maker movement.",
  },
  {
    title: "Track and field",
    body: "Macalester D3 Track and Field Athlete: 3rd in All-Time list for 4x400 meter, 9th for 800 meter",
  },
];

export const interests = [
  "Cryptography",
  "Software-defined radio",
  "Violin",
  "Accordion",
];
