# Code Citations

## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/PKief/angular-webpack-starter/blob/72c054af3f134a8ed04a23d71c26718dc5d612ba/server.ts

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/haochuan/react-fundamental/blob/1982f266981b603e186a97e554a8a6066dc5c8e3/doc/part13/production-server.md

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: MIT
https://github.com/jonathanbcsouza/jonathanbcsouza.github.io/blob/f6980bf3cf61dcaa17989dafe39c04c98eb73e70/src/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```


## License: unknown
https://github.com/NealorNeo/phaserpiggame/blob/5bf819cef05e6e00d904c3183d75c32e1e98a368/server.js

```
I'll give you complete instructions for deploying WordScan to various hosting platforms:

## **DEPLOYMENT GUIDE - WordScan**

### **Option 1: NETLIFY (Recommended - Already Configured ✓)**

**Step 1: Build the Project**
```bash
npm run build
```
This creates a `dist/` folder with optimized production files.

**Step 2: Connect to Netlify**

**Method A: Git Integration (Easiest)**
1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordsscan.git
git push -u origin main
```

2. Go to [Netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Netlify detects `netlify.toml` automatically
6. Click "Deploy" - Done! Your site goes live

**Method B: Manual Upload (Faster for testing)**
1. Build: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly with a random URL
5. Upgrade to custom domain

---

### **Option 2: VERCEL (Also Great for Vite)**

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```
Follow the prompts, it will automatically detect your Vite project.

**Step 3: Set Custom Domain** (optional)
In Vercel dashboard → Settings → Domains

---

### **Option 3: GITHUB PAGES (Free)**

**Step 1: Update `vite.config.ts`**
```typescript
export default defineConfig({
  base: '/wordsscan/', // if repo is named wordsscan
  // ... rest of config
});
```

**Step 2: Build & Deploy**
```bash
npm run build
```

**Step 3: Push to GitHub**
```bash
git add dist/
git commit -m "Build dist"
git push
```

**Step 4: Enable GitHub Pages**
- Go to repository Settings
- Pages → Source → Deploy from branch
- Select `main` branch
- Your site: `https://YOUR_USERNAME.github.io/wordsscan`

---

### **Option 4: HEROKU/AWS/DigitalOcean (Advanced)**

**For Node.js Server (Optional)**

**Step 1: Create Express Server**
Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Step 2: Update `package.json`**
```
```

