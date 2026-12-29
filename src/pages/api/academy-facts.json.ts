import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import academy from '../../data/academy.json';
import { GUIDES } from '../../data/guides';
import { SCHOOL_HUBS } from '../../data/schools';

export const GET: APIRoute = async () => {
  const results = (await getCollection('results')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const baseUrl = academy.siteUrl.replace(/\/+$/, '');
  const generatedAt = new Date().toISOString();

  const payload = {
    schemaVersion: '2.0',
    generatedAt,
    updatedDate: generatedAt.slice(0, 10),
    organization: {
      name: academy.name,
      subName: academy.subName,
      fullName: academy.fullName,
      tagline: academy.tagline,
      motto: academy.motto,
      description: academy.description,
      siteUrl: `${baseUrl}/`,
      registrationNumber: academy.registrationNumber,
      foundingDate: academy.foundingDate,
      phone: academy.phone,
      phoneInternational: academy.phoneInternational,
      kakaoChannel: academy.social.kakaoChannel.handle,
      address: academy.address,
      hours: academy.hours,
      serviceAreas: academy.serviceAreas,
      credentials: academy.credentials,
      sameAs: [
        academy.social.naverBlog.url,
        academy.reform2027.blogNoticeUrl,
        academy.reform2027.blogNotebookUrl,
        academy.address.naverMapUrl,
        academy.address.kakaoMapUrl,
      ],
    },
    reform2027: academy.reform2027,
    counts: {
      results: results.length,
      schoolHubs: SCHOOL_HUBS.length,
      guides: GUIDES.length,
      targetSchools: academy.targetSchools.length,
      faqs: academy.faqs.length,
    },
    curriculumTable: academy.curriculumTable,
    targetSchools: academy.targetSchools,
    process: academy.process,
    schoolHubs: SCHOOL_HUBS.map((s) => ({
      slug: s.slug,
      title: s.title,
      shortTitle: s.shortTitle,
      schoolGroup: s.schoolGroup,
      url: `${baseUrl}/schools/${s.slug}/`,
      answerSummary: s.answerSummary,
    })),
    guides: GUIDES.map((g) => ({
      slug: g.slug,
      title: g.title,
      shortTitle: g.shortTitle,
      updatedDate: g.updatedDate,
      url: `${baseUrl}/guides/${g.slug}/`,
      answerSummary: g.answerSummary,
      targetQueries: g.targetQueries,
    })),
    results: results.map((r) => ({
      slug: r.id,
      title: r.data.title,
      category: r.data.category,
      school: r.data.school,
      grade: r.data.grade,
      subject: r.data.subject,
      publishedDate: r.data.publishedDate,
      url: `${baseUrl}/results/${r.id}/`,
      summary: r.data.summary,
      highlights: r.data.highlights,
      ...(r.data.blogUrl ? { blogUrl: r.data.blogUrl } : {}),
    })),
    faqs: academy.faqs,
    discovery: {
      agentCard: `${baseUrl}/.well-known/agent-card.json`,
      academyFactsJson: `${baseUrl}/api/academy-facts.json`,
      tuitionScheduleJson: `${baseUrl}/api/tuition-schedule.json`,
      inquiryApiEndpoint: `${baseUrl}/api/inquiry`,
      llmsTxt: `${baseUrl}/llms.txt`,
      llmsFullTxt: `${baseUrl}/llms-full.txt`,
      sitemap: `${baseUrl}/sitemap-index.xml`,
      rss: `${baseUrl}/rss.xml`,
      reservationUrl: `${baseUrl}/#reservation`,
      diagnosisUrl: `${baseUrl}/diagnosis/`,
      curriculumUrl: `${baseUrl}/curriculum/`,
    },
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
