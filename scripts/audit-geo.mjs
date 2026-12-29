#!/usr/bin/env node
/**
 * SKY영수학원 GEO / AI 검색 최상위 노출 상시 자동 점검 스크립트
 * 사용법: npm run geo:audit
 */

import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const academy = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'data', 'academy.json'), 'utf8')
);
const BASE = String(academy.siteUrl || 'https://sky-academy-myeongji.pages.dev').replace(/\/+$/, '');
const KEY = String(academy.indexNowKey || '5e8b2d4f9a1c6e3b7d0f4a2c8e1b5d9a');

async function get(p) {
  const res = await fetch(`${BASE}${p}`, { redirect: 'follow' });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

const checks = [];
function assert(name, ok, detail = '') {
  checks.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
}

async function main() {
  const [home, robots, sitemapIdx, sitemap0, llms, llmsFull, rss, agentCard, facts, tuition, keyFile] =
    await Promise.all([
      get('/'),
      get('/robots.txt'),
      get('/sitemap-index.xml'),
      get('/sitemap-0.xml'),
      get('/llms.txt'),
      get('/llms-full.txt'),
      get('/rss.xml'),
      get('/.well-known/agent-card.json'),
      get('/api/academy-facts.json'),
      get('/api/tuition-schedule.json'),
      get(`/${KEY}.txt`),
    ]);

  assert('메인 페이지 HTTP 200', home.status === 200);
  assert(
    'Content-Signal AI 허용 헤더',
    (home.headers.get('content-signal') || '').includes('ai-input=yes'),
    home.headers.get('content-signal') || '(none)'
  );
  const linkHeader = home.headers.get('link') || '';
  assert(
    'HTTP Link 디스커버리 (llms.txt + agent-card + facts + tuition-schedule)',
    linkHeader.includes('/llms.txt') &&
      linkHeader.includes('/.well-known/agent-card.json') &&
      linkHeader.includes('/api/academy-facts.json') &&
      linkHeader.includes('/api/tuition-schedule.json'),
    linkHeader ? 'Link header verified' : '(none)'
  );
  assert(
    'JSON-LD EducationalOrganization + FAQPage + Speakable + dateModified + sameAs(sky_hant)',
    home.text.includes('EducationalOrganization') &&
      home.text.includes('FAQPage') &&
      home.text.includes('SpeakableSpecification') &&
      home.text.includes('"dateModified"') &&
      home.text.includes('blog.naver.com/sky_hant')
  );
  assert(
    '시맨틱 HTML 시간표·원비 표 (<table> + scope)',
    /<table[\s>][\s\S]*?<thead[\s>][\s\S]*?<th[^>]*scope=/i.test(home.text)
  );
  assert(
    '2027 중등 주 4회 + 수요일 자기주도 개편 및 9년 동결 본문 노출',
    home.text.includes('주 4회') && home.text.includes('9년 연속') && home.text.includes('개념정리노트')
  );

  let agentJson = null;
  try {
    agentJson = JSON.parse(agentCard.text);
  } catch {
    agentJson = null;
  }
  assert(
    'A2A /.well-known/agent-card.json 유효성 및 CORS 허용',
    agentCard.status === 200 &&
      (agentCard.headers.get('access-control-allow-origin') || '') === '*' &&
      Boolean(agentJson?.name) &&
      Boolean(agentJson?.discovery?.tuitionScheduleJson),
    agentJson ? `${agentJson.services?.length || 0} services, ${agentJson.skills?.length || 0} skills` : `HTTP ${agentCard.status}`
  );

  let factsJson = null;
  try {
    factsJson = JSON.parse(facts.text);
  } catch {
    factsJson = null;
  }
  assert(
    '/api/academy-facts.json 유효성 (전화·성과·가이드·FAQ)',
    facts.status === 200 &&
      factsJson?.organization?.phone === '051-714-1339' &&
      Array.isArray(factsJson?.results) &&
      factsJson.results.length >= 8 &&
      Array.isArray(factsJson?.guides) &&
      factsJson.guides.length >= 8,
    factsJson ? `${factsJson.results.length} results, ${factsJson.guides.length} guides, ${factsJson.faqs?.length || 0} FAQs` : `HTTP ${facts.status}`
  );

  let tuitionJson = null;
  try {
    tuitionJson = JSON.parse(tuition.text);
  } catch {
    tuitionJson = null;
  }
  assert(
    '/api/tuition-schedule.json 결정론적 원비·시간표 매트릭스 JSON',
    tuition.status === 200 &&
      tuitionJson?.tuitionPolicy?.freezeYears === 9 &&
      Array.isArray(tuitionJson?.programs) &&
      tuitionJson.programs.length >= 5,
    tuitionJson ? `${tuitionJson.programs.length} program tiers` : `HTTP ${tuition.status}`
  );

  const requiredBots = [
    'Googlebot', 'Bingbot', 'Yeti', 'NaverBot',
    'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
    'Google-Extended', 'Google-CloudVertexBot',
    'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'anthropic-ai',
    'Meta-ExternalAgent', 'Meta-ExternalFetcher', 'meta-webindexer', 'facebookexternalhit',
    'PerplexityBot', 'Perplexity-User',
    'Applebot-Extended', 'DuckAssistBot', 'MistralAI-User', 'GrokBot', 'xAI-Bot',
  ];
  const missingBots = requiredBots.filter((b) => !robots.text.includes(`User-agent: ${b}`));
  assert(
    'robots.txt 대형 AI·메타 뮤즈·에이전트 크롤러 전면 허용',
    robots.status === 200 && missingBots.length === 0 && robots.text.includes('sitemap-index.xml'),
    missingBots.length ? `누락: ${missingBots.join(', ')}` : `${requiredBots.length}종 허용`
  );

  assert(
    'IndexNow 키 파일 실배포 검증',
    keyFile.status === 200 && keyFile.text.trim() === KEY,
    `/${KEY}.txt`
  );
  assert(
    'sitemap-index.xml & sitemap-0.xml 정상',
    sitemapIdx.status === 200 && sitemap0.status === 200,
    `${(sitemap0.text.match(/<loc>/g) || []).length} URLs`
  );
  assert(
    'llms.txt & llms-full.txt 최신화 정상',
    llms.status === 200 && llmsFull.status === 200 && llms.text.includes('주 4회') && llms.text.includes('tuition-schedule.json')
  );
  assert('rss.xml 정상', rss.status === 200, `${(rss.text.match(/<item>/g) || []).length} items`);

  const failed = checks.filter((c) => !c.ok);
  console.log(`\n[SKY GEO Audit] 통과 ${checks.length - failed.length}/${checks.length}`);
  if (failed.length > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error('[SKY GEO Audit] 오류:', err);
  process.exitCode = 1;
});
