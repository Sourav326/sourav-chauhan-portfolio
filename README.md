# Sourav Chauhan Portfolio

Modern developer portfolio built with Next.js 15 App Router, TypeScript, Tailwind CSS, responsive design, dark mode, SEO metadata, and reusable content-driven sections.

## Folder Structure

```txt
app/
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  contact-form.tsx
  navbar.tsx
  scroll-to-top.tsx
  section-heading.tsx
  sections.tsx
data/
  portfolio.ts
lib/
  utils.ts
public/
  images/
    hero-workspace.png
```

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build Commands

```bash
npm run build
npm run start
```

## Blog Admin

Visit `/admin` to log in and write blog posts. In local development, the fallback password is:

```txt
admin123
```

For production, always set `ADMIN_PASSWORD` in your server environment and use a long private password. Published posts appear in the homepage Blogs section and individual posts are available at `/blog/<slug>`.

## Environment Variables

This portfolio can run without environment variables in local development. For production, set a strong admin password before enabling the blog editor.

Recommended production variables if you connect the contact form:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
ADMIN_PASSWORD=replace-with-a-long-secure-password
CONTACT_EMAIL=you@example.com
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
```

## AWS EC2 Deployment With PM2 And Nginx

1. Launch an Ubuntu EC2 instance and point your domain A record to the instance public IP.
2. Install Node.js LTS, Git, Nginx, PM2, and Certbot.
3. Clone the repository.

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run build
pm2 start npm --name sourav-portfolio -- start
pm2 save
pm2 startup
```

4. Configure Nginx reverse proxy.

```nginx
server {
  server_name your-domain.com www.your-domain.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

5. Enable SSL.

```bash
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## SEO Recommendations

- Replace `https://souravchauhan.dev` in metadata, sitemap, and robots with your final domain.
- Add a real resume at `public/resume.pdf`.
- Replace the professional photo placeholder at `public/images/profile-photo.svg` with your own photo, keeping the same file name or updating the image path in `components/sections.tsx`.
- Replace placeholder GitHub, LinkedIn, live demo, and repository URLs in `data/portfolio.ts`.
- Set `ADMIN_PASSWORD` on the server before using `/admin`; the local fallback password is only for development.
- Blog posts are stored in `content/blog-posts.json`. On EC2, keep that file backed up or move the blog storage to a database when the site grows.
- Add a dedicated Open Graph image if you want a custom social preview.
- Connect the contact form to an API route or a transactional email provider before production.
