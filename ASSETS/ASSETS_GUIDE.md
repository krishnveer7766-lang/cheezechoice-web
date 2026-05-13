# cheezECHOICE — Complete Asset Guide & Site Blueprint
> Source site: https://cheezechoice.appenexus.tech/  
> All assets are saved in: `assets/images/`  
> This document is a complete reference to rebuild the site from scratch with zero prior knowledge.

---

## 1. DESIGN SYSTEM

### 1.1 Fonts
The site uses **two Google Fonts**:
| Font | Role | Import |
|------|------|--------|
| **Lexend** (wght 100–900) | Headings: h1, h2, h3, h4 | `https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap` |
| **Manrope** (wght 200–800) | Body text, paragraphs, nav links | `https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap` |

### 1.2 Color Palette (CSS Variables)
```css
:root {
    --primery: #935eb2;           /* Main purple — buttons, accents, links */
    --secondary: #faf9f5;         /* Page background (warm off-white) */
    --secondary-dark: #f4f2e9;    /* Slightly darker bg for alternating sections */
    --border: #e3d3cf;            /* Card/input borders */
    --body-text: #000000;         /* Default text color */
    --light-primery: #fee7df;     /* Light peach — title badge background */
    --white: #fff;
    --black: #000000;
    --dark: #090023;              /* Very dark navy — used in footer bg */
    --dark2: #2c2444;             /* Slightly lighter dark navy */
    --dark-greay: #9599ab;
    --greay: #787878;
    --red-color: #ff0000;
    --green: #28b90c;
}
```

### 1.3 Typography Scale
| Tag | Font | Size | Weight |
|-----|------|------|--------|
| h1 | Lexend | 60–65px | 600 |
| h2 | Lexend | 50px | 600 |
| h3 | Lexend | 40px | 600 |
| h4 | Lexend | 30px | 600 |
| h5 | Manrope | 20px | 700 |
| h6 | Manrope | 18px | 700 |
| body / p | Manrope | 16px | 400 |
| section p | Manrope | 18px | 400 |

### 1.4 Libraries Used
| Library | Purpose |
|---------|---------|
| Bootstrap 4/5 | Grid layout, navbar collapse, utility classes |
| Owl Carousel | Dish image slider (horizontal scroll) |
| AOS (Animate on Scroll) | Fade-in/slide animations triggered by scroll |
| IcoFont | Icon font (phone, email, social icons, etc.) |
| Typed.js | Typing animation in the hero section |

---

## 2. PAGE SECTIONS (Top to Bottom)

The homepage (`index.html`) has these sections in order:

```
1. Preloader
2. Header / Navbar
3. Hero / Banner Section
4. Why Choose Us Section
5. Dishes Carousel Section
6. Win-Win (Service/Features) Section
7. How It Works Section
8. Register Restaurant CTA Section
9. Contact / Support CTA Bar
10. Footer
```

---

## 3. ASSET REFERENCE — Every Image Explained

### 3.1 Logo / Branding
| File | Used In | Notes |
|------|---------|-------|
| `cheezECHOICE.png` | Navbar brand logo | Displayed alongside text "cheezECHOICE" in header. Width: ~130px |
| `cc.png` | Footer logo | Larger version of the logo used in the footer's left column |

> **Note:** There's also a `cheezECHOICEnobg.png` used as the favicon (referenced in source HTML but not in the image list — the site uses it as `<link rel="shortcut icon">`). It's a transparent-bg version.

---

### 3.2 Hero / Banner Section
| File | Used In | Notes |
|------|---------|-------|
| `hero_bg.webp` | Hero section background | Full-width background image behind the hero text and phone mockup |
| `hero_image.webp` | Hero section right column | Phone mockup / app screenshot shown on the right side of the hero |
| `googleplay.webp` | Hero CTA buttons | "Get it on Google Play" badge button image |
| `appstorebtn.webp` | Hero CTA buttons | "Download on the App Store" badge button image |

**Hero Section Layout:**
- Left col (col-lg-6): Typing text animation → H1 heading → paragraph → two app store buttons stacked horizontally
- Right col (col-lg-6): `hero_image.webp` — the phone mockup
- Background: `hero_bg.webp` positioned absolutely behind everything
- H1 text: *"Fast & best **food delivery** services in your town"* (the word "food delivery" is in `--primery` purple)
- Paragraph: *"We commit to delivering your food to you within 30 minutes."*
- Typed.js cycles through food category words above the H1

