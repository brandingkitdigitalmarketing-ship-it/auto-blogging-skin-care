/**
 * WordPress + Rank Math SEO REST API Client
 * Uses native fetch with WordPress Application Passwords
 */
class WordPressClient {
  constructor(config) {
    this.siteUrl = config.siteUrl.replace(/\/+$/, '');
    this.username = config.username.trim();
    // Normalize application password by removing any spaces
    this.appPassword = config.applicationPassword.replace(/\s+/g, '');
    this.authHeader = 'Basic ' + Buffer.from(`${this.username}:${this.appPassword}`).toString('base64');
  }

  getHeaders(extra = {}) {
    return {
      'Authorization': this.authHeader,
      'User-Agent': 'Antigravity-AutoBlogger/2.0',
      ...extra
    };
  }

  decodeHtmlEntities(str = '') {
    return String(str)
      .replace(/&amp;/g, '&')
      .replace(/&#038;/g, '&')
      .replace(/&#8217;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  }

  /**
   * Test connection & authentication against WordPress REST API
   */
  async testConnection() {
    const url = `${this.siteUrl}/wp-json/wp/v2/users/me?context=edit`;
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!res.ok) {
        const errorText = await res.text();
        return {
          success: false,
          status: res.status,
          message: `WordPress responded with HTTP ${res.status}: ${errorText}`
        };
      }

      const user = await res.json();
      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          username: user.slug || this.username,
          roles: user.roles || []
        }
      };
    } catch (err) {
      return {
        success: false,
        message: `Network/connection error: ${err.message}`
      };
    }
  }

  /**
   * Fetch recent published posts for automatic internal linking
   */
  async getRecentPublishedPosts(limit = 10) {
    try {
      const url = `${this.siteUrl}/wp-json/wp/v2/posts?status=publish&per_page=${limit}&_fields=id,title,link,slug`;
      const res = await fetch(url, { headers: this.getHeaders() });
      if (!res.ok) return [];
      const posts = await res.json();
      return posts.map(p => ({
        id: p.id,
        title: this.decodeHtmlEntities(p.title?.rendered || ''),
        link: p.link,
        slug: p.slug
      }));
    } catch (err) {
      console.warn('Could not fetch recent posts for internal linking:', err.message);
      return [];
    }
  }

  /**
   * Find or create a category by name (handles &amp; entity matching and term_exists)
   */
  async getOrCreateCategory(name) {
    if (!name) return null;
    const cleanName = name.trim();
    const searchUrl = `${this.siteUrl}/wp-json/wp/v2/categories?per_page=100&search=${encodeURIComponent(cleanName)}`;

    try {
      const res = await fetch(searchUrl, { headers: this.getHeaders() });
      if (res.ok) {
        const categories = await res.json();
        const existing = categories.find(
          c => this.decodeHtmlEntities(c.name).toLowerCase() === cleanName.toLowerCase()
        );
        if (existing) return existing.id;
      }

      // Create category if it doesn't exist
      const createRes = await fetch(`${this.siteUrl}/wp-json/wp/v2/categories`, {
        method: 'POST',
        headers: this.getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ name: cleanName })
      });

      if (createRes.ok) {
        const newCat = await createRes.json();
        return newCat.id;
      }

      const errData = await createRes.json().catch(() => null);
      if (errData && errData.code === 'term_exists' && errData.data?.term_id) {
        return errData.data.term_id;
      }
    } catch (e) {
      console.warn(`Category lookup/creation warning for "${cleanName}":`, e.message);
    }
    return null;
  }

  /**
   * Find or create tags by list of names
   */
  async getOrCreateTags(tagNames = []) {
    const tagIds = [];
    for (const rawName of tagNames) {
      const name = String(rawName || '').trim();
      if (!name) continue;
      try {
        const searchUrl = `${this.siteUrl}/wp-json/wp/v2/tags?search=${encodeURIComponent(name)}`;
        const res = await fetch(searchUrl, { headers: this.getHeaders() });
        if (res.ok) {
          const tags = await res.json();
          const existing = tags.find(
            t => this.decodeHtmlEntities(t.name).toLowerCase() === name.toLowerCase()
          );
          if (existing) {
            tagIds.push(existing.id);
            continue;
          }
        }

        const createRes = await fetch(`${this.siteUrl}/wp-json/wp/v2/tags`, {
          method: 'POST',
          headers: this.getHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ name })
        });

        if (createRes.ok) {
          const newTag = await createRes.json();
          tagIds.push(newTag.id);
        } else {
          const errData = await createRes.json().catch(() => null);
          if (errData && errData.code === 'term_exists' && errData.data?.term_id) {
            tagIds.push(errData.data.term_id);
          }
        }
      } catch (e) {
        console.warn(`Tag lookup/creation warning for "${name}":`, e.message);
      }
    }
    return tagIds;
  }

  /**
   * Upload an image from a local file path or external URL to WordPress Media Library
   */
  async uploadFeaturedImage(imageSource, title, altText, slugHint = 'skincare') {
    if (!imageSource) return null;
    try {
      const fs = require('fs');
      const path = require('path');
      let buffer;
      let contentType = 'image/jpeg';
      let ext = 'jpg';

      if (!/^https?:\/\//i.test(imageSource) && fs.existsSync(imageSource)) {
        console.log(`Uploading local bespoke image ${path.basename(imageSource)}...`);
        buffer = fs.readFileSync(imageSource);
        const lowerExt = path.extname(imageSource).toLowerCase();
        if (lowerExt === '.png') {
          contentType = 'image/png';
          ext = 'png';
        } else if (lowerExt === '.webp') {
          contentType = 'image/webp';
          ext = 'webp';
        }
      } else {
        console.log(`Downloading image from ${imageSource}...`);
        const imgRes = await fetch(imageSource, {
          headers: { 'User-Agent': 'SkinCareNewsBot/1.0' }
        });
        if (!imgRes.ok) {
          console.warn(`Image fetch failed (${imgRes.status}) for ${imageSource}`);
          return null;
        }
        const headerCt = (imgRes.headers.get('content-type') || '').toLowerCase();
        if (headerCt.includes('webp')) {
          contentType = 'image/webp';
          ext = 'webp';
        } else if (headerCt.includes('png')) {
          contentType = 'image/png';
          ext = 'png';
        }
        const arrayBuffer = await imgRes.arrayBuffer();
        buffer = Buffer.from(arrayBuffer);
      }

      const safeSlug = String(slugHint || 'skincare')
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 60);
      const filename = `${safeSlug}-${Date.now()}.${ext}`;

      const uploadUrl = `${this.siteUrl}/wp-json/wp/v2/media`;
      const uploadRes = await fetch(uploadUrl, {
        method: 'POST',
        headers: this.getHeaders({
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="${filename}"`
        }),
        body: buffer
      });

      if (!uploadRes.ok) {
        console.warn('Media upload to WordPress failed with HTTP', uploadRes.status);
        return null;
      }

      const media = await uploadRes.json();

      // Update alt text, caption, description, and SEO title
      if (media && media.id) {
        const cleanAlt = altText || title;
        await fetch(`${this.siteUrl}/wp-json/wp/v2/media/${media.id}`, {
          method: 'POST',
          headers: this.getHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            alt_text: cleanAlt,
            caption: cleanAlt,
            description: cleanAlt,
            title: title
          })
        });
        return {
          id: media.id,
          sourceUrl: media.source_url || imageSource
        };
      }
    } catch (err) {
      console.warn('Failed to upload image to WordPress:', err.message);
    }
    return null;
  }

  /**
   * Update media alt text and title cleanly
   */
  async updateMediaSeo(mediaId, { altText, title, caption }) {
    if (!mediaId) return false;
    try {
      const res = await fetch(`${this.siteUrl}/wp-json/wp/v2/media/${mediaId}`, {
        method: 'POST',
        headers: this.getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          alt_text: altText,
          caption: caption || altText,
          description: altText,
          title: title || altText
        })
      });
      return res.ok;
    } catch (e) {
      console.warn(`Media SEO update failed for ${mediaId}:`, e.message);
      return false;
    }
  }

  /**
   * Save Rank Math SEO metadata (focus keyword, SEO title, meta description, OpenGraph, score)
   */
  async updateRankMathMeta(postId, seo = {}, objectType = 'post') {
    if (!postId) return { success: false };

    const meta = {};
    if (seo.focusKeywords) {
      meta.rank_math_focus_keyword = Array.isArray(seo.focusKeywords)
        ? seo.focusKeywords.join(',')
        : seo.focusKeywords;
    }
    if (seo.seoTitle) {
      meta.rank_math_title = seo.seoTitle;
      meta.rank_math_facebook_title = seo.seoTitle;
      meta.rank_math_twitter_use_facebook = 'on';
    }
    if (seo.seoDescription) {
      meta.rank_math_description = seo.seoDescription;
      meta.rank_math_facebook_description = seo.seoDescription;
    }
    if (seo.robots) {
      meta.rank_math_robots = seo.robots;
    } else {
      meta.rank_math_robots = ['index'];
    }
    if (typeof seo.seoScore === 'number') {
      meta.rank_math_seo_score = seo.seoScore;
    }

    const metaRes = await fetch(`${this.siteUrl}/wp-json/rankmath/v1/updateMeta`, {
      method: 'POST',
      headers: this.getHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        objectType,
        objectID: Number(postId),
        meta
      })
    });

    let scoreOk = true;
    if (objectType === 'post' && typeof seo.seoScore === 'number') {
      const scoreRes = await fetch(`${this.siteUrl}/wp-json/rankmath/v1/updateSeoScore`, {
        method: 'POST',
        headers: this.getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          postScores: {
            [String(postId)]: Math.round(seo.seoScore)
          }
        })
      });
      scoreOk = scoreRes.ok;
    }

    return {
      success: metaRes.ok && scoreOk,
      status: metaRes.status
    };
  }

  /**
   * Update an existing WordPress post
   */
  async updatePost(postId, payload) {
    const res = await fetch(`${this.siteUrl}/wp-json/wp/v2/posts/${postId}`, {
      method: 'POST',
      headers: this.getHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`WordPress post update failed (HTTP ${res.status}): ${errBody}`);
    }
    return await res.json();
  }

  /**
   * Create a WordPress post and apply Rank Math SEO metadata immediately
   */
  async createPost({
    title,
    content,
    excerpt,
    categoryName,
    tagNames,
    status = 'publish',
    imageUrl,
    imageAlt,
    slug,
    seo
  }) {
    let categoryId = null;
    if (categoryName) {
      categoryId = await this.getOrCreateCategory(categoryName);
    }

    let tagIds = [];
    if (tagNames && tagNames.length > 0) {
      tagIds = await this.getOrCreateTags(tagNames);
    }

    let uploadedMedia = null;
    if (imageUrl) {
      uploadedMedia = await this.uploadFeaturedImage(imageUrl, title, imageAlt, slug);
    }

    // If an in-content image points to the external URL, replace it with the self-hosted WordPress media URL
    let finalContent = content;
    if (uploadedMedia && uploadedMedia.sourceUrl && imageUrl && finalContent.includes(imageUrl)) {
      finalContent = finalContent.split(imageUrl).join(uploadedMedia.sourceUrl);
    }

    const postPayload = {
      title: title,
      content: finalContent,
      excerpt: excerpt || '',
      status: status,
      categories: categoryId ? [categoryId] : [],
      tags: tagIds,
      featured_media: uploadedMedia ? uploadedMedia.id : 0
    };

    if (slug) postPayload.slug = slug;

    const postUrl = `${this.siteUrl}/wp-json/wp/v2/posts`;
    const res = await fetch(postUrl, {
      method: 'POST',
      headers: this.getHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(postPayload)
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`WordPress post creation failed (HTTP ${res.status}): ${errBody}`);
    }

    const createdPost = await res.json();

    // Immediately configure Rank Math Focus Keyword, Title, Description, Robots & Score
    let rankMathApplied = false;
    if (seo) {
      try {
        const rmRes = await this.updateRankMathMeta(createdPost.id, seo, 'post');
        rankMathApplied = rmRes.success;
      } catch (rmErr) {
        console.warn('Rank Math metadata update warning:', rmErr.message);
      }
    }

    // Immediately notify IndexNow when published live
    let indexNowSubmitted = false;
    if (createdPost.status === 'publish' && createdPost.link) {
      indexNowSubmitted = await this.submitToIndexNow([createdPost.link]);
    }

    return {
      id: createdPost.id,
      title: this.decodeHtmlEntities(createdPost.title?.rendered || title),
      link: createdPost.link,
      status: createdPost.status,
      featuredMediaId: uploadedMedia ? uploadedMedia.id : 0,
      rankMathApplied,
      indexNowSubmitted
    };
  }

  /**
   * Submit newly published URLs to IndexNow (Bing/Yandex/Rank Math Instant Indexing)
   */
  async submitToIndexNow(urls = [], apiKey = '81f4a15e324847c6ad753475a75152c3') {
    if (!urls.length || !apiKey) return false;
    try {
      const host = new URL(this.siteUrl).host;
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host,
          key: apiKey,
          keyLocation: `${this.siteUrl}/${apiKey}.txt`,
          urlList: urls
        })
      });
      return res.status === 200 || res.status === 202;
    } catch (e) {
      console.warn('IndexNow submission warning:', e.message);
      return false;
    }
  }
}

module.exports = WordPressClient;
