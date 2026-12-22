# Netlify Deploy

এই প্রজেক্টটি Vite + React source project। Netlify-তে GitHub repository connect করে deploy করুন:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22` (netlify.toml-এ সেট করা আছে)

`dist` ফোল্ডার তৈরি না হওয়া পর্যন্ত Netlify Drop-এ source ZIP/folder সরাসরি drop করবেন না। আগে `npm install` এবং `npm run build` সফল হতে হবে।

যদি `GEMINI_API_KEY`-নির্ভর AI feature ব্যবহার হয়, key-টি Netlify Environment Variables-এ সেট করুন; browser-side key নিরাপদ নয়। Secret key কখনো public source-এ commit করবেন না।
