# Vercel-এ Deploy (বাংলা)

এটি React + Vite প্রজেক্ট। `vercel.json`-এ Vite build এবং SPA rewrite সেট করা আছে।

## GitHub দিয়ে Deploy
1. এই ZIP extract করে এর ভেতরের সব ফাইল GitHub repository-এর root-এ upload করুন (অর্থাৎ `package.json`, `src/`, `public/`, `vercel.json` একই root-এ থাকবে)।
2. https://vercel.com/new খুলে GitHub repository Import করুন।
3. Framework Preset: Vite (auto-detect হওয়া উচিত)
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Root Directory: `./` (repository root)
7. Deploy চাপুন।

`vercel.json`-এ এই সেটিংস আগেই দেওয়া আছে; Dashboard-এ সাধারণত আলাদা করে বসাতে হবে না।

## গুরুত্বপূর্ণ
- Vercel-এর Netlify Drop-এর মতো ZIP drag-and-drop static deploy flow নেই। Git repository Import করুন, অথবা Vercel CLI দিয়ে deploy করুন।
- `.env.example`-এ থাকা প্রয়োজনীয় environment variable থাকলে Vercel Project → Settings → Environment Variables-এ নিজস্ব মান যোগ করুন। Secret কখনো GitHub-এ commit করবেন না।
- Build সফল না হলে Vercel → Deployments → Build Logs থেকে error কপি করে দিন।
