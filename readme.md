## Deployment Guide

The ADITYA Video Editor Portfolio is a static website built with HTML, CSS, and Vanilla JavaScript. It can be deployed using any static website hosting platform.

### 1. Deploy on Netlify

1. Visit https://www.netlify.com/
2. Sign up or log in.
3. Open the Netlify Dashboard.
4. Select **Add new site → Deploy manually**.
5. Drag and drop your extracted `VideoEditor` project folder.
6. Wait for the deployment to complete.
7. Netlify will provide a live website URL.

**Important:** Make sure `index.html` is in the root directory of the uploaded folder.

### 2. Deploy on Vercel

1. Visit https://vercel.com/
2. Sign up or log in using GitHub.
3. Upload your project to a GitHub repository.
4. Click **Add New → Project** in Vercel.
5. Import your GitHub repository.
6. Select the following settings:

   - Framework Preset: Other
   - Build Command: Leave empty
   - Output Directory: `./`
   - Install Command: Leave empty

7. Click **Deploy**.
8. Wait for deployment to finish.
9. Open your generated website URL.

### 3. Deploy on GitHub Pages

1. Visit https://github.com/
2. Create a new repository.
3. Upload all project files and folders.
4. Open the repository's **Settings**.
5. Select **Pages** from the sidebar.
6. Under Build and deployment, select **Deploy from a branch**.
7. Choose the `main` branch and `/ (root)` folder.
8. Click **Save**.
9. Wait for GitHub Pages to publish your website.

Your website will be available at:

`https://your-username.github.io/repository-name/`

### Pre-Deployment Checklist

Before deploying, verify the following:

- [ ] `index.html` is in the project root.
- [ ] CSS and JavaScript paths are correct.
- [ ] All images load correctly.
- [ ] Favicon is configured.
- [ ] Resume PDF is available.
- [ ] WhatsApp links work correctly.
- [ ] Instagram Reel embeds are publicly accessible.
- [ ] Mobile navigation works.
- [ ] Light and dark themes work.
- [ ] All animations work correctly.
- [ ] Contact form opens WhatsApp with the enquiry details.

### Important Notes

- This project does not require a backend server.
- The contact enquiry form requires JavaScript to prepare and open a WhatsApp message.
- Instagram embeds require an internet connection and may be restricted by Instagram.
- External CDN libraries require an internet connection.
- Use HTTPS hosting for secure website access.
- Test the website on desktop and mobile devices after deployment.

### Recommended Hosting

For this static portfolio website, Netlify is a simple option because it supports direct folder uploads and automatic HTTPS.

---

**Deployment Status:** Ready for static hosting after checking all project assets and links.