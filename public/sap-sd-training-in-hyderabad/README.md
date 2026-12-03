# SV CurioTech – SAP SD Training in Hyderabad
### Production Landing Page • Hyderabad • Live Online Training

Official production landing page for **SV CurioTech – SAP SD Training in Hyderabad** (`/sap-sd-training-in-hyderabad`).

---

## 🎨 1. Design Language & Brand Identity

Engineered strictly following executive enterprise styling guidelines:
*   **Midnight Petrol (`#102B36`)**: Primary brand identity, sticky navigation, headers, dark accent panels, and typography.
*   **Warm Parchment (`#F5F0E6`)**: Background sections, calculation badges, and paper contrast surfaces.
*   **Burnt Orange (`#C66B45`)**: High-contrast action buttons (`Book Free Demo`), active indicators, and progress bars.
*   **Muted Olive (`#7B8567`)**: Architectural tags, status indicators, and course feature badges.
*   **White (`#FFFFFF`)**: Clean content cards, form fields, and elevated contrast panels.
*   **Charcoal (`#27343A`)**: Readable body typography (`15px`, `line-height: 1.65`).
*   **Typography**: Google Fonts **DM Sans** (Body) & **Manrope** (Headings), loaded asynchronously with `preconnect`.

---

## 🚀 2. Key Architecture & Features

### 1. First-Screen Hero Enquiry Form
*   **Immediate Visibility**: The enquiry form is placed right on the first screen (Hero section, right column) so visitors do not have to scroll to take action.
*   **Required Fields**:
    1. Full Name (validated for 2+ characters)
    2. Mobile Number (validated for 10-digit Indian numbers `^[6-9]\d{9}$`)
    3. Email Address (validated standard RFC email format)
    4. Interested Course ("SAP SD (Sales & Distribution)" - prefilled readonly)
*   **Submission Handling**:
    *   Saves submissions locally to `localStorage` under `sv_curiotech_leads`.
    *   Displays on-page confirmation message.
    *   Generates a one-click pre-filled WhatsApp handoff directly to `+91 6361702540`.
    *   Click-to-call link for instant phone inquiries.

### 2. Moving Placement Photo Marquee
*   **Infinite Auto-Scroll**: Horizontal auto-scrolling marquee displaying genuine student placement photos.
*   **Seamless Loop**: Automatically duplicated list powered by `@keyframes scroll-gallery` (40s linear loop).
*   **Interactive Pause**: Automatically pauses when hovered or touched.
*   **Expandable Support Details**: Minimal "Read About Our Placement Support" accordion detailing ATS resume support, mock interviews, LinkedIn profile alignment, and hiring referrals.

### 3. Clean & Expandable Layout
*   Avoids overwhelming walls of text by utilizing structured **Read More ▾ / Read Less ▴** toggles on:
    *   **About SV CurioTech** (Hands-on training approach & industry mentors).
    *   **Course Overview** (Detailed list of what students actually configure in SPRO).
    *   **Placement Assistance** (Step-by-step career services).

### 4. 9-Module Technical Curriculum + Working PDF Generator
*   **Collapsible Accordion**: 9 full technical modules from Fundamentals to S/4HANA Order-to-Cash integration, complete with T-Codes (`VA01`, `VOV8`, `V/08`, `VL01N`, `VF01`, `VKOA`).
*   **Download Syllabus PDF Button**: Opens a clean, branded, print-ready document formatted for A4 PDF download or direct printing.
*   **Verified Sample Certificate**: Direct link to sample verified certificate (`assets/certificates/SHWETA SERVESH.pdf`).

