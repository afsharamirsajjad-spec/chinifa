// SEO Pages CMS API for Chinifa: Create, Edit, Delete, List & Render SEO pages in PostgreSQL
const { pool, initDb, cors, parseBody } = require("./db");
const { verifyAdminToken } = require("./admin");

let tableReady = false;
async function ensurePagesTable() {
  if (!pool) return false;
  await initDb();
  if (tableReady) return true;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS public.chinifa_seo_pages (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      h1 TEXT NOT NULL,
      eyebrow TEXT DEFAULT '',
      category TEXT DEFAULT 'china',
      meta_description TEXT DEFAULT '',
      keywords TEXT DEFAULT '',
      content_html TEXT DEFAULT '',
      faqs_json JSONB DEFAULT '[]'::jsonb,
      published BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );
  `);
  tableReady = true;
  return true;
}

function escHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanSlug(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-z0-9\-\/]/g, "-")
    .replace(/-+/g, "-")
    .replace(/\/+/g, "/");
}

function renderPageHtml(page) {
  const slug = page.slug;
  const canonical = `https://www.chinifarsi.ir/p/${slug}`;
  const title = escHtml(page.title);
  const h1 = escHtml(page.h1 || page.title);
  const eyebrow = escHtml(page.eyebrow || "راهنمای جامع چینی‌فارسی");
  const desc = escHtml(page.meta_description || "");
  const kw = escHtml(page.keywords || "");
  const faqs = Array.isArray(page.faqs_json) ? page.faqs_json : [];
  const pubDate = (page.created_at ? new Date(page.created_at) : new Date()).toISOString().slice(0, 10);
  const modDate = (page.updated_at ? new Date(page.updated_at) : new Date()).toISOString().slice(0, 10);

  const graph = [
    {
      "@type": "Article",
      headline: page.h1 || page.title,
      description: page.meta_description || "",
      inLanguage: "fa-IR",
      datePublished: pubDate,
      dateModified: modDate,
      mainEntityOfPage: canonical,
      image: "https://www.chinifarsi.ir/assets/app-icon.png",
      author: { "@type": "Organization", name: "چینی‌فارسی (chinifarsi)" },
      publisher: { "@id": "https://www.chinifarsi.ir/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "صفحه اصلی", item: "https://www.chinifarsi.ir/" },
        { "@type": "ListItem", position: 2, name: page.h1 || page.title, item: canonical },
      ],
    },
  ];
  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs
        .filter((f) => f && f.q && f.a)
        .map((f) => ({
          "@type": "Question",
          name: String(f.q),
          acceptedAnswer: { "@type": "Answer", text: String(f.a) },
        })),
    });
  }

  const faqHtml = faqs.length
    ? `<h2>سوالات متداول</h2><div class="g-faq">${faqs
        .filter((f) => f && f.q && f.a)
        .map((f) => `<details><summary>${escHtml(f.q)}</summary><p>${escHtml(f.a)}</p></details>`)
        .join("")}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${title} | chinifarsi</title>
  <meta name="description" content="${desc}">
  <meta name="keywords" content="${kw}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#10B981">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/icon-48.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icon-192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="fa_IR">
  <meta property="og:site_name" content="چینی‌فارسی (chinifarsi)">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://www.chinifarsi.ir/assets/app-icon.png">
  <link rel="preload" as="font" type="font/woff2" href="/assets/Vazirmatn-Variable.woff2" crossorigin>
  <link rel="stylesheet" href="/assets/guides.css">
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
</head>
<body>
  <header class="g-header">
    <div class="container g-header-inner">
      <a href="/" class="g-brand">
        <img src="/assets/icon-96.png" alt="لوگوی چینی‌فارسی" width="38" height="38">
        <div>
          <div style="font-size:16px;line-height:1.2;">چینی‌فارسی</div>
          <div style="font-size:11px;color:var(--leaf);">chinifarsi · راهنمای تخصصی</div>
        </div>
      </a>
      <nav class="g-nav" aria-label="منوی راهنماها">
        <a href="/china">چین‌شناسی</a>
        <a href="/exams">آزمون‌ها</a>
        <a href="/universities">دانشگاه‌ها</a>
        <a href="/scholarships">بورسیه</a>
        <a href="/hsk">آزمون HSK</a>
        <a href="/app/index.html?v=250" class="btn-pill btn-sage">ورود به وب‌اپ</a>
      </nav>
    </div>
  </header>

  <section class="g-hero">
    <div class="container">
      <div class="g-breadcrumb"><a href="/">صفحه اصلی</a> &lsaquo; ${h1}</div>
      <span class="g-eyebrow">${eyebrow}</span>
      <h1>${h1}</h1>
      <p>${desc}</p>
    </div>
  </section>

  <main class="container g-layout">
    <article class="g-article">
      ${page.content_html || ""}
      ${faqHtml}
      <div class="g-cta-box">
        <h3>یادگیری زبان چینی را با وب‌اپلیکیشن چینی‌فا شروع کنید</h3>
        <p>دسترسی رایگان به ۱۵ درس HSK 1، تلفظ بومی، رسم کاراکتر و تمرین‌های تعاملی.</p>
        <div class="g-cta-actions">
          <a href="/app/index.html?v=250" class="btn-pill btn-sage">ورود به وب‌اپ chinifa ←</a>
          <a href="/Chinifa.apk" download class="btn-pill btn-outline">دانلود نسخه اندروید</a>
        </div>
      </div>
    </article>

    <aside class="g-sidebar">
      <div class="g-side-card">
        <h3>بخش‌های اصلی سایت</h3>
        <ul class="g-side-links">
          <li><a href="/china">🇨🇳 چین‌شناسی جامع</a></li>
          <li><a href="/exams">📝 آزمون‌های زبان و دانشگاه چین</a></li>
          <li><a href="/hsk">🎯 راهنمای کامل آزمون HSK</a></li>
          <li><a href="/universities">🎓 برترین دانشگاه‌های چین</a></li>
          <li><a href="/scholarships">🏅 راهنمای بورسیه‌های چین</a></li>
          <li><a href="/index-page">📑 فهرست کامل سایت (Index)</a></li>
        </ul>
      </div>
    </aside>
  </main>

  <footer class="g-footer">
    <div class="container">© ۲۰۲۶ <a href="/">chinifarsi (چینی‌فارسی)</a> · اپلیکیشن chinifa · <a href="/index-page">فهرست کامل (Index)</a></div>
  </footer>
</body>
</html>`;
}

