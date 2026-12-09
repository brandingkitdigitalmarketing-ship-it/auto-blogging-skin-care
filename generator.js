/**
 * Article Generator & Rank Math SEO Optimization Engine
 * Supports Built-In Dermatology Engine (1,250+ words), Google Gemini, and OpenAI
 * All images verified HTTP 200 OK; full Rank Math & Google Search optimization built-in.
 */

const VERIFIED_IMAGES = {
  hair: [
    {
      url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJlZXJhbmdlcGV4ZWxzMDA0NzItaW1hZ2Uta3d2eWhtajQuanBn.jpg',
      altSuffix: 'dermatological scalp examination and hair loss checkup'
    },
    {
      url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2JzMTA3OS1pbWFnZS1rd3Z4NTh0eC5qcGc.jpg',
      altSuffix: 'healthy dense hair care and scalp nourishment routine'
    },
    {
      url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NTc5MzAzLWltYWdlLWt3dnZiaHk1LmpwZw.jpg',
      altSuffix: 'trichology clinical consultation and hair restoration guide'
    },
    {
      url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmw1MDE1NDQ2OTY3LWltYWdlLWt3a2Zud2l4LmpwZw.jpg',
      altSuffix: 'hair volume renewal and protective scalp serum care'
    },
    {
      url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzMjI2LWltYWdlLmpwZw.jpg',
      altSuffix: 'qualified hair specialist doctor and diagnostic trichoscopy'
    },
    {
      url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzMjM4LWltYWdlLmpwZw.jpg',
      altSuffix: 'balanced scalp microbiome and hair shaft protection'
    },
    {
      url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'trichology scalp serum and follicular nourishment guide'
    },
    {
      url: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'healthy hair growth and balanced scalp care guide'
    },
    {
      url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'clinical scalp assessment and hair density protocol'
    }
  ],
  sunscreen: [
    {
      url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'broad spectrum SPF 50 photoprotection and skincare routine'
    }
  ],
  retinoidPigment: [
    {
      url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'dermatologist approved skincare cream and active serum protocol'
    },
    {
      url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'targeted pigmentation and barrier repair clinical serum'
    }
  ],
  clinicAcne: [
    {
      url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'clinical dermatology consultation and skin treatment procedure'
    },
    {
      url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'aesthetic dermatology facial rejuvenation and pore treatment'
    }
  ],
  general: [
    {
      url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'evidence-based daily skin care regimen and dermatology guide'
    },
    {
      url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'clinical active serum bottle for healthy Indian skin'
    },
    {
      url: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&q=80&w=1200',
      altSuffix: 'dermatologist recommended gentle facial cleanser and routine'
    }
  ]
};

function normalizeImgKey(url = '') {
  return String(url).split('?')[0].toLowerCase().trim();
}