---

### 3.3 USP / Stats Section (Currently Hidden / Commented Out)
| File | Used In | Notes |
|------|---------|-------|
| `usp1.webp` | USP counter box 1 | Icon for "Happy Users" stat (500+) |
| `usp2.webp` | USP counter box 2 | Icon for "Positive Reviews" stat (18+) |
| `usp3.webp` | USP counter box 3 | Icon for "Restaurant Listings" stat (30+) |
| `usp4.webp` | USP counter box 4 | Icon for "Successful deliveries" stat (98+) |

> ⚠️ **This entire section is commented out in the original HTML.** The USP boxes with counters exist in the CSS but are not rendered. If you want to enable it, place it right after the Hero section with a 4-column grid: `col-lg-3 col-md-6 col-sm-6` for each box.

---

### 3.4 "Why Choose Us" Section
| File | Used In | Notes |
|------|---------|-------|
| `features_frame.webp` | Right column image | Main phone app screenshot/frame shown on the right |
| `whyicon1.webp` | Feature block 1 icon | Icon for "Delivery in 30 min" |
| `whyicon2.webp` | Feature block 2 icon | Icon for "Quality Food" |
| `whyicon3.webp` | Feature block 3 icon | Icon for "Track Live Map" |

**Section Layout:**
- Section badge: "why use cheezECHOICE" (uppercase, in `--light-primery` pill badge)
- H2: *"Why choose us"*
- Paragraph description centered below
- Below that: 2-column layout
  - Left col (col-lg-6): 3 stacked feature blocks, each with icon + title + description, animated `fade-right`
  - Right col (col-lg-6): `features_frame.webp` animated `fade-up`
- Feature block HTML structure:
  ```html
  <div class="why_data_block">
    <div class="icon"><img src="images/whyicon1.webp"></div>
    <div class="text"><h6>Title</h6><p>Description</p></div>
  </div>
  ```

---

### 3.5 Dishes Carousel Section
| File | Used In | Notes |
|------|---------|-------|
| `dish1.webp` | Carousel slide 1 | Individual food dish photo |
| `dish2.webp` | Carousel slide 2 | Individual food dish photo |
| `dish3.webp` | Carousel slide 3 | Individual food dish photo |
| `dish4.webp` | Carousel slide 4 | Individual food dish photo |
| `dish5.webp` | Carousel slide 5 | Individual food dish photo |
| `dish6.webp` | Carousel slide 6 | Individual food dish photo |
| `dish7.webp` | Carousel slide 7 | Individual food dish photo |
| `dish8.webp` | Carousel slide 8 | Individual food dish photo |
| `dish9.webp` | Carousel slide 9 | Individual food dish photo |
| `dish10.webp` | Carousel slide 10 | Individual food dish photo |

**Section Layout:**
- Section badge: "yummy dishes!"
- H2: *"Access over 1000+ dishes with just a tap"*
- Paragraph below
- Below that: **Owl Carousel** with ID `#about_slider` — auto-scrolling horizontal strip of all 10 dish images
- Below carousel: centered text *"Food at your fingertips!"* + Google Play & App Store buttons again
- Carousel settings (in JS): loop: true, autoplay: true, responsive breakpoints for showing 2/3/4/5 slides at different screen widths

---

### 3.6 Win-Win / Service / Features Section
| File | Used In | Notes |
|------|---------|-------|
| `for_restaurant.webp` | Left image block | Restaurant-related illustration/screenshot on the left side |

**Section Layout:**
- Section badge: "Advanced Features"
- H2: *"Win-win for restaurants & users"*
- Paragraph below
- Below that: **reversed 2-column row** (`flex-row-reverse`)
  - Left col (col-md-6): `for_restaurant.webp` inside a dark bg styled box with slight rotation (CSS `rotate_right` class, `dark_bg` class)
  - Right col (col-md-6): 
    - Small badge "for restaurant"
    - H3: *"Effortless management of restaurant operations."*
    - Paragraph
    - A `<ul class="design_block">` with 2 list items (each with H6 + p):
      - "Handling of orders" — *"Efficient order handling ensures accuracy, reduces wait times..."*
      - "Sale system connectivity" — *"Integrated sales systems enable real-time tracking..."*
    - Purple button: **"Register Your Restaurant"** → links to `/restaurentpartner`

---

