# Bianca Sthefanie — Acting Portfolio

A responsive, one-page actor portfolio starter built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and can use a custom `.com` domain.

## What to personalise

1. **Portrait:** Add a strong, high-resolution portrait named `hero-portrait.jpg` inside `assets/`. The current hero background will automatically use it. A vertical portrait works well; leave some darker negative space on the left if possible.
2. **Biography:** Edit the paragraph in the `ABOUT` section of `index.html`.
3. **Showreel:** In `index.html`, replace the video placeholder with the provided YouTube iframe snippet and replace `YOUTUBE_VIDEO_ID` with the ID from your YouTube URL. Example: for `https://www.youtube.com/watch?v=AbCd1234`, the ID is `AbCd1234`.
4. **Selected work:** Replace the sample scene names and descriptions with real performances. The current entries are placeholders, not claimed credits. Replace each card link with the relevant YouTube embed or video page.
5. **Training and skills:** Add only accurate courses, languages, accents and skills.
6. **CV:** Add your PDF to `assets/` named `bianca-sthefanie-acting-cv.pdf`, or edit the download link.
7. **Email:** Replace `YOUR-EMAIL@example.com` in `index.html` with the professional email address you want casting professionals to use.

## Preview locally

Open `index.html` in a browser. For the best preview, use VS Code with the Live Server extension, or run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new **public** repository named `bianca-sthefanie-portfolio`.
3. Upload `index.html`, `styles.css`, `script.js`, this README and the `assets` folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will show the published `github.io` address after deployment.

## Connect a custom .com domain

1. Choose and register an available domain with a reputable registrar (for example, Cloudflare Registrar, Namecheap or Porkbun). Check the exact price, renewal price and privacy options before buying.
2. In GitHub repository **Settings → Pages → Custom domain**, enter your purchased domain and save.
3. At the registrar, configure the DNS records using GitHub's current official instructions for apex domains and/or `www` domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
4. Once DNS has propagated, enable **Enforce HTTPS** in GitHub Pages settings.

Do not buy a domain until you have checked that the exact spelling you want is available and the renewal price is acceptable.
