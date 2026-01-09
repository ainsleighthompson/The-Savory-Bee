# The Savory Bee - Customization Examples

## Quick Code Snippets for Common Edits

### 1. Change Primary Brand Color

**Location**: `styles.css` Line 8-10

**Current:**
```css
--primary-color: #d4a574;  /* Gold */
```

**Examples:**
```css
--primary-color: #c67c4e;  /* Warm rust */
--primary-color: #8b6f47;  /* Deep brown */
--primary-color: #d4a574;  /* Original gold */
--primary-color: #b8860b;  /* Dark goldenrod */
--primary-color: #daa520;  /* Goldenrod */
```

---

### 2. Add Your Logo

**Location**: `index.html` Line 15

**Current:**
```html
<img src="assets/logo.svg" alt="The Savory Bee" class="logo-img">
```

**Steps:**
1. Create `assets` folder
2. Save your logo as `assets/logo.svg` (or `.png`)
3. Logo should be 40x40 pixels or larger

**If PNG instead:**
```html
<img src="assets/logo.png" alt="The Savory Bee" class="logo-img">
```

---

### 3. Replace Emoji with Real Images

**Location**: `index.html` Menu Section (Lines 96-115)

**Current (with emoji):**
```html
<div class="menu-card">
    <div class="menu-card-image">🥗</div>
    <h3>Fresh & Bold</h3>
    <p>Creative salads and fresh-pressed juices</p>
</div>
```

**Updated (with image):**
```html
<div class="menu-card">
    <img src="assets/salad.jpg" alt="Fresh Salad" class="menu-card-image">
    <h3>Fresh & Bold</h3>
    <p>Creative salads and fresh-pressed juices</p>
</div>
```

**Update CSS** in `styles.css` Line 304:
```css
.menu-card-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 1rem;
    display: block;
}
```

---

### 4. Update Contact Information

**Location**: `index.html` Contact Section (Lines 195-205)

**Email:**
```html
<!-- Original -->
<a href="mailto:thesavorybee@gmail.com" class="contact-link">📧 thesavorybee@gmail.com</a>

<!-- Update to your email -->
<a href="mailto:youremail@example.com" class="contact-link">📧 youremail@example.com</a>
```

**Social Media Links:**
```html
<!-- Original Facebook -->
<a href="https://www.facebook.com/thesavorybee" class="social-icon">f</a>

<!-- Update to your URL -->
<a href="https://www.facebook.com/your-page-name" class="social-icon">f</a>
```

---

### 5. Update Business Hours

**Location**: `index.html` Location Section (Lines 168-178)

**Current:**
```html
<div class="hour-row"><span>Monday - Friday</span><span>7:00 am - 6:00 pm</span></div>
<div class="hour-row"><span>Saturday</span><span>8:00 am - 2:00 pm</span></div>
<div class="hour-row"><span>Sunday</span><span>Closed</span></div>
```

**If you change hours:**
```html
<div class="hour-row"><span>Monday - Friday</span><span>8:00 am - 5:00 pm</span></div>
<div class="hour-row"><span>Saturday</span><span>9:00 am - 3:00 pm</span></div>
<div class="hour-row"><span>Sunday</span><span>10:00 am - 2:00 pm</span></div>
```

---

### 6. Add a New Menu Item Card

**Location**: `index.html` Menu Grid (Lines 95-120)

**Template:**
```html
<div class="menu-card">
    <div class="menu-card-image">🍜</div>
    <h3>Your Dish Name</h3>
    <p>Brief description of the dish</p>
    <a href="#" class="menu-link">Learn More →</a>
</div>
```

**With Image:**
```html
<div class="menu-card">
    <img src="assets/your-dish.jpg" alt="Dish Name" class="menu-card-image">
    <h3>Your Dish Name</h3>
    <p>Brief description of the dish</p>
    <a href="#" class="menu-link">Learn More →</a>
</div>
```

---

### 7. Add a Hero Background Image

**Location**: `styles.css` Hero Section (Line 192)

**Current:**
```css
.hero {
    background: linear-gradient(135deg, var(--accent-color) 0%, rgba(245, 230, 211, 0.5) 100%);
}
```

**With background image:**
```css
.hero {
    background: linear-gradient(135deg, rgba(212, 165, 116, 0.9) 0%, rgba(245, 230, 211, 0.8) 100%), url('assets/hero-bg.jpg');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}
```

---

### 8. Change Font Styles

**Location**: `styles.css` Line 19-21

**Current:**
```css
--font-display: 'Playfair Display', serif;
--font-body: 'Inter', sans-serif;
```

**Alternative combinations:**

**Elegant:**
```css
--font-display: 'Georgia', serif;
--font-body: 'Segoe UI', sans-serif;
```

**Modern:**
```css
--font-display: 'Montserrat', sans-serif;
--font-body: 'Open Sans', sans-serif;
```

**Classic:**
```css
--font-display: 'Cormorant Garamond', serif;
--font-body: 'Lato', sans-serif;
```

**Also update HTML `<head>`** (Line 7):
```html
<!-- Add new fonts to this line -->
<link href="https://fonts.googleapis.com/css2?family=YOUR-FONT:wght@600;700&display=swap" rel="stylesheet">
```

---

### 9. Add a Newsletter Signup Form

**Location**: Add before closing `</footer>` tag

**Code:**
```html
<section class="newsletter">
    <div class="container">
        <h3>Get Updates & Specials</h3>
        <p>Subscribe to our email list for weekly specials and updates</p>
        <form class="newsletter-form">
            <input type="email" placeholder="Your email..." required>
            <button type="submit" class="btn btn-primary">Subscribe</button>
        </form>
    </div>
</section>
```

