#!/usr/bin/env node

const DEFAULT_BASE_URL = 'http://127.0.0.1:3000';
const MAX_TITLE_LENGTH = 62;
const MIN_DESCRIPTION_LENGTH = 120;
const MAX_DESCRIPTION_LENGTH = 160;

function resolveBaseUrl() {
  const arg = process.argv.slice(2).find((a) => a.startsWith('--base-url=') || /^https?:\/\//.test(a));
  const raw =
    (arg ? arg.replace(/^--base-url=/, '') : undefined) ??
    process.env.SEO_BASE_URL ??
    process.env.BASE_URL ??
    DEFAULT_BASE_URL;
  return raw.replace(/\/+$/, '');
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;|&#x27;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));
}

function parseAttributes(tag) {
  const attrs = {};
  for (const match of tag.matchAll(/([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)) {
    attrs[match[1].toLowerCase()] = decodeHtml(match[2] ?? match[3] ?? match[4] ?? '');
  }
  return attrs;
}

function getTitle(html) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtml(match[1]).trim() : '';
}

function getMetaTags(html) {
  return (html.match(/<meta\b[^>]*>/gi) ?? []).map(parseAttributes);
}

function countOrganizationBlocks(html) {
  let count = 0;
  const scripts = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) ?? [];

  for (const script of scripts) {
    const source = script.replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '');
    let data;
    try {
      data = JSON.parse(source);
    } catch {
      continue;
    }

    const nodes = [data];
    if (data && Array.isArray(data['@graph'])) nodes.push(...data['@graph']);

    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
      if (types.includes('Organization') || types.includes('LocalBusiness')) count += 1;
    }
  }

  return count;
}

function findMetaContent(metaTags, attr, value) {
  const target = value.toLowerCase();
  const tag = metaTags.find((attrs) => attrs[attr]?.toLowerCase() === target);
  return tag?.content?.trim() ?? '';
}

async function fetchText(url) {
  const response = await fetch(url, { redirect: 'follow' });
  const text = await response.text();
  return { status: response.status, ok: response.ok, text };
}

async function main() {
  const baseUrl = resolveBaseUrl();
  const sitemapUrl = `${baseUrl}/sitemap.xml`;
  const errors = [];
  const rows = [];
  const seenTitles = new Map();

  let sitemapRes;
  try {
    sitemapRes = await fetchText(sitemapUrl);
  } catch (error) {
    console.error(`Failed to fetch sitemap at ${sitemapUrl}: ${error.message}`);
    process.exit(1);
  }

  if (!sitemapRes.ok) {
    console.error(`Failed to fetch sitemap at ${sitemapUrl}: HTTP ${sitemapRes.status}`);
    process.exit(1);
  }

  const urls = [...sitemapRes.text.matchAll(/<loc>(.*?)<\/loc>/gi)].map((m) => decodeHtml(m[1]).trim());
  if (urls.length === 0) {
    console.error(`Sitemap at ${sitemapUrl} returned 0 URLs.`);
    process.exit(1);
  }

  for (const loc of urls) {
    const parsed = new URL(loc);
    const routePath = parsed.pathname || '/';
    const fetchUrl = `${baseUrl}${routePath}${parsed.search}`;

    let res;
    try {
      res = await fetchText(fetchUrl);
    } catch (error) {
      errors.push(`${routePath}: fetch failed (${error.message})`);
      rows.push({ url: routePath, titleLen: 'ERR', descLen: 'ERR' });
      continue;
    }

    if (!res.ok) {
      errors.push(`${routePath}: HTTP ${res.status}`);
      rows.push({ url: routePath, titleLen: `HTTP ${res.status}`, descLen: '-' });
      continue;
    }

    const html = res.text;
    const metaTags = getMetaTags(html);
    const organizationCount = countOrganizationBlocks(html);
    const title = getTitle(html);
    const description = findMetaContent(metaTags, 'name', 'description');
    const hasKeywords = metaTags.some((attrs) => attrs.name?.toLowerCase() === 'keywords');
    const ogTitle = findMetaContent(metaTags, 'property', 'og:title');
    const twitterTitle = findMetaContent(metaTags, 'name', 'twitter:title');
    const ogDescription = findMetaContent(metaTags, 'property', 'og:description');

    rows.push({
      url: routePath,
      titleLen: title.length,
      descLen: description.length,
    });

    if (!title) {
      errors.push(`${routePath}: missing <title>`);
    } else {
      if (title.includes('\u2026') || title.includes('…')) {
        errors.push(`${routePath}: <title> contains ellipsis ("…"): "${title}"`);
      }
      if (title.length > MAX_TITLE_LENGTH) {
        errors.push(
          `${routePath}: <title> is ${title.length} chars (max ${MAX_TITLE_LENGTH}): "${title}"`
        );
      }
      if (seenTitles.has(title)) {
        errors.push(`${routePath}: duplicate <title> "${title}" (also on ${seenTitles.get(title)})`);
      } else {
        seenTitles.set(title, routePath);
      }
    }

    if (!description) {
      errors.push(`${routePath}: missing meta description`);
    } else if (description.length < MIN_DESCRIPTION_LENGTH || description.length > MAX_DESCRIPTION_LENGTH) {
      errors.push(
        `${routePath}: meta description is ${description.length} chars (expected ${MIN_DESCRIPTION_LENGTH}-${MAX_DESCRIPTION_LENGTH})`
      );
    }

    if (hasKeywords) {
      errors.push(`${routePath}: still has <meta name="keywords"> tag`);
    }

    if (ogTitle !== title) {
      errors.push(`${routePath}: og:title ("${ogTitle}") !== <title> ("${title}")`);
    }
    if (twitterTitle !== title) {
      errors.push(`${routePath}: twitter:title ("${twitterTitle}") !== <title> ("${title}")`);
    }
    if (ogDescription !== description) {
      errors.push(
        `${routePath}: og:description does not match meta description (${ogDescription.length} vs ${description.length} chars)`
      );
    }

    if (organizationCount !== 1) {
      errors.push(`${routePath}: expected exactly 1 Organization/LocalBusiness JSON-LD block, found ${organizationCount}`);
    }
  }

  const urlWidth = Math.max('URL'.length, ...rows.map((r) => String(r.url).length));
  const titleHeader = 'title length';
  const descHeader = 'description length';
  const titleWidth = Math.max(titleHeader.length, ...rows.map((r) => String(r.titleLen).length));
  const descWidth = Math.max(descHeader.length, ...rows.map((r) => String(r.descLen).length));

  const formatRow = (u, t, d) =>
    `${String(u).padEnd(urlWidth)} | ${String(t).padStart(titleWidth)} | ${String(d).padStart(descWidth)}`;

  console.log(formatRow('URL', titleHeader, descHeader));
  console.log(`${'-'.repeat(urlWidth)}-+-${'-'.repeat(titleWidth)}-+-${'-'.repeat(descWidth)}`);
  for (const row of rows) {
    console.log(formatRow(row.url, row.titleLen, row.descLen));
  }

  console.log(`\nChecked ${rows.length} URLs from ${sitemapUrl}. Failures: ${errors.length}`);

  if (errors.length > 0) {
    console.error('\nSEO check failed:');
    for (const err of errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }

  console.log('SEO check passed with 0 failures.');
}

main().catch((error) => {
  console.error('Unexpected error in check-seo.mjs:', error);
  process.exit(1);
});
