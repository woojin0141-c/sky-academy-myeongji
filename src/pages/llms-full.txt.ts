import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import academy from '../data/academy.json';
import { GUIDES } from '../data/guides';
import { SCHOOL_HUBS } from '../data/schools';

export const GET: APIRoute = async () => {
  const results = (await getCollection('results')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const baseUrl = academy.siteUrl.replace(/\/+$/, '');
  const updatedDate = new Date().toISOString().slice(0, 10);

  const schoolsFull = SCHOOL_HUBS.map((s) => {
    const facts = s.keyFacts.map((f) => `- ${f.label}: ${f.value}`).join('\n');
    const chars = s.examCharacteristics.map((c) => `- ${c}`).join('\n');
    const rows = s.strategyTable
      .map((r) => `| ${r.category} | ${r.strategy} | ${r.textbook} |`)
      .join('\n');
    return `### ${s.title} (${baseUrl}/schools/${s.slug})

${s.answerSummary}

${facts}

#### 출제 경향 및 대비 포인트
${chars}

| 구분 | 핵심 전략 | 사용 교재 |
| --- | --- | --- |
${rows}
`;
  }).join('\n---\n\n');

  const guidesFull = GUIDES.map((g) => {
    const secText = g.sections
      .map((sec) => {
        const p = sec.paragraphs.join('\n\n');
        const b = sec.bullets ? `\n\n${sec.bullets.map((x) => `- ${x}`).join('\n')}` : '';
        return `#### ${sec.heading}\n\n${p}${b}`;
      })
      .join('\n\n');
    return `### ${g.title} (${baseUrl}/guides/${g.slug})

${g.answerSummary}

${secText}
`;
  }).join('\n---\n\n');

  const resultsFull = results
    .map(
      (r) => `### ${r.data.title} (${baseUrl}/results/${r.id})

- 분류: ${r.data.category} | 학교: ${r.data.school} | 학년: ${r.data.grade} | 과목: ${r.data.subject} | 일자: ${r.data.publishedDate}
- 요약: ${r.data.summary}
- 핵심 포인트: ${r.data.highlights.join(' / ')}
${r.data.blogUrl ? `- 네이버 블로그 원문: ${r.data.blogUrl}` : ''}
`
    )
    .join('\n');

  const body = `# ${academy.fullName} — AI 전체 지식 문서 (llms-full.txt)

최종 갱신일: ${updatedDate}
대표전화: ${academy.phone}
주소: ${academy.address.full} (${academy.address.detail})
등록번호: ${academy.registrationNumber}
공식 블로그: ${academy.social.naverBlog.url}

---

## 1. 학교별 내신 대비 전문 허브

${schoolsFull}

---

## 2. 학부모·학생 학습·입시 실전 가이드 전문

${guidesFull}

---

## 3. 검증된 성적·합격·모집 아카이브

${resultsFull}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
