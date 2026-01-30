/**
 * SMART INCOME TOOLS - CONFIGURATION FILE
 * 
 * This file contains all the key settings you can customize for your website.
 * Simply update the values below and save the file.
 */

const CONFIG = {
    // ==========================================
    // SITE INFORMATION
    // ==========================================
    siteName: "Smart Income Tools",
    tagline: "AI Tools, Digital Skills & Smart Ways to Earn Online",
    author: "Arun Kumar",
    description: "Empowering individuals with AI tools, digital skills, and proven strategies to build sustainable online income.",

    // ==========================================
    // WORDPRESS API
    // ==========================================
    wordpress: {
        // Your WordPress REST API URL
        apiUrl: "https://your-wordpress-site.com/wp-json/wp/v2",

        // Cache duration (in milliseconds) - Default: 5 minutes
        cacheDuration: 5 * 60 * 1000,

        // Number of posts to fetch per page
        postsPerPage: 10,

        // Homepage featured posts count
        homepagePosts: 6
    },

    // ==========================================
    // CATEGORIES
    // ==========================================
    categories: [
        { name: "AI Tools", slug: "ai-tools", icon: "🤖" },
        { name: "Make Money Online", slug: "make-money", icon: "💻" },
        { name: "Digital Skills", slug: "digital-skills", icon: "🎓" },
        { name: "Productivity", slug: "productivity", icon: "🧠" },
        { name: "Freelancing", slug: "freelancing", icon: "💼" }
    ],

    // ==========================================
    // CONTACT INFORMATION
    // ==========================================
    contact: {
        email: "contact@smartincometools.com",
        linkedin: "linkedin.com/in/arunkumar",
        twitter: "@smartincometools",
        youtube: "",  // Optional
        instagram: "" // Optional
    },

    // ==========================================
    // EMAIL NEWSLETTER
    // ==========================================
    newsletter: {
        // Service: "mailchimp", "convertkit", "custom", or "none"
        service: "none",

        // Mailchimp settings (if using)
        mailchimp: {
            actionUrl: "",
            listId: ""
        },

        // ConvertKit settings (if using)
        convertkit: {
            formId: "",
            apiKey: ""
        },

        // Custom API endpoint (if using)
        customEndpoint: ""
    },

    // ==========================================
    // GOOGLE ADSENSE
    // ==========================================
    adsense: {
        enabled: false,
        publisherId: "ca-pub-XXXXXXXXXX",

        ads: {
            homepage: {
                betweenSections: "",
                beforeFooter: ""
            },
            blogPost: {
                inArticle: "",
                sidebar: ""
            }
        }
    },

    // ==========================================
    // ANALYTICS
    // ==========================================
    analytics: {
        // Google Analytics
        googleAnalyticsId: "",

        // Google Tag Manager
        googleTagManagerId: "",

        // Facebook Pixel
        facebookPixelId: ""
    },

    // ==========================================
    // SEO SETTINGS
    // ==========================================
    seo: {
        defaultTitle: "Smart Income Tools - AI Tools, Digital Skills & Online Income",
        titleSeparator: " | ",
        defaultDescription: "Learn modern tools, build powerful skills, and discover real ways to earn in the digital world.",
        defaultImage: "/images/og-image.jpg",
        twitterHandle: "@smartincometools"
    },

    // ==========================================
    // SOCIAL SHARING
    // ==========================================
    socialSharing: {
        enabled: true,
        platforms: ["twitter", "facebook", "linkedin", "whatsapp"]
    },

    // ==========================================
    // DEMO MODE
    // ==========================================
    demo: {
        // Show demo posts if WordPress fails
        useDemoContent: true,

        // Demo posts (shown when WordPress API is not available)
        demoPosts: [
            {
                title: "Top 10 AI Tools Every Creator Should Know in 2026",
                category: "AI Tools",
                excerpt: "Discover the most powerful AI tools that are revolutionizing content creation, design, and productivity in 2026.",
                image: "https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=AI+Tools",
                date: "January 28, 2026",
                readTime: "5 min read"
            },
            {
                title: "How to Make $1000/Month with Freelance Writing",
                category: "Make Money Online",
                excerpt: "Step-by-step guide to building a sustainable freelance writing income from scratch.",
                image: "https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=Freelancing",
                date: "January 25, 2026",
                readTime: "7 min read"
            },
            {
                title: "Master ChatGPT: Complete Guide for Beginners",
                category: "Digital Skills",
                excerpt: "Learn how to use ChatGPT effectively for research, writing, and problem-solving.",
                image: "https://via.placeholder.com/600x400/0A66C2/FFFFFF?text=ChatGPT",
                date: "January 22, 2026",
                readTime: "10 min read"
            }
        ]
    },

    // ==========================================
    // PERFORMANCE
    // ==========================================
    performance: {
        // Enable lazy loading for images
        lazyLoading: true,

        // Optimize images automatically
        imageOptimization: true,

        // Preload critical fonts
        preloadFonts: true
    },

    // ==========================================
    // FEATURES
    // ==========================================
    features: {
        search: true,
        relatedPosts: true,
        readingTime: true,
        postViews: false,
        comments: false,
        darkMode: false
    }
};

// Export config (for use in other scripts)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

/**
 * QUICK SETUP CHECKLIST:
 * 
 * 1. Update wordpress.apiUrl with your WordPress site URL
 * 2. Fill in your contact information
 * 3. Choose and configure your newsletter service
 * 4. Add your Google Analytics ID
 * 5. Enable AdSense and add your publisher ID
 * 6. Customize the demo posts (optional)
 * 7. Save this file
 * 8. Clear browser cache and reload
 * 
 * For detailed instructions, see SETUP.md
 */
