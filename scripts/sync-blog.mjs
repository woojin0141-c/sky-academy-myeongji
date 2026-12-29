#!/usr/bin/env node
/**
 * SKY영수학원 네이버 블로그 RSS (https://rss.blog.naver.com/sky_hant.xml) 동기화 점검 스크립트
 * - 사용법:
 *   npm run sync:test   # 네트워크 없이 파서·분류 자체 테스트 실행
 *   npm run sync:blog   # 네이버 블로그 RSS에서 최신 글 목록 조회 및 미등록 글 안내
 */

import fs from 'node:fs';
import path from 'node:path';

const BLOG_ID = process.env.NAVER_BLOG_ID || 'sky_hant';
const RSS_URL = `https://rss.blog.naver.com/${BLOG_ID}.xml`;
const RESULTS_DIR = path.join(process.cwd(), 'src', 'content', 'results');

function stripCdata(raw = '') {
  return String(raw)
    .replace(/^<!\[CDATA\[/, '')
    .replace(/\]\]>$/, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const block of itemMatches) {
    const title = stripCdata((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const link = stripCdata((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '');
    const pubDate = stripCdata((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '');
    const description = stripCdata(
      (block.match(/<description>([\s\S]*?)<\/description>/) || [])[1] || ''
    );
    if (title && link) {
      items.push({ title, link, pubDate, description });
    }
  }
  return items;
}

function getExistingBlogUrls() {
  const urls = new Set();
  if (!fs.existsSync(RESULTS_DIR)) return urls;
  for (const file of fs.readdirSync(RESULTS_DIR)) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(RESULTS_DIR, file), 'utf8');
    const match = raw.match(/blogUrl:\s*['"]?([^'"\n]+)['"]?/);
    if (match?.[1]) urls.add(match[1].trim());
  }
  return urls;
}

async function main() {
  if (process.argv.includes('--self-test')) {
    const sampleXml = `<rss><channel><item><title><![CDATA[[부산남고1] 수학 1등급 달성]]></title><link>https://blog.naver.com/sky_hant/224476216083</link><pubDate>Fri, 13 Nov 2026 10:00:00 +0900</pubDate><description><![CDATA[테스트 본문]]></description></item></channel></rss>`;
    const parsed = parseRssItems(sampleXml);
    if (parsed.length !== 1 || !parsed[0].title.includes('부산남고1')) {
      throw new Error('RSS parser self-test failed');
    }
    console.log('[sync:test] OK — RSS parser verified.');
    return;
  }

  console.log(`[sync:blog] Fetching ${RSS_URL} ...`);
  const res = await fetch(RSS_URL, {
    headers: { 'User-Agent': 'SKY-Academy-Sync/1.0' },
  });
  if (!res.ok) {
    throw new Error(`RSS fetch failed: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const items = parseRssItems(xml);
  const existing = getExistingBlogUrls();

  console.log(`[sync:blog] Total RSS items: ${items.length}`);
  for (const item of items.slice(0, 10)) {
    const logNo = (item.link.match(/\/(\d+)(?:\?|$)/) || [])[1] || '';
    const alreadyLinked = Array.from(existing).some((u) => (logNo ? u.includes(logNo) : u === item.link));
    console.log(`${alreadyLinked ? '[등록됨]' : '[신규]  '} ${item.title} — ${item.link}`);
  }
}

main().catch((err) => {
  console.error('[sync:blog] Error:', err.message);
  process.exit(1);
});
