# Dudos Rent Rebuild

React + Vite + TypeScript + Tailwind demo cho public rent.dudos.fun, admin rent-admin.dudos.fun và Telegram bot mở link. Dữ liệu căn hộ dùng Supabase làm database chung để admin, public và dashboard đồng bộ giữa localhost, tunnel và deploy.

## 1. Tạo Supabase project

Tạo project mới trong Supabase, vào **Project Settings → API** và lấy:

- `Project URL` → `VITE_SUPABASE_URL`
- `anon public key` → `VITE_SUPABASE_ANON_KEY`

Không dùng service role key trong frontend.

## 2. Tạo database schema

Mở **SQL Editor** trong Supabase và chạy:

```sql
-- supabase/schema.sql
```

File này tạo bảng `public.apartments`, index, trigger `updated_at` và RLS policies.

### RLS demo

Có 2 mode:

- **Mode A - demo nhanh nội bộ:** schema hiện bật policy anon đọc/ghi để admin demo không cần đăng nhập. Chỉ dùng với project demo hoặc dữ liệu giả.
- **Mode B - an toàn hơn:** xóa các policy `Demo anon ...`, dùng Supabase Auth cho admin và bật các policy `authenticated` được ghi chú trong `supabase/schema.sql`.

## 3. Seed dữ liệu

Sau khi tạo schema, chạy tiếp:

```sql
-- supabase/seed.sql
```

Seed tạo 24 căn, gồm 13 căn `published`, các căn `draft`, `rented`, `archived`, đủ loại `Căn hộ`, `Studio`, `Nhà` và nhiều quận ở Đà Nẵng.

## 4. Tạo file `.env`

Copy `.env.example` thành `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
TELEGRAM_BOT_TOKEN=put_your_telegram_bot_token_here
PUBLIC_WEB_URL=https://your-public-web-url.com
ADMIN_CHAT_IDS=
VITE_ALLOWED_HOSTS=.trycloudflare.com
```

Không commit `.env`.

## 5. Chạy local

```bash
npm install
npm run dev
```

Các route chính:

- `/admin/apartments`: quản lý căn hộ, thêm/sửa/xóa Supabase
- `/admin/dashboard`: thống kê động từ Supabase
- `/apartments`: public list, chỉ hiển thị căn `published`
- `/map`: public map placeholder

## 6. Test đồng bộ

1. Vào `/admin/apartments`, thêm căn bằng `+ THÊM`.
2. Bấm `Đăng tin`: căn lưu với `status = published`, xuất hiện ở public `/apartments`.
3. Bấm `Lưu nháp`: căn lưu với `status = draft`, chỉ xuất hiện trong admin/dashboard, không xuất hiện public.
4. Xóa căn published: admin/dashboard/public cập nhật sau refresh.
5. Mở app qua localhost hoặc Cloudflare Tunnel/Vercel: dữ liệu vẫn chung vì nằm ở Supabase, không phụ thuộc localStorage theo origin.

## 7. Deploy web lên Vercel

Cấu hình Vercel:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`

Sau khi deploy, lấy URL thật để cấu hình bot.

## 8. Telegram bot

Bot chỉ gửi link web, không truy cập Supabase trực tiếp.

Trong `.env` của bot:

```env
TELEGRAM_BOT_TOKEN=xxx
PUBLIC_WEB_URL=https://your-vercel-domain.vercel.app
ADMIN_CHAT_IDS=123456789
```

Telegram không mở inline button tới `localhost`. Hãy dùng URL HTTPS thật từ Vercel hoặc Cloudflare Tunnel.

Chạy bot:

```bash
npm run bot
```

## 9. Bảo mật

- Không commit `.env`.
- Không đưa `SUPABASE_SERVICE_ROLE_KEY` vào React/Vite app.
- `VITE_SUPABASE_ANON_KEY` là public key; quyền thật phải được kiểm soát bằng RLS.
- Nếu dùng demo anon write policy, chỉ dùng dữ liệu giả và project demo.
- Bot không log token.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run bot
npm run dev:bot
npm run typecheck
```
