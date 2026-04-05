# 📄 CV Download Setup Guide

## ✅ What's Already Done

Your portfolio now has a **prominent "Download CV" button** in the hero section (next to "Get In Touch" and "View My Work" buttons).

## 🎯 Quick Setup (3 Steps)

### Step 1: Create Your CV
**Option A: Use the Template**
1. Open `Lucky-Donovan-CV.html` in your browser
2. Edit your information (name, experience, skills, etc.)
3. Print to PDF (Ctrl+P → Save as PDF)
4. Name the file: `Lucky-Donovan-CV.pdf`

**Option B: Use Your Existing CV**
1. Take your current CV
2. Save it as PDF format
3. Rename to: `Lucky-Donovan-CV.pdf`
4. Place in the portfolio folder

### Step 2: Test the Download
1. Open `index.html` in browser
2. Click the yellow "Download CV" button
3. Your CV should download automatically

### Step 3: Deploy
When you deploy your portfolio online, make sure to include the CV file!

---

## 📝 CV Template Customization

The included `Lucky-Donovan-CV.html` template includes:

- **Professional styling** (prints beautifully to PDF)
- **All sections** you need:
  - Contact information
  - Professional summary
  - Technical skills
  - Work experience
  - Education
  - Key projects
  - Certifications
  - Languages

### How to Edit the Template:
1. Open `Lucky-Donovan-CV.html` in any text editor
2. Replace placeholder text with your information
3. Save and refresh in browser
4. Print to PDF when ready

---

## 🔧 Technical Details

### Button Code (Already Added):
```html
<a href="Lucky-Donovan-CV.pdf" class="btn btn-accent" download>Download CV</a>
```

- `href="Lucky-Donovan-CV.pdf"` → Points to your CV file
- `download` → Forces download instead of opening in browser
- `btn btn-accent` → Yellow styling that matches your theme

### File Requirements:
- **Format**: PDF (recommended) or DOC/DOCX
- **Name**: `Lucky-Donovan-CV.pdf` (or update the href)
- **Location**: Same folder as `index.html`
- **Size**: Under 5MB (keep it professional)

---

## 🎨 Styling

The CV download button uses:
- **Yellow background** (`--accent-color: #fbbf24`)
- **Dark text** for contrast
- **Hover effects** (darker yellow, slight lift)
- **Responsive** (stacks on mobile)

---

## 🚀 When Deploying

**Include these files:**
- `index.html`
- `styles.css`
- `script.js`
- `Lucky-Donovan-CV.pdf` ← **Don't forget this!**

**Test after deployment:**
1. Visit your live site
2. Click "Download CV"
3. Verify it downloads correctly

---

## 💡 Pro Tips

### CV Best Practices:
- **Keep it to 1-2 pages**
- **Use professional fonts** (Arial, Calibri, Times New Roman)
- **Include keywords** from job descriptions
- **Quantify achievements** (numbers, percentages)
- **PDF format** (universally compatible)

### Button Customization:
- Change button text: `"Download CV"` → `"Download Resume"`
- Change color: Edit `.btn-accent` in `styles.css`
- Move location: Copy button HTML to different section

### Multiple CVs:
Want different CVs for different roles?
```html
<a href="CV-Frontend.pdf" download>Download Frontend CV</a>
<a href="CV-FullStack.pdf" download>Download Full-Stack CV</a>
```

---

## ❓ Troubleshooting

### Button doesn't work?
- Check if CV file exists in the folder
- Verify filename matches exactly (case-sensitive)
- Test in different browsers

### CV doesn't download?
- Remove `download` attribute to open in browser instead
- Check file permissions
- Try different file format

### CV looks bad on mobile?
- The template is responsive
- Test print preview before converting to PDF
- Use browser's print settings

---

## 📋 Checklist

- [ ] CV created as PDF
- [ ] File named `Lucky-Donovan-CV.pdf`
- [ ] Placed in portfolio folder
- [ ] Button tested (clicks and downloads)
- [ ] CV content updated with real information
- [ ] File included when deploying online

---

**Ready to impress employers! 🚀**

Your visitors can now easily download your professional CV with one click!