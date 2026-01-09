# The Savory Bee - Website Redesign

A modern, chic website redesign for The Savory Bee food truck and bistro in Potlatch, Idaho.

## 🎨 Design Features

### Color Palette
- **Primary Gold**: #d4a574 - Elegant accent color
- **Dark Charcoal**: #2d2d2d - Deep, sophisticated text
- **Cream Accent**: #f5e6d3 - Warm background tones

### Typography
- **Display Font**: Playfair Display (elegant, serif)
- **Body Font**: Inter (modern, clean sans-serif)

## 📁 Project Structure

```
The-Savory-Bee/
├── index.html          # Main homepage
├── styles.css          # All styling and responsive design
├── script.js           # Interactive features and animations
├── README.md           # This file
└── assets/             # (Create this folder for images/logos)
    └── logo.svg        # Add your logo here
```

## ✨ Key Sections

1. **Navigation Bar** - Fixed header with smooth scrolling
2. **Hero Section** - Eye-catching welcome with call-to-action
3. **Signature Menu** - Featured dishes showcase
4. **About** - Brand story and values
5. **Location & Hours** - Easy-to-find details
6. **Contact & Socials** - Multiple ways to reach you
7. **Footer** - Quick links and info

## 🚀 Features

- ✅ Fully Responsive (mobile, tablet, desktop)
- ✅ Smooth Animations & Scroll Effects
- ✅ Mobile Menu (Hamburger Navigation)
- ✅ Fast Loading (no unnecessary dependencies)
- ✅ SEO Friendly
- ✅ Accessibility Compliant
- ✅ Modern Color Scheme
- ✅ Integration with existing services (Toast, Catering PDF, Maps)

## 💻 Local Development

### Option 1: Using Python (Simple HTTP Server)
```bash
cd /Users/marie/Desktop/The-Savory-Bee
python3 -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 2: Using Node.js (http-server)
```bash
npm install -g http-server
cd /Users/marie/Desktop/The-Savory-Bee
http-server
```

### Option 3: Using VS Code Live Server
- Install the "Live Server" extension in VS Code
- Right-click on `index.html` → "Open with Live Server"

## 🖼️ Adding Your Logo and Images

1. Create an `assets` folder in the project root
2. Add your logo as `assets/logo.svg` (recommended) or `assets/logo.png`
3. Update the logo path in `index.html` if needed
4. Add food item images and replace emoji placeholders

```html
<!-- Current logo placeholder in index.html -->
<img src="assets/logo.svg" alt="The Savory Bee" class="logo-img">

<!-- Update menu cards with real images -->
<div class="menu-card-image">
    <img src="assets/salad.jpg" alt="Fresh Salads">
</div>
```

## 🎨 Customization

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #d4a574;      /* Change to your brand color */
    --secondary-color: #2d2d2d;
    --accent-color: #f5e6d3;
    --text-dark: #1a1a1a;
    --text-light: #666666;
}
```

### Update Content
All main content is in `index.html`. Simply edit:
- Section titles
- Menu item descriptions
- Social media links
- Contact information

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔗 Integrated External Links

- **Menu**: Toast POS system
- **Catering**: PDF flipbook
- **Maps**: Google Maps directions
- **Social**: Facebook & Instagram
- **Email**: Direct contact

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - Free)
1. Create a Netlify account
2. Connect your GitHub repository
3. Netlify auto-deploys on every push
4. Custom domain: `www.thesavorybee.com`

### Option 2: Vercel
1. Create a Vercel account
2. Import your GitHub repository
3. Automatic deployments

### Option 3: GitHub Pages
1. Push to a GitHub repository
2. Enable Pages in repository settings
3. Free hosting at `username.github.io/The-Savory-Bee`

### Option 4: Traditional Web Host
1. FTP/SFTP your files to your hosting provider
2. Point domain to the host
3. Update DNS settings

## 🔒 SEO Optimization

The website includes:
- Semantic HTML5
- Meta tags
- Proper heading hierarchy
- Fast loading times
- Mobile responsiveness
- Schema markup ready

## 📊 Performance Tips

1. Optimize images (use WebP format)
2. Use CDN for fonts (already configured)
3. Minify CSS/JS for production
4. Enable Gzip compression on server
5. Use caching headers

## 🛠️ Future Enhancements

- [ ] Photo gallery section
- [ ] Online reservation system
- [ ] Menu management system
- [ ] Customer testimonials/reviews
- [ ] Blog for food/business updates
- [ ] Email newsletter signup
- [ ] Event calendar
- [ ] Staff/team section

## 📧 Contact & Support

For updates or questions about the website:
- Email: thesavorybee@gmail.com
- Facebook: facebook.com/thesavorybee
- Instagram: instagram.com/the_savory_bee/

## 📄 License

© 2026 The Savory Bee. All rights reserved.

---

**Ready to deploy?** Let's make The Savory Bee the most beautiful bistro website around! 🐝✨
