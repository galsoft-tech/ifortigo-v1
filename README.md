# iFortigo website

Next.js and shadcn/ui, exported as static files. Pages: home, features, sales reps, managers, how it works, questions, contact and privacy policy.

- `npm run dev`: preview locally.
- `npm run build`: writes the site to `out/`. Upload everything in `out/`, including the hidden `.htaccess`, to the web root.

Edit shared copy in `lib/content.ts` and page copy in `app/<page>/page.tsx`. Menu links, contact details and the form key are in `lib/site.ts`. Sample data for the app screens is in `lib/fleet.ts`, and styles are in `app/site.css`.
When you add a page, add it to `public/sitemap.xml` too. Picture sources and licences are in `CREDITS.md`.
The demo video is drawn by `../designs/demo-video/scene.html`. To change it, edit that file, then run `python render.py <this folder>/public/video <temp folder> demo` and again with `demo-tall`.
To turn on Google Analytics, put `NEXT_PUBLIC_GA_ID=G-XXXX` in `.env.local` and rebuild.
