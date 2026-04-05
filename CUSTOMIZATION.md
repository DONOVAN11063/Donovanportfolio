<!-- 
============================================
QUICK CUSTOMIZATION GUIDE
============================================
This file provides quick references for customizing your portfolio.
Replace the bracketed [values] with your own information.
-->

<!-- 
1. PERSONAL INFORMATION
Update these details in index.html around lines 280-290
-->
Email: lucky.donovan@email.com
Replace with: [your-email@example.com]

Phone: +27 123 456 7890
Replace with: [+27 XXX XXX XXXX]

Location: South Africa
Replace with: [Your Location]

Social Links (Update href="#" with your actual links):
- LinkedIn: https://linkedin.com/in/[yourprofile]
- GitHub: https://github.com/[yourprofile]
- Twitter: https://twitter.com/[yourprofile]
- Portfolio: https://yourwebsite.com

<!-- 
2. HERO SECTION (High-impact area)
Update around line 25-35
-->
Title: "Lucky Donovan Ngobeni"
→ Change to: "[Your Name]"

Subtitle: "Software Engineer & ICT Development Specialist"
→ Change to: "[Your Title/Role]"

Description: "Building innovative digital solutions with modern technologies and best practices"
→ Change to: "[Your value proposition]"

<!-- 
3. ABOUT SECTION (Around line 90)
-->
About paragraph - Update your experience and background

Statistics to update:
- 50+ Projects → [Your number]
- 5+ Years Experience → [Your years]
- 30+ Happy Clients → [Your clients]

<!-- 
4. SKILLS SECTION (Around line 140-175)
Add/remove skill tags as needed:
-->
Frontend Development: HTML5, CSS3, JavaScript, React, Vue.js
Backend Development: Python, Node.js, Django, Express, REST APIs
ICT & Infrastructure: Database Design, Cloud Services, DevOps, System Architecture, Network Management
Tools & Platforms: Git, Docker, AWS, Firebase, VS Code

<!-- 
5. PROJECTS SECTION (Around line 190-290)
For each project update:
- Title
- Description
- Technologies used (in project-tags)
- Link (change href from "#" to actual link)
-->

Example Project Card:
<h3>[Project Name]</h3>
<p>[Brief description of what the project does]</p>
<div class="project-tags">
    <span>[Technology 1]</span>
    <span>[Technology 2]</span>
    <span>[Technology 3]</span>
</div>
<a href="[insert-project-link-here]" class="project-link">View Project →</a>

<!-- 
6. SERVICES SECTION (Around line 310-380)
Update each service with:
- Service name
- Description
-->

<!-- 
7. COLOR CUSTOMIZATION (In styles.css)
Update these CSS variables at the top of styles.css:
-->
--primary-color: #2563eb;        /* Main brand color */
--secondary-color: #1e40af;      /* Accent variation */
--accent-color: #fbbf24;         /* Highlight color */
--dark-bg: #0f172a;              /* Dark background */
--light-bg: #f8fafc;             /* Light background */
--text-dark: #1e293b;            /* Main text color */
--text-light: #64748b;           /* Secondary text color */

Suggested Color Schemes:
PROFESSIONAL BLUE (Current):
  Primary: #2563eb, Secondary: #1e40af, Accent: #fbbf24

TECH GREEN:
  Primary: #059669, Secondary: #047857, Accent: #f59e0b

CORPORATE PURPLE:
  Primary: #7c3aed, Secondary: #6d28d9, Accent: #10b981

WARM ORANGE:
  Primary: #ea580c, Secondary: #d97706, Accent: #06b6d4

<!-- 
8. ADDING PROFILE IMAGE
Step-by-step:
1. Save your image as 'profile.jpg' in the portfolio folder
2. In the About section, replace the SVG placeholder with:
   <img src="profile.jpg" alt="[Your Name]" class="profile-image">
3. Update styles.css with image styling (see README)
-->

