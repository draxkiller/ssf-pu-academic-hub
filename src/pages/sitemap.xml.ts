import type { APIRoute } from 'astro';
import subjects from '../data/cuet-pg-subjects.json';

export const prerender = true;

const staticRoutes = [
  '/',
  '/cuet-pg',
  '/cuet-pg-2027-helpdesk',
  '/cuet-ug',
  '/admissions/cuet-pg/papers',
  '/admissions/cuet-pg/syllabus',
  '/cuet/universities',
  '/cuet/registration-2027',
  '/cuet/resources',
  '/ask',
  '/cuet/updates',
  '/about',
  '/help',
  '/search',
];

export const GET: APIRoute = ({ site }) => {
  const codes = [...new Set(Object.values(subjects).flatMap((group) => Object.values(group)))];
  const paths = [...staticRoutes, ...codes.map((code) => `/cuet/subject/${code}`)];

  const base = site ? site.toString().replace(/\/+$/, '') : '';
  const body = base
    ? paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')
    : '  <!-- Set SITE_URL during build to emit absolute sitemap URLs. -->';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
