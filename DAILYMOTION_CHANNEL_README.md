# Dailymotion Channel Configuration

## Cấu hình Channel

Để sử dụng channel tùy chỉnh cho Dailymotion, bạn cần thêm biến môi trường sau vào file `.env`:

```bash
DAILYMOTION_CHANNEL=trand.kby31
```

## Các thay đổi đã thực hiện

### 1. **DailymotionService** (`src/lib/server/dailymotion.service.ts`)

- ✅ Thêm property `channel` từ biến môi trường `DAILYMOTION_CHANNEL`
- ✅ Cập nhật endpoint publish video: `/user/{channel}/videos`
- ✅ Sử dụng channel mặc định trong updateVideo method

### 2. **API Upload** (`src/app/api/upload/route.ts`)

- ✅ Sử dụng `process.env.DAILYMOTION_CHANNEL` thay vì hardcode "news"

### 3. **API Dailymotion Upload** (`src/app/api/dailymotion/upload/route.ts`)

- ✅ Sử dụng channel từ biến môi trường trong updateVideo và video_properties

## Cách sử dụng

### 1. **Thiết lập biến môi trường**

```bash
# Trong file .env
DAILYMOTION_CHANNEL=trand.kby31
```

### 2. **Test với curl command**

```bash
# Sử dụng script test
chmod +x test-dailymotion-upload.sh
./test-dailymotion-upload.sh

# Hoặc curl trực tiếp
curl -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d 'url=YOUR_UPLOAD_URL' \
  'https://api.dailymotion.com/user/trand.kby31/videos'
```

### 3. **Upload video qua API**

Khi upload video qua API, channel sẽ tự động được sử dụng từ biến môi trường.

## Lưu ý

- Channel mặc định là `trand.kby31` nếu không có biến môi trường
- Tất cả video sẽ được upload vào channel được chỉ định
- Channel phải tồn tại và bạn phải có quyền upload vào channel đó
