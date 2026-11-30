# SnapBooth – privacy-first virtual photo booth
React + Vite + Tailwind v3 · Canvas · MediaDevices · jsPDF · lucide-react. 100% client-side, no storage, no analytics.

## Run locally
    npm install
    npm run dev        # http://localhost:5173 (camera works on localhost)

## Dependencies
Runtime: react, react-dom, jspdf, lucide-react. Dev: vite, @vitejs/plugin-react, tailwindcss@3, postcss, autoprefixer.

## Deploy to Vercel
1. Push the folder to GitHub.
2. vercel.com → Add New Project → import the repo (Framework: Vite, build `npm run build`, output `dist`).
3. Deploy. The camera needs HTTPS, which Vercel provides. (CLI: `npm i -g vercel && vercel --prod`.)

## Structure
src/components (Navbar, Footer, CameraView, Editor) · src/pages (Landing, Booth) · src/hooks (useCamera, useCountdown, usePhotoCapture)
src/utils (render = canvas strip, filters, capture, export JPG/PDF, thumbs) · src/templates (8 template definitions)

## Test checklist
Desktop: permission prompt · deny shows clear error · 5 captures, 5 s each, flash + shutter · cancel / resume / restart · editor appears after 4 photos · 5th photo updates strip · per-photo and all-photo filters · reorder · retake one photo · all 8 templates · caption/date/decor/border/background · JPG and PDF open correctly with filters and template · camera light turns off when finished or when leaving the page.
Mobile (iOS Safari, Android Chrome): front camera by default · switch camera · countdown readable · buttons ≥44px · template row scrolls · downloads work (iOS: use Share → Save Image if the browser shows the file) · DevTools → Application shows nothing in localStorage/sessionStorage.