<!-- 
9. CV DOWNLOAD FEATURE
The portfolio includes a prominent "Download CV" button in the hero section.
To set it up:
1. Create your CV as a PDF file
2. Name it "Lucky-Donovan-CV.pdf" (or update the href in index.html)
3. Place it in the portfolio folder
4. The button will automatically download your CV when clicked

Sample CV template included: Lucky-Donovan-CV.html
- Open in browser and print to PDF
- Or customize the HTML and convert to PDF
- Update with your actual experience and details
-->

<!-- 
10. CONTACT FORM INTEGRATION
The contact form is currently frontend-only. To make it work:

Option 1: Using Formspree (Easiest)
1. Go to formspree.io
2. Create account and form
3. Update form action: <form action="https://formspree.io/f/[your-id]" method="POST">

Option 2: Using Firebase
1. Set up Firebase project
2. Add Firebase script to index.html
3. Implement form submission in script.js

Option 3: Backend API
Connect to your own backend server for form processing
-->

<!-- 
10. DEPLOYMENT CHECKLIST
Before deploying, ensure:
- [ ] All contact information is updated
- [ ] LinkedIn/GitHub links are correct
- [ ] All project descriptions are updated
- [ ] Technology tags are accurate
- [ ] Colors match your brand
- [ ] Profile image added (optional)
- [ ] Contact form is functional
- [ ] CV file uploaded and downloadable
- [ ] All links work correctly
- [ ] Tested on mobile devices
- [ ] SEO meta tags updated

Deploy to:
- Netlify (easiest)
- Vercel
- GitHub Pages
- Firebase Hosting
- Traditional web host
-->

<!-- 
11. QUICK FIND & REPLACE GUIDE
Use Ctrl+H (Find & Replace) in your editor:

Find: "Lucky Donovan Ngobeni"
Replace with: "[Your Name]"

Find: "lucky.donovan@email.com"
Replace with: "[Your Email]"

Find: "Software Engineer & ICT Development Specialist"
Replace with: "[Your Title]"

Find: "#2563eb"
Replace with: "[Your Brand Color Hex]"
-->

<!-- 
12. RESPONSIVE DESIGN NOTES
The portfolio is fully responsive and includes:
- Mobile hamburger menu
- Responsive grid layouts
- Touch-friendly buttons
- Optimized typography for all sizes

Test on:
- Desktop (1920px, 1440px, 1024px)
- Tablet (768px, 834px)
- Mobile (375px, 414px)
-->

<!-- 
13. PERFORMANCE OPTIMIZATION
Already included:
✓ Lightweight CSS (no framework)
✓ Vanilla JavaScript
✓ Smooth animations
✓ SVG icons (scalable, lightweight)
✓ Optimized color scheme

To further optimize:
- Compress images to <100KB each
- Minify CSS/JS for production
- Use CDN for faster delivery
- Add service worker for offline support
-->

<!-- 
14. ACCESSIBILITY FEATURES
The portfolio includes:
✓ Semantic HTML5 elements
✓ ARIA labels and roles
✓ Keyboard navigation support
✓ High contrast colors
✓ Mobile-friendly touch targets

To enhance:
- Add alt text to images
- Test with screen readers
- Verify color contrast ratios
- Skip to content link (optional)
-->

<!-- 
15. SEO OPTIMIZATION
Update these for better search visibility:

In index.html <head>:
<meta name="description" content="[Your professional tagline - 150 chars]">
<meta name="keywords" content="[your, keywords, here]">
<meta name="author" content="[Your Name]">

Social Meta Tags:
<meta property="og:title" content="[Your Name] - Software Engineer">
<meta property="og:image" content="[link-to-your-image]">
-->

---

QUICK START SUMMARY:
1. Open index.html in editor
2. Replace [Your Name] with your name
3. Update email and phone
4. Customize skills, projects, and services
5. Update color scheme (optional)
6. Add profile image (recommended)
7. Test on mobile
8. Deploy to hosting service

Questions? Review the README.md file for detailed information.

Good luck with your portfolio! 🚀
