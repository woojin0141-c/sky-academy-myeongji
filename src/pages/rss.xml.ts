import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import academy from '../data/academy.json';
import { GUIDES } from '../data/guides';
import { SCHOOL_HUBS } from '../data/schools';

function parseDate(dateStr: string): Date {
  const match = String(dateStr || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (match) {
    const [, y, m, d] = match;
    return new Date(`${y}-${m}-${d || '01'}T00:00:00+09:00`);
  }
  return new Date('2026-12-29T00:00:00+09:00');
}

export async function GET(context: APIContext) {
  const results = (await getCollection('results')).sort(
    (a, b) => parseDate(b.data.publishedDate).getTime() - parseDate(a.data.publishedDate).getTime()
  );

  const site = context.site ?? academy.siteUrl;

  const resultItems = results.map((item) => ({
    title: item.data.title,
    description: `${item.data.category} | ${item.data.school} ${item.data.grade} — ${item.data.summary}`,
    pubDate: parseDate(item.data.publishedDate),
    link: `/results/${item.id}/`,
    categories: [item.data.category, item.data.school],
  }));

  const schoolItems = SCHOOL_HUBS.map((school) => ({
    title: `[학교별 내신 대비] ${school.title}`,
    description: school.answerSummary,
    pubDate: parseDate(school.updatedDate),
    link: `/schools/${school.slug}/`,
    categories: ['학교별 내신 대비', school.schoolGroup],
  }));

  const guideItems = GUIDES.map((guide) => ({
    title: `[학습 가이드] ${guide.title}`,
    description: guide.answerSummary,
    pubDate: parseDate(guide.updatedDate),
    link: `/guides/${guide.slug}/`,
    categories: ['학습 가이드', guide.shortTitle],
  }));

  return rss({
    title: `${academy.fullName} — 성적 성과 · 학교별 내신 · 학습 가이드`,
    description: academy.description,
    site,
    customData: '<language>ko</language>',
    items: [...resultItems, ...schoolItems, ...guideItems],
  });
}
