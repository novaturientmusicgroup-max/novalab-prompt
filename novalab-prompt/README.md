# NovaLAB Suno Prompt Engine

AI Music Derivative Engine — ViAM × NovaLAB

## Deploy lên Vercel (5 phút)

### Bước 1 — Push lên GitHub
```bash
git init
git add .
git commit -m "feat: NovaLAB Suno Prompt Engine v3"
git branch -M main
git remote add origin https://github.com/novaturientmusicgroup-max/novalab-prompt.git
git push -u origin main
```

### Bước 2 — Deploy Vercel
1. Vào https://vercel.com → **Add New Project**
2. Import repo `novalab-prompt`
3. Framework: **Next.js** (tự nhận)
4. Click **Deploy** → xong!

URL sẽ là: `novalab-prompt.vercel.app`

### Custom domain (tuỳ chọn)
- Mua `novalab.vn` tại tên.vn (~150k/năm)
- Trong Vercel → Settings → Domains → Add domain
- Trỏ DNS theo hướng dẫn Vercel

## Dev local
```bash
npm install
npm run dev
# → http://localhost:3000
```

## Stack
- Next.js 14 (App Router)
- TypeScript
- Zero dependencies UI (inline styles)
- Deploy: Vercel free tier
