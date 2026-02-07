# Snow White Laundry Service - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Open the Website Locally
Simply open `index.html` in your web browser:
- **Windows:** Double-click `index.html`
- **Mac:** Double-click `index.html`
- **Linux:** Double-click `index.html` or run `firefox index.html`

### Step 2: Test All Features
- Click navigation links to test scrolling
- Fill out the booking form
- Click "Chat on WhatsApp" to test WhatsApp integration
- Check mobile responsiveness (resize your browser or use mobile device)

### Step 3: Customize for Your Business
Edit `index.html` to add:
- Your phone number (currently: 08024955953)
- Your location details
- Your operating hours
- Any special offers or promotions

---

## 📱 Testing on Mobile Device

### On Same Network (Local):
1. Find your computer's IP address:
   - **Windows:** Open Command Prompt, type `ipconfig`, find IPv4 Address
   - **Mac:** System Preferences > Network, note your IP
   - **Linux:** Open Terminal, type `hostname -I`

2. Start a local server (see below)

3. On your phone, open: `http://YOUR_IP:8000`

### Local Server Setup

**Option A: Python (Usually Pre-installed)**
```bash
# Windows: Open Command Prompt in the folder
cd C:\Users\USER\Desktop\Joe
python -m http.server 8000

# Mac/Linux: Open Terminal in the folder
python3 -m http.server 8000
```

**Option B: Node.js (If Installed)**
```bash
npm install -g http-server
http-server
```

**Option C: Browser Extensions**
- Install "Live Server" extension in VS Code
- Right-click index.html → "Open with Live Server"

---

## 🎨 Customization Checklist

### Before Going Live:

- [ ] **Update Phone Number**
  - Find: `08024955953`
  - Replace with your actual number
  - Check: HTML line ~67, 241, 287, 300, script.js line ~84

- [ ] **Update Location/Service Area**
  - Edit the "Location" section in Contact
  - Update address if you have a physical office

- [ ] **Update Operating Hours**
  - Edit hours in Contact section
  - Update in Footer

- [ ] **Add Your Brand Colors (Optional)**
  - Edit colors in `styles.css` (lines 6-15)
  - Keep the clean aesthetic

- [ ] **Update Business Information**
  - Company name: "Snow White Laundry"
  - Service descriptions
  - About Us section

- [ ] **Setup Domain Name**
  - Buy a domain (e.g., snowwhitelaundry.com.ng)
  - Update sitemap.xml with your domain

---

## 🌐 Deployment - Choose One

### ✨ EASIEST: Netlify (Recommended)

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free)
3. Drag and drop your `Joe` folder
4. Your site goes live instantly!
5. Get a free URL like: `your-site.netlify.app`
6. Optional: Connect custom domain

**Time to live:** 1 minute

---

### 💎 FREE with Statistics: Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up (free)
3. Click "New Project"
4. Upload your folder or connect GitHub
5. Your site is live!

**Time to live:** 2 minutes

---

### 🏠 GitHub Pages (Free)

