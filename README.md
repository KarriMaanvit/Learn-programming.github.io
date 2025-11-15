FrontEdge — Static Site

This folder contains a static frontend site (HTML/CSS/JS). The site is ready to be deployed publicly.

Quick options to publish:

1) GitHub Pages (recommended, free)
- Create a GitHub repository and push this folder as the repo root.
- This project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically deploys to GitHub Pages when you push to `main`.

PowerShell commands (run from `d:\Personal Programs folder\HTML programs\website`):

```powershell
# initialize repo (if you haven't already)
git init
git add .
git commit -m "Initial FrontEdge site"
# create repository on GitHub (use your GitHub UI or gh CLI), then:
# replace <your-remote-url> with the repository HTTPS/SSH URL
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```

After the push, GitHub Actions will run and publish the site to GitHub Pages. You can find the published URL in your repository Settings > Pages (or wait for the action run to finish).

2) Netlify
- Drag-and-drop the site folder in Netlify (no build required) or connect your GitHub repo and configure the build to publish the root folder.
- Netlify will provide a public URL and automatic builds on repo commits.

3) Vercel
- Connect your GitHub repository to Vercel and deploy as a static site (select the project; no build settings required for pure HTML/JS).

Custom domains & HTTPS
- On GitHub Pages, Netlify and Vercel you can add a custom domain and they will handle HTTPS automatically.

If you want, I can:
- Create the `.github/workflows/deploy.yml` action (already added here).
- Provide commands for creating a GitHub repo using the `gh` CLI.
- Help you deploy to Netlify or Vercel step-by-step.

Next steps I recommend:
- Run the PowerShell `git` commands above and push to GitHub.
- Come back and I will verify the Actions run and share the published URL, or help set up Netlify/Vercel if you prefer.
