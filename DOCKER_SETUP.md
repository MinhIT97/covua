# CHESS ACADEMY 3D (`covua`) — Hướng Dẫn Chạy Docker Trên Server

Tài liệu này được thiết kế đồng bộ với cấu trúc Docker của `workLens` và `gymmap` để chạy cùng lúc trên một server mà **không xung đột cổng hay dải mạng**.

---

## 1. Bảng Kiểm Tra Cổng (So Sánh Với WorkLens & GymMap)

| Project | Web HTTP (Nginx) | MySQL | Redis | WebSocket (Reverb) | Docker Subnet |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `englishClass` | `8080` | `3307` | `6379` | `8080` (internal) | default |
| `gymmap` | `8081` | `3308` | `6380` | — | default |
| `workLens` | `8085` | `3309` | `6381` / `6382` | `6061` (internal) | `172.16.40.0/24` |
| **`covua` (Chess Academy 3D)** | **`8097`** | *(chưa dùng)* | *(chưa dùng)* | *(dự phòng Phase 3)* | **`172.16.42.0/24`** |

### Các cổng bạn cần kiểm tra trên server trước khi chạy:
1. **Cổng bắt buộc mở / chưa bị chiếm:**
   - **`8097/tcp`**: Cổng HTTP của `covua-nginx` (có thể đổi bằng `APP_HTTP_PORT` trong `.env`).
2. **Cổng nội bộ trong Docker network (không mở ra host):**
   - `3000`: Next.js standalone (`covua-app`), chỉ giao tiếp nội bộ với `covua-nginx`.
3. **Cổng dự phòng nếu mở rộng Phase 3 (Laravel Multiplayer backend sau này):**
   - Nên dùng MySQL **`3310`**, Redis **`6383`**, Reverb **`6062`** để tránh đè lên `englishClass` (`3307`/`6379`), `gymmap` (`3308`/`6380`), `workLens` (`3309`/`6381`).

Lệnh kiểm tra cổng `8097` trên Linux server:
```bash
ss -tulnp | grep 8097
```

---

## 2. Khởi Chạy Trên Server

### Bước 1: Tạo file `.env` từ mẫu
```bash
cp .env.example .env
```
*(Nếu muốn đổi cổng khác `8097`, sửa `APP_HTTP_PORT=` trong `.env`.)*

### Bước 2: Build và chạy `app` + `nginx`
```bash
docker compose up -d --build
```

### Bước 3: Kiểm tra trạng thái container
```bash
docker compose ps
```
Khi cả `covua-app` và `covua-nginx` đều ở trạng thái `healthy`:
- Truy cập trực tiếp qua IP/Server: `http://<SERVER_IP>:8097`
- Kiểm tra healthcheck Nginx: `curl -i http://127.0.0.1:8097/healthz`

---

## 3. Chạy Qua Cloudflare Tunnel (Tùy Chọn, Giống GymMap)

Nếu bạn trỏ tên miền **`https://covua.minhnv.work`** qua Cloudflare Tunnel:
1. Tạo Tunnel mới trong Cloudflare Zero Trust, trỏ Public Hostname `covua.minhnv.work` tới Service:
   - Type: `HTTP`
   - URL: `nginx:80`
2. Dán token vào `.env`:
   ```env
   CLOUDFLARE_TUNNEL_TOKEN=eyJhIjoi...
   ```
3. Chạy kèm profile `tunnel`:
   ```bash
   docker compose --profile tunnel up -d
   ```

---

## 4. Lệnh Vận Hành Thường Dùng

- **Xem log:** `docker compose logs -f app nginx`
- **Cập nhật code mới:** `git pull && docker compose up -d --build`
- **Dừng dịch vụ:** `docker compose down`
