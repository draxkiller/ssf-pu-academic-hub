const universities = [
  {
    name: 'University of Delhi', short: 'DU', city: 'Delhi',
    courses: [
      'B.Ed. Special Education (Intellectual Disability)', 'B.Ed. Special Education (Visual Impairment)',
      'Bachelor of Education (B.Ed.)', 'Bachelor of Library & Information Science (B.Li.Sc.)',
      'Bachelor of Physical Education (B.P.Ed.)', 'LL.B.', 'LL.M. (2 Years and 3 Years)',
      'M.A. (Hindi) Journalism', 'M.A. (Hindustani Music) Vocal/Instrumental',
      'M.A. (Karnataka Music) Vocal/Instrumental', 'M.A. African Studies', 'M.A. Applied Psychology',
      'M.A. Arabic', 'M.A. Bengali', 'M.A. Buddhist Studies', 'M.A. Chinese',
      'M.A. Comparative Indian Literature', 'M.A. East Asian Studies', 'M.A. Economics',
      'M.A. English', 'M.A. Environmental Studies', 'M.A. French', 'M.A. Geography', 'M.A. German',
      'M.A. Hindi', 'M.A. Hindu Studies', 'M.A. Hispanic', 'M.A. History', 'M.A. Italian Studies',
      'M.A. Japanese', 'M.A. Journalism', 'M.A. Lifelong Learning and Extension', 'M.A. Linguistics',
      'M.A. Percussion (Tabla/Pakhawaj)', 'M.A. Persian', 'M.A. Philosophy', 'M.A. Political Science',
      'M.A. Psychology', 'M.A. Punjabi', 'M.A. Russian Studies', 'M.A. Sanskrit', 'M.A. Social Work',
      'M.A. Sociology', 'M.A. Tamil', 'M.A. Tourism Management', 'M.A. Urdu', 'M.Com.',
      'M.Sc. Anthropology', 'M.Sc. Biochemistry', 'M.Sc. Biophysics and Bioinformatics',
      'M.Sc. Botany', 'M.Sc. Chemistry', 'M.Sc. Computer Science',
      'M.Sc. Development Communication and Extension', 'M.Sc. Electronics',
      'M.Sc. Environmental Sciences', 'M.Sc. Fabric and Apparel Science', 'M.Sc. Food and Nutrition',
      'M.Sc. Forensic Science', 'M.Sc. Genetics', 'M.Sc. Geology',
      'M.Sc. Human Development & Childhood Studies', 'M.Sc. Informatics', 'M.Sc. Mathematics',
      'M.Sc. Mathematics Education (CIC)', 'M.Sc. Microbiology', 'M.Sc. Physics',
      'M.Sc. Plant Molecular Biology & Biotechnology',
      'M.Sc. Resource Management and Design Application', 'M.Sc. Respiratory Therapy',
      'M.Sc. Statistics', 'M.Sc. Zoology', 'M.Sc./M.Sc.-Ph.D. Biomedical Sciences',
      'M.Tech. Microwaves and Communication', 'Master in Public Health (NIHFW)',
      'Master of Computer Applications (MCA)', 'Master of Education (M.Ed.)',
      'Master of Fine Art (MFA)', 'Master of Library and Information Science',
      'Master of Operational Research', 'Master of Physical Education (M.P.Ed.)',
      'Master of Physiotherapy (MPT)'
    ],
    source: 'https://admission.uod.ac.in/2025/userfiles/downloads/2025/23122025_Bulletin-of-Information-Two-Year_PG_compressed.pdf'
  },
  {
    name: 'Jawaharlal Nehru University', short: 'JNU', city: 'New Delhi',
    courses: [
      'ADOP in Mass Media in Urdu', 'M.A. Arabic', 'M.A. Arts & Aesthetics', 'M.A. Chinese',
      'M.A. Development and Labour Studies', 'M.A. Disaster Studies', 'M.A. Economics',
      'M.A. Economics (World Economy)', 'M.A. Education', 'M.A. English',
      'M.A. French and Francophone Studies', 'M.A. Geography', 'M.A. German Studies', 'M.A. Hindi',
      'M.A. Hindi Translation', 'M.A. History (Ancient / Medieval / Modern)',
      'M.A. International Relations - West Asian Studies',
      'M.A. International Relations and Area Studies', 'M.A. Japanese Studies', 'M.A. Korean',
      'M.A. Linguistics', 'M.A. Media Studies', 'M.A. Pashto', 'M.A. Persian', 'M.A. Philosophy',
      'M.A. Political Science', 'M.A. Politics (International Relations)', 'M.A. Russian',
      'M.A. Sanskrit', 'M.A. Sociology', 'M.A. Spanish', 'M.A. Tamil', 'M.A. Urdu',
      'M.A. Women\'s Studies', 'M.C.A.', 'M.Sc. (Research) in Biotechnology',
      'M.Sc. Chemistry', 'M.Sc. Computational and Integrative Sciences',
      'M.Sc. Environmental Sciences', 'M.Sc. Life Sciences', 'M.Sc. Mathematics',
      'M.Sc. Molecular Medicine', 'M.Sc. Physics', 'M.Tech. Computer Science & Technology',
      'M.Tech. Data Science', 'M.Tech. Material Science and Technology', 'M.Tech. Nanoelectronics',
      'M.Tech. Nanoscience', 'Master of Public Health (MPH)', 'PG Diploma in Big Data Analytics'
    ],
    source: 'https://www.jnu.ac.in/sites/default/files/admission/e-Prospectus-PG-ADOP-2026-27.pdf'
  },
  {
    name: 'Banaras Hindu University', short: 'BHU', city: 'Varanasi',
    courses: [
      'Acharya (Bauddha / Jain / Nyaya / Vedanta / Sahitya / Vyakarna / Jyotish / Vedas / Yoga)',
      'B.Ed. (Language / Science / Mathematics / Social Science & Humanities)', 'B.P.Ed.',
      'LL.B. (Hons.)', 'LL.M. (1-Yr & 2-Yr / HRDE)', 'M.A. A.I.H.C. & Archaeology',
      'M.A. Anthropology', 'M.A. Arabic', 'M.A. Archival Studies & Management', 'M.A. Bengali',
      'M.A. Clinical Psychology', 'M.A. Conflict Management & Development', 'M.A. Economics',
      'M.A. Economics (Energy Economics)', 'M.A. Education', 'M.A. English', 'M.A. French Studies',
      'M.A. Gender Studies', 'M.A. German Studies', 'M.A. Heritage Management', 'M.A. Hindi',
      'M.A. Hindu Studies', 'M.A. History', 'M.A. History of Art',
      'M.A. Indian Philosophy & Religion', 'M.A. Integrated Rural Development & Management',
      'M.A. Linguistics', 'M.A. Manuscriptology & Paleography', 'M.A. Marathi',
      'M.A. Mass Communication', 'M.A. Museology', 'M.A. Nepali', 'M.A. Pali', 'M.A. Persian',
      'M.A. Philosophy', 'M.A. Political Science', 'M.A. Prayojanmoolak Hindi (Patrakarita)',
      'M.A. Psychiatric Social Work (Mental Health)', 'M.A. Public Administration', 'M.A. Sanskrit',
      'M.A. Social Exclusion & Inclusive Policy', 'M.A. Social Work', 'M.A. Sociology',
      'M.A. Telugu', 'M.A. Urdu', 'M.A./M.Sc. Geography', 'M.A./M.Sc. Home Science',
      'M.A./M.Sc. Mathematics', 'M.A./M.Sc. Psychology', 'M.A./M.Sc. Statistics',
      'M.B.A. (Agribusiness)', 'M.B.A. (Financial Management / Foreign Trade / Risk & Insurance)',
      'M.B.A. (Food and Agribusiness)', 'M.Com.', 'M.Ed.', 'M.Ed. (Special Education - V.I.)',
      'M.F.A. (Applied Arts / Painting / Plastic Arts / Pottery / Textile Design)',
      'M.P.A. (Vocal / Sitar / Flute / Tabla / Kathak / Bharatnatyam / Musicology)',
      'M.Sc. (Ag.) (Agronomy / Economics / Entomology / Extension / Genetics / Pathology / Physiology / Soil Science)',
      'M.Sc. (Ag.) Molecular Biology & Biotechnology',
      'M.Sc. (Ag.) Soil Science - Soil & Water Conservation', 'M.Sc. (Horticulture)',
      'M.Sc. Applied Microbiology', 'M.Sc. Bio-Informatics (Female)', 'M.Sc. Bio-Statistics',
      'M.Sc. Biochemistry', 'M.Sc. Botany', 'M.Sc. Chemistry',
      'M.Sc. Computational Science & Applications', 'M.Sc. Computer Science',
      'M.Sc. Environmental Sciences', 'M.Sc. Forensic Science', 'M.Sc. Forestry', 'M.Sc. Geology',
      'M.Sc. Mathematics & Computing', 'M.Sc. Physics', 'M.Sc. Statistics & Computing',
      'M.Sc. Tech. Geophysics', 'M.Sc. Zoology', 'M.Tech. Agricultural Engineering',
      'M.Tech. Dairy Technology', 'M.Tech. Food Processing Technology',
      'M.Voc. (Fashion Tech / Food Processing / Hospitality / MLT / Retail & Logistics)',
      'Master of Computer Application', 'Master of Library and Information Science',
      'Master of Personnel Management & Industrial Relations', 'Master of Physical Education',
      'Master of Tourism & Travel Management', 'Masters in Corporate Communication Management'
    ],
    source: 'https://storage.bhu.ac.in/strapi-media/uploads/PG_Bulletin_2026_Final_compressed_51f86ccb53.pdf'
  },
  {
    name: 'University of Hyderabad', short: 'UoH', city: 'Hyderabad',
    courses: [
      'M.A. Anthropology', 'M.A. Applied Linguistics', 'M.A. Communication (Media Practice)',
      'M.A. Communication (Media Studies)', 'M.A. Comparative Literature', 'M.A. Economics',
      'M.A. English', 'M.A. English Language Studies', 'M.A. Financial Economics', 'M.A. Hindi',
      'M.A. History', 'M.A. Philosophy', 'M.A. Political Science', 'M.A. Sanskrit Studies',
      'M.A. Sociology', 'M.A. Telugu', 'M.A. Urdu', 'M.B.A. Business Analytics',
      'M.B.A. Health Care & Hospital Management', 'M.Ed. Education', 'M.P.A. Dance (Bharatanatyam)',
      'M.P.A. Dance (Kuchipudi)', 'M.P.A. Music (Hindustani Vocal)', 'M.P.A. Music (Karnataka Vocal)',
      'M.P.A. Theatre Arts', 'M.P.H. Public Health', 'M.Sc. Animal Biology & Biotechnology',
      'M.Sc. Biochemistry', 'M.Sc. Chemistry', 'M.Sc. Mathematics/Applied Mathematics',
      'M.Sc. Molecular Microbiology', 'M.Sc. Neural & Cognitive Sciences',
      'M.Sc. Ocean and Atmospheric Sciences', 'M.Sc. Physics',
      'M.Sc. Plant Biology & Biotechnology', 'M.Sc. Psychology', 'M.Sc. Statistics',
      'M.Sc. Systems and Computational Biology', 'M.V.A. Art History & Visual Studies',
      'M.V.A. Painting and Expanded Media', 'M.V.A. Printmaking and Expanded Media',
      'M.V.A. Sculpture and Expanded Media'
    ],
    source: 'https://acad.uohyd.ac.in/downloads/CUET_PG_26.PDF'
  },
  {
    name: 'Pondicherry University', short: 'PU', city: 'Puducherry · Karaikal · Port Blair',
    courses: [
      'LL.M. (2 Year Programme)', 'M.A. Anthropology', 'M.A. Economics',
      'M.A. English & Comparative Literature', 'M.A. French (Translation & Interpretation)',
      'M.A. Hindi', 'M.A. History', 'M.A. Human Rights and Inclusive Policy',
      'M.A. Mass Communication', 'M.A. Philosophy', 'M.A. Political Science',
      'M.A. Politics and International Relations', 'M.A. Sanskrit', 'M.A. Sociology',
      'M.A. South Asian Studies', 'M.A. Tamil', 'M.A. Women\'s Studies',
      'M.B.A. Banking Technology', 'M.B.A. Business Administration',
      'M.B.A. Business Administration (Part-Time)', 'M.B.A. Data Analytics',
      'M.B.A. Financial Technology', 'M.B.A. Insurance Management',
      'M.B.A. International Business', 'M.B.A. Logistics & Supply Chain Management',
      'M.B.A. Tourism and Travel Management', 'M.C.A.', 'M.Com. Accounting and Taxation',
      'M.Com. Business Finance', 'M.Ed.', 'M.Lib.I.Sc.', 'M.P.A. Drama and Theatre Arts',
      'M.P.Ed. Physical Education', 'M.S.W. Social Work', 'M.Sc. Applied Geology',
      'M.Sc. Applied Psychology', 'M.Sc. Biochemistry & Molecular Biology', 'M.Sc. Bioinformatics',
      'M.Sc. Chemistry', 'M.Sc. Computer Science (Data Analytics)', 'M.Sc. Disaster Management',
      'M.Sc. Ecology & Environmental Sciences', 'M.Sc. Electronic Media',
      'M.Sc. Food Technology and Nutritional Science', 'M.Sc. Geophysics', 'M.Sc. Marine Biology',
      'M.Sc. Mathematics', 'M.Sc. Microbiology', 'M.Sc. Physics', 'M.Sc. Quantitative Finance',
      'M.Sc. Statistics', 'M.Tech. Artificial Intelligence & Data Science',
      'M.Tech. Computer Science and Engineering',
      'M.Tech. ECE (Intelligent Communication Systems)',
      'M.Tech. Environmental Engineering and Management', 'M.Tech. Green Energy Technology',
      'M.Tech. Nanoscience and Technology', 'M.V.A. Painting',
      'P.G.D. Agamic Studies & Indian Knowledge', 'P.G.D. Rock Art & Cognitive Studies'
    ],
    source: 'https://pondiunicuet.samarth.edu.in/pg/'
  },
  {
    name: 'Tezpur University', short: 'TU', city: 'Tezpur',
    courses: [
      'B.Ed.', 'LL.M.', 'M.A. Assamese', 'M.A. Cultural Studies', 'M.A. Education', 'M.A. English',
      'M.A. Hindi', 'M.A. Linguistics and Language Technology',
      'M.A. Mass Communication and Journalism', 'M.A. Social Work', 'M.A. Sociology',
      'M.A. Women Studies', 'M.C.A.', 'M.Des. (Master of Design)', 'M.Ed.', 'M.Sc. Chemistry',
      'M.Sc. Environmental Science', 'M.Sc. Mathematics', 'M.Sc. Physics',
      'M.Tech. Bioelectronics', 'M.Tech. Civil Engineering',
      'M.Tech. Computer Science & Engineering', 'M.Tech. Data Science',
      'M.Tech. Electrical Engineering', 'M.Tech. Electronics Design and Technology',
      'M.Tech. Energy Technology', 'M.Tech. Food Engineering and Technology',
      'M.Tech. Manufacturing Technology and Automation', 'M.Tech. Mechanical Engineering',
      'M.Tech. Semiconductor Technology', 'M.Tech. Solar Energy Engineering',
      'Master of Tourism and Travel Management (MTTM)'
    ],
    source: 'https://www.tezu.ernet.in/adm26/notice/458.pdf'
  },
  {
    name: 'Tata Institute of Social Sciences', short: 'TISS', city: 'Mumbai · Tuljapur · Hyderabad · Guwahati',
    courses: [
      'B.Ed.-M.Ed. (Mumbai)', 'Integrated M.A. Public Policy & Governance + LL.M. (Hyderabad-Mumbai)',
      'LL.M. Access to Justice (Mumbai)', 'M.A. Applied Psychology (Clinical & Counseling)',
      'M.A. Cities and Governance (Hyderabad)', 'M.A. Development Studies (Mumbai)',
      'M.A. Ecology, Environment and Sustainable Development (Guwahati)',
      'M.A. Education (Mumbai / Hyderabad)', 'M.A. Labour Studies and Practice (Mumbai)',
      'M.A. Livelihoods (Gender and Development) (Hyderabad)',
      'M.A. Livelihoods (Rural Development) (Hyderabad)',
      'M.A. Media and Cultural Studies (Mumbai)',
      'M.A. Natural Resources and Governance (Hyderabad)',
      'M.A. Peace and Conflict Studies (Guwahati)',
      'M.A. Public Policy and Governance (Hyderabad)',
      'M.A. Social Entrepreneurship (Mumbai)',
      'M.A. Social Work (Children and Families)',
      'M.A. Social Work (Community Organisation and Development Practice)',
      'M.A. Social Work (Counselling) (Guwahati)',
      'M.A. Social Work (Criminology and Justice)',
      'M.A. Social Work (Dalit and Tribal Studies and Action)',
      'M.A. Social Work (Disability Studies and Action)',
      'M.A. Social Work (Livelihoods and Social Entrepreneurship)',
      'M.A. Social Work (Mental Health)', 'M.A. Social Work (Public Health)',
      'M.A. Social Work (Rural Development) (Tuljapur)',
      'M.A. Social Work (Women-Centred Practice)',
      'M.A. Sociology and Social Anthropology (Guwahati)', 'M.A. Women\'s Studies (Mumbai)',
      'M.A./M.Sc. Analytics (Mumbai)',
      'M.A./M.Sc. Disaster and Climate Risk Assessment for Sustainability',
      'M.A./M.Sc. Disaster Management (Mumbai)',
      'M.A./M.Sc. Environment, Climate Change and Sustainability Studies',
      'M.A./M.Sc. Regulatory Policy and Governance (Mumbai)',
      'M.A./M.Sc. Urban Policy and Governance (Mumbai)',
      'M.A./M.Sc. Water Policy and Governance (Mumbai)', 'M.Ed. (Mumbai)',
      'M.Lib.I.Sc. (Mumbai)', 'Master of Public Health (Health Administration)',
      'Master of Public Health (Health Policy, Economics and Finance)',
      'Master of Public Health (Social Epidemiology)'
    ],
    source: 'https://tiss.ac.in/uploads/files/CUET_PG_2026_For_NTA_Final_for_website-1.pdf'
  },
  {
    name: 'The English and Foreign Languages University', short: 'EFLU', city: 'Hyderabad · Shillong · Lucknow',
    courses: [
      'B.Ed. English', 'M.A. Arabic Language and Literature', 'M.A. Comparative Literature',
      'M.A. Computational Linguistics', 'M.A. English (Cafeteria)',
      'M.A. English Language Teaching', 'M.A. English Literature', 'M.A. Film Studies',
      'M.A. French Language and Literature', 'M.A. German Language and Literature', 'M.A. Hindi',
      'M.A. Hispanic Language and Literature', 'M.A. Italian Language and Literature',
      'M.A. Japanese Language and Literature', 'M.A. Journalism and Mass Communication',
      'M.A. Korean Language and Literature', 'M.A. Linguistics',
      'M.A. Literary and Cultural Studies', 'M.A. Literatures in English', 'M.A. Media Studies',
      'M.A. Persian Language and Literature', 'M.A. Russian Language and Literature',
      'PGDMD (Materials Development)', 'PGDT (Translation)', 'PGDTA (Teaching of Arabic)',
      'PGDTE (Teaching of English)'
    ],
    source: 'https://efluniversity.ac.in/uploads/news/1780051873_5389cd96e98c13793f24.pdf'
  },
  {
    name: 'Central University of Kerala', short: 'CUK', city: 'Kasaragod',
    courses: [
      'M.A. English and Comparative Literature', 'M.A. Economics', 'M.A. Hindi and Comparative Literature',
      'M.A. Linguistics and Language Technology', 'M.A. Malayalam', 'M.A. Kannada',
      'M.A. International Relations and Political Science', 'M.A. Public Administration and Policy Studies',
      'M.S.W. Social Work', 'M.Ed.', 'LL.M.', 'Master of Public Health', 'M.B.A.',
      'Master of Management Studies (Tourism and Travel Management)', 'M.Com.',
      'M.Sc. Computer Science', 'M.Sc. Chemistry', 'M.Sc. Physics', 'M.Sc. Mathematics',
      'M.Sc. Botany', 'M.Sc. Zoology', 'M.Sc. Biochemistry', 'M.Sc. Microbiology',
      'M.Sc. Environmental Science', 'M.Sc. Genomic Science', 'M.Sc. Geology', 'M.Sc. Yoga Therapy'
    ],
    source: 'https://www.cukerala.ac.in/Admissions/Admissions_CUK_PG_2026_27'
  },
  {
    name: 'Central University of Tamil Nadu', short: 'CUTN', city: 'Thiruvarur',
    courses: [
      'LL.M. (Corporate Law and Industrial Jurisprudence)', 'M.A. Classical Tamil Studies',
      'M.A. Economics', 'M.A. English', 'M.A. Hindi', 'M.A. History', 'M.A. Mass Communication',
      'M.B.A.', 'M.B.A. (Apparel Management)', 'M.B.A. (Retail Management)',
      'M.B.A. (Technical Textile Management)', 'M.B.A. (Textile Business Analytics)',
      'M.B.A. (Textile Management)', 'M.B.A. (Tourism and Hospitality Management)', 'M.Com.',
      'M.Lib.I.Sc.', 'M.S.W. Social Work', 'M.Sc. Applied Geology', 'M.Sc. Applied Psychology',
      'M.Sc. Biotechnology', 'M.Sc. Chemistry', 'M.Sc. Computer Science',
      'M.Sc. Epidemiology and Public Health', 'M.Sc. Geography', 'M.Sc. Horticulture',
      'M.Sc. Mathematics', 'M.Sc. Microbiology', 'M.Sc. Physics',
      'M.Sc. Statistics / Applied Mathematics', 'M.Sc. Wildlife Science & Ornithology',
      'M.Sc. Yoga', 'M.Tech. Materials Science and Technology',
      'PG Diploma in Chemical Laboratory Technician', 'PG Diploma in Data Science',
      'PG Diploma in Fitness Management'
    ],
    source: 'https://cutn.ac.in/wp-content/uploads/2025/12/CUET-PG-2026-Eligibility-Test-Paper-Code-15122025.pdf'
  },
  {
    name: 'Central University of Karnataka', short: 'CUK-KA', city: 'Kalaburagi',
    courses: [
      'B.Ed.', 'LL.M.', 'M.A. Economics', 'M.A. English', 'M.A. Folkloristic and Tribal Studies',
      'M.A. Hindi', 'M.A. History and Archaeology', 'M.A. Kannada', 'M.A. Linguistics',
      'M.A. Mass Communication and Journalism', 'M.A. Public Administration & Governance',
      'M.B.A.', 'M.B.A. (Tourism and Travel Management)', 'M.C.A.', 'M.Com.',
      'M.Com. (Banking & Financial Technology)', 'M.Ed.', 'M.Lib.I.Sc.',
      'M.P.A. Carnatic Vocal', 'M.P.A. Hindustani Vocal', 'M.P.A. Tabla', 'M.S.W. Social Work',
      'M.Sc. Botany', 'M.Sc. Chemistry', 'M.Sc. Genetics and Genomics', 'M.Sc. Geography',
      'M.Sc. Geology', 'M.Sc. Mathematics', 'M.Sc. Physics', 'M.Sc. Psychology',
      'M.Sc. Statistics and Data Analytics', 'M.Sc. Zoology',
      'M.Tech. Artificial Intelligence and Machine Learning', 'M.Tech. Power and Energy Systems',
      'M.Tech. RF & Microwave Engineering', 'M.V.A. Painting'
    ],
    source: 'https://cms.api.cuk.ac.in/uploads/2026/10/CUKPROSPECTUS_2026-2027.pdf'
  },
  {
    name: 'Central University of Rajasthan', short: 'CURAJ', city: 'Ajmer',
    courses: [
      'M.A. Archaeology', 'M.A. Culture and Media Studies', 'M.A. Economics', 'M.A. English',
      'M.A. Hindi', 'M.A. Marathi', 'M.A. Public Policy, Law and Governance', 'M.A. Sanskrit',
      'M.A. Social Work (MSW)', 'M.A./M.Sc. Sports Psychology', 'M.B.A.', 'M.Com.',
      'M.Pharm. (Pharmaceutical Chemistry)', 'M.Pharm. (Pharmaceutics)',
      'M.Pharm. (Pharmacology)', 'M.Plan. (Master of Planning)', 'M.Sc. Atmospheric Science',
      'M.Sc. Biochemistry', 'M.Sc. Biotechnology', 'M.Sc. Chemistry', 'M.Sc. Computer Science',
      'M.Sc. Computer Science (Big Data Analytics)', 'M.Sc. Digital Society',
      'M.Sc. Environmental Science', 'M.Sc. Mathematics', 'M.Sc. Medical Laboratory Technology',
      'M.Sc. Microbiology', 'M.Sc. Neuroscience', 'M.Sc. Physics', 'M.Sc. Sports Nutrition',
      'M.Sc. Sports Physiology', 'M.Sc. Statistics', 'M.Sc. Yoga Therapy',
      'M.Tech. Computer Science & Engineering'
    ],
    source: 'https://curajcuet.samarth.edu.in/pg/index.php/site/eligible-programme-list'
  },
  {
    name: 'North-Eastern Hill University', short: 'NEHU', city: 'Shillong · Tura',
    courses: [
      'M.Com.', 'M.A./M.Sc. Economics', 'M.Lib.I.Sc.', 'M.B.A.', 'M.B.A. (Service Management)',
      'M.B.A. (Agri-Business Management)', 'M.B.A. (Tourism and Travel Management)',
      'M.Sc. Food Technology', 'M.A. Journalism and Mass Communication', 'M.A. Education', 'M.Ed.',
      'M.A. Lifelong Learning and Extension', 'M.A. English', 'M.A. Garo', 'M.A. Hindi',
      'M.A. Khasi', 'M.A. Linguistics', 'M.A. Philosophy', 'M.A./M.Sc. Anthropology',
      'M.A./M.Sc. Geography', 'M.Sc. Rural Development and Agricultural Production',
      'M.Sc. Environmental Studies', 'M.Sc. Horticulture', 'M.Sc. Geology', 'M.Sc. Forestry',
      'M.Sc. Biochemistry', 'M.Sc. Biotechnology and Bioinformatics', 'M.Sc. Botany',
      'M.Sc. Zoology', 'M.Sc. Chemistry', 'M.Sc. Mathematics', 'M.Sc. Physics',
      'M.Sc. Statistics', 'M.A. History', 'M.A. Political Science', 'M.A. Sociology',
      'LL.M.', 'M.A. Folkloristics', 'M.S.W. Social Work', 'M.C.A.'
    ],
    source: 'https://nehu.ac.in/public/uploads/Prospectus_2026-27.pdf'
  },
  {
    name: 'Central University of Gujarat', short: 'CUG', city: 'Vadodara',
    courses: [
      'M.A. Chinese', 'M.A. Comparative Literature', 'M.A. Defence and Strategic Studies',
      'M.A. Economics', 'M.A. English', 'M.A. German Studies', 'M.A. Gujarati',
      'M.A. Hindi', 'M.A. Hindu Studies', 'M.A. Political Science',
      'M.A. Politics and International Relations', 'M.A. Social Work', 'M.A. Sociology',
      'M.Ed.', 'M.Lib.I.Sc.', 'M.Sc. Chemistry', 'M.Sc. Environmental Sciences',
      'M.Sc. Industrial Chemistry', 'M.Sc. Life Sciences', 'M.Sc. Nanoscience'
    ],
    source: 'https://www.cug.ac.in/admission.php'
  },
  {
    name: 'Central University of Haryana', short: 'CUH', city: 'Mahendergarh',
    courses: [
      'Advance Diploma in Child Guidance and Counselling (ADCGC)', 'B.Ed.', 'LL.B. (3 Years)',
      'LL.M.', 'M.A. Economics', 'M.A. English', 'M.A. Hindi', 'M.A. Hindi Translation',
      'M.A. Hindu Studies', 'M.A. History', 'M.A. Journalism and Mass Communication',
      'M.A. Political Science', 'M.A. Psychology', 'M.A. Sanskrit', 'M.A. Sociology',
      'M.B.A.', 'M.B.A. (Tourism and Travel Management)', 'M.C.A.', 'M.Com.', 'M.Ed.',
      'M.H.M.C.T. (Hotel Management & Catering Technology)', 'M.Lib.I.Sc.', 'M.P.Ed.',
      'M.Pharm. (Pharmaceutics)', 'M.Pharm. (Pharmacognosy)', 'M.Pharm. (Pharmacology)',
      'M.Sc. Biochemistry', 'M.Sc. Biotechnology', 'M.Sc. Chemistry', 'M.Sc. Data Science',
      'M.Sc. Environmental Science', 'M.Sc. Geography', 'M.Sc. Geoinformatics',
      'M.Sc. Mathematics', 'M.Sc. Microbiology', 'M.Sc. Nutrition Biology', 'M.Sc. Physics',
      'M.Sc. Statistics', 'M.Sc. Yoga', 'M.Tech. Computer Science and Engineering',
      'M.Tech. Energy Systems', 'M.Tech. Structural Engineering',
      'PG Diploma in Rehabilitation Psychology (PGDRP)'
    ],
    source: 'https://www.cuh.ac.in/cucetPG.aspx'
  },
  {
    name: 'Assam University', short: 'AU', city: 'Silchar · Diphu',
    courses: [
      'LL.M.', 'M.A. Arabic', 'M.A. Assamese (Diphu)', 'M.A. Bengali', 'M.A. Economics',
      'M.A. Education', 'M.A. English', 'M.A. Hindi', 'M.A. History',
      'M.A. Journalism & Mass Communication', 'M.A. Linguistics', 'M.A. Manipuri',
      'M.A. Philosophy', 'M.A. Political Science', 'M.A. Sanskrit', 'M.A. Sociology', 'M.A. Urdu',
      'M.A./M.Sc. Anthropology (Diphu)', 'M.A./M.Sc. Geography (Diphu)', 'M.A./M.Sc. Statistics',
      'M.B.A.', 'M.C.A.', 'M.Com.', 'M.Ed.', 'M.Lib.I.Sc.',
      'M.P.A. (Vocal / Theatre / Manipuri Dance / Tabla)', 'M.Pharm. (Pharmaceutics / Pharm. Chem.)',
      'M.S.W. Social Work', 'M.Sc. Applied Geology', 'M.Sc. Biotechnology', 'M.Sc. Chemistry',
      'M.Sc. Computer Science', 'M.Sc. Ecology and Environmental Science',
      'M.Sc. Life Science (Botany / Zoology)', 'M.Sc. Life Science and Bioinformatics (Diphu)',
      'M.Sc. Mathematics', 'M.Sc. Microbiology', 'M.Sc. Physics',
      'M.Tech. Agricultural Engineering', 'M.Tech. Computer Science & Engineering',
      'M.Tech. Electronics & Communication Engineering', 'M.V.A. (Applied Art / Painting / Sculpture)',
      'Master of Educational Planning and Management (MEPM)',
      'Master of Tourism and Hospitality Management (MTHM)'
    ],
    source: 'https://www.ausexamination.ac.in/admission/uploads/Prospectus_UG_2026_27.pdf'
  },
  {
    name: 'Central Tribal University of Andhra Pradesh', short: 'CTUAP', city: 'Vizianagaram',
    courses: [
      'M.A. English', 'M.A. Journalism and Mass Communication', 'M.A. Sociology',
      'M.A. Tribal Studies', 'M.B.A.', 'M.S.W. Social Work', 'M.Sc. Biotechnology',
      'M.Sc. Chemistry'
    ],
    source: 'https://www.ctuap.ac.in/wp-content/uploads/2026/07/Admission-Brochure-for-PG-Programs_A.Y-2026-27.pdf'
  },
  {
    name: 'Central University of Andhra Pradesh', short: 'CUAP', city: 'Ananthapuramu',
    courses: [
      'M.A. English', 'M.A. Governance and Public Policy', 'M.A. Political Science', 'M.A. Telugu',
      'M.B.A.', 'M.C.A.', 'M.Com.', 'M.Sc. Applied Psychology',
      'M.Sc. Artificial Intelligence and Data Science', 'M.Sc. Chemistry',
      'M.Sc. Computational Social Sciences', 'M.Sc. Economics', 'M.Sc. Economics and Data Analytics',
      'M.Sc. Genomic Science', 'M.Sc. Geography and Geoinformatics',
      'M.Sc. Mathematics and Computing', 'M.Sc. Molecular Biology',
      'M.Sc. Space Science and Technology'
    ],
    source: 'https://cuapcuet.samarth.edu.in/pg/'
  },
  {
    name: 'Central University of Himachal Pradesh', short: 'CUHP', city: 'Dharamshala · Kangra',
    courses: [
      'B.Lib.I.Sc. (One Year)', 'M.A. Economics', 'M.A. Education', 'M.A. English', 'M.A. Hindi',
      'M.A. Hindu Studies', 'M.A. History', 'M.A. Jammu & Kashmir Studies',
      'M.A. Journalism & Mass Communication', 'M.A. New Media', 'M.A. Political Science',
      'M.A. Punjabi', 'M.A. Sanskrit', 'M.A. Sociology', 'M.A. Yoga', 'M.B.A.',
      'M.B.A. (Travel & Tourism)', 'M.C.A.', 'M.Com.', 'M.F.A. (Painting)', 'M.F.A. (Sculpture)',
      'M.Lib.I.Sc. (One Year)', 'M.S.W. Social Work', 'M.Sc. Bioinformatics', 'M.Sc. Chemistry',
      'M.Sc. Environmental Sciences', 'M.Sc. Geology', 'M.Sc. Mathematics', 'M.Sc. Physics',
      'M.Sc. Physics (One-Year PG)', 'M.Sc. Plant Science (Botany)', 'M.Sc. Remote Sensing & GIS',
      'M.Sc. Zoology', 'M.Tech. Science and Technology of Nanomaterials'
    ],
    source: 'https://www.cuhimachal.ac.in/admin/assets/uploads/docs/2026052116294351213bf29e.pdf'
  },
  {
    name: 'Central University of Jammu', short: 'CUJammu', city: 'Samba · Jammu',
    courses: [
      'M.A. Comparative Religion & Civilizations', 'M.A. English', 'M.A. Hindi',
      'M.A. Mass Communication & New Media', 'M.A. National Security Studies',
      'M.A. Public Policy & Public Administration', 'M.A. Social Work', 'M.B.A.',
      'M.B.A. (Marketing Management)', 'M.B.A. (Tourism & Travel Management)', 'M.Ed.',
      'M.Sc. Biotechnology', 'M.Sc. Botany', 'M.Sc. Chemistry', 'M.Sc. Environmental Sciences',
      'M.Sc. Mathematics', 'M.Sc. Physics', 'M.Sc. Zoology',
      'M.Tech. Computer Science & Technology', 'M.Tech. Electronics and Communication Engineering'
    ],
    source: 'https://www.cujammu.ac.in/static/homepage/admissions/2026_27/PG/Eligibility_TPCodes.pdf'
  },
  {
    name: 'Central University of Jharkhand', short: 'CUJ', city: 'Ranchi',
    courses: [
      'B.Ed. (Language / Life Science / Physical Science & Math / Social Science)',
      'M.A. English Studies', 'M.A. Political Science (International Relations)',
      'M.A. Public Administration', 'M.A. Tibetan Language', 'M.B.A.', 'M.Com.',
      'M.P.A. Hindustani Vocal Music', 'M.P.A. Theatre Arts', 'M.Sc. Chemistry',
      'M.Sc. Geoinformatics', 'M.Sc. Geology', 'M.Sc./M.A. Statistics'
    ],
    source: 'https://cujcuet.samarth.edu.in/pg/index.php/site/eligible-programme-list'
  },
  {
    name: 'Central University of Kashmir', short: 'CUKashmir', city: 'Ganderbal',
    courses: [
      'Integrated B.Ed.-M.Ed.', 'LL.M.', 'M.A. Economics', 'M.A. English', 'M.A. Kashmiri',
      'M.A. Mass Communication & Journalism', 'M.A. Philosophy (Islamic & Religious Studies)',
      'M.A. Political Science', 'M.A. Urdu', 'M.B.A.', 'M.B.A. (Travel & Tourism Management)',
      'M.Com.', 'M.Ed.', 'M.P.Ed.', 'M.Sc. Biotechnology (Lateral Entry)', 'M.Sc. Botany',
      'M.Sc. Chemistry', 'M.Sc. Mathematics (Lateral Entry)', 'M.Sc. Physics (Lateral Entry)',
      'M.Sc. Zoology (Lateral Entry)', 'M.Tech. Artificial Intelligence & Machine Learning',
      'M.Tech. Structural Engineering'
    ],
    source: 'https://www.cukashmir.in/pages/admissions/cuet-pg-2026'
  },
  {
    name: 'Central University of Odisha', short: 'CUO', city: 'Koraput',
    courses: [
      'B.Ed. (Arts Stream)', 'B.Ed. (Science Stream)', 'M.A. Economics', 'M.A. English',
      'M.A. Hindi', 'M.A. Journalism & Mass Communication', 'M.A. Odia', 'M.A. Sanskrit',
      'M.A. Sociology', 'M.B.A.', 'M.B.A. (Logistics & Supply Chain Management)',
      'M.Sc. Anthropology', 'M.Sc. Biodiversity and Conservation of Natural Resources',
      'M.Sc. Botany', 'M.Sc. Computer Science', 'M.Sc. Statistics', 'M.Sc. Zoology'
    ],
    source: 'https://cuo.ac.in/admission/2026/docs/ADMISSION-GUIDELINES-2026.pdf'
  },
  {
    name: 'Central University of Punjab', short: 'CUP', city: 'Bathinda',
    courses: [
      'LL.M.', 'M.A. Bharatiya Civilization Studies', 'M.A. Economics', 'M.A. Education',
      'M.A. English', 'M.A. Geography', 'M.A. Hindi', 'M.A. History',
      'M.A. Journalism & Mass Communication', 'M.A. Music (Vocal)', 'M.A. Political Science',
      'M.A. Politics and International Relations', 'M.A. Psychology',
      'M.A. Public Policy and Governance', 'M.A. Punjabi', 'M.A. Sociology',
      'M.B.A. (Agribusiness)', 'M.B.A. (Hospitality and Tourism Management)', 'M.Com.', 'M.Ed.',
      'M.Lib.I.Sc.', 'M.P.A. Theatre', 'M.P.Ed.', 'M.Pharm. Pharmaceutical Chemistry',
      'M.Pharm. Pharmacognosy', 'M.Pharm. Pharmacology', 'M.Sc. Biochemistry',
      'M.Sc. Bioinformatics', 'M.Sc. Biotechnology', 'M.Sc. Botany',
      'M.Sc. Chemical Sciences (Medicinal Chemistry)', 'M.Sc. Chemistry',
      'M.Sc. Chemistry (Applied Chemistry)',
      'M.Sc. Chemistry (Theoretical and Computational Chemistry)',
      'M.Sc. Community Medicine and Health', 'M.Sc. Environmental Science and Technology',
      'M.Sc. Food Science and Technology', 'M.Sc. Geography', 'M.Sc. Geology',
      'M.Sc. Human Genetics', 'M.Sc. Mathematics', 'M.Sc. Microbiology', 'M.Sc. Molecular Medicine',
      'M.Sc. Physics', 'M.Sc. Physics (Computational Physics)', 'M.Sc. Statistics', 'M.Sc. Zoology',
      'M.Tech. Computer Science & Engineering (Cyber Security)',
      'M.Tech. Computer Science & Technology'
    ],
    source: 'https://cupcuet.samarth.edu.in/pg/index.php/site/eligible-programme-list'
  },
  {
    name: 'Central University of South Bihar', short: 'CUSB', city: 'Gaya',
    courses: [
      '2-Year Integrated B.Lib.I.Sc.–M.Lib.I.Sc.', 'LL.M.', 'M.A. Economics', 'M.A. English',
      'M.A. Hindi', 'M.A. History', 'M.A. Journalism & Mass Communication',
      'M.A. Political Science & International Relations', 'M.A. Sociology', 'M.A./M.Sc. Psychology',
      'M.Com.', 'M.Ed.', 'M.P.Ed.', 'M.Pharm. Pharmaceutics', 'M.Pharm. Pharmacology',
      'M.S.W. Social Work', 'M.Sc. Artificial Intelligence', 'M.Sc. Bioinformatics',
      'M.Sc. Biotechnology', 'M.Sc. Chemistry', 'M.Sc. Computer Science',
      'M.Sc. Environmental Science', 'M.Sc. Geology', 'M.Sc. Life Science', 'M.Sc. Physics',
      'M.Sc./M.A. Data Science and Applied Statistics', 'M.Sc./M.A. Geography',
      'M.Sc./M.A. Mathematics', 'M.Sc./M.A. Statistics'
    ],
    source: 'https://cusbcuet.samarth.edu.in/pg/'
  },
  {
    name: 'Indira Gandhi National Tribal University, Amarkantak', short: 'IGNTU', city: 'Amarkantak · Manipur (RCM)',
    courses: [
      'B.Ed.', 'M.A. Ancient Indian History, Culture & Archaeology', 'M.A. Economics',
      'M.A. Education', 'M.A. English', 'M.A. Hindi', 'M.A. History',
      'M.A. Journalism & Mass Communication', 'M.A. Linguistics', 'M.A. Museology',
      'M.A. Philosophy', 'M.A. Political Science', 'M.A. Political Science (RCM Manipur)',
      'M.A. Sanskrit', 'M.A. Sociology', 'M.A. Sociology (RCM Manipur)',
      'M.A. Tribal Studies (RCM Manipur)',
      'M.A. Tribal Studies, Arts, Culture and Folk Literatures', 'M.A./M.Sc. Geography',
      'M.A./M.Sc. Mathematics', 'M.A./M.Sc. Psychology', 'M.A./M.Sc. Yogic Science',
      'M.B.A. (Business Administration)', 'M.B.A. (Tourism and Travel Management)', 'M.C.A.',
      'M.C.A. (RCM Manipur)', 'M.Com.', 'M.P.A. Vocal Music (Hindustani)',
      'M.P.E.S. (Physical Education and Sports)',
      'M.P.E.S. (Physical Education and Sports) (RCM Manipur)',
      'M.Pharm. Pharmaceutical Chemistry', 'M.Pharm. Pharmaceutics', 'M.S.W. Social Work',
      'M.S.W. Social Work (RCM Manipur)', 'M.Sc. Biotechnology', 'M.Sc. Botany', 'M.Sc. Chemistry',
      'M.Sc. Environmental Science', 'M.Sc. Geology', 'M.Sc. Home Science', 'M.Sc. Physics',
      'M.Sc. Statistics', 'M.Sc. Zoology', 'M.Voc. Media Technology', 'M.Voc. Software Development'
    ],
    source: 'https://igntu.ac.in/Admission/PG_Eligibility_2026-27.pdf'
  },
  {
    name: 'Jamia Millia Islamia', short: 'JMI', city: 'New Delhi',
    courses: [
      'M.A. Korean Language & Literature',
      'PG Diploma in Iranology (Part Time)',
      'PG Diploma in Urdu Mass Media'
    ],
    source: 'https://admission.jmi.ac.in/application/assets/pdfFile/notices/UniversityNotices/2025-26/Notice_for_List_of_Programs_Admission_through_Score_of_CUET_202627.pdf'
  },
  {
    name: 'Mahatma Gandhi Central University, Bihar', short: 'MGCUB', city: 'Motihari',
    courses: [
      'Integrated M.Lib.I.Sc.', 'M.A. Education', 'M.A. Gandhian & Peace Studies', 'M.A. Sanskrit',
      'M.B.A.', 'M.B.A. (Food & Agribusiness)', 'M.Com.', 'M.Sc. Biotechnology', 'M.Sc. Botany',
      'M.Sc. Chemistry', 'M.Sc. Physics', 'M.Sc. Zoology', 'M.Sc./M.A. Mathematics'
    ],
    source: 'https://mgcubcuet.samarth.edu.in/pg/'
  },
  {
    name: 'Sammakka Sarakka Central Tribal University', short: 'SSCTU', city: 'Mulugu · Telangana',
    courses: [
      'M.A. Public Policy & Governance'
    ],
    source: 'https://ssctu.ac.in/admissions/'
  }
];

export const featuredUniversities = universities
  .map(university => ({
    ...university,
    courses: [...university.courses].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
