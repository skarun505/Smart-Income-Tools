# Logo & Branding Guide

## Logo Files

### Available Assets
- **`images/logo.png`** - Full vertical logo with icon and text
- **`images/logo-horizontal.png`** - Horizontal logo for header (currently in use)
- **`images/favicon.png`** - Browser tab icon

### Logo Design
The Smart Income Tools logo features:
- **Icon:** Lightbulb with upward trending arrow
- **Symbolism:** 
  - Lightbulb = Smart ideas & intelligence
  - Arrow = Income growth & progress
- **Color:** Primary blue (#0A66C2)
- **Style:** Modern, minimal, professional

## Icon System

### Font Awesome Icons
All icons use Font Awesome 6.5.1 (free version)

### Category Icons
- **AI Tools:** `<i class="fas fa-robot"></i>` 🤖
- **Make Money Online:** `<i class="fas fa-laptop-code"></i>` 💻
- **Digital Skills:** `<i class="fas fa-graduation-cap"></i>` 🎓
- **Productivity:** `<i class="fas fa-brain"></i>` 🧠
- **Freelancing:** `<i class="fas fa-briefcase"></i>` 💼

### Section Icons (Resources Page)
- **AI Tools:** `<i class="fas fa-robot"></i>`
- **Learning:** `<i class="fas fa-graduation-cap"></i>`
- **Freelance:** `<i class="fas fa-briefcase"></i>`
- **Blogging:** `<i class="fas fa-globe"></i>`
- **Productivity:** `<i class="fas fa-bolt"></i>`

## Usage Guidelines

### Header Logo
```html
<div class="logo">
    <a href="index.html">
        <img src="images/logo-horizontal.png" alt="Smart Income Tools" class="logo-img">
    </a>
</div>
```

### Favicon
```html
<link rel="icon" type="image/png" href="images/favicon.png">
```

### Category Icons
```html
<div class="category-icon">
    <i class="fas fa-robot"></i>
</div>
```

### Section Title Icons
```html
<h2 class="section-title">
    <i class="fas fa-robot"></i> AI Tools
</h2>
```

## Creating New Sizes

If you need different logo sizes:

1. **Square Logo** - Use `logo.png` for social media profiles
2. **Horizontal Logo** - Use `logo-horizontal.png` for headers
3. **Favicon** - Already optimized for browser tabs

## Brand Colors

- **Primary Blue:** #0A66C2
- **Dark:** #111111
- **Icon Color:** Same as primary blue

## Design Consistency

✅ **DO:**
- Use Font Awesome icons consistently
- Maintain primary blue color for all icons
- Keep logo proportions intact
- Use horizontal logo in header

❌ **DON'T:**
- Mix emojis with Font Awesome icons
- Change logo colors
- Distort logo aspect ratio
- Use low-quality logo images

---

**All emojis have been replaced with Font Awesome icons for:**
- Professional appearance
- Consistent styling
- Better scalability
- Cross-platform compatibility