module.exports = async function (req, res) {
  cors(req, res, "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const q = req.query || {};
  const body = parseBody(req);
  const action = String(q.action || body.action || "").trim();

  try {
    if (!pool) return res.status(503).json({ ok: false, error: "db-unavailable" });
    await ensurePagesTable();

    // Public: Render page HTML by slug
    if (action === "render") {
      const slug = cleanSlug(q.slug || "");
      if (!slug) return res.status(404).send("Not found");
      const r = await pool.query(`SELECT * FROM public.chinifa_seo_pages WHERE slug = $1 LIMIT 1`, [slug]);
      const page = r.rows[0];
      if (!page || (!page.published && !verifyAdminToken(req))) {
        return res.status(404).send("<!DOCTYPE html><html lang='fa' dir='rtl'><meta charset='UTF-8'><title>صفحه پیدا نشد | chinifarsi</title><body style='font-family:sans-serif;text-align:center;padding:60px'><h1>صفحه مورد نظر پیدا نشد (404)</h1><p><a href='/'>بازگشت به صفحه اصلی چینی‌فارسی</a></p></body></html>");
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
      return res.status(200).send(renderPageHtml(page));
    }

    // Public: List published custom pages
    if (action === "list-public") {
      const r = await pool.query(
        `SELECT slug, title, h1, eyebrow, category, meta_description, updated_at FROM public.chinifa_seo_pages WHERE published = true ORDER BY updated_at DESC LIMIT 200`
      );
      return res.status(200).json({ ok: true, pages: r.rows });
    }

    // Public: Dynamic Sitemap XML (static routes + published CMS pages)
    if (action === "sitemap") {
      const staticUrls = [
        ["/", "1.0"], ["/index-page", "0.9"], ["/china", "0.9"], ["/exams", "0.9"],
        ["/exams/hsk-register", "0.8"], ["/exams/hsk-1-2", "0.8"], ["/exams/hsk-3-4", "0.8"],
        ["/exams/hsk-5-6", "0.8"], ["/exams/hskk", "0.8"], ["/exams/bct-yct-university", "0.8"],
        ["/universities", "0.9"], ["/universities/top", "0.8"], ["/universities/medicine-mbbs", "0.8"],
        ["/universities/engineering-ai", "0.8"], ["/universities/csc-cis", "0.8"],
        ["/universities/living-costs", "0.8"], ["/universities/student-visa", "0.8"],
        ["/universities/tsinghua", "0.8"], ["/universities/peking", "0.8"], ["/universities/fudan", "0.8"],
        ["/universities/sjtu", "0.8"], ["/universities/zhejiang", "0.8"], ["/universities/ustc", "0.8"],
        ["/universities/nanjing", "0.8"], ["/universities/wuhan", "0.8"], ["/universities/hit", "0.8"],
        ["/universities/blcu", "0.8"], ["/scholarships", "0.9"], ["/scholarships/confucius", "0.8"],
        ["/hsk", "0.9"], ["/learn-chinese", "0.9"], ["/app/", "0.9"]
      ];
      let dynamicRows = [];
      try {
        const r = await pool.query(`SELECT slug, updated_at FROM public.chinifa_seo_pages WHERE published = true ORDER BY updated_at DESC LIMIT 500`);
        dynamicRows = r.rows || [];
      } catch (_) {}
      const today = new Date().toISOString().slice(0, 10);
      const xmlItems = staticUrls.map(([u, pr]) =>
        `  <url><loc>https://www.chinifarsi.ir${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${pr}</priority></url>`
      ).concat(dynamicRows.map((p) => {
        const lm = (p.updated_at ? new Date(p.updated_at) : new Date()).toISOString().slice(0, 10);
        return `  <url><loc>https://www.chinifarsi.ir/p/${encodeURI(p.slug)}</loc><lastmod>${lm}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
      }));
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
      return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlItems.join("\n")}\n</urlset>`);
    }

    // Admin actions require valid cfa.* Bearer token
    const admin = verifyAdminToken(req);
    if (!admin) return res.status(401).json({ ok: false, error: "unauthorized" });

    if (action === "admin-list") {
      const r = await pool.query(`SELECT * FROM public.chinifa_seo_pages ORDER BY updated_at DESC LIMIT 500`);
      return res.status(200).json({ ok: true, pages: r.rows });
    }

    if (action === "create") {
      const slug = cleanSlug(body.slug);
      const title = String(body.title || "").trim();
      const h1 = String(body.h1 || title).trim();
      if (!slug || !title) return res.status(400).json({ ok: false, error: "missing-slug-or-title" });
      const faqs = Array.isArray(body.faqs_json) ? body.faqs_json : [];
      const r = await pool.query(
        `INSERT INTO public.chinifa_seo_pages (slug, title, h1, eyebrow, category, meta_description, keywords, content_html, faqs_json, published)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
        [
          slug,
          title,
          h1,
          String(body.eyebrow || "").trim(),
          String(body.category || "china").trim(),
          String(body.meta_description || "").trim(),
          String(body.keywords || "").trim(),
          String(body.content_html || ""),
          JSON.stringify(faqs),
          body.published !== false,
        ]
      );
      return res.status(200).json({ ok: true, page: r.rows[0] });
    }

    if (action === "update") {
      const id = Number(body.id);
      const slug = cleanSlug(body.slug);
      const title = String(body.title || "").trim();
      const h1 = String(body.h1 || title).trim();
      if (!id || !slug || !title) return res.status(400).json({ ok: false, error: "missing-fields" });
      const faqs = Array.isArray(body.faqs_json) ? body.faqs_json : [];
      const r = await pool.query(
        `UPDATE public.chinifa_seo_pages
         SET slug=$1, title=$2, h1=$3, eyebrow=$4, category=$5, meta_description=$6, keywords=$7, content_html=$8, faqs_json=$9, published=$10, updated_at=now()
         WHERE id=$11 RETURNING *`,
        [
          slug,
          title,
          h1,
          String(body.eyebrow || "").trim(),
          String(body.category || "china").trim(),
          String(body.meta_description || "").trim(),
          String(body.keywords || "").trim(),
          String(body.content_html || ""),
          JSON.stringify(faqs),
          body.published !== false,
          id,
        ]
      );
      if (!r.rows[0]) return res.status(404).json({ ok: false, error: "not-found" });
      return res.status(200).json({ ok: true, page: r.rows[0] });
    }

    if (action === "delete") {
      const id = Number(body.id || q.id);
      if (!id) return res.status(400).json({ ok: false, error: "missing-id" });
      await pool.query(`DELETE FROM public.chinifa_seo_pages WHERE id = $1`, [id]);
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ ok: false, error: "unknown-action" });
  } catch (err) {
    console.error("[api/pages] error:", err);
    if (String(err.message || "").includes("duplicate key")) {
      return res.status(409).json({ ok: false, error: "duplicate-slug" });
    }
    return res.status(500).json({ ok: false, error: err.message || "server-error" });
  }
};
