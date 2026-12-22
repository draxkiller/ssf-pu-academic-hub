import pg from '../data/cuet-pg-subjects.json';
import { subjectKeywords } from './subject-search';
import { featuredUniversities } from '../data/featured-universities';
import { courseDetails } from '../data/university-course-details';

export function buildSearchIndex() {
  const pages = [
    { title: 'CUET PG 2027 Helpdesk Group', href: '/cuet-pg-2027-helpdesk', keywords: 'CUET PG 2027 helpdesk group WhatsApp SSF Pondicherry University support doubt registration deadline exam date' },
    { title: 'CUET (PG) 2027 Registration Guide', href: '/cuet/registration-2027', keywords: 'CUET PG 2027 registration apply online dates deadline late fee correction admit card MeriPehchaan APAAR live photo COQP23 LLB HUQP09' },
    { title: 'CUET PG', href: '/cuet-pg', keywords: 'CUET PG subjects papers' },
    { title: 'CUET UG · Coming soon', href: '/cuet-ug', keywords: 'CUET UG' },
    { title: 'Previous year papers', href: '/admissions/cuet-pg/papers', keywords: 'CUET PYQ question papers answer keys' },
    { title: 'Syllabus and examination pattern', href: '/admissions/cuet-pg/syllabus', keywords: 'CUET syllabus PDF pattern' },
    { title: 'Ask a question (Query Desk)', href: '/ask', keywords: 'ask question doubt query submit email phone contact helpdesk support' },
    { title: 'Preparation resources', href: '/cuet/resources', keywords: 'CUET SATHEE SWAYAM NDLI e-PG Pathshala eGyanKosh IGNOU open access free reading bulletin' },
    { title: 'Exam updates', href: '/cuet/updates', keywords: 'CUET notices advisory bulletin' },
    { title: 'About us', href: '/about', keywords: 'about SSF Pondicherry University Instagram Twitter X Telegram WhatsApp social media contact channels' },
    { title: 'Student help', href: '/help', keywords: 'CUET helpdesk WhatsApp support SSF' },
    { title: 'CUET PG FAQs', href: '/#faqs', keywords: 'CUET FAQ age limit eligibility counselling' },
    { title: 'Featured universities and courses', href: '/cuet/universities', keywords: 'CUET universities DU JNU BHU UoH PU TU TISS EFLU CUK CUTN CURAJ NEHU CUG CUH AU CTUAP CUAP CUHP CUJammu CUJ CUKashmir CUO CUP CUSB IGNTU JMI MGCUB SSCTU' }
  ].map(p => ({ ...p, category: 'Page', summary: 'CUET preparation' }));

  const byCode = new Map<string, { names: string[]; groups: string[] }>();
  for (const [group, entries] of Object.entries(pg)) {
    for (const [name, code] of Object.entries(entries)) {
      const existing = byCode.get(code) ?? { names: [], groups: [] };
      if (!existing.names.includes(name)) existing.names.push(name);
      if (!existing.groups.includes(group)) existing.groups.push(group);
      byCode.set(code, existing);
    }
  }

  const subjects = [...byCode.entries()].map(([code, info]) => {
    const title = code === 'COQP13'
      ? 'Library and Information Science · M.Lib.I.Sc.'
      : info.names.join(' · ');
    return {
      title,
      category: 'CUET PG',
      summary: `${code} · ${info.groups.join(' · ')}`,
      href: '/cuet/subject/' + code,
      keywords: subjectKeywords(code)
    };
  });

  const universities = featuredUniversities.map(u => ({
    title: u.name,
    category: 'University',
    summary: u.city + ' · 2026–27',
    href: '/cuet/universities#' + u.short.toLowerCase(),
    keywords: [u.short, ...u.courses, ...Object.values(courseDetails[u.short] || {}).map(d => d.paper || '')].join(' ')
  }));

  return [...pages, ...subjects, ...universities];
}
