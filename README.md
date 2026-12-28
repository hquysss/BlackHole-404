# Blackhole 404

Trang báo lỗi 404 tương tác với Next.js App Router, React, TypeScript và Three.js. Hiệu ứng hố đen có bản hiển thị tĩnh khi WebGL không khả dụng. Giao diện dùng tiếng Việt hoặc tiếng Anh theo ngôn ngữ trình duyệt.

![Hiệu ứng hố đen bẻ cong các chữ số 404 khi con trỏ di chuyển](docs/blackhole-404.gif)

<details>
<summary>Ảnh chụp trên máy tính và điện thoại</summary>

<p align="center">
  <a href="docs/desktop.png"><img src="docs/desktop.png" width="75%" alt="Trang 404 trên máy tính với hố đen và các hạt sáng quay quanh chân trời sự kiện"></a>
  <a href="docs/mobile.png"><img src="docs/mobile.png" width="21.66%" alt="Trang 404 trên màn hình điện thoại dọc"></a>
</p>

</details>

## Chạy thử

Dùng Node.js 24 và pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mở [trang demo](http://localhost:3000/404-demo). Đường dẫn này cố ý trả về HTTP 404 để chạy đúng cơ chế của Next.js. Nút về trang chủ dẫn đến `/`.

Để chạy bản production, dùng `pnpm build` rồi `pnpm start`.

## Tích hợp

- `app/not-found.tsx` hiển thị giao diện cho đường dẫn không tồn tại.
- `components/` chứa giao diện, bản dịch, shader và chuyển động của các hạt.
- `public/not-found/endurance.png` là ảnh dùng trong cảnh 3D.

## Âm thanh

Mã điều khiển âm thanh được giữ lại. Khi khởi động hoặc build, ứng dụng kiểm tra đường dẫn gốc `public/not-found/interstellar-theme.mp3`. Bản thu không nằm trong gói mã nguồn. Để dùng tệp âm thanh bạn có quyền phân phối, đặt tệp vào `public/not-found/` và khai báo đường dẫn trong `.env.local`, ví dụ `NEXT_PUBLIC_AUDIO_SRC=/not-found/ambient.mp3`. Khởi động lại hoặc build lại sau khi đổi cấu hình. Khi chưa có nguồn âm thanh, nút phát sẽ ẩn.

## Giấy phép

Mã nguồn được phát hành theo [giấy phép MIT](LICENSE).
