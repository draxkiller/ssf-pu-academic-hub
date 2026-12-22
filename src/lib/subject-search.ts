import subjects from '../data/cuet-pg-subjects.json';

const aliases: Record<string, string> = {
  COQP03: 'Bachelor of Education BEd teaching',
  COQP08: 'Master of Commerce MCom commerce',
  COQP11: 'General Paper Interdisciplinary BHU MLIS TISS Public Policy BPEd',
  COQP12: 'Master of Business Administration MBA management',
  COQP13: 'Master of Library and Information Science Library Science Library Information Science LIS MLIS MLibISc M.Lib.I.Sc.',
  COQP14: 'Master of Laws LLM law',
  COQP15: 'Master of Education MEd education',
  COQP16: 'MA Education education',
  COQP17: 'Journalism mass media communication journalism',
  COQP18: 'Master of Physical Education MPEd physical education',
  COQP19: 'MPH public health',
  COQP21: 'Yoga Therapy MSc Yoga',
  COQP22: 'Hospital Management Healthcare Administration MHA',
  COQP23: 'LLB 3 year Law Bachelor of Laws Legal Studies DU BHU 2027',
  HUQP01: 'Ancient Indian History Culture Archaeology AIHC merged HUQP09',
  HUQP06: 'Development Studies Labour Studies',
  HUQP09: 'History Ancient Indian History Culture Archaeology AIHC History of Art',
  LAQP02: 'MA Hindi Literature',
  LAQP04: 'Linguistics Computational Linguistics EFLU',
  LAQP05: 'MA Arabic Literature',
  LAQP23: 'MA Malayalam Kerala',
  LAQP35: 'MA Tamil Literature',
  LAQP37: 'MA Urdu Literature',
  SCQP03: 'Applied Microbiology',
  SCQP06: 'Bioinformatics Computational Biology',
  SCQP09: 'Master of Computer Applications MCA computer science information technology IT',
  SCQP10: 'Criminology Criminal Justice',
  SCQP12: 'Food Science Technology Nutrition',
  SCQP13: 'Forensic Science',
  SCQP17: 'Life Science Biotechnology',
  SCQP21: 'MPT Master of Physiotherapy Physical Therapy',
  SCQP23: 'MPharm Pharmacy Pharmaceutical Sciences'
};

export function subjectKeywords(code: string): string {
  const names = Object.entries(subjects).flatMap(([group, entries]) =>
    Object.entries(entries).filter(([, value]) => value === code).map(([name]) => name + ' ' + group)
  );
  return [code, ...names, aliases[code] || ''].join(' ');
}
