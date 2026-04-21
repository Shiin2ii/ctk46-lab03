# CTK46 Lab03

Phiên bản mở rộng của website portfolio được xây dựng bằng Next.js 15, React 19, TypeScript và Tailwind CSS. Ở `lab03`, dự án không còn chỉ là portfolio tĩnh mà đã bổ sung dữ liệu động, server actions, API routes và các trang tương tác hơn.

## Tính năng chính

- Trang chủ portfolio với avatar, giới thiệu cá nhân và kỹ năng
- Trang blog lấy dữ liệu từ JSONPlaceholder và hỗ trợ dynamic route theo `id`
- Trang chi tiết Pokémon lấy dữ liệu từ PokeAPI
- Trang guestbook cho phép thêm và xóa lời nhắn
- Trang liên hệ dùng Server Actions và `zod` để validate dữ liệu
- Bộ UI components theo hướng `shadcn/ui`
- Điều hướng đa trang: Home, About, Blog, Projects, Guestbook, Contact

## Khác biệt so với Lab02

- Blog chuyển từ dữ liệu tĩnh sang dữ liệu fetch từ API bên ngoài
- Dynamic route blog đổi sang `blog/[id]` thay vì cấu trúc cũ
- Thêm module Pokédex với danh sách và trang chi tiết Pokémon
- Thêm guestbook với API route nội bộ tại `src/app/api/guestbook`
- Form liên hệ được nâng cấp bằng Server Actions và validate bằng `zod`
- Giao diện dùng thêm các UI component tái sử dụng như `Card`, `Badge`, `Input`, `Textarea`
- Cấu trúc dự án lớn hơn và tách rõ `app`, `api`, `types`, `lib`, `components/ui`

## Công nghệ sử dụng

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Zod
- clsx
- class-variance-authority
- tailwind-merge
- lucide-react

## Cài đặt và chạy dự án

Yêu cầu:

- Node.js 18.18+ hoặc 20+

Chạy local:

```bash
npm install
npm run dev
```

Mở trình duyệt tại:

```bash
http://localhost:3000
```

## Scripts

- `npm run dev`: chạy môi trường phát triển
- `npm run build`: build production
- `npm run start`: chạy bản build production
- `npm run lint`: chạy lint

## Cấu trúc thư mục chính

```text
src/
  app/
    about/
    api/
    blog/
    contact/
    guestbook/
    pokemon/
    projects/
    types/
  components/
    ui/
  data/
  lib/
public/
  images/
```

## Một số route nổi bật

- `/`: trang chủ portfolio
- `/blog`: danh sách bài viết từ API
- `/blog/[id]`: chi tiết bài viết
- `/pokemon`: danh sách Pokémon
- `/pokemon/[id]`: chi tiết Pokémon
- `/guestbook`: sổ lưu bút
- `/contact`: form liên hệ có validate

## Ghi chú

- Guestbook hiện dùng dữ liệu lưu trong bộ nhớ (`in-memory`) để minh họa API route
- Blog dùng `revalidate` khi fetch dữ liệu để mô phỏng ISR
- Avatar có thể thay bằng ảnh trong `public/images`

## Tác giả

- GitHub: https://github.com/Shiin2ii
