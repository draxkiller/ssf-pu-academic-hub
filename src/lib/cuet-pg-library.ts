import papers from '../data/cuet-pg-papers.json';

export const pgLibrary = papers.filter(entry => Boolean(entry.paperUrl || entry.keyUrl));
export const pgYears = [...new Set(pgLibrary.map(entry => entry.year))].sort((a, b) => b - a);