1. Create GitHub account ([github.com](https://github.com))
2. Create new repository named: `yourusername.github.io`
3. Upload your files
4. View at: `https://yourusername.github.io`

**Time to live:** 5 minutes

---

### 🔧 Traditional Hosting (Paid)

Popular options in Nigeria/Africa:
- **Hostinger** (~₦400/month) - Very affordable, good support
- **Bluehost** (~$2-4/month) - Reliable, beginner-friendly
- **SiteGround** (~$2-4/month) - Excellent support
- **DreamHost** (~$2-3/month) - Developer-friendly
- **Local Providers:** iServer Nigeria, Webhosting.ng, etc.

**Steps:**
1. Buy domain
2. Choose hosting
3. Upload files via FTP
4. Update DNS settings
5. Test website

---

## 📞 Custom Domain Setup

After deploying to Netlify/Vercel:

### Buy Domain
- Namecheap.com (Very affordable, supports .ng/.com.ng)
- GoDaddy.com
- Local:.ng domain registrars

### Connect Domain to Netlify
1. Go to Netlify → Site Settings → Domain Management
2. Add new domain
3. Follow instructions to update nameservers at registrar
4. Wait 24-48 hours for DNS propagation

### Get Free SSL Certificate
- Automatically provided by Netlify/Vercel
- Your site will be https://yoursite.com (secure)

---

## ✅ Pre-Launch Checklist

- [ ] All links working (test clicking navigation)
- [ ] Forms submitting properly
- [ ] WhatsApp button opens chat
- [ ] Mobile layout looks good on phone
- [ ] Phone number is correct
- [ ] No typos in content
- [ ] All images/icons load
- [ ] Site loads quickly
- [ ] Contact information is accurate
- [ ] Business hours are correct

---

## 📊 After Launch - Next Steps

### Set Up Analytics
1. Create [Google Analytics](https://analytics.google.com) account
2. Get tracking ID
3. Add to your website:
```html
<!-- Add before closing </head> tag in index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_ID');
</script>
```

### Submit to Search Engines
1. [Google Search Console](https://search.google.com/search-console)
   - Add your site
   - Submit sitemap.xml
   - Request indexing

2. [Bing Webmaster Tools](https://www.bing.com/webmasters)
   - Add your site
   - Submit sitemap

### Local SEO
1. Create [Google My Business](https://www.google.com/business/) listing
2. Add your address, phone, hours
3. Get customer reviews
4. Add your address to your website

### Social Media
1. Create WhatsApp Business account
2. Link from website
3. Create Facebook Business Page
4. Share website on social media
5. Local Abuja business groups

---

## 📈 Growing Your Online Presence

### Low-Cost Marketing
- Post before/after photos on WhatsApp Status
- Create simple Instagram posts
- Share testimonials
- Ask customers to leave Google reviews
- Post on local Abuja Facebook groups
- Use hashtags: #AbujaLaundry #AbujaCleaners #AbujaServices

### Content Ideas
- Blog posts about stain removal
- Laundry care tips
- Seasonal promotions
- Customer testimonials
- Behind-the-scenes posts

---

## 🆘 Troubleshooting

### Website Not Loading Locally
**Problem:** Browser shows "Cannot find file"
```
Solution: 
1. Make sure you're in correct folder
2. Right-click index.html → Open with → Browser
3. Or drag index.html into browser window
```

### WhatsApp Link Not Working
**Problem:** Click opens nothing
```
Solution:
1. Check phone number format: 2348024955953 (starts with 234)
2. Phone must support WhatsApp
3. Try desktop WhatsApp Web if on computer
```

### Form Not Sending
**Problem:** WhatsApp doesn't open when submitting form
```
Solution:
1. Check internet connection
2. Verify phone number in script.js
3. Manual alternative: Copy text and send via WhatsApp
```

### Mobile Layout Broken
**Problem:** Text too big or buttons cut off on phone
```
Solution:
1. Check phone is in portrait mode
2. Clear browser cache
3. Try different browser
```

### Slow Loading
**Problem:** Site takes long to load
```
Solution:
1. Check internet speed
2. Optimize images (if you add any)
3. Use Netlify/Vercel for better hosting
4. First load will be slower (normal)
```

---

## 🎓 Learning Resources

Want to improve the website further?

### Free Tutorials
- [HTML Basics](https://www.w3schools.com/html/)
- [CSS Guide](https://www.w3schools.com/css/)
- [JavaScript Basics](https://www.w3schools.com/js/)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

### Tools
- [VS Code](https://code.visualstudio.com/) - Free code editor
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/) - Built into Chrome
- [Figma](https://figma.com) - Free design tool
- [Canva](https://canva.com) - Create graphics

---

## 💬 Support

### Questions?
- WhatsApp: 08024955953
- Common issues: Check README.md
- Code issues: Check HTML/CSS/JS files for typos

### Want to Modify?
All code is clean, commented, and beginner-friendly:
- HTML: Easy to edit content
- CSS: Color and style changes at top
- JavaScript: Well-documented functions

---

## 📋 File Reference

| File | Purpose |
|------|---------|
| `index.html` | Main website content |
| `styles.css` | All styling and animations |
| `script.js` | Interactive features |
| `sitemap.xml` | SEO - helps Google find your pages |
| `robots.txt` | SEO - tells search engines how to crawl |
| `README.md` | Full documentation |
| `QUICK_START.md` | This file |

---

## 🎉 You're Ready!

Your professional laundry website is ready to launch. 

1. **Test locally** - Make sure everything works
2. **Customize** - Update with your information
3. **Deploy** - Use Netlify (easiest) or your preferred hosting
4. **Share** - Tell customers about your online booking
5. **Monitor** - Track bookings and improve over time

**Good luck with Snow White Laundry Service!** 🧊

---

Last Updated: February 6, 2026
