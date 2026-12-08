/**
 * Post-deploy SEO verification & IndexNow submission script.
 * Verifies live Google Search Console ownership file, IndexNow key file,
 * sitemap.xml, per-route canonical tags, and non-empty pre-rendered #root HTML,
 * then pings IndexNow endpoints with all 21 canonical URLs.
 */

const https = require('https');

const HOST = 'www.letritrung.id.vn';
const BASE = `https://${HOST}`;
const INDEXNOW_KEY = 'a3e15a316c6d44e2bdde480717ce1aac';

const ROUTES = [
  '/',
  '/about',
  '/projects',
  '/dich-vu',
  '/achievements',
  '/resume',
  '/blog',
  '/contact',
  '/projects/26',
  '/projects/14',
  '/projects/11',
  '/projects/1',
  '/projects/24',
  '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation',
  '/blog/biensovip-solo-mvp-30-days-security-scope',
  '/blog/biensovip-postgresql-vs-mongodb-multi-filter',
  '/blog/brandhub-resilient-rabbitmq-dead-letter-retry-architecture',
  '/blog/the-mc-hub-ai-speech-analysis-microservice',
  '/blog/job-finder-team-leadership-git-flow-jwt-security',
  '/blog/fpt-software-internship-outsystems-lowcode-vs-highcode-architecture',
  '/blog/threadlearn-javascript-concurrency-bugs',
];

function getUrl(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout: 15000 }, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error(`Timeout GET ${url}`));
    });
  });
}

function postJson(url, payload) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const parsed = new URL(url);
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: 443,
        path: parsed.pathname + parsed.search,
        method: 'POST',
        timeout: 15000,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => resolve({ status: res.statusCode, body }));
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error(`Timeout POST ${url}`));
    });
    req.write(data);
    req.end();
  });
}

(async () => {
  const ts = Date.now();
  let failures = 0;

  // 1. Check verification files & sitemap
  const assetChecks = [
    { path: `/googlec61d35b6885120cd.html?_t=${ts}`, expect: 'google-site-verification: googlec61d35b6885120cd.html' },
    { path: `/${INDEXNOW_KEY}.txt?_t=${ts}`, expect: INDEXNOW_KEY },
    { path: `/sitemap.xml?_t=${ts}`, expect: '<loc>https://www.letritrung.id.vn/</loc>' },
  ];

  for (const check of assetChecks) {
    const res = await getUrl(`${BASE}${check.path}`);
    const ok = res.status === 200 && res.body.includes(check.expect);
    console.log(`[CHECK] ${check.path.split('?')[0]} -> HTTP ${res.status} | match=${ok}`);
    if (!ok) failures++;
  }

  // 2. Check sample routes for exact canonical + non-empty pre-rendered #root
  const sampleRoutes = [
    '/',
    '/about',
    '/projects',
    '/projects/26',
    '/resume',
    '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation',
  ];

  for (const r of sampleRoutes) {
    const res = await getUrl(`${BASE}${r}?_t=${ts}`);
    const expectedCanonical = `${BASE}${r}`;
    const hasCanonical = res.body.includes(`rel="canonical" href="${expectedCanonical}"`);
    const hasPrerenderRoot = res.body.includes('data-seo-prerender="true"');
    const hasFaq = res.body.includes('"@type": "FAQPage"') || res.body.includes('"@type":"FAQPage"');
    console.log(
      `[ROUTE] ${r} -> HTTP ${res.status} | canonical=${hasCanonical} | root=${hasPrerenderRoot} | faq=${hasFaq}`
    );
    if (res.status !== 200 || !hasCanonical || !hasPrerenderRoot) {
      failures++;
    }
  }

  if (failures > 0) {
    console.error(`[ERROR] ${failures} live verification check(s) failed.`);
    process.exit(1);
  }

  // 3. Submit all 21 canonical URLs to IndexNow (Bing, Copilot, DuckDuckGo, Yandex, Naver)
  const indexNowPayload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${BASE}/${INDEXNOW_KEY}.txt`,
    urlList: ROUTES.map((r) => `${BASE}${r}`),
  };

  for (const endpoint of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']) {
    try {
      const resp = await postJson(endpoint, indexNowPayload);
      console.log(`[INDEXNOW] ${endpoint} -> HTTP ${resp.status} ${resp.body ? `(${resp.body.slice(0, 120)})` : '(OK)'}`);
    } catch (err) {
      console.warn(`[INDEXNOW WARN] ${endpoint} -> ${err.message}`);
    }
  }

  console.log(`[DONE] Verified live SEO assets/routes and pinged IndexNow for ${ROUTES.length} URLs.`);
})();
