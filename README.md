# Computer Engineering Portfolio — Version 1

A responsive, single-page personal portfolio built with plain HTML, CSS, and JavaScript. It is designed to be hosted for free with GitHub Pages.

## Files

- `index.html` — all page content (intro, about, projects, skills, contact)
- `styles.css` — colors, layout, responsive styling, and visual effects
- `script.js` — mobile navigation, current year, and small interactive details

## 1. Personalize the website

Open `index.html` and search for the placeholder text:

- `Your Name` — replace with your name.
- `your.email@example.com` — replace with your preferred public contact email.
- `yourusername` — replace in the GitHub and LinkedIn URLs.
- `Based in New York` — change or remove if desired.
- Project descriptions — edit these so they accurately describe your work and your individual contribution.
- Project links — replace each `href="#"` on a `Project details` link with a real GitHub repository or project write-up URL.

You can also update the skills in the Skills section. Only list tools and technologies you are comfortable discussing.

### Add your resume

1. Export your resume as a PDF.
2. Put it in the root of this project folder (next to `index.html`) and name it `resume.pdf`.
3. In `index.html`, add a link where you want the resume button to appear:
   `<a href="resume.pdf" target="_blank" rel="noreferrer">View my resume</a>`

## 2. Preview locally

The simplest method is to open `index.html` in a browser. For a better development workflow, open the folder in Visual Studio Code and use the Live Server extension.

## 3. Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository. A convenient name is `yourusername.github.io` (replace `yourusername` with your GitHub username).
2. Upload the contents of this folder to the repository's root. Make sure `index.html`, `styles.css`, and `script.js` are at the top level—not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then click **Save**.
6. Wait for the Pages deployment to finish. Your site should appear at `https://yourusername.github.io/`.

If you use a repository name other than `yourusername.github.io`, the URL will normally be `https://yourusername.github.io/repository-name/`.

## 4. Make future edits

You have two easy options:

- **Directly on GitHub:** open a file, click the pencil icon, edit, and commit your changes.
- **Using VS Code:** clone the repository, edit the files locally, then commit and push your changes.

GitHub Pages republishes the site after you push or commit changes to the configured branch.

## Notes

- This is a static site: no database or server is required.
- The contact email link opens the visitor's email app. It is not a server-backed contact form.
- Google Fonts are loaded from an external service. The site still has fallback fonts if that service is unavailable.
- Before publishing, replace the placeholders and remove any project details that do not accurately represent your work.