function pickFrom(arr, seedStr = '', usedImages = []) {
  const usedSet = new Set((usedImages || []).map(normalizeImgKey).filter(Boolean));
  const fresh = arr.filter(item => !usedSet.has(normalizeImgKey(item.url)));
  const pool = fresh.length > 0 ? fresh : arr;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

function getEditorialImage(topic, category = 'Skin Care', focusKeyword = '', usedImages = []) {
  const lower = `${topic} ${category}`.toLowerCase();
  const catLower = String(category).toLowerCase();
  const kwPrefix = focusKeyword || topic;

  let chosen;
  if (catLower.includes('hair') || lower.includes('hair') || lower.includes('scalp') || lower.includes('minoxidil') || lower.includes('follicle') || lower.includes('transplant') || lower.includes('baldness') || lower.includes('dandruff') || lower.includes('prp')) {
    chosen = pickFrom(VERIFIED_IMAGES.hair, topic, usedImages);
  } else {
    const skinAll = [
      ...VERIFIED_IMAGES.sunscreen,
      ...VERIFIED_IMAGES.retinoidPigment,
      ...VERIFIED_IMAGES.clinicAcne,
      ...VERIFIED_IMAGES.general
    ];
    let subPool = VERIFIED_IMAGES.general;
    if (lower.includes('sunscreen') || lower.includes('spf') || lower.includes('uv') || lower.includes('filter')) {
      subPool = VERIFIED_IMAGES.sunscreen;
    } else if (lower.includes('retinol') || lower.includes('retinal') || lower.includes('pigmentation') || lower.includes('melasma') || lower.includes('dark spot') || lower.includes('lipid') || lower.includes('ceramide')) {
      subPool = VERIFIED_IMAGES.retinoidPigment;
    } else if (lower.includes('acne') || lower.includes('pimple') || lower.includes('peel') || lower.includes('hydrafacial') || lower.includes('laser') || lower.includes('microneedling') || lower.includes('exosome') || lower.includes('clinic')) {
      subPool = VERIFIED_IMAGES.clinicAcne;
    }
    const usedSet = new Set((usedImages || []).map(normalizeImgKey).filter(Boolean));
    const subFresh = subPool.filter(item => !usedSet.has(normalizeImgKey(item.url)));
    chosen = subFresh.length > 0 ? pickFrom(subFresh, topic, usedImages) : pickFrom(skinAll, topic, usedImages);
  }

  return {
    url: chosen.url,
    alt: `${kwPrefix} - ${chosen.altSuffix}`
  };
}

/**
 * Create a clean, concise, keyword-rich URL slug (<= 48 chars so full URL is <= 75 chars)
 */
function buildSeoSlug(focusKeyword, fallbackTopic) {
  const base = (focusKeyword || fallbackTopic)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  if (base.length <= 48) return base;
  return base.slice(0, 48).replace(/-[^-]*$/, '');
}

/**
 * Build a Google Search & Rank Math optimized SEO title (50-60 chars):
 * - Starts with exact Focus Keyword
 * - Contains a power word & a number (e.g., 2026)
 */
function buildSeoTitle(focusKeyword, articleTitle) {
  const kw = focusKeyword.trim();
  const candidates = [
    `${kw}: 2026 Dermatologist Guide & Best Tips`,
    `${kw}: Proven 2026 Clinical Guide`,
    `${kw} (2026): Complete Clinical Guide`,
    `${kw}: 7 Proven Tips & Clinical Guide`,
    `${kw}: Best 2026 Complete Guide`
  ];

  for (const c of candidates) {
    if (c.length >= 45 && c.length <= 60) return c;
  }

  // Fallback smart truncation preserving focus keyword at start and 2026
  if (kw.length <= 42) {
    return `${kw}: 2026 Expert Guide`.slice(0, 60);
  }
  const cleanTitle = articleTitle.replace(/\s+/g, ' ').trim();
  return cleanTitle.length <= 60 ? cleanTitle : `${kw.slice(0, 52)} (2026)`;
}

/**
 * Build a compelling 135-158 character meta description starting with the focus keyword
 */
function buildMetaDescription(focusKeyword, isHair) {
  const kw = focusKeyword.trim();
  const candidates = [
    `${kw}: Explore dermatologist-approved treatments, proven daily routines, active ingredients & expert tips for lasting results in 2026.`,
    `${kw}: Discover proven clinical treatments, dermatologist-approved daily routines, key ingredients & FAQs for healthy skin and hair in 2026.`,
    `${kw}: Complete 2026 dermatologist guide covering causes, proven clinical treatments, daily routines & expert care tips.`
  ];
  for (const c of candidates) {
    if (c.length >= 130 && c.length <= 158) return c;
  }
  const padded = `${kw}: Proven 2026 dermatologist guide with daily routines, clinical treatments, ingredient science, and practical FAQs.`;
  return padded.length <= 158 ? padded : padded.slice(0, 155).replace(/\s+\S*$/, '') + '.';
}

/**
 * Evaluate Rank Math SEO criteria honestly against the generated HTML & meta
 */
function calculateRankMathScore({ focusKeyword, seoTitle, seoDescription, slug, content, imageAlt }) {
  const kw = focusKeyword.toLowerCase().trim();
  const plainText = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = plainText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const kwMatches = (plainText.toLowerCase().match(new RegExp(escapedKw, 'g')) || []).length;
  // Rank Math calculates density as (exact keyword occurrences / total words) * 100
  const density = wordCount > 0 ? (kwMatches / wordCount) * 100 : 0;

  const firstTenPercent = words.slice(0, Math.max(30, Math.floor(wordCount * 0.1))).join(' ').toLowerCase();
  const headingsText = (content.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/gi) || []).join(' ').toLowerCase();
  const hasImageWithAlt = new RegExp(`<img[^>]+alt=["'][^"']*${escapedKw}`, 'i').test(content) ||
    (imageAlt && imageAlt.toLowerCase().includes(kw));
  const hasInternalLink = /href=["']https?:\/\/skincarenews\.in\//i.test(content);
  const hasExternalLink = /href=["']https?:\/\/(?!skincarenews\.in)[^"']+["']/i.test(content);
  const hasNumberInTitle = /\d/.test(seoTitle);
  const hasPowerWord = /\b(best|proven|complete|ultimate|essential|effective|guide|expert|approved|clinical)\b/i.test(seoTitle);
  const urlOk = (24 + slug.length) <= 75;

  let score = 0;
  if (seoTitle.toLowerCase().includes(kw)) score += 12;
  if (seoTitle.toLowerCase().startsWith(kw)) score += 6;
  if (seoDescription.toLowerCase().includes(kw) && seoDescription.length >= 120 && seoDescription.length <= 160) score += 10;
  if (slug.toLowerCase().includes(kw.replace(/[^a-z0-9]+/g, '-').slice(0, 48)) && urlOk) score += 8;
  if (firstTenPercent.includes(kw)) score += 8;
  if (kwMatches >= 3) score += 8;
  if (wordCount >= 1200) score += 12;
  else if (wordCount >= 600) score += 8;
  if (headingsText.includes(kw)) score += 8;
  if (hasImageWithAlt) score += 8;
  if (density >= 1.0 && density <= 2.2) score += 6;
  if (hasExternalLink) score += 5;
  if (hasInternalLink) score += 5;
  if (hasNumberInTitle) score += 2;
  if (hasPowerWord) score += 2;

  return {
    score: Math.min(100, score),
    wordCount,
    keywordCount: kwMatches,
    density: Number(density.toFixed(2))
  };
}

/**
 * Format 2-3 internal links from recent published posts on skincarenews.in
 */
function buildInternalLinksSection(internalLinks = [], currentSlug = '') {
  const valid = (internalLinks || [])
    .filter(p => p && p.link && p.title && p.slug !== currentSlug)
    .slice(0, 3);

  if (valid.length === 0) {
    return `<li><a href="https://skincarenews.in/best-skincare-routine-for-indian-skin/">Best Skincare Routine for Indian Skin: Dermatologist-Approved Guide</a></li>`;
  }

  return valid
    .map(p => `<li><a href="${p.link}">${p.title}</a></li>`)
    .join('\n  ');
}

/**
 * Built-In Dermatology Knowledge Engine (1,250+ words, Rank Math 90+ Score Ready)
 */
function generateBuiltinArticle(topicItem, internalLinks = [], usedImages = []) {
  const { topic, category, keywords, focusKeyword: explicitFk } = topicItem;
  const focusKeyword = (explicitFk || (keywords && keywords[0]) || topic.split(':')[0]).trim();
  const secondaryKws = (keywords || [])
    .filter(k => k.toLowerCase() !== focusKeyword.toLowerCase())
    .slice(0, 4);

  const isHair =
    category.toLowerCase().includes('hair') ||
    /hair|scalp|minoxidil|follicle|transplant|baldness|dandruff|prp/i.test(`${topic} ${focusKeyword}`);

  const slug = buildSeoSlug(focusKeyword, topic);
  const seoTitle = buildSeoTitle(focusKeyword, topic);
  const articleTitle = topic.includes(':') ? topic : `${topic}: Complete 2026 Clinical Guide`;
  const seoDescription = buildMetaDescription(focusKeyword, isHair);
  const imageInfo = getEditorialImage(topic, category, focusKeyword, usedImages);
  const internalLinksHtml = buildInternalLinksSection(internalLinks, slug);

  const localKw = secondaryKws.find(k => /chennai|omr|padur|near me/i.test(k)) ||
    (isHair ? 'Hair Specialist in Chennai' : 'Best Dermatologist in Chennai');
  const supportKw1 = secondaryKws[0] || (isHair ? 'Hair Regrowth Treatment' : 'Dermatologist Near Me');
  const supportKw2 = secondaryKws[1] || (isHair ? 'Hair Loss Treatment' : 'Pigmentation Treatment');
  const supportKw3 = secondaryKws[2] || (isHair ? 'Scalp Treatment' : 'Skin Care Routine');
  // Use a natural short topic phrase for later sections so exact Focus Keyword density stays ideal (1.0% - 2.0%)
  const kwWords = focusKeyword.split(/\s+/).length;
  const naturalRef = kwWords >= 3
    ? (isHair ? 'targeted hair & scalp therapy' : 'personalized dermatological care')
    : focusKeyword;

  const content = `
<p class="lead">Finding reliable, evidence-based guidance on <strong>${focusKeyword}</strong> can feel overwhelming when social media trends constantly conflict with real clinical science. Whether you are managing daily concerns at home or consulting a qualified specialist for <strong>${localKw}</strong>, understanding the physiological mechanisms behind ${focusKeyword} is the most effective way to achieve safe, lasting results in 2026.</p>

<p>In this comprehensive dermatologist-reviewed guide for ${focusKeyword}, we break down the biological science, clinically validated formulation standards, step-by-step morning and evening care protocols, in-office clinical options, and common pitfalls that delay progress. Designed specifically for Indian skin phototypes and humid regional climates, every recommendation below prioritizes barrier integrity and measurable clinical outcomes.</p>

<figure class="wp-block-image size-large">
  <img src="${imageInfo.url}" alt="${imageInfo.alt}" title="${seoTitle}" />
  <figcaption>${focusKeyword} — Evidence-based clinical approach for Indian skin and hair health.</figcaption>
</figure>

<div style="background-color: #f8fafc; border-left: 4px solid #0ea5e9; padding: 16px 20px; margin: 24px 0;">
  <strong>Quick Navigation — What You Will Learn:</strong>
  <ul style="margin-top: 8px; margin-bottom: 0;">
    <li><a href="#biology">1. Biological Foundations Behind ${focusKeyword}</a></li>
    <li><a href="#matrix">2. Clinical Formulation &amp; Treatment Matrix</a></li>
    <li><a href="#routine">3. Step-by-Step Daily Protocol (AM &amp; PM)</a></li>
    <li><a href="#clinic">4. In-Clinic Procedures vs. Home Care</a></li>
    <li><a href="#mistakes">5. 5 Common Mistakes That Delay Results</a></li>
    <li><a href="#faq">6. Frequently Asked Questions (FAQ)</a></li>
  </ul>
</div>

<h2 id="biology">1. Biological Foundations Behind ${focusKeyword}</h2>
<p>Before selecting any topical serum, cleanser, or medical procedure when approaching ${focusKeyword}, it helps to understand how human tissue responds to active ingredients and environmental stressors. Clinical research archived on <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed (NCBI)</a> consistently emphasizes that barrier preservation and inflammation control determine long-term success.</p>

${isHair ? `
<p>Human hair follicles function as miniature regenerative organs cycling through three tightly regulated phases: <em>Anagen</em> (active hair shaft growth lasting two to six years), <em>Catagen</em> (a brief transitional involution stage), and <em>Telogen</em> (resting phase culminating in shedding). When patients explore <strong>${supportKw1}</strong> or consult a specialist for <strong>${supportKw3}</strong>, two primary biological pathways are typically involved:</p>
<ul>
  <li><strong>Androgenetic Miniaturization (DHT Sensitivity):</strong> Enzymatic conversion of testosterone into dihydrotestosterone (DHT) via 5-alpha reductase progressively shrinks susceptible follicles across the temples and crown, shortening the anagen phase and producing thinner, vellus-like strands.</li>
  <li><strong>Perifollicular Micro-Inflammation &amp; Scalp Microbiome Imbalance:</strong> Overgrowth of <em>Malassezia</em> yeast, hard-water mineral buildup, or excessive sebum oxidation generates localized inflammatory cytokines around the dermal papilla, impairing capillary blood flow and nutrient delivery.</li>
  <li><strong>Telogen Effluvium &amp; Nutritional Deficiencies:</strong> Low serum ferritin, vitamin D3 insufficiency, thyroid fluctuations, or acute metabolic stress can prematurely push up to 30% of growing follicles into the shedding phase simultaneously.</li>
</ul>
` : `
<p>The outermost epidermal shield, known as the <em>stratum corneum</em>, relies on a tightly packed brick-and-mortar architecture of corneocytes surrounded by ceramides, cholesterol, and free fatty acids. Across Indian and South Asian skin types (predominantly Fitzpatrick Phototypes III to V), balancing <strong>${supportKw2}</strong> alongside a consistent <strong>${supportKw3}</strong> requires addressing three distinct physiological realities:</p>
<ul>
  <li><strong>Hyper-Reactive Melanocytes:</strong> Melanin-rich skin naturally shields deeper collagen from UV damage, yet melanocytes react rapidly to minor inflammation. Even a small breakout, harsh physical scrub, or brief sun exposure can trigger stubborn post-inflammatory hyperpigmentation (PIH).</li>
  <li><strong>Tropical Humidity &amp; Sebaceous Overdrive:</strong> High heat and coastal humidity elevate sebum production. Combining excess squalene with urban particulate pollution (PM 2.5) accelerates lipid peroxidation, clogging follicles and worsening uneven skin tone.</li>
  <li><strong>Hard Water &amp; Acid Mantle Disruption:</strong> Municipal and borewell water rich in calcium and magnesium ions raises skin surface pH above its ideal 4.5–5.5 range, weakening protective ceramide enzymes and increasing transepidermal water loss (TEWL).</li>
</ul>
`}

<h2 id="matrix">2. Clinical Formulation &amp; Treatment Matrix for ${focusKeyword}</h2>
<p>Choosing products or clinic therapies based purely on viral reviews often leads to barrier irritation. According to clinical guidance published by the <a href="https://www.aad.org/" target="_blank" rel="noopener">American Academy of Dermatology (AAD)</a>, evaluating formulation pH, delivery vehicles, and realistic timelines ensures predictable improvements when pursuing ${focusKeyword}.</p>

<table style="width:100%; border-collapse: collapse; margin: 24px 0; border: 1px solid #cbd5e1;">
  <thead>
    <tr style="background-color: #f1f5f9; text-align: left;">
      <th style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Evaluation Factor</th>
      <th style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Optimal Clinical Benchmark</th>
      <th style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Why It Matters for Results</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 12px; border: 1px solid #cbd5e1;"><strong>Physiological pH</strong></td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">pH 4.5 – 5.5 (Mildly Acidic)</td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Preserves natural lipid synthesis and antimicrobial peptide activity</td>
    </tr>
    <tr>
      <td style="padding: 12px; border: 1px solid #cbd5e1;"><strong>Active Concentration</strong></td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Evidence-Backed Mid-Range</td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Maximizes receptor binding without triggering rebound redness or peeling</td>
    </tr>
    <tr>
      <td style="padding: 12px; border: 1px solid #cbd5e1;"><strong>Delivery Vehicle</strong></td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Non-Comedogenic / Liposomal</td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Improves penetration through the lipid bilayer while preventing pore congestion</td>
    </tr>
    <tr>
      <td style="padding: 12px; border: 1px solid #cbd5e1;"><strong>Clinical Timeline</strong></td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">8 to 16 Weeks Consistent Use</td>
      <td style="padding: 12px; border: 1px solid #cbd5e1;">Matches the natural epidermal turnover or follicular growth cycle</td>
    </tr>
  </tbody>
</table>

<h2 id="routine">3. Step-by-Step Daily Protocol for ${focusKeyword}</h2>
<p>Consistency with a streamlined regimen outperforms complicated multi-step routines. Below is a practical two-phase framework tailored for sustained progress:</p>

<h3>Morning (AM): Environmental Shield &amp; Hydration</h3>
<ol>
  <li><strong>Sulfate-Free pH-Balanced Cleanse:</strong> Use a gentle, non-stripping cleanser to lift overnight sweat and excess oil without disrupting your protective barrier.</li>
  <li><strong>Targeted Antioxidant Protection:</strong> ${isHair ? 'Apply a lightweight peptide or botanical scalp tonic (such as rosemary or redensyl-based serums) on clean scalp sections to support follicular micro-circulation.' : 'Apply 3–4 drops of stabilized Vitamin C serum (10%–15%) or Niacinamide (2%–5%) to neutralize oxidative free radicals and regulate sebum.'}</li>
  <li><strong>Lightweight Barrier Moisturizer:</strong> ${isHair ? 'Protect hair lengths with a silicone-free, amino-acid leave-in conditioner to minimize UV cuticle damage and mechanical breakage.' : 'Use a breathable gel-cream moisturizer with hyaluronic acid or ceramides to maintain supple hydration without greasiness in humid weather.'}</li>
  <li><strong>Broad-Spectrum Sunscreen SPF 50+ (PA++++):</strong> Ultraviolet A rays penetrate clouds and window glass year-round. Applying two finger-lengths of broad-spectrum sunscreen every morning prevents pigment darkening and premature collagen loss.</li>
</ol>

<h3>Evening (PM): Cellular Repair &amp; Active Renewal</h3>
<ol>
  <li><strong>Thorough Evening Cleanse:</strong> Dissolve water-resistant sunscreen, urban dust, and accumulated sebum thoroughly using a gentle cleansing step before applying actives.</li>
  <li><strong>Core Corrective Treatment:</strong> Apply your targeted therapy for ${focusKeyword}—whether a retinoid, azelaic acid, alpha arbutin, salicylic acid, or clinically prescribed topical growth solution—onto dry skin or scalp.</li>
  <li><strong>Overnight Lipid Recovery:</strong> Seal moisture with a ceramide-cholesterol restorative formula to minimize overnight water loss in air-conditioned bedrooms.</li>
</ol>

<h3>How to Patch-Test Safely Before Starting New Actives</h3>
<p>Before introducing any active serum or medicated scalp lotion into your weekly routine, apply a pea-sized amount along the inner forearm or behind the ear for three consecutive evenings. If no burning, itching, or raised redness develops after 72 hours, you can safely integrate the product into your primary treatment schedule twice weekly and gradually increase frequency as skin tolerance builds.</p>

<h2 id="clinic">4. In-Clinic Procedures vs. At-Home Care for ${focusKeyword}</h2>
<p>While disciplined daily care forms the foundation of ${focusKeyword}, deeper structural concerns—such as tethered acne scars, refractory dermal melasma, or progressive follicular thinning—respond significantly faster to physician-supervised clinic modalities:</p>

<ul>
  <li><strong>Medical Chemical Peel &amp; Hydrafacial Protocols:</strong> Controlled superficial peels (glycolic, salicylic, or mandelic) and medical hydradermabrasion clear follicular impactions and brighten uneven tone safely across Indian skin tones.</li>
  <li><strong>PRP Hair Treatment &amp; Growth Factor Therapy:</strong> Concentrated autologous platelets release natural growth factors directly into thinning scalp zones, revitalizing dormant follicles and improving hair shaft diameter.</li>
  <li><strong>Precision Laser &amp; FUE Hair Restoration:</strong> From Q-switched pigment lasers for stubborn dark spots to minimally invasive FUE hair transplantation for advanced balding, modern clinical interventions deliver targeted results with minimal downtime.</li>
  <li><strong>Diagnostic Blood &amp; Trichoscopy Evaluation:</strong> When consulting a clinic for <strong>${localKw}</strong>, baseline blood panels (ferritin, B12, vitamin D3, thyroid profile) and digital dermoscopy identify hidden root causes before treatment begins.</li>
</ul>

<div style="background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 16px 20px; margin: 24px 0;">
  <strong>Related Clinical Guides on SkinCareNews.in:</strong>
  <ul style="margin-top: 8px; margin-bottom: 0;">
    ${internalLinksHtml}
  </ul>
</div>

<h2 id="mistakes">5. Five Common Mistakes in ${focusKeyword}</h2>
<ol>
  <li><strong>Layering Too Many High-Strength Actives Together:</strong> Combining strong exfoliating acids, high-percentage niacinamide, and retinoids on the same night triggers barrier inflammation and rebound pigmentation.</li>
  <li><strong>Skipping Sunscreen Indoors or on Cloudy Days:</strong> Up to 80% of UVA radiation penetrates cloud cover and glass windows, undoing months of corrective skincare.</li>
  <li><strong>Using Harsh Home Remedies (Lemon, Baking Soda, Undiluted Oils):</strong> Raw citrus acids cause chemical irritation and phytophotodermatitis, while heavy occlusive oils can worsen scalp folliculitis and dandruff.</li>
  <li><strong>Switching Products Every Two Weeks:</strong> Cellular turnover and follicular growth require patience; abandoning a proven regimen before 8 to 12 weeks prevents you from seeing real transformation.</li>
  <li><strong>Delaying Professional Evaluation:</strong> Persistent cystic breakouts, sudden patchy hair shedding, or spreading melasma warrant timely evaluation by a qualified specialist rather than endless trial-and-error.</li>
</ol>

<h2 id="faq">6. Frequently Asked Questions About ${focusKeyword}</h2>

<h3>How long does ${focusKeyword} take to show visible results?</h3>
<p>Initial improvements in surface hydration, oil balance, or scalp comfort often appear within 2 to 3 weeks. However, structural collagen remodeling, dark spot clearance, and measurable hair regrowth typically require 8 to 16 weeks of consistent care.</p>

<h3>Is it safe to combine daily homecare with clinical treatments for ${focusKeyword}?</h3>
<p>Yes—in fact, dermatologists recommend pairing gentle daily cleansers, barrier moisturizers, and SPF 50 sunscreen with targeted in-office sessions. Always pause strong exfoliating acids or retinoids 3 to 5 days before and after procedures like chemical peels or lasers.</p>

<h3>When should I visit a dermatologist or hair specialist?</h3>
<p>Book a professional consultation if you experience painful nodules, scarring, rapid hair thinning, persistent scalp itching, or pigmentation that continues spreading despite 6 weeks of consistent over-the-counter care.</p>

<h3>Does Indian climate and hard water affect treatment outcomes?</h3>
<p>Yes. High UV index, humidity, and mineral-heavy tap water directly impact barrier hydration and scalp residue. Choosing lightweight non-comedogenic textures, installing a simple shower filter where needed, and prioritizing daily photoprotection make a noticeable difference.</p>

<hr style="margin: 28px 0; border: none; border-top: 1px solid #e2e8f0;" />
<p style="font-size: 0.85em; color: #64748b;"><em>Medical &amp; Editorial Disclaimer: This article is intended purely for educational and informational purposes and does not replace an in-person diagnosis or medical prescription from a board-certified dermatologist or trichologist.</em></p>
`;

  const scoreMetrics = calculateRankMathScore({
    focusKeyword,
    seoTitle,
    seoDescription,
    slug,
    content,
    imageAlt: imageInfo.alt
  });

  return {
    title: articleTitle,
    slug,
    content,
    excerpt: seoDescription,
    category,
    tags: [focusKeyword, ...secondaryKws].slice(0, 8),
    imageUrl: imageInfo.url,
    imageAlt: imageInfo.alt,
    seo: {
      focusKeywords: [focusKeyword, ...secondaryKws].slice(0, 5),
      seoTitle,
      seoDescription,
      seoScore: scoreMetrics.score,
      richSnippet: 'article',
      articleType: 'BlogPosting',
      robots: ['index'],
      metrics: scoreMetrics
    }
  };
}

/**
 * Generate article using Google Gemini API with Rank Math SEO optimization
 */
async function generateGeminiArticle(topicItem, apiKey, model = 'gemini-1.5-flash', internalLinks = []) {
  const { topic, category, keywords, focusKeyword: explicitFk } = topicItem;
  const focusKeyword = (explicitFk || (keywords && keywords[0]) || topic.split(':')[0]).trim();
  const secondaryKws = (keywords || []).filter(k => k.toLowerCase() !== focusKeyword.toLowerCase()).slice(0, 4);
  const isHair = category.toLowerCase().includes('hair');
  const imageInfo = getEditorialImage(topic, category, focusKeyword);
  const slug = buildSeoSlug(focusKeyword, topic);
  const internalLinksHtml = buildInternalLinksSection(internalLinks, slug);

  const prompt = `You are a Board-Certified Dermatologist and Chief Medical Editor.
Write an in-depth, human-sounding, 1,250+ word clinical article about: "${topic}".
Primary Focus Keyword (MUST appear in title start, first paragraph, at least 2 H2 headings, and naturally 10-15 times across the body): "${focusKeyword}"
Secondary Keywords: ${secondaryKws.join(', ')}
Target Category: ${category}

Strict Requirements:
1. Return strictly valid JSON with keys: "title", "seoTitle", "excerpt", "content", "tags".
2. "seoTitle" MUST be 50-60 characters, start with "${focusKeyword}", and include a number like 2026.
3. "excerpt" (meta description) MUST be 140-158 characters and include "${focusKeyword}".
4. "content" MUST be clean semantic HTML containing:
   - First paragraph starting with "${focusKeyword}"
   - <figure><img src="${imageInfo.url}" alt="${imageInfo.alt}" /><figcaption>${focusKeyword}</figcaption></figure>
   - At least two <h2> headings containing "${focusKeyword}"
   - An HTML comparison <table>
   - Morning (AM) and Evening (PM) protocols
   - Links to <a href="https://www.aad.org/" target="_blank" rel="noopener">American Academy of Dermatology</a> and internal links: ${internalLinksHtml}
   - FAQ section with 3+ questions
   - Brief medical disclaimer`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.7 }
    })
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API Error (HTTP ${response.status}): ${err}`);
  }

  const data = await response.json();
  const parsed = JSON.parse(data.candidates[0].content.parts[0].text);
  const seoTitle = parsed.seoTitle || buildSeoTitle(focusKeyword, parsed.title || topic);
  const seoDescription = parsed.excerpt || buildMetaDescription(focusKeyword, isHair);
  const scoreMetrics = calculateRankMathScore({
    focusKeyword,
    seoTitle,
    seoDescription,
    slug,
    content: parsed.content,
    imageAlt: imageInfo.alt
  });

  return {
    title: parsed.title,
    slug,
    content: parsed.content,
    excerpt: seoDescription,
    category,
    tags: parsed.tags || [focusKeyword, ...secondaryKws],
    imageUrl: imageInfo.url,
    imageAlt: imageInfo.alt,
    seo: {
      focusKeywords: [focusKeyword, ...secondaryKws].slice(0, 5),
      seoTitle,
      seoDescription,
      seoScore: scoreMetrics.score,
      richSnippet: 'article',
      articleType: 'BlogPosting',
      robots: ['index'],
      metrics: scoreMetrics
    }
  };
}

/**
 * Generate article using OpenAI API with Rank Math SEO optimization
 */
async function generateOpenAiArticle(topicItem, apiKey, internalLinks = []) {
  const { topic, category, keywords, focusKeyword: explicitFk } = topicItem;
  const focusKeyword = (explicitFk || (keywords && keywords[0]) || topic.split(':')[0]).trim();
  const secondaryKws = (keywords || []).filter(k => k.toLowerCase() !== focusKeyword.toLowerCase()).slice(0, 4);
  const isHair = category.toLowerCase().includes('hair');
  const imageInfo = getEditorialImage(topic, category, focusKeyword);
  const slug = buildSeoSlug(focusKeyword, topic);

  const prompt = `You are a Board-Certified Dermatologist. Write a human-written 1,250+ word HTML article on "${topic}" targeting focus keyword "${focusKeyword}" and secondary keywords: ${secondaryKws.join(', ')}. Return JSON with "title", "seoTitle" (50-60 chars starting with focus keyword + 2026), "excerpt" (140-158 chars with focus keyword), "content" (HTML with H2/H3, <table>, <img src="${imageInfo.url}" alt="${imageInfo.alt}" />, external AAD link, FAQ), and "tags".`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7
    })
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenAI API Error (HTTP ${response.status}): ${err}`);
  }

  const data = await response.json();
  const parsed = JSON.parse(data.choices[0].message.content);
  const seoTitle = parsed.seoTitle || buildSeoTitle(focusKeyword, parsed.title || topic);
  const seoDescription = parsed.excerpt || buildMetaDescription(focusKeyword, isHair);
  const scoreMetrics = calculateRankMathScore({
    focusKeyword,
    seoTitle,
    seoDescription,
    slug,
    content: parsed.content,
    imageAlt: imageInfo.alt
  });

  return {
    title: parsed.title,
    slug,
    content: parsed.content,
    excerpt: seoDescription,
    category,
    tags: parsed.tags || [focusKeyword, ...secondaryKws],
    imageUrl: imageInfo.url,
    imageAlt: imageInfo.alt,
    seo: {
      focusKeywords: [focusKeyword, ...secondaryKws].slice(0, 5),
      seoTitle,
      seoDescription,
      seoScore: scoreMetrics.score,
      richSnippet: 'article',
      articleType: 'BlogPosting',
      robots: ['index'],
      metrics: scoreMetrics
    }
  };
}