### 3.7 "How It Works" Section (Dark Purple Background)
| File | Used In | Notes |
|------|---------|-------|
| `how1.webp` | Step 1 image | Illustration for "Download App & create account" |
| `how2.webp` | Step 2 image | Illustration for "Place orders at your preferred eatery" |
| `how3.webp` | Step 3 image | Illustration for "Get it delivered to your home" |
| `device.webp` | Bottom decorative element | Phone/tablet device mockup placed at the bottom of the section |

**Section Layout:**
- Dark purple background (`--dark` / `--dark2`)
- White text throughout (uses `white_text` class)
- Section badge: "Easy Steps"
- H2: *"How it Works"*
- Paragraph below
- Below: 3 horizontal step blocks in a row (`listing_inner` div), each:
  ```html
  <div class="af_block">
    <div class="img"><img src="images/howX.webp"></div>
    <div class="text"><h5>Step Title</h5><p>Description</p></div>
    <div class="process_num">01</div>   <!-- big number 01/02/03 -->
  </div>
  ```
- Below steps: centered text *"Hungry? Just tap and eat."* + app store buttons (white version)
- At the very bottom of the section: `device.webp` floated/positioned decoratively

---

### 3.8 Register Restaurant CTA Section (Currently Active)
> Note: A `download_app_new` section also exists in the HTML but is **fully commented out**. It used `download_food1.webp`, `download_food2.webp`, `download_food3.webp`.

**Section Layout:**
- Full-width dark purple background block
- Centered content, single column (col-lg-7 centered)
- Small badge: "register restaurant"
- H2: *"Begin gaining more customers today"*
- Paragraph
- Purple button: **"Register Restaurant"** → `/restaurentpartner`

---

### 3.9 Download Section Assets (Available but Commented Out)
| File | Available For | Notes |
|------|--------------|-------|
| `download_food1.webp` | Left column food image | Would appear on left side of download CTA section |
| `download_food2.webp` | Right column food image | Would appear on right side of download CTA section |
| `download_food3.webp` | Mobile version of download_food1 | Shown on mobile via CSS `d-block d-lg-none` |

> These images are downloaded and ready. The entire "App Download New" section just needs to be uncommented/rebuilt if you want to use them.

---

### 3.10 Contact / Support CTA Bar
| File | Used In | Notes |
|------|---------|-------|
| `customer-icon.webp` | Left side of CTA bar | Customer service/support icon image next to "Need support?" heading |
| `element_white_3.webp` | Decorative element | Abstract white shape positioned top-left of the CTA box |
| `element_white_4.webp` | Decorative element | Abstract white shape positioned bottom-right of the CTA box |

**Section Layout:**
- Full-width dark purple rounded box (`.cta_box`)
- Left side: customer icon + H3 *"Need support?"* + p *"Contact Us."*
- Right side: Two buttons side by side:
  - Purple button with phone icon: **"Call us now"** → `tel:123-456-7890`
  - Outline/ghost button with email icon: **"Email us"** → `mailto:someone@example.com`
- The two `element_white_X.webp` images float as absolute-positioned decorative blobs in the box corners

---

### 3.11 Footer
| File | Used In | Notes |
|------|---------|-------|
| `cc.png` | Footer logo (col 1) | Brand logo at the top of footer's left column |
| `appstorebtn.webp` | Footer app buttons (col 1) | App Store download button |
| `googleplay.webp` | Footer app buttons (col 1) | Google Play download button |

**Footer Layout — 4 columns:**
| Col | Width | Content |
|-----|-------|---------|
| 1 | col-lg-5 | Logo (`cc.png`) + brand description + app store buttons |
| 2 | col-lg-2 | "Quick Links": Home, About us, Partner with us, Contact us |
| 3 | col-lg-2 | "Support": Support, Terms & conditions, Privacy policy, Cancellation policy |
| 4 | col-lg-3 | "Subscribe us" — newsletter email input + send button |

**Bottom Footer bar** (below the 4 cols):
- Left: "© Copyrights 2024. All rights reserved."
- Center: Instagram icon + LinkedIn icon (icofont icons)
- Right: "Design & developed by Team AppeNexus"

---

## 4. PAGE ROUTES (Multi-page Site)

The original is a PHP site. Pages linked from the navbar/footer:
| Route | Page |
|-------|------|
| `/` | Homepage (described in full above) |
| `/about` | About Us page |
| `/contact` | Contact page |
| `/restaurentpartner` | Restaurant Partner registration page |
| `/carrer` | Careers page |
| `/termsandconditions` | Terms & Conditions |
| `/privacypolicy` | Privacy Policy |
| `/Cancellation-and-Refund-Policy` | Cancellation & Refund Policy |
| `/ios` | iOS app redirect page |

