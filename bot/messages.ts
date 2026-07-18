export function startMessage(firstName = "Huy") {
  return `Xin chào ${firstName}

Đây là bot tìm căn hộ cho thuê.

Bạn có thể:
Xem danh sách phòng
Lọc theo giá
Xem trên bản đồ
Bật thông báo phòng mới`;
}

export function helpMessage() {
  return `Danh sách lệnh:
/start - Lời chào và nút mở web
/apartments - Mở danh sách căn hộ
/map - Mở bản đồ
/help - Xem trợ giúp`;
}

export function linkMessage(label: string, url: string) {
  return `${label}: ${url}`;
}

export function localhostMessage(path: string) {
  return `PUBLIC_WEB_URL hiện là localhost, Telegram không mở được inline button. Hãy dùng URL public HTTPS như Cloudflare Tunnel/Vercel.

Sau khi có URL public, cập nhật PUBLIC_WEB_URL trong .env và restart bot.

Đường dẫn local hiện tại: ${path}`;
}