### 5. Single Interactive Learning Feature: SAP SD Interactive Practice
*   Retains **ONLY ONE** application-style interactive tool as requested, replacing all extraneous simulation widgets.
*   **10 Comprehensive Scenario Questions**:
    1. SAP SD Fundamentals
    2. Organizational Structure & Sales Area definition
    3. S/4HANA Business Partner (BP) Architecture
    4. Sales Order Processing (VA01)
    5. Pricing & Condition Technique (Access Sequence)
    6. Outbound Delivery (VL01N)
    7. Post Goods Issue (Movement 601 & COGS accounting)
    8. Billing & Revenue Account Determination (VKOA)
    9. Document Types & Category Controls (VOV8/VOV7/VOV6)
    10. Diagnostic Troubleshooting (Pricing error analysis)
*   **Interactive Features**:
    *   Selectable option cards (A, B, C, D).
    *   Instant colored feedback (correct/incorrect).
    *   Detailed technical consulting explanations.
    *   Dynamic progress bar and step counter.
    *   End-of-quiz score summary card with percentage, performance verdict, and restart button.

### 6. 10-Question FAQ Accordion
*   Fully interactive single-expand accordion answering common prospective student questions.
*   Mirrored in Schema.org `FAQPage` structured data for search engine rich snippets.

### 7. Admissions Contact & Comprehensive Footer
*   **Admissions Phone**: `+91 6361702540`
*   **WhatsApp Direct Link**: `https://wa.me/916361702540`
*   **Social Media Icons**: Dedicated links for Instagram (`@svcuriotech`), LinkedIn (`company/svcuriotech`), and YouTube (`@svcuriotech`).
*   **Trademark Disclaimer**: Clear SAP SE trademark acknowledgment and non-affiliation notice.
*   **Copyright Notice**: `© 2026 SV CurioTech. All Rights Reserved.`

---

## 📁 3. File Directory Structure

```
sap-sd-training-hyderabad/
│
├── index.html                   # Semantic HTML5 page with SEO meta, OpenGraph & Schema.org JSON-LD
├── README.md                    # This technical documentation
│
├── assets/                      # Official assets and student photos
│   ├── logo/
│   │   └── WhatsApp Image 2026-09-25 at 8.29.50 PM.jpeg   # SV CurioTech official logo
│   ├── certificates/
│   │   └── SHWETA SERVESH.pdf                              # Sample verified course certificate
│   └── placement_photos/                                   # 17 student placement portraits
│       ├── AISHWARYA.png
│       ├── anupama.png
│       ├── KARTHICK.png
│       ├── KAVITHA.png
│       ├── MADHAN.png
│       ├── MOHAN KUMAR.png
│       ├── NAVEEN KUMAR.png
│       ├── NIKITHA.png
│       ├── NIRMAL.png
│       ├── PRABHU.png
│       ├── PRADEEP KUMAR.png
│       ├── RAMESH.png
│       ├── SAHANA.png
│       ├── SENTHIL KUMAR.png
│       ├── SIRI.png
│       ├── SIVAGURU.png
│       └── vikash.png
│
├── css/
│   ├── variables.css            # Color tokens, typography, spacing, and shadows
│   ├── base.css                 # CSS reset, typography, and base layout
│   ├── components.css           # Nav, hero form, marquee, accordion, quiz, and footer styles
│   └── responsive.css           # Breakpoints for mobile, tablet, and desktop
│
└── js/
    ├── hero-form.js             # Hero form validation, localStorage persistence & WhatsApp trigger
    ├── syllabus.js              # 9-module curriculum data & accordion renderer
    ├── pdf-generator.js         # Client-side printable/downloadable syllabus PDF generator
    ├── interactive-practice.js  # The single 10-question application-style quiz
    └── main.js                  # Sticky nav, progress bar, smooth scroll, read-more toggles & marquee
```

---

## 💻 4. How to Run / Preview

The website is built with zero external build dependencies or npm packages. It runs purely on standard HTML5, CSS3, and ES6 JavaScript.

### Option 1: Direct File Opening
Double-click `index.html` in Windows Explorer or open it in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local HTTP Server (Python)
Run the following in PowerShell inside the `sap-sd-training-hyderabad` folder:
```powershell
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 3: Node `http-server` / `npx serve`
```powershell
npx serve .
```
