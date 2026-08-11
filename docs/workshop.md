# NeoVerse UI Lab - Git & GitHub Workshop Guide

Welcome to the hands-on **Git & GitHub Learning Workshop**! This guide walks participants through fundamental version control workflows, cloud editing in GitHub Codespaces, secret/ignore protection with `.gitignore`, zero-config static hosting with GitHub Pages, and AI pair-programming with GitHub Copilot.

---

## Workshop Objectives

By completing this workshop, you will master:
1. **Repository Setup**: Initializing and pushing local projects to GitHub.
2. **Cloud Development**: Launching and editing code inside GitHub Codespaces.
3. **Git Workflows**: Staging, committing, viewing log history, and restoring deleted files.
4. **File Protection (`.gitignore`)**: Understanding why `.env` and log files are excluded.
5. **Static Web Deployment**: Publishing live websites using GitHub Pages.
6. **GitHub Copilot**: Using AI prompts to add a brand new UI theme to NeoVerse UI Lab.

---

## Exercise 1: Project Upload & Basic Version Control

### Option A: Command Line (Git CLI)
1. Open your terminal inside the project directory:
   ```bash
   cd NeoVerse-UI-Lab
   ```
2. Initialize Git repository:
   ```bash
   git init
   ```
3. Stage all project files:
   ```bash
   git add .
   ```
4. Create your first commit:
   ```bash
   git commit -m "feat: initial commit for NeoVerse UI Lab static showcase"
   ```
5. Create a new repository on GitHub (name it `neoverse-ui-lab`), then link and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/neoverse-ui-lab.git
   git branch -M main
   git push -u origin main
   ```

---

## Exercise 2: Launching GitHub Codespaces

1. Navigate to your repository on `github.com`.
2. Click the green **Code** button and select the **Codespaces** tab.
3. Click **Create codespace on main**.
4. In under 1 minute, VS Code will launch directly inside your browser!
5. Open `index.html`, right-click, and select **Open with Live Server** (or use the Preview extension) to see NeoVerse UI Lab running in real time.

---

## Exercise 3: File Deletion & Recovery Practice

1. Open terminal inside Codespaces or local CLI.
2. Verify the sample practice file exists in `temp/delete_me.txt`.
3. Delete the file:
   ```bash
   rm temp/delete_me.txt
   ```
4. Check Git status:
   ```bash
   git status
   ```
   *Notice Git tracks the deletion: `deleted: temp/delete_me.txt`.*
5. Recover the file from Git history:
   ```bash
   git restore temp/delete_me.txt
   ```
6. Check `temp/delete_me.txt` — it is fully recovered!

---

## Exercise 4: Understanding `.gitignore`

1. Look at the `.gitignore` file in the project root. Notice rules like:
   ```gitignore
   temp/*.log
   .env
   node_modules/
   ```
2. Create a test log file inside `temp/`:
   ```bash
   echo "Debugging output" > temp/test.log
   ```
3. Create a mock secret file in root:
   ```bash
   echo "API_KEY=secret_12345" > .env
   ```
4. Run `git status`.
   *Observation*: Neither `temp/test.log` nor `.env` appears! `.gitignore` protects sensitive keys and junk files from ever leaking to GitHub.

---

## Exercise 5: GitHub Pages Deployment

1. On GitHub, go to your repository **Settings** tab.
2. In the left navigation, scroll down to **Pages**.
3. Under **Build and deployment** -> **Source**, select `Deploy from a branch`.
4. Choose Branch: `main` / Folder: `/ (root)`.
5. Click **Save**.
6. In ~60 seconds, GitHub Pages will give you a live HTTPS web link:
   `https://YOUR_USERNAME.github.io/neoverse-ui-lab/`

---

## Exercise 6: GitHub Copilot Challenge — Add a New Theme!

Use GitHub Copilot to extend NeoVerse UI Lab by adding a 19th custom theme (e.g. **"Solarized Cyber"** or **"Synthwave 84"**)!

### Copilot Prompt Instruction:
Open `js/themes.js` and `css/themes.css` in GitHub Codespaces with Copilot enabled, then prompt Copilot:

```
// Copilot Prompt: Add a new theme object to the `themes` dataset in js/themes.js 
// named "Solarized Cyber" with primary colors #b58900 and #cb4b16, 
// dark background #002b36, and detailed educational history about Solarized color scheme.
```

Commit and push your Copilot-generated theme:
```bash
git add js/themes.js css/themes.css
git commit -m "feat(copilot): added Solarized Cyber theme via GitHub Copilot"
git push
```
Watch GitHub Pages automatically rebuild your site with your brand-new theme!