---

## 5. KEY UI PATTERNS & COMPONENTS

### 5.1 Title Badge
A small pill-shaped label above every section heading:
```css
.title_badge {
    color: var(--primery);           /* purple text */
    background-color: var(--light-primery); /* light peach bg */
    padding: 2px 18px;
    border-radius: 100px;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 2px;
    font-size: 12px;
}
```

### 5.2 Primary Button (Purple)
```css
.puprple_btn {
    background-color: var(--primery);
    color: white;
    border-radius: 8px;
    padding: 12px 30px;
    font-weight: 600;
    /* Hover: white fills in from left (::before pseudo-element animation) */
}
```

### 5.3 Navbar CTA Button ("Careers")
Uses class `dark_btn` — same purple bg, but outlined style with `btn_bottom` shadow effect (a border box offset below and to the right of the button).

### 5.4 Sticky Header
- Header starts `position: absolute` (transparent on top of hero)
- On scroll, JS adds class `fixed` → header becomes `position: fixed` with `backdrop-filter: blur(8px)` and `background: rgba(255,255,255,0.8)`

### 5.5 Preloader
A spinning triple-ring loader centered on screen, shown until page fully loads:
```html
<div id="preloader">
  <div id="loader"></div>
</div>
```
JS hides it after page load: `$('#preloader').delay(300).fadeOut('slow');`

### 5.6 AOS Animations
Every major element uses `data-aos` attributes:
- `data-aos="fade-up"` — slides up from below as you scroll to it
- `data-aos="fade-right"` — slides in from the left
- `data-aos="fade-in"` — simple fade
- `data-aos-duration="1500"` — animation duration in ms
- `data-aos-delay="100"` — delay before starting

Initialize in JS: `AOS.init({ once: true });`

### 5.7 Typed.js Hero Animation
In the hero, a typing animation runs above the H1:
```js
var typed = new Typed('#typed', {
    strings: ['Burgers', 'Pizza', 'Biryani', 'Rolls', 'Momos'], // replace with actual food categories
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
});
```

### 5.8 Owl Carousel (Dishes)
```js
$("#about_slider").owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    dots: false,
    nav: false,
    responsive: {
        0: { items: 2 },
        600: { items: 3 },
        1000: { items: 5 }
    }
});
```

### 5.9 Blure Shape Decorations
Several sections have abstract blurred blob shapes in background corners:
```html
<div class="blure_shape bs_1"></div>
<div class="blure_shape bs_2"></div>
```
These are CSS-only colored div blobs with `filter: blur(80px)` and low opacity, giving the glassmorphism-style background glow effect.

### 5.10 Moving/Floating Animation
Used on the hero phone image and some decorative elements:
```css
.moving_animation {
    animation: moving_object 6s infinite linear;
}
@keyframes moving_object {
    0%   { transform: translateY(0); }
    50%  { transform: translateY(-30px); }
    100% { transform: translateY(0); }
}
```

---

## 6. FOLDER STRUCTURE (Your Clone Project)

```
cheezechoice-clone/
├── index.html              ← Main homepage
├── about.html              ← About us page
├── contact.html            ← Contact page
├── assets/
│   └── images/             ← ALL 35 downloaded images (see list below)
├── css/
│   └── style.css           ← Your custom styles
├── js/
│   └── main.js             ← Your custom JS
└── ASSETS_GUIDE.md         ← This file
```

---

## 7. COMPLETE IMAGE INVENTORY

All files are in `assets/images/`:

