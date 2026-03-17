# SPARTACVS SPEAKS
### A Translator of Dim-Witted Common Tongue into Glorious Speech

Converts modern English into the dramatic, vulgar, insulting dialect of Spartacus: Blood and Sand and House of Ashur. Jupiter's cock, it is magnificent.

---

## Deploy to Vercel (Free, ~5 minutes)

### Step 1: Get your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign in or create an account
3. Navigate to **API Keys** and create a new key
4. Copy it somewhere safe

### Step 2: Put the code on GitHub
1. Go to https://github.com and create a new repository (call it `spartacus-translator`)
2. Upload all these files to that repo (drag and drop works fine on GitHub)
   - Make sure you include the `api/` folder and all files inside it

### Step 3: Deploy on Vercel
1. Go to https://vercel.com and sign in with your GitHub account
2. Click **Add New Project**
3. Select your `spartacus-translator` repository
4. On the configuration screen, leave everything as defaults
5. Before clicking Deploy, click **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from Step 1
6. Click **Deploy**

Vercel will give you a live URL like `https://spartacus-translator.vercel.app` in about 60 seconds.

### Step 4: Test it
Visit your URL, type something stupid, and receive the insult you deserve.

---

## Run Locally (Optional)

```bash
# Install dependencies
npm install

# Create your local env file
cp .env.example .env.local
# Then edit .env.local and paste your ANTHROPIC_API_KEY

# Run the dev server (Vercel CLI handles the API routes locally)
npx vercel dev
```

If you don't have the Vercel CLI:
```bash
npm install -g vercel
vercel login
```

---

## Project Structure

```
spartacus-translator/
  api/
    translate.js       # Serverless function - keeps your API key secret
  src/
    App.jsx            # Main React component
    main.jsx           # React entry point
  index.html           # HTML shell
  package.json         # Dependencies
  vite.config.js       # Build config
  vercel.json          # Vercel routing config
  .env.example         # Copy this to .env.local with your key
  .gitignore           # Keeps secrets out of GitHub
```

---

## How the API key stays secret

The `api/translate.js` file runs as a **serverless function** on Vercel's servers, not in the user's browser. Your `ANTHROPIC_API_KEY` is stored as a Vercel environment variable and never sent to the frontend. Users only ever talk to `/api/translate` on your domain, which then calls Anthropic on their behalf.

---

*Pull head from ass and go deploy it.*
