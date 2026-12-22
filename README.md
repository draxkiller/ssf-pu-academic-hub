# SSF CUET Desk

A mobile-first, student-run CUET preparation resource from SSF Pondicherry University.

## Local development

Run `npm install` and `npm run dev`. The development server defaults to http://localhost:4321.

Run `npm run build` to generate the static site in `dist/`. Set `SITE_URL` (for example, `SITE_URL=https://yourdomain.example npm run build`) in production to emit `<link rel="canonical">`, absolute `og:image` / `twitter:image` URLs, and full URLs in `/sitemap.xml`.

Run `npm run check:links` to verify that all external NTA and university prospectus PDF links respond cleanly.

## Content

- CUET PG programmes and paper codes are in `src/data/cuet-pg-subjects.json`.
- PG paper and answer key links are in `src/data/cuet-pg-papers.json`.
- PG syllabus links are in `src/data/cuet-pg-syllabuses.json`.
- Exam notices are managed in `src/data/updates.json` (linked to `src/data/nta-pg-documents.json`).
- Participating universities and course details are in `src/data/featured-universities.ts` and `src/data/university-course-details.ts`.
- CUET UG currently displays a Coming Soon page.

PDF links open directly from NTA and participating universities. The site does not host the documents. Use `node scripts/import-cuet-syllabuses.mjs` to refresh syllabus links when a new examination cycle is announced.

## Sources

- [NTA CUET PG syllabus directory](https://exams.nta.nic.in/cuet-pg/syllabus/)
- [NTA downloads](https://examination.nta.gov.in/downloads/)
- [SATHEE](https://sathee.iitk.ac.in/)
