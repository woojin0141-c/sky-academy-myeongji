#!/usr/bin/env node
/**
 * SKY영수학원 IndexNow 자동 색인 제출 스크립트 (Bing · ChatGPT Search · Naver Yeti · Yandex)
 *
 * 사용법:
 *   npm run indexnow                          # 실배포 사이트 전체 주요 URL을 즉시 제출
 *   node scripts/ping-indexnow.mjs --dry-run  # payload만 출력하고 실제 전송 생략
 */

import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const academy = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'data', 'academy.json'), 'utf8')
);
const key = (process.env.INDEXNOW_KEY || academy.indexNowKey || '5e8b2d4f9a1c6e3b7d0f4a2c8e1b5d9a').trim();
const isDryRun = process.argv.includes('--dry-run');

const baseUrl = String(academy.siteUrl || '').replace(/\/+$/, '');
const host = new URL(baseUrl).host;
const keyLocation = `${baseUrl}/${key}.txt`;

function collectUrls() {
  const urls = new Set([
    `${baseUrl}/`,
    `${baseUrl}/diagnosis/`,
    `${baseUrl}/curriculum/`,
    `${baseUrl}/results/`,
    `${baseUrl}/schools/`,
    `${baseUrl}/guides/`,
    `${baseUrl}/privacy/`,
    `${baseUrl}/llms.txt`,
    `${baseUrl}/llms-full.txt`,
    `${baseUrl}/.well-known/agent-card.json`,
    `${baseUrl}/api/academy-facts.json`,
    `${baseUrl}/api/tuition-schedule.json`,
    `${baseUrl}/rss.xml`,
  ]);

  const sitemapPath = path.join(rootDir, 'dist', 'sitemap-0.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const loc = match[1].trim();
      if (loc.startsWith(baseUrl)) {
        urls.add(loc);
      }
    }
  } else {
    const resultsDir = path.join(rootDir, 'src', 'content', 'results');
    if (fs.existsSync(resultsDir)) {
      for (const file of fs.readdirSync(resultsDir).sort()) {
        if (file.endsWith('.md')) {
          urls.add(`${baseUrl}/results/${file.replace(/\.md$/, '')}/`);
        }
      }
    }
    for (const [fileName, prefix] of [
      ['guides.ts', 'guides'],
      ['schools.ts', 'schools'],
    ]) {
      const srcPath = path.join(rootDir, 'src', 'data', fileName);
      if (fs.existsSync(srcPath)) {
        const src = fs.readFileSync(srcPath, 'utf8');
        for (const match of src.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)) {
          urls.add(`${baseUrl}/${prefix}/${match[1]}/`);
        }
      }
    }
  }

  return Array.from(urls).sort();
}

async function verifyKeyLive() {
  const res = await fetch(keyLocation, {
    headers: { 'User-Agent': 'SKYAcademyIndexNowBot/1.0' },
  });
  const text = (await res.text()).trim();
  return { ok: res.ok && text === key, status: res.status, text };
}

async function main() {
  const urlList = collectUrls();
  const payload = { host, key, keyLocation, urlList };

  console.log(`[IndexNow] Host: ${host}`);
  console.log(`[IndexNow] Key URL: ${keyLocation}`);
  console.log(`[IndexNow] Total URLs: ${urlList.length}`);

  if (isDryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const keyCheck = await verifyKeyLive();
  if (!keyCheck.ok) {
    console.error(`[IndexNow] 키 파일 검증 실패 (${keyLocation}): HTTP ${keyCheck.status}`);
    process.exitCode = 1;
    return;
  }
  console.log(`[IndexNow] 키 파일 실배포 검증 통과 (HTTP ${keyCheck.status})`);

  const endpoints = [
    { name: 'IndexNow Global (Bing · ChatGPT Search · Yandex)', url: 'https://api.indexnow.org/indexnow' },
    { name: 'Naver SearchAdvisor IndexNow (Yeti)', url: 'https://searchadvisor.naver.com/indexnow' },
  ];

  let anySuccess = false;
  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const body = await res.text();
      if (res.status === 200 || res.status === 202) {
        anySuccess = true;
        console.log(`[IndexNow] ${ep.name} 제출 성공! HTTP ${res.status} (${urlList.length}개 URL)`);
      } else {
        console.warn(`[IndexNow] ${ep.name} 응답 HTTP ${res.status} — ${body.slice(0, 200)}`);
      }
    } catch (err) {
      console.warn(`[IndexNow] ${ep.name} 전송 경고: ${err.message}`);
    }
  }

  if (!anySuccess) {
    console.error('[IndexNow] 모든 엔드포인트 제출 실패');
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[IndexNow] 오류:', err);
  process.exitCode = 1;
});