| # | Filename | Section Used | Description |
|---|----------|-------------|-------------|
| 1 | `cheezECHOICE.png` | Navbar | Brand logo (colored) |
| 2 | `cc.png` | Footer | Brand logo (footer version) |
| 3 | `hero_bg.webp` | Hero | Full-width section background |
| 4 | `hero_image.webp` | Hero | Right-side phone mockup |
| 5 | `googleplay.webp` | Hero, Dishes, How It Works, Footer | Google Play badge |
| 6 | `appstorebtn.webp` | Hero, Dishes, How It Works, Footer | App Store badge |
| 7 | `usp1.webp` | USP Section (commented out) | "Happy Users" counter icon |
| 8 | `usp2.webp` | USP Section (commented out) | "Positive Reviews" counter icon |
| 9 | `usp3.webp` | USP Section (commented out) | "Restaurant Listings" counter icon |
| 10 | `usp4.webp` | USP Section (commented out) | "Successful Deliveries" counter icon |
| 11 | `whyicon1.webp` | Why Choose Us | "30 min delivery" feature icon |
| 12 | `whyicon2.webp` | Why Choose Us | "Quality Food" feature icon |
| 13 | `whyicon3.webp` | Why Choose Us | "Live Map Tracking" feature icon |
| 14 | `features_frame.webp` | Why Choose Us | Right-side app screenshot frame |
| 15 | `dish1.webp` | Dishes Carousel | Food photo slide 1 |
| 16 | `dish2.webp` | Dishes Carousel | Food photo slide 2 |
| 17 | `dish3.webp` | Dishes Carousel | Food photo slide 3 |
| 18 | `dish4.webp` | Dishes Carousel | Food photo slide 4 |
| 19 | `dish5.webp` | Dishes Carousel | Food photo slide 5 |
| 20 | `dish6.webp` | Dishes Carousel | Food photo slide 6 |
| 21 | `dish7.webp` | Dishes Carousel | Food photo slide 7 |
| 22 | `dish8.webp` | Dishes Carousel | Food photo slide 8 |
| 23 | `dish9.webp` | Dishes Carousel | Food photo slide 9 |
| 24 | `dish10.webp` | Dishes Carousel | Food photo slide 10 |
| 25 | `for_restaurant.webp` | Win-Win Section | Left image block illustration |
| 26 | `how1.webp` | How It Works | Step 1 illustration |
| 27 | `how2.webp` | How It Works | Step 2 illustration |
| 28 | `how3.webp` | How It Works | Step 3 illustration |
| 29 | `device.webp` | How It Works | Bottom device mockup decoration |
| 30 | `download_food1.webp` | Download Section (commented out) | Left food image |
| 31 | `download_food2.webp` | Download Section (commented out) | Right food image |
| 32 | `download_food3.webp` | Download Section (commented out) | Mobile version food image |
| 33 | `element_white_3.webp` | Contact CTA bar | Decorative white blob (top-left) |
| 34 | `element_white_4.webp` | Contact CTA bar | Decorative white blob (bottom-right) |
| 35 | `customer-icon.webp` | Contact CTA bar | Support/customer service icon |

---

## 8. EXTERNAL DEPENDENCIES (CDN Links)

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" rel="stylesheet">

<!-- Bootstrap CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">

<!-- Owl Carousel CSS -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css">

<!-- AOS CSS -->
<link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css">

<!-- IcoFont -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/icofont/1.0.1/css/icofont.min.css">

<!-- JS (before </body>) -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
```

---

## 9. QUICK REBUILD CHECKLIST

When starting fresh, do this in order:

- [ ] Link all CDNs in `<head>` and before `</body>`
- [ ] Set CSS variables in `:root`
- [ ] Set `font-family: 'Manrope'` on `body`, `font-family: 'Lexend'` on h1-h4
- [ ] Build Navbar with brand logo + 5 nav links (last one is a button style)
- [ ] Build Hero: 2-col, typed text + h1 + p + app buttons | phone image
- [ ] (Optional) USP counter section with `usp1-4.webp`
- [ ] Build "Why Choose Us": title + 3 feature blocks (whyicon1-3) | features_frame
- [ ] Build Dishes carousel with Owl Carousel + dish1-10.webp
- [ ] Build Win-Win section: for_restaurant.webp left | text + list right (reversed row)
- [ ] Build "How It Works" dark section: 3 steps (how1-3.webp) + device.webp at bottom
- [ ] Build Register Restaurant CTA section (dark purple block, centered)
- [ ] (Optional) Download section with download_food1-3.webp
- [ ] Build Contact CTA bar: customer-icon + text left | call/email buttons right + element decorations
- [ ] Build Footer: 4 columns (logo+desc+apps | quick links | support | newsletter)
- [ ] Init AOS: `AOS.init({ once: true })`
- [ ] Init Typed.js on `#typed`
- [ ] Init Owl Carousel on `#about_slider`
- [ ] Add sticky header logic: add `fixed` class on scroll
- [ ] Add preloader fade-out on page load

---

*Generated from live analysis of https://cheezechoice.appenexus.tech/ on 2026-05-13*
