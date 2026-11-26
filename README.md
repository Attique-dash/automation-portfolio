# Muhammad Attique — AI Automation Specialist Portfolio

A modern, high-performance portfolio website built for **Muhammad Attique**, AI Automation Specialist (n8n, Make, AI/LLMs, Real Estate Lead Generation & Operations).

Designed with a warm-editorial aesthetic inspired by Swiss/minimalist studio design, featuring:
- **Architectural warm cream grid** (`#F4EFEA`) with terracotta rust accents (`#C84C1C`)
- **Dark Operations Review section** (`#15110F`) with interactive time-savings metrics
- **5 Featured Automation Projects** with dedicated screenshot slots ready for your images
- **Interactive FAQ Accordion**
- **Copy-to-clipboard contact triggers** & consultation booking form

---

## 🚀 How to Run Locally

You can open the site directly without any build tools or install steps!

### Option 1: Open Directly in Browser
Double-click `index.html` or open it with your favorite browser:
```bash
open /Users/apple/.gemini/antigravity/scratch/attique-portfolio/index.html
```

### Option 2: Run a Local Development Server
```bash
cd /Users/apple/.gemini/antigravity/scratch/attique-portfolio
python3 -m http.server 8080
```
Then visit: `http://localhost:8080` in your web browser.

---

## 📸 How to Add Your Project Screenshots

When you share your project workflow screenshots, they can be placed into the project:
1. Save the images in an `images/` folder inside `attique-portfolio/` (e.g. `images/project-1.png`, `images/project-2.png`, etc.).
2. In `index.html`, replace the `.screenshot-slot` content with:
```html
<img src="images/project-1.png" alt="Real-Time AI Lead Response Workflow" class="w-full h-52 object-cover object-top border-b border-[#E2DAD1]">
```
*(Or simply provide the images in chat, and I will automatically insert and optimize them for you!)*

---

## 🌐 Free 1-Click Deployment Options

- **GitHub Pages**: Push this directory to a GitHub repository, go to `Settings > Pages`, and select `main` branch.
- **Vercel**: Run `npx vercel` or drag-and-drop the folder into Vercel Dashboard.
- **Netlify**: Drag-and-drop the `attique-portfolio` folder directly into [app.netlify.com/drop](https://app.netlify.com/drop).
