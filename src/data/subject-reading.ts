export interface ReadingLink {
  title: string;
  source: string;
  format: 'Full ZIP Download' | 'Direct Collection' | 'Direct PDF / Block' | 'Direct Course' | 'Open Textbook' | 'School Archive';
  url: string;
  note?: string;
}

// Verified direct open-access study material links mapped across all 49 CUET PG paper codes.
// Prioritizes direct full-programme ZIPs, direct eGyanKosh/e-PG Pathshala collections, NPTEL/SWAYAM/MIT OCW courses, and OpenStax textbooks.
export const subjectReading: Record<string, ReadingLink[]> = {
  COQP03: [
    {
      title: 'IGNOU Bachelor of Education (B.Ed.) Study Material (English)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2318',
      note: 'Full 2-year B.Ed. programme community covering Year 1 and Year 2 blocks.'
    },
    {
      title: 'e-PG Pathshala — Education (Pedagogy, Psychology & Curriculum)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=zyPAGF9U30iLDU59H3prTg',
      note: 'Direct subject index covering educational philosophy, learning psychology, and inclusive education.'
    }
  ],
  COQP08: [
    {
      title: 'IGNOU Master of Commerce (M.Com.) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2772',
      note: 'All M.Com. core courses and unit PDFs.'
    }
  ],
  COQP10: [
    {
      title: 'IGNOU M.A. Economics (MEC) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/37995',
      note: 'Indian Economic Policy, Public Economics, and core PG units.'
    },
    {
      title: 'IGNOU Social Sciences PG Full ZIP Archive (MEC / MAEC)',
      source: 'eGyanKosh (IGNOU)',
      format: 'School Archive',
      url: 'https://egyankosh.ac.in/handle/123456789/1757',
      note: 'Includes MEC-English and MAEC full content ZIP bundles.'
    }
  ],
  COQP11: [
    {
      title: 'SATHEE CUET PG — Free Courses, Mocks & Daily Practice',
      source: 'IIT Kanpur (MoE)',
      format: 'Direct Course',
      url: 'https://sathee.iitk.ac.in/exams/cuet/pg',
      note: 'Free government portal with 28 CUET PG courses, 72 mock tests, and daily practice problems for General Paper prep.'
    },
    {
      title: 'SWAYAM — Quantitative Aptitude, English & Reasoning',
      source: 'SWAYAM (MoE)',
      format: 'Direct Course',
      url: 'https://swayam.gov.in/',
      note: 'Free courses covering English comprehension, logical reasoning, basic maths, and general awareness.'
    }
  ],
  COQP12: [
    {
      title: 'IGNOU Master of Business Administration (MBA-New) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/78830',
      note: 'Full 4-semester MBA programme textbooks and unit PDFs.'
    }
  ],
  COQP13: [
    {
      title: 'IGNOU MLIS Complete Programme ZIP Download',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40556',
      note: 'Single-download bundle covering full MLIS study material.'
    },
    {
      title: 'IGNOU Master of Library & Information Science (MLIS) Courses',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4771',
      note: 'Browse individual MLI-101 to MLII-104 and elective PDFs.'
    }
  ],
  COQP14: [
    {
      title: 'e-PG Pathshala — Law (Jurisprudence & Core LL.M. Papers)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=ZzUApmBk4i7kYctp-aiP1w',
      note: 'Direct PG Law subject index starting with Advanced Jurisprudence.'
    },
    {
      title: 'Constitution Law and Public Administration in India (NLSIU)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://onlinecourses.nptel.ac.in/e-learning/preview/noc27_lw03',
      note: 'Taught by NLSIU faculty covering Constitutional and Administrative Law.'
    }
  ],
  COQP15: [
    {
      title: 'IGNOU Master of Arts (Education) — MA (Edu) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2853',
      note: 'Full PG Education community covering research, leadership, and curriculum.'
    },
    {
      title: 'e-PG Pathshala — Education (Teacher Education & Research)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=zyPAGF9U30iLDU59H3prTg',
      note: 'Direct PG Education modules including P-10, P-13, and P-15.'
    }
  ],
  COQP16: [
    {
      title: 'IGNOU M.A. Education — MES-011 Understanding Education',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2858',
      note: 'Foundational PG Education blocks and unit PDFs.'
    },
    {
      title: 'IGNOU Master of Arts (Education) — Full Programme Collection',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2853'
    }
  ],
  COQP17: [
    {
      title: 'IGNOU M.A. Journalism & Mass Communication (MAJMC) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/59381',
      note: 'Full English MAJMC community (MJM-020 to MJM-130, manuals & research guides).'
    },
    {
      title: 'e-PG Pathshala — Media and Communication Studies',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=HdTs6JFsJhGEa548CrjfKQ',
      note: '10 full PG papers covering media history, research, culture, and digital media.'
    }
  ],
  COQP18: [
    {
      title: 'e-PG Pathshala — Physical Education, Sports and Health Education',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=LeVitGelkK7Y4zYeOH1HWQ',
      note: 'Direct PG modules covering Exercise Physiology, Athletic Care, and Coaching.'
    }
  ],
  COQP19: [
    {
      title: 'e-PG Pathshala — Social Medicine and Community Health',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=KxU7J9PwP2w4kchRJ/KZHg==',
      note: 'Covers General Epidemiology, Human Nutrition, and National Health Programmes.'
    },
    {
      title: 'MIT OCW HST.S14 — Health Information Systems & Public Health',
      source: 'MIT OCW',
      format: 'Direct Course',
      url: 'https://ocw.mit.edu/courses/hst-s14-health-information-systems-to-improve-quality-of-care-in-resource-poor-settings-spring-2012/',
      note: 'Public health and care-delivery lecture videos, slides, and case studies.'
    }
  ],
  COQP21: [
    {
      title: 'IGNOU Certificate Programme in Yoga (CPY) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/59605',
      note: 'Includes BYG-001 Yogic Texts, BYG-002 Yoga & Health, and Practical Manual.'
    },
    {
      title: 'Yoga for Physical Stamina (S-VYASA)',
      source: 'SWAYAM',
      format: 'Direct Course',
      url: 'https://onlinecourses.swayam2.ac.in/aic23_ge07/preview',
      note: 'Theory and practice covering asanas, pranayama, and meditation.'
    }
  ],
  COQP22: [
    {
      title: 'IGNOU PG Diploma in Hospital and Health Management (PGDHHM)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/30825',
      note: '6-course PG collection covering hospital organisation, clinical/diagnostic services, and risk management.'
    },
    {
      title: 'Healthcare Administration & Management (AFMC Pune)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/127106007',
      note: '8-week course on hospital planning, HR/legal, finance, inventory, and quality.'
    }
  ],
  COQP23: [
    {
      title: 'Constitutional Law (CEC / University of Kashmir)',
      source: 'SWAYAM (CEC)',
      format: 'Direct Course',
      url: 'https://onlinecourses.swayam2.ac.in/cec24_lw17/preview',
      note: 'Core 3-year LL.B. course on Indian Constitutional Law.'
    },
    {
      title: 'Law of Torts (CEC / University of Kashmir)',
      source: 'SWAYAM (CEC)',
      format: 'Direct Course',
      url: 'https://onlinecourses.swayam2.ac.in/cec22_lw08/preview',
      note: '6-week foundational legal studies course for LL.B. aspirants.'
    }
  ],
  HUQP01: [
    {
      title: 'IGNOU M.A. History (MAHI) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/98736',
      note: 'Full 4-semester MA History community with updated 2023–2025 blocks.'
    },
    {
      title: 'e-PG Pathshala — Indian Culture (Ancient History & Archaeology)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=7TaLuFYWesLa5bbdLbUHdg',
      note: 'Direct subject index covering Outlines of Indian History and Pre/Protohistoric Cultures.'
    }
  ],
  HUQP02: [
    {
      title: 'IGNOU M.A. Anthropology (MAANY) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/121993'
    },
    {
      title: 'IGNOU Social Sciences PG Archive (MAAN ZIP)',
      source: 'eGyanKosh (IGNOU)',
      format: 'School Archive',
      url: 'https://egyankosh.ac.in/handle/123456789/1757'
    }
  ],
  HUQP06: [
    {
      title: 'IGNOU M.A. Development Studies (MADVS) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/48750',
      note: 'Full MA Development Studies programme community.'
    },
    {
      title: 'IGNOU MS-28 Labour Laws (5-Block Collection)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4177',
      note: 'Covers labour legislation, industrial relations, wages, and social security.'
    }
  ],
  HUQP08: [
    {
      title: 'IGNOU M.Sc. Geography (MSCGG) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/98159',
      note: 'Direct 4-semester PG Geography collection and unit PDFs.'
    }
  ],
  HUQP09: [
    {
      title: 'IGNOU M.A. History (MAH) Complete Programme ZIP Download (81 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40520',
      note: 'Complete English-medium M.A. History study material.'
    },
    {
      title: 'IGNOU M.A. History (MAHI) Updated Semester Collection',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/98736'
    }
  ],
  HUQP16: [
    {
      title: 'IGNOU M.A. Philosophy (MAPY) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4707',
      note: 'Complete Indian, Western, and Applied Philosophy courses.'
    },
    {
      title: 'IGNOU MAPY Second Year Complete ZIP Download (31 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40574',
      note: 'Single archive of MAPY Second Year study blocks.'
    }
  ],
  HUQP18: [
    {
      title: 'IGNOU M.A. Political Science (MPS) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/43916'
    },
    {
      title: 'MPS-102 Indian Political System: Constitutional Framework & Institutions',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/126839',
      note: 'Direct blocks covering Indian Constitution, Federalism, and Governance.'
    }
  ],
  HUQP20: [
    {
      title: 'IGNOU M.A. Psychology (MAPC) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4448'
    },
    {
      title: 'MAPC First Year Complete ZIP Download (6.8 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40523'
    },
    {
      title: 'MAPC Second Year Complete ZIP Download (13.7 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40524'
    }
  ],
  HUQP21: [
    {
      title: 'IGNOU Master of Social Work (MSW) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/2369'
    },
    {
      title: 'MSW-013 Block-1 General Psychology PDF',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct PDF / Block',
      url: 'https://egyankosh.ac.in/handle/123456789/49473'
    }
  ],
  HUQP22: [
    {
      title: 'IGNOU M.A. Sociology (MSO) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4320'
    },
    {
      title: 'MSO 1st Year Core Papers (Theories, Research Methods, Development, India)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/4322'
    }
  ],
  LAQP01: [
    {
      title: 'IGNOU M.A. English (MEG) Complete Programme ZIP Download (342 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40509'
    },
    {
      title: 'IGNOU M.A. English (MAEG) Course Collection',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/126384'
    }
  ],
  LAQP02: [
    {
      title: 'IGNOU M.A. Hindi (MHD) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/21557'
    }
  ],
  LAQP04: [
    {
      title: 'e-PG Pathshala — Linguistics (Phonetics, Syntax & Semantics)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=0d/1X9CWmyPf9Hgtlh1uyw==',
      note: 'Direct PG Linguistics subject index covering core papers.'
    },
    {
      title: 'MIT OCW 24.900 — Introduction to Linguistics',
      source: 'MIT OCW',
      format: 'Direct Course',
      url: 'https://ocw.mit.edu/courses/24-900-introduction-to-linguistics-spring-2022/',
      note: 'Lecture notes, readings, written assignments, and problem sets.'
    }
  ],
  LAQP05: [
    {
      title: 'IGNOU Certificate in Arabic Language (CAL — BAL-001 & BAL-002)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/48101',
      note: 'Open-access IGNOU Arabic language blocks and communication skills units.'
    },
    {
      title: 'BAL-001: Basics of Arabic (IGNOU)',
      source: 'SWAYAM',
      format: 'Direct Course',
      url: 'https://onlinecourses.swayam2.ac.in/nou19_hs08/preview',
      note: 'Free MOOC covering reading, writing, and core Arabic foundations.'
    }
  ],
  LAQP23: [
    {
      title: 'IGNOU FML-01 Foundation Course in Malayalam (4 Blocks)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/15582',
      note: '4-block open-access Malayalam collection.'
    },
    {
      title: 'IGNOU PGCMHT — Malayalam–Hindi Translation PG Certificate',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/41109',
      note: 'Supplementary PG-level Malayalam translation blocks (MTT-001, MTT-004, MTT-005).'
    }
  ],
  LAQP35: [
    {
      title: 'IGNOU Tamil Subject Community',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/82300'
    },
    {
      title: 'Tamil Virtual Academy Digital Library (Literature & Grammar)',
      source: 'Tamil Virtual Academy',
      format: 'Direct Collection',
      url: 'https://www.tamilvu.org/slet/l0J00/l0J00lft.jsp',
      note: 'Official Govt. of Tamil Nadu digital Tamil grammar & literature repository.'
    }
  ],
  LAQP37: [
    {
      title: 'IGNOU M.A. Urdu (MAUD) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/78837',
      note: 'Full MA Urdu programme community with 2021–2026 uploads.'
    },
    {
      title: 'e-PG Pathshala — Urdu (Tanqeed, Ghalib, Linguistics & Adab)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=ISNvs-C393HmhpVsLbZgOw'
    }
  ],
  SCQP03: [
    {
      title: 'OpenStax Microbiology (Full Free Textbook & PDF)',
      source: 'OpenStax',
      format: 'Open Textbook',
      url: 'https://openstax.org/details/books/microbiology',
      note: 'Complete peer-reviewed college Microbiology textbook (online + PDF download).'
    },
    {
      title: 'Microbial Biotechnology (IIT Guwahati)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/102103555',
      note: '12-week course with 39 lectures, PDF transcripts/slides, and assignments.'
    }
  ],
  SCQP05: [
    {
      title: 'IGNOU M.Sc. Biochemistry (MSCBCH) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/102794',
      note: 'Direct 4-semester M.Sc. Biochemistry collection and unit PDFs.'
    }
  ],
  SCQP06: [
    {
      title: 'BioInformatics: Algorithms and Applications (IIT Madras)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/102106065',
      note: '12-week course covering sequence alignment, phylogeny, protein structure, and CADD/QSAR.'
    },
    {
      title: 'Introduction to Bioinformatics (Genomics & Proteomics)',
      source: 'Biology LibreTexts',
      format: 'Open Textbook',
      url: 'https://bio.libretexts.org/Courses/West_Los_Angeles_College/Biotechnology/05%3A_Bioinformatics-_Genomics_and_Proteomics/5.01%3A_Introduction_to_Bioinformatics'
    }
  ],
  SCQP07: [
    {
      title: 'e-PG Pathshala — Botany (Plant Physiology, Cell Bio & Ecology)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=1p0OY7YTBClr5D2KEqnvVg',
      note: 'Direct PG Botany subject index with complete e-text modules.'
    },
    {
      title: 'Basics of Crop Breeding and Plant Biotechnology (IIT Kharagpur)',
      source: 'NPTEL / SWAYAM',
      format: 'Direct Course',
      url: 'https://onlinecourses.nptel.ac.in/noc26_ag07/preview'
    }
  ],
  SCQP08: [
    {
      title: 'IGNOU M.Sc. Chemistry (MSCCHEM) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/100840'
    }
  ],
  SCQP09: [
    {
      title: 'IGNOU Master of Computer Applications (MCA) Complete ZIP Download (192 MB)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/41022'
    }
  ],
  SCQP10: [
    {
      title: 'e-PG Pathshala — Criminology (Penology & Victimology)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=MVs9IY38j6bxSw+ryrjUow=='
    },
    {
      title: 'IGNOU PG Diploma in Criminal Justice (PGDCJ)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/38684',
      note: '7-course PG collection covering Criminal Justice System, IPC, and Research.'
    }
  ],
  SCQP11: [
    {
      title: 'IGNOU M.Sc. Environmental Science (MSCENV) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/79905',
      note: 'Full 4-semester M.Sc. Environmental Science collection and electives.'
    },
    {
      title: 'e-PG Pathshala — Environmental Sciences (16 Papers)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=0Xvq9yUM2ILDrJ07FvlArQ'
    }
  ],
  SCQP12: [
    {
      title: 'IGNOU M.Sc. Dietetics & Food Service Management (MSCDFSM) Full ZIP',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40573',
      note: 'Direct full-programme study material download.'
    },
    {
      title: 'IGNOU MSCDFSM Individual Courses (MFN-001 to MFN-010)',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/30837',
      note: 'Covers Nutrition, Food Microbiology, Food Science, and Practicals.'
    }
  ],
  SCQP13: [
    {
      title: 'Basics of Forensic Science & Criminalistics (CEC)',
      source: 'SWAYAM (CEC)',
      format: 'Direct Course',
      url: 'https://onlinecourses.swayam2.ac.in/cec25_ge11/preview',
      note: 'Core MOOC covering physical evidence classification and crime scene fundamentals.'
    },
    {
      title: 'Forensic Biology and Serology — Paper 12 Module 2 e-Text PDF',
      source: 'e-PG Pathshala',
      format: 'Direct PDF / Block',
      url: 'https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000016FS/P000699/M011528/ET/1516257136FSC_P12_M2_e-text.pdf'
    }
  ],
  SCQP14: [
    {
      title: 'e-PG Pathshala — Geology (Petrology & Sedimentology)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=8zYwEsyFCoiPyJlPmzHDxg=='
    },
    {
      title: 'Structural Geology (48 Lectures & Syllabus PDF)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/105104191',
      note: '12-week UG/PG course covering stress/strain, folds, faults, and stereographic projection.'
    }
  ],
  SCQP17: [
    {
      title: 'e-PG Pathshala — Biotechnology (7 Core Papers)',
      source: 'e-PG Pathshala',
      format: 'Direct Collection',
      url: 'https://epgp.inflibnet.ac.in/Home/ViewSubject?catid=t5vt4STquHRj94mcOBMr5g',
      note: 'Covers Genetic Engineering, Animal/Plant/Environmental Biotech, and Computational Biology.'
    },
    {
      title: 'OpenStax Biology 2e (Full Free Textbook & PDF)',
      source: 'OpenStax',
      format: 'Open Textbook',
      url: 'https://openstax.org/details/books/biology-2e'
    }
  ],
  SCQP19: [
    {
      title: 'IGNOU M.Sc. Mathematics (MACS) Complete Content Download',
      source: 'eGyanKosh (IGNOU)',
      format: 'Full ZIP Download',
      url: 'https://egyankosh.ac.in/handle/123456789/40613'
    }
  ],
  SCQP21: [
    {
      title: 'Mechanics of Human Movement (Physiotherapy & Biomechanics)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/112106248',
      note: '12-week course on musculoskeletal anatomy, biomechanics, and gait analysis.'
    },
    {
      title: 'Clinical Application of Therapeutic Modalities (Open Lab Manual)',
      source: 'Open Textbook Library',
      format: 'Open Textbook',
      url: 'https://open.umn.edu/opentextbooks/textbooks/clinical-application-of-therapeutic-modalities'
    }
  ],
  SCQP23: [
    {
      title: 'General Pharmacology (IIT BHU — 60 Lectures)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/103106838',
      note: 'Covers pharmacokinetics, receptors, drug interactions, ADRs, and clinical trials.'
    },
    {
      title: 'Medicinal Chemistry (IISER Pune)',
      source: 'NPTEL',
      format: 'Direct Course',
      url: 'https://nptel.ac.in/courses/104106106',
      note: 'Covers drug targets, ADME, metabolism, enzyme kinetics, and lead optimization.'
    }
  ],
  SCQP24: [
    {
      title: 'IGNOU M.Sc. Physics (MSCPH) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/97942',
      note: 'Direct 4-semester M.Sc. Physics collection and unit PDFs.'
    }
  ],
  SCQP27: [
    {
      title: 'IGNOU M.Sc. Applied Statistics (MSCAST) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/97887',
      note: 'Direct 4-semester M.Sc. Applied Statistics collection and unit PDFs.'
    }
  ],
  SCQP28: [
    {
      title: 'IGNOU M.Sc. Zoology (MSCZOO) Study Material',
      source: 'eGyanKosh (IGNOU)',
      format: 'Direct Collection',
      url: 'https://egyankosh.ac.in/handle/123456789/101805',
      note: 'Direct 4-semester M.Sc. Zoology collection and unit PDFs.'
    }
  ]
};
