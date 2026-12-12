# Buah&Co. Admin CMS

CMS Next.js berbasis JavaScript untuk mengelola konten website Buah&Co.

## Development

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Halaman masuk tersedia di `/login`, dan dashboard di `/dashboard`.

## Environment

Salin `.env.example` menjadi `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
AUTH_SECRET=replace-with-a-long-random-secret
NEXT_PUBLIC_STORAGE_URL=
```

Data saat ini adalah mock development. Autentikasi, authorization server, penyimpanan database, media object storage, dan API publik belum terintegrasi.
