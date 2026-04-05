# Lucky Donovan Ngobeni - Professional Portfolio

A modern, interactive, and fully responsive portfolio website for a Software Engineer & ICT Development Specialist.

## Features

### ✨ Core Features
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations** - Modern CSS animations and transitions throughout
- **Interactive Navigation** - Smooth scrolling with active link highlighting
- **Mobile Menu** - Hamburger menu for mobile navigation
- **Contact Form** - Functional contact form with validation
- **Modern UI** - Professional gradient designs and hover effects
- **Performance Optimized** - Lightweight and fast-loading

### 🎯 Sections Included
1. **Navigation Bar** - Sticky header with smooth scrolling links
2. **Hero Section** - Eye-catching introduction with call-to-action buttons
3. **About Section** - Professional background with statistics
4. **Skills Section** - Organized by categories (Frontend, Backend, ICT, Tools)
5. **Projects Section** - Showcase of featured work with descriptions
6. **Services Section** - Services offered with icons
7. **Contact Section** - Contact information and functional contact form
8. **Footer** - Professional footer with copyright
9. **CV Download** - Prominent download button in hero section

## File Structure

```
DonovanPortfolio/
├── index.html           # Main HTML file with all content and semantic structure
├── styles.css           # Complete styling with responsive design
├── script.js            # Interactive functionality and animations
├── Lucky-Donovan-CV.html # CV template (customize and convert to PDF)
├── CV_SETUP.md          # Guide for setting up CV download
├── README.md            # This file
├── CUSTOMIZATION.md     # How to update your content
├── DEPLOYMENT.md        # How to put online
└── GETTING_STARTED.md   # Quick start guide
```

## How to Use

### 1. **View the Portfolio**
   - Open `index.html` in your web browser
   - The portfolio will load with all interactive features enabled

### 2. **Local Development**
   - No build process or dependencies required
   - Simply open the files in any text editor
   - Use a local server for best results (optional):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```

## Customization Guide

### 📝 Updating Personal Information

#### In `index.html`:

1. **Contact Information** (Around line 280):
   ```html
   <a href="mailto:lucky.donovan@email.com">lucky.donovan@email.com</a>
   <a href="tel:+1234567890">+27 123 456 7890</a>
   ```
   Replace with your actual email and phone number

2. **About Section** (Around line 90):
   - Update the "About Me" paragraph with your actual experience
   - Modify the statistics (50+, 5+, 30+) to reflect your achievements

3. **Skills** (Around line 140-175):
   - Add or remove skill tags as needed
   - Organize them by your expertise areas

4. **Projects** (Around line 190-290):
   - Update project titles and descriptions
   - Modify the technology tags (React, Node.js, etc.)
   - Change links to point to your actual projects

5. **Services** (Around line 310-380):
   - Customize the services you offer
   - Update descriptions to match your specialties

### 🎨 Customizing Colors

Edit the CSS variables in `styles.css` (Top of file):

```css
:root {
    --primary-color: #2563eb;        /* Main blue */
    --secondary-color: #1e40af;      /* Darker blue */
    --accent-color: #fbbf24;         /* Yellow accent */
    --dark-bg: #0f172a;              /* Dark background */
    --light-bg: #f8fafc;             /* Light background */
    --text-dark: #1e293b;            /* Dark text */
    --text-light: #64748b;           /* Light gray text */
}
```

### 🔗 Adding Social Media Links

Find the social links section (Around line 285) and update:
```html
<a href="#" class="social-link" title="LinkedIn">in</a>
<a href="#" class="social-link" title="GitHub">gh</a>
<a href="#" class="social-link" title="Twitter">tw</a>
<a href="#" class="social-link" title="Portfolio">web</a>
```

Replace `#` with your actual social media URLs

### 📸 Adding Profile Image

1. Add your profile image to the portfolio folder (e.g., `profile.jpg`)
2. Replace the image placeholder in the About section with:
   ```html
   <img src="profile.jpg" alt="Lucky Donovan Ngobeni" class="profile-image">
   ```