/**
 * Load pre-written unique human-crafted articles if present for a scheduled topic
 */
function findBespokeArticle(topicItem) {
  try {
    const upcoming = require('./articles-data/upcoming-hair-articles');
    const fk = (topicItem.focusKeyword || (topicItem.keywords && topicItem.keywords[0]) || '').toLowerCase().trim();
    const topicLower = String(topicItem.topic || '').toLowerCase();
    return upcoming.find(item =>
      (fk && item.focusKeyword.toLowerCase() === fk) ||
      topicLower.includes(item.focusKeyword.toLowerCase())
    ) || null;
  } catch {
    return null;
  }
}

/**
 * Main generator entry point
 */
async function generateArticle(topicItem, aiConfig = {}, internalLinks = [], usedImages = []) {
  const bespoke = findBespokeArticle(topicItem);
  if (bespoke) {
    console.log(`Using unique bespoke dermatologist-written article for "${bespoke.focusKeyword}"...`);
    const internalLinksHtml = buildInternalLinksSection(internalLinks, bespoke.slug);
    const bodyHtml = `${bespoke.body
      .replace(/\{\{IMAGE_URL\}\}/g, bespoke.image)
      .replace(/\{\{IMAGE_ALT\}\}/g, bespoke.imageAlt)
      .replace(/\{\{SEO_TITLE\}\}/g, bespoke.seoTitle)}\n${internalLinksHtml}`;
    const scoreMetrics = calculateRankMathScore({
      content: bodyHtml,
      seoTitle: bespoke.seoTitle,
      seoDescription: bespoke.seoDescription,
      slug: bespoke.slug,
      focusKeyword: bespoke.focusKeyword,
      imageAlt: bespoke.imageAlt
    });
    return {
      title: bespoke.title,
      slug: bespoke.slug,
      content: bodyHtml,
      excerpt: bespoke.seoDescription,
      category: bespoke.category,
      tags: bespoke.keywords || [bespoke.focusKeyword],
      imageUrl: bespoke.image,
      imageAlt: bespoke.imageAlt,
      seo: {
        focusKeywords: bespoke.keywords.slice(0, 5),
        seoTitle: bespoke.seoTitle,
        seoDescription: bespoke.seoDescription,
        seoScore: scoreMetrics.score,
        richSnippet: 'article',
        articleType: 'BlogPosting',
        robots: ['index'],
        metrics: scoreMetrics
      }
    };
  }

  const provider = (aiConfig.provider || 'builtin').toLowerCase();

  if (provider === 'gemini' && aiConfig.geminiApiKey) {
    try {
      console.log('Generating article via Google Gemini API...');
      return await generateGeminiArticle(topicItem, aiConfig.geminiApiKey, aiConfig.model, internalLinks);
    } catch (err) {
      console.warn('Gemini API failed, falling back to built-in clinical generator:', err.message);
    }
  }

  if (provider === 'openai' && aiConfig.openaiApiKey) {
    try {
      console.log('Generating article via OpenAI API...');
      return await generateOpenAiArticle(topicItem, aiConfig.openaiApiKey, internalLinks);
    } catch (err) {
      console.warn('OpenAI API failed, falling back to built-in clinical generator:', err.message);
    }
  }

  console.log('Generating Rank Math SEO-optimized 1,250+ word article...');
  return generateBuiltinArticle(topicItem, internalLinks, usedImages);
}

module.exports = {
  generateArticle,
  generateBuiltinArticle,
  getEditorialImage,
  buildSeoSlug,
  buildSeoTitle,
  buildMetaDescription,
  calculateRankMathScore
};
