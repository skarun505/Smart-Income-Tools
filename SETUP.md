# SETUP GUIDE - Smart Income Tools Website

## Quick Start Guide

### Step 1: View the Website Locally

**Option A: Using Python (Recommended)**
```bash
cd "c:\Users\SAVY PC\Videos\Personal Project\Rev Website"
python -m http.server 8000
```
Then open: http://localhost:8000

**Option B: Using Live Server (VS Code)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Click "Open with Live Server"

**Option C: Direct File Open**
- Simply double-click `index.html` to open in browser
- Note: Some features may not work without a server

---

## WordPress Integration Setup

### 1. Get Your WordPress API URL

If you have a WordPress site:
1. Go to your WordPress admin
2. Your API URL is: `https://yoursite.com/wp-json/wp/v2`
3. Test it by visiting: `https://yoursite.com/wp-json/wp/v2/posts`

### 2. Update the Configuration

Open `js/wordpress.js` and change line 6:

```javascript
// Replace this line:
const WP_API_URL = 'https://your-wordpress-site.com/wp-json/wp/v2';

// With your actual WordPress URL:
const WP_API_URL = 'https://smartincometools.com/wp-json/wp/v2';
```

### 3. Setup WordPress Categories

In your WordPress admin, create these categories with exact slugs:

| Category Name | Slug (URL) |
|--------------|------------|
| AI Tools | `ai-tools` |
| Make Money Online | `make-money` |
| Digital Skills | `digital-skills` |
| Productivity | `productivity` |
| Freelancing | `freelancing` |

### 4. Enable Featured Images

Make sure your WordPress posts have featured images:
1. Edit a post in WordPress
2. Set a "Featured Image" in the sidebar
3. The website will automatically pull these images

---

## Email Newsletter Integration

### Option 1: Mailchimp Integration

1. **Get your Mailchimp form action URL:**
   - Login to Mailchimp
   - Go to Audience → Signup forms → Embedded forms
   - Copy the form action URL

2. **Update the forms:**
   
   In each HTML file, find the signup form and update:
   ```html
   <form class="signup-form" id="signup-form" 
         action="YOUR_MAILCHIMP_URL" 
         method="post">
   ```

### Option 2: ConvertKit Integration

1. Get your ConvertKit form embed code
2. Replace the signup-form section with ConvertKit's code

### Option 3: Custom Backend

Update `js/main.js`, find the signup form handler (around line 40):

```javascript
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = signupForm.querySelector('.email-input');
    const email = emailInput.value;
    
    // Add your API endpoint here
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
    });
    
    if (response.ok) {
        alert('Thank you for subscribing!');
        emailInput.value = '';
    }
});
```

---

## Google AdSense Integration

### Where to Place Ads

1. **Homepage:**
   - Between "Categories" and "Latest Posts" sections
   - Between "Blog Posts" and "Email Signup"

2. **Blog Post Page:**
   - In-article ad (after 1st paragraph)
   - Sidebar ad (desktop only)

3. **All Pages:**
   - Replace `.ad-space` divs with your AdSense code

### How to Add AdSense

1. Get your AdSense ad code from Google
2. Find sections marked with:
   ```html
   <div class="ad-space">
       Ad Space - Sidebar
   </div>
   ```
3. Replace with your AdSense code:
   ```html
   <div class="ad-space">
       <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
       <ins class="adsbygoogle"
            style="display:block"
            data-ad-client="ca-pub-XXXXXXXXXX"
            data-ad-slot="XXXXXXXXXX"></ins>
       <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
   </div>
   ```

---

## Deployment Options

### Option 1: Netlify (Free & Easy)

1. Create account at netlify.com
2. Drag & drop your website folder
3. Done! Your site is live

**Custom Domain:**
- Go to Domain settings
- Add your custom domain
- Update DNS records

### Option 2: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd "c:\Users\SAVY PC\Videos\Personal Project\Rev Website"
vercel
```

### Option 3: Traditional Hosting (Namecheap, Bluehost, etc.)

1. **Via cPanel File Manager:**
   - Login to cPanel
   - Go to File Manager
   - Navigate to `public_html`
   - Upload all files
   - Done!

2. **Via FTP:**
   - Download FileZilla
   - Connect to your host
   - Upload all files to `public_html`

---

## Customization Guide

### Change Colors

Edit `css/style.css`, find the `:root` section:

```css
:root {
    --primary: #0A66C2;        /* Change main blue color */
    --dark: #111111;           /* Change dark text color */
    --light-bg: #FFFFFF;       /* Change background */
    --soft-grey: #F5F7FA;      /* Change section backgrounds */
}
```

### Update Author Name

Search for "Arun Kumar" across all files and replace with your name.

### Add Social Media Links

In the footer of each HTML file, add:
```html
<div class="footer-col">
    <h4>Follow Us</h4>
    <ul>
        <li><a href="YOUR_TWITTER_URL">Twitter</a></li>
        <li><a href="YOUR_LINKEDIN_URL">LinkedIn</a></li>
        <li><a href="YOUR_YOUTUBE_URL">YouTube</a></li>
    </ul>
</div>
```

---

## Testing Checklist

Before going live, test:

- [ ] Homepage loads correctly
- [ ] Mobile menu works
- [ ] All navigation links work
- [ ] Blog posts load from WordPress
- [ ] Category filtering works
- [ ] Search functionality works
- [ ] Email signup works
- [ ] Form submissions work
- [ ] Mobile responsiveness
- [ ] All images load
- [ ] Footer links work

---

## Troubleshooting

### WordPress posts not loading?

1. Check your WordPress API URL in `js/wordpress.js`
2. Test the API directly: `https://yoursite.com/wp-json/wp/v2/posts`
3. Make sure WordPress REST API is enabled
4. Check browser console for errors (F12)

### Mobile menu not working?

1. Check if `js/main.js` is loaded
2. Open browser console (F12) and check for JavaScript errors
3. Clear browser cache

### Forms not submitting?

1. Add email integration (see Email Newsletter Integration above)
2. Check browser console for errors
3. Test with simple `alert()` first

### Images not showing?

1. Check file paths are correct
2. Make sure images are in correct folders
3. Use relative paths (e.g., `images/logo.png`)

---

## Support & Updates

For questions or issues:
1. Check the README.md file
2. Review this SETUP.md guide
3. Check browser console for errors (F12)

---

**Good luck with your Smart Income Tools website! 🚀**