**Add to `styles.css`:**
```css
.newsletter {
    padding: 3rem 2rem;
    background-color: var(--accent-color);
    text-align: center;
}

.newsletter h3 {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
}

.newsletter-form {
    display: flex;
    gap: 1rem;
    max-width: 500px;
    margin: 1.5rem auto 0;
    flex-wrap: wrap;
    justify-content: center;
}

.newsletter-form input {
    padding: 0.875rem 1rem;
    border: 2px solid var(--primary-color);
    border-radius: 4px;
    font-size: 1rem;
    flex: 1;
    min-width: 200px;
}

.newsletter-form input::placeholder {
    color: #999;
}

.newsletter-form button {
    min-width: 150px;
}
```

---

### 10. Add Customer Testimonials Section

**Location**: Add after "About" section (around Line 152)

**Code:**
```html
<section class="testimonials">
    <div class="container">
        <h2 class="section-title">What Our Customers Say</h2>
        <p class="section-subtitle">Real feedback from people who love The Savory Bee</p>
        
        <div class="testimonial-grid">
            <div class="testimonial">
                <p class="testimonial-text">"The best food truck in town! Every dish is made with love and care. Highly recommend!"</p>
                <p class="testimonial-author">- Sarah M.</p>
            </div>
            <div class="testimonial">
                <p class="testimonial-text">"Fresh ingredients and creative flavors. This is what artisan food is all about."</p>
                <p class="testimonial-author">- John D.</p>
            </div>
            <div class="testimonial">
                <p class="testimonial-text">"My go-to lunch spot. Fast service and consistently amazing food!"</p>
                <p class="testimonial-author">- Maria L.</p>
            </div>
        </div>
    </div>
</section>
```

**Add to `styles.css`:**
```css
.testimonials {
    padding: 5rem 2rem;
    background-color: #fafaf8;
}

.testimonial-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.testimonial {
    padding: 2rem;
    background-color: white;
    border-radius: 8px;
    border-left: 4px solid var(--primary-color);
}

.testimonial-text {
    font-style: italic;
    margin-bottom: 1rem;
    color: var(--text-light);
    line-height: 1.8;
}

.testimonial-author {
    font-weight: 600;
    color: var(--text-dark);
}
```

---

### 11. Customize Button Hover Effects

**Location**: `styles.css` Button styles (Line 66-83)

**Current primary button hover:**
```css
.btn-primary:hover {
    background-color: #c4945a;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(212, 165, 116, 0.3);
}
```

**Make it more dramatic:**
```css
.btn-primary:hover {
    background-color: #c4945a;
    transform: scale(1.05);
    box-shadow: 0 12px 24px rgba(212, 165, 116, 0.4);
}
```

**Make it more subtle:**
```css
.btn-primary:hover {
    background-color: #c4945a;
    box-shadow: 0 4px 8px rgba(212, 165, 116, 0.2);
}
```

---

### 12. Add Animation to Logo

**Location**: `styles.css` Line 220+

**Add this new animation:**
```css
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.logo-img {
    animation: spin 0.6s ease-in-out;
}

.logo-img:hover {
    animation: spin 0.6s ease-in-out;
}
```

---

### 13. Change Mobile Breakpoint

**Location**: `styles.css` Lines 520+

**Current:**
```css
@media (max-width: 768px) {
    /* Mobile styles */
}
```

**For larger tablets:**
```css
@media (max-width: 900px) {
    /* Adjust styles for tablets up to 900px */
}
```

---

### 14. Add Google Analytics

**Location**: `index.html` before `</head>` tag

**Code:**
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your actual Google Analytics ID.

---

### 15. Add Facebook Pixel

**Location**: `index.html` before `</head>` tag

**Code:**
```html
<!-- Facebook Pixel -->
<script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'YOUR_PIXEL_ID');
    fbq('track', 'PageView');
</script>
<noscript>
    <img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/>
</noscript>
```

Replace `YOUR_PIXEL_ID` with your Facebook Pixel ID.

---

## 🎨 Color Palette Generator

If you want to explore different color schemes:

**Monochromatic (variations of one color):**
```css
--primary-color: #d4a574;     /* Main */
--secondary-color: #b8915d;   /* Darker */
--accent-color: #e8c9a0;      /* Lighter */
```

**Complementary (opposite colors):**
```css
--primary-color: #d4a574;     /* Gold */
--secondary-color: #2d4d7e;   /* Blue (opposite) */
--accent-color: #f5e6d3;      /* Light */
```

**Warm Tones:**
```css
--primary-color: #d4a574;     /* Gold */
--secondary-color: #8b4513;   /* Saddle brown */
--accent-color: #ffd99d;      /* Light peach */
```

---

## 📱 Test Responsive Design

Add this to `index.html` in DevTools Console:

```javascript
// Test different screen sizes
console.log("Desktop: 1920x1080");
console.log("Tablet: 768x1024");
console.log("Mobile: 375x667");
console.log("Small: 320x568");

// Or manually resize browser window and check
```

---

## ✅ Verification Checklist After Edits

- [ ] HTML is valid (check for missing closing tags)
- [ ] CSS has matching braces and semicolons
- [ ] All image paths are correct
- [ ] Links work and point to correct URLs
- [ ] Colors look good on both light and dark backgrounds
- [ ] Mobile view looks correct
- [ ] No console errors (F12 DevTools)
- [ ] Page loads quickly

---

## 🔗 More Resources

- **Color Picker**: colorpicker.com
- **Font Pairing**: fontpair.co
- **Image Optimizer**: tinypng.com
- **CSS Validator**: jigsaw.w3.org/css-validator
- **HTML Validator**: validator.w3.org

---

Happy customizing! 🎨✨