3. Add CSS styling for the image:
   ```css
   .profile-image {
       width: 250px;
       height: 250px;
       border-radius: 20px;
       object-fit: cover;
       box-shadow: var(--shadow-lg);
   }
   ```

## Interactive Features

### 💌 Contact Form
- The contact form includes validation
- Currently shows success message when submitted
- To make it functional, you can:
  - Use a backend service like FormSpree
  - Use Firebase for email collection
  - Or connect to your own backend

### 📄 CV Download Feature
- Prominent "Download CV" button in hero section
- Automatically downloads your CV when clicked
- Replace `Lucky-Donovan-CV.pdf` with your actual CV file
- Included sample CV template (`Lucky-Donovan-CV.html`) to customize

### 🎬 Animations
- **Fade-in animations** on scroll
- **Hover effects** on cards and buttons
- **Parallax effect** on hero section
- **TypeWriter effect** on hero title
- **Counter animation** on statistics

### 📱 Mobile Responsiveness
- Hamburger menu automatically appears on mobile
- All sections stack responsively
- Touch-friendly button sizes
- Optimized font sizes for all devices

## Performance Tips

1. **Optimize Images** - If adding images, compress them first
2. **Minimize CSS/JS** - For production, minify these files
3. **Use a CDN** - Consider serving assets from a CDN
4. **Lazy Loading** - For many images, implement lazy loading

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment Options

### 🚀 Deploy for Free

1. **Netlify**
   - Drag and drop the folder
   - Or connect your GitHub repository

2. **Vercel**
   - Connect GitHub repo
   - Automatic deployments

3. **GitHub Pages**
   - Push to GitHub
   - Enable GitHub Pages in settings

4. **Firebase Hosting**
   - Install Firebase CLI
   - Run `firebase init` and `firebase deploy`

## Customization Checklist

- [ ] Update name in title tag
- [ ] Update "About Me" section
- [ ] Update contact email
- [ ] Update phone number
- [ ] Update social media links
- [ ] Customize skill tags
- [ ] Update project descriptions
- [ ] Change color scheme (optional)
- [ ] Add profile image (optional)
- [ ] Update statistics
- [ ] Deploy to web hosting

## JavaScript Functions

### Key Functions in `script.js`:

1. **Mobile Menu Toggle** - Hamburger menu functionality
2. **Active Link Highlighting** - Updates nav link on scroll
3. **Form Validation** - Validates contact form
4. **Intersection Observer** - Triggers animations on scroll
5. **Smooth Scrolling** - Smooth navigation to sections
6. **Parallax Effect** - Hero section parallax on scroll
7. **Counter Animation** - Animates statistics numbers

## SEO Optimization

To improve search engine visibility:

1. Update the meta description in `index.html`
2. Add relevant keywords to content
3. Use semantic HTML (already implemented)
4. Create a sitemap.xml
5. Add Google Analytics
6. Optimize image alt text

## Adding More Sections

To add a new section:

1. Add HTML markup in `index.html`
2. Add CSS styling in `styles.css`
3. Add navigation link in navbar
4. The JavaScript will automatically handle scrolling

## Troubleshooting

### Mobile menu not working?
- Check that hamburger element has class "hamburger"
- Verify JavaScript is loaded

### Animations not showing?
- Check browser console for errors
- Ensure CSS is properly linked
- Test in a different browser

### Contact form not submitting?
- Remember this is frontend-only
- Implement backend or third-party service
- Check browser console for validation errors

## License

This portfolio template is free to use and customize for personal use.

## Support & Customization

For further customization or issues:
1. Review the HTML/CSS structure
2. Check console for JavaScript errors
3. Test responsive design using browser dev tools
4. Validate HTML using W3C validator

---

**Lucky Donovan Ngobeni** - Software Engineer & ICT Developer  
Professional Portfolio © 2026

**Happy coding! 🚀**
