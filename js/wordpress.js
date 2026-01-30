// ===========================
// WordPress API Configuration
// ===========================

// Replace this with your WordPress site URL
const WP_API_URL = 'https://your-wordpress-site.com/wp-json/wp/v2';

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const cache = {
    posts: null,
    categories: null,
    timestamp: null
};

// ===========================
// API Helper Functions
// ===========================

async function fetchFromWP(endpoint) {
    try {
        const response = await fetch(`${WP_API_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('WordPress API Error:', error);
        return null;
    }
}

// ===========================
// Fetch Posts
// ===========================

async function getPosts(params = {}) {
    const defaultParams = {
        per_page: 10,
        _embed: true // Include featured images and author info
    };

    const queryParams = { ...defaultParams, ...params };
    const queryString = new URLSearchParams(queryParams).toString();

    return await fetchFromWP(`/posts?${queryString}`);
}

// ===========================
// Fetch Single Post
// ===========================

async function getPost(id) {
    return await fetchFromWP(`/posts/${id}?_embed`);
}

// ===========================
// Fetch Categories
// ===========================

async function getCategories() {
    // Check cache
    const now = Date.now();
    if (cache.categories && cache.timestamp && (now - cache.timestamp < CACHE_DURATION)) {
        return cache.categories;
    }

    const categories = await fetchFromWP('/categories');

    // Update cache
    cache.categories = categories;
    cache.timestamp = now;

    return categories;
}

// ===========================
// Get Featured Image
// ===========================

function getFeaturedImage(post) {
    if (post._embedded && post._embedded['wp:featuredmedia']) {
        const media = post._embedded['wp:featuredmedia'][0];
        return media.media_details?.sizes?.medium_large?.source_url || media.source_url;
    }
    return 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=Smart+Income+Tools';
}

// ===========================
// Get Category Name
// ===========================

function getCategoryName(post) {
    if (post._embedded && post._embedded['wp:term'] && post._embedded['wp:term'][0]) {
        const categories = post._embedded['wp:term'][0];
        return categories.length > 0 ? categories[0].name : 'Uncategorized';
    }
    return 'Uncategorized';
}

// ===========================
// Get Author Name
// ===========================

function getAuthorName(post) {
    if (post._embedded && post._embedded.author) {
        return post._embedded.author[0].name;
    }
    return 'Arun Kumar';
}

// ===========================
// Render Blog Cards (Homepage/Blog List)
// ===========================

async function renderBlogPosts(containerId, limit = 6) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '<div class="loading">Loading posts...</div>';

    const posts = await getPosts({ per_page: limit });

    if (!posts || posts.length === 0) {
        container.innerHTML = '<div class="loading">No posts found. Using demo content...</div>';
        renderDemoPosts(container, limit);
        return;
    }

    container.innerHTML = '';

    posts.forEach(post => {
        const card = createBlogCard(post);
        container.appendChild(card);
    });
}

// ===========================
// Create Blog Card Element
// ===========================

function createBlogCard(post) {
    const card = document.createElement('a');
    card.href = `post.html?id=${post.id}`;
    card.className = 'blog-card';

    const featuredImage = getFeaturedImage(post);
    const category = getCategoryName(post);
    const excerpt = stripHTML(post.excerpt.rendered);
    const truncatedExcerpt = truncateText(excerpt, 120);
    const date = formatDate(post.date);

    card.innerHTML = `
        <img src="${featuredImage}" alt="${post.title.rendered}" class="blog-image" loading="lazy">
        <div class="blog-content">
            <span class="blog-category">${category}</span>
            <h3 class="blog-title">${post.title.rendered}</h3>
            <p class="blog-excerpt">${truncatedExcerpt}</p>
            <div class="blog-meta">
                <span>${date}</span>
                <span>${post.reading_time || '5 min read'}</span>
            </div>
            <span class="read-more">Read More →</span>
        </div>
    `;

    return card;
}

// ===========================
// Render Single Post
// ===========================

async function renderSinglePost() {
    const postId = getUrlParameter('id');

    if (!postId) {
        document.body.innerHTML = '<div class="container"><p>Post not found.</p></div>';
        return;
    }

    const post = await getPost(postId);

    if (!post) {
        document.body.innerHTML = '<div class="container"><p>Failed to load post. Using demo content...</p></div>';
        return;
    }

    // Update page title
    document.title = `${post.title.rendered} - Smart Income Tools`;

    // Render post content
    const postTitle = document.getElementById('post-title');
    const postAuthor = document.getElementById('post-author');
    const postDate = document.getElementById('post-date');
    const postImage = document.getElementById('post-featured-image');
    const postContent = document.getElementById('post-content');

    if (postTitle) postTitle.textContent = post.title.rendered;
    if (postAuthor) postAuthor.textContent = getAuthorName(post);
    if (postDate) postDate.textContent = formatDate(post.date);
    if (postImage) postImage.src = getFeaturedImage(post);
    if (postContent) postContent.innerHTML = post.content.rendered;
}

// ===========================
// Render Posts by Category
// ===========================

async function renderCategoryPosts() {
    const categorySlug = getUrlParameter('cat');

    if (!categorySlug) {
        renderBlogPosts('blog-grid', 12);
        return;
    }

    const categories = await getCategories();
    const category = categories?.find(cat => cat.slug === categorySlug);

    if (!category) {
        document.getElementById('blog-grid').innerHTML = '<div class="loading">Category not found.</div>';
        return;
    }

    // Update page title
    const pageTitle = document.getElementById('category-title');
    if (pageTitle) {
        pageTitle.textContent = category.name;
    }

    document.title = `${category.name} - Smart Income Tools`;

    const posts = await getPosts({ categories: category.id, per_page: 20 });

    const container = document.getElementById('blog-grid');
    if (!container) return;

    if (!posts || posts.length === 0) {
        container.innerHTML = '<div class="loading">No posts in this category yet.</div>';
        return;
    }

    container.innerHTML = '';

    posts.forEach(post => {
        const card = createBlogCard(post);
        container.appendChild(card);
    });
}

// ===========================
// Search Posts
// ===========================

async function searchPosts() {
    const query = getUrlParameter('search');

    if (!query) {
        renderBlogPosts('blog-grid', 12);
        return;
    }

    const posts = await getPosts({ search: query, per_page: 20 });

    const container = document.getElementById('blog-grid');
    const searchTitle = document.getElementById('search-title');

    if (searchTitle) {
        searchTitle.textContent = `Search results for: "${query}"`;
    }

    if (!posts || posts.length === 0) {
        container.innerHTML = `<div class="loading">No results found for "${query}".</div>`;
        return;
    }

    container.innerHTML = '';

    posts.forEach(post => {
        const card = createBlogCard(post);
        container.appendChild(card);
    });
}

// ===========================
// Demo Content (Fallback)
// ===========================

function renderDemoPosts(container, limit = 6) {
    const demoPosts = [
        {
            title: 'Top 10 AI Tools Every Creator Should Know in 2026',
            category: 'AI Tools',
            excerpt: 'Discover the most powerful AI tools that are revolutionizing content creation, design, and productivity in 2026.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=AI+Tools',
            date: 'January 28, 2026',
            link: '#'
        },
        {
            title: 'How to Make $1000/Month with Freelance Writing',
            category: 'Make Money Online',
            excerpt: 'Step-by-step guide to building a sustainable freelance writing income from scratch.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=Freelancing',
            date: 'January 25, 2026',
            link: '#'
        },
        {
            title: 'Master ChatGPT: Complete Guide for Beginners',
            category: 'Digital Skills',
            excerpt: 'Learn how to use ChatGPT effectively for research, writing, and problem-solving.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=ChatGPT',
            date: 'January 22, 2026',
            link: '#'
        },
        {
            title: 'Passive Income Ideas That Actually Work in 2026',
            category: 'Make Money Online',
            excerpt: 'Realistic passive income strategies backed by real success stories and data.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=Passive+Income',
            date: 'January 20, 2026',
            link: '#'
        },
        {
            title: 'Canva Pro vs Adobe Express: Which is Better?',
            category: 'AI Tools',
            excerpt: 'Detailed comparison of the two leading design tools for content creators.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=Design+Tools',
            date: 'January 18, 2026',
            link: '#'
        },
        {
            title: 'Building Your Personal Brand on LinkedIn',
            category: 'Digital Skills',
            excerpt: 'Proven strategies to grow your LinkedIn presence and attract opportunities.',
            image: 'https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=LinkedIn',
            date: 'January 15, 2026',
            link: '#'
        }
    ];

    container.innerHTML = '';

    demoPosts.slice(0, limit).forEach(post => {
        const card = document.createElement('a');
        card.href = post.link;
        card.className = 'blog-card';

        card.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="blog-image" loading="lazy">
            <div class="blog-content">
                <span class="blog-category">${post.category}</span>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <span>${post.date}</span>
                    <span>5 min read</span>
                </div>
                <span class="read-more">Read More →</span>
            </div>
        `;

        container.appendChild(card);
    });
}

// ===========================
// Initialize on Page Load
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    // Homepage
    if (document.getElementById('blog-grid') && window.location.pathname.includes('index.html')) {
        renderBlogPosts('blog-grid', 6);
    }

    // Blog listing page
    if (window.location.pathname.includes('blog.html')) {
        const searchQuery = getUrlParameter('search');
        if (searchQuery) {
            searchPosts();
        } else {
            renderBlogPosts('blog-grid', 12);
        }
    }

    // Category page
    if (window.location.pathname.includes('category.html')) {
        renderCategoryPosts();
    }

    // Single post page
    if (window.location.pathname.includes('post.html')) {
        renderSinglePost();
    }
});
