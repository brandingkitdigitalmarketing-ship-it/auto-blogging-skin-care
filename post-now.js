/**
 * Post-Now Script
 * Generates a 1,250+ word SEO-optimized article, publishes immediately, and configures Rank Math SEO
 */

const fs = require('fs');
const path = require('path');
const WordPressClient = require('./wordpress');
const { generateArticle } = require('./generator');
const allTopics = require('./topics');

const CONFIG_PATH = path.join(__dirname, 'config.json');
const HISTORY_PATH = path.join(__dirname, 'history.json');

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    throw new Error('config.json not found! Please copy config.example.json to config.json and fill in your WordPress details.');
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
}

function loadHistory() {
  if (!fs.existsSync(HISTORY_PATH)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function saveHistory(history) {
  fs.writeFileSync(HISTORY_PATH, JSON.stringify(history, null, 2), 'utf-8');
}

function pickNextTopic(history) {
  const postedTopics = new Set(history.map(h => (h.topic || '').toLowerCase().trim()));
  const unposted = allTopics.filter(t => !postedTopics.has(t.topic.toLowerCase().trim()));

  if (unposted.length > 0) {
    return unposted[0];
  }

  console.log('All curated topics have been published once! Looping through queue...');
  return allTopics[Math.floor(Math.random() * allTopics.length)];
}

async function run() {
  console.log('==================================================');
  console.log('   WordPress Skincare Auto-Blogger + Rank Math SEO');
  console.log('==================================================\n');

  const config = loadConfig();

  if (!config.wordpress.siteUrl || config.wordpress.siteUrl.includes('your-wordpress-site.com')) {
    console.error('❌ ERROR: Please configure your WordPress siteUrl in config.json before publishing.');
    process.exit(1);
  }

  // 1. Connect to WordPress
  console.log(`Connecting to WordPress: ${config.wordpress.siteUrl}...`);
  const wpClient = new WordPressClient(config.wordpress);
  const connCheck = await wpClient.testConnection();

  if (!connCheck.success) {
    console.error('❌ Connection failed:', connCheck.message);
    process.exit(1);
  }

  console.log(`✅ Connected successfully as "${connCheck.user.name}" (${connCheck.user.username})!\n`);

  // 2. Fetch existing published posts & used media to keep images and internal links unique
  const recentPosts = await wpClient.getRecentPublishedPosts(12);
  const wpMediaUrls = await wpClient.getUsedMediaIdentifiers(100);

  // 3. Select next topic
  const history = loadHistory();
  const usedImages = [
    ...history.map(h => h.imageUrl).filter(Boolean),
    ...wpMediaUrls
  ];
  const topicItem = pickNextTopic(history);
  console.log(`Selected Topic: "${topicItem.topic}" [${topicItem.category}]`);

  // 4. Generate SEO-optimized content + Rank Math metadata
  console.log('Generating clinical article & Rank Math SEO metadata...');
  const article = await generateArticle(topicItem, config.ai, recentPosts, usedImages);
  console.log(`✅ Generated: "${article.title}"`);
  console.log(`   Word count:     ~${article.seo.metrics.wordCount} words`);
  console.log(`   Focus Keyword:  ${article.seo.focusKeywords[0]}`);
  console.log(`   SEO Title:      ${article.seo.seoTitle} (${article.seo.seoTitle.length} chars)`);
  console.log(`   Meta Desc:      ${article.seo.seoDescription.length} chars`);
  console.log(`   Rank Math Score: ${article.seo.seoScore}/100 (Density: ${article.seo.metrics.density}%)`);

  // 5. Publish immediately to WordPress + push Rank Math metadata
  const postStatus = config.wordpress.postStatus || 'publish';
  console.log(`\nPublishing to WordPress as [${postStatus.toUpperCase()}]...`);

  const result = await wpClient.createPost({
    title: article.title,
    content: article.content,
    excerpt: article.excerpt,
    categoryName: article.category,
    tagNames: article.tags,
    status: postStatus,
    imageUrl: config.publishing?.uploadFeaturedImage !== false ? article.imageUrl : null,
    imageAlt: article.imageAlt,
    slug: article.slug,
    seo: article.seo
  });

  console.log('\n==================================================');
  console.log('🎉 POST PUBLISHED & RANK MATH SEO CONFIGURED!');
  console.log('==================================================');
  console.log(`ID:              ${result.id}`);
  console.log(`Title:           ${result.title}`);
  console.log(`Status:          ${result.status}`);
  console.log(`Rank Math Meta:  ${result.rankMathApplied ? 'Applied ✅' : 'Warning ⚠️'}`);
  console.log(`SEO Score:       ${article.seo.seoScore}/100`);
  console.log(`Link:            ${result.link}`);
  console.log('==================================================\n');

  history.push({
    id: result.id,
    topic: topicItem.topic,
    category: article.category,
    focusKeyword: article.seo.focusKeywords[0],
    imageUrl: article.imageUrl,
    seoScore: article.seo.seoScore,
    title: result.title,
    link: result.link,
    status: result.status,
    publishedAt: new Date().toISOString()
  });
  saveHistory(history);

  return result;
}

if (require.main === module) {
  run().catch(err => {
    console.error('❌ Execution error:', err.message);
    process.exit(1);
  });
}

module.exports = { run };
