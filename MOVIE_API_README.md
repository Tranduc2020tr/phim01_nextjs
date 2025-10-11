# Movie Management API

Hệ thống quản lý phim với backend API và frontend dashboard.

## Tính năng

### Backend API
- ✅ **POST /api/upload** - Upload phim với file hình ảnh và video
- ✅ **GET /api/movies** - Lấy danh sách phim (có pagination, search, filter)
- ✅ **POST /api/movies** - Tạo phim mới (không có file upload)
- ✅ **GET /api/movies/[id]** - Lấy thông tin phim theo ID
- ✅ **PUT /api/movies/[id]** - Cập nhật thông tin phim
- ✅ **DELETE /api/movies/[id]** - Xóa phim (soft delete)

### Frontend
- ✅ **Dashboard Movies** - Quản lý danh sách phim với tìm kiếm, filter, pagination
- ✅ **Add Movie Form** - Form thêm phim mới với upload file
- ✅ **USAMovies Component** - Hiển thị phim Mỹ từ API
- ✅ **Delete Functionality** - Xóa phim từ dashboard

## Cấu trúc Database

### Movie Schema
```javascript
{
    title: String (required),
    subtitle: String,
    image: String (required),
    link: String,
    video: String (required),
    episode: String,
    quality: String (enum: HD, FHD, 4K, 8K),
    rating: String,
    year: String (required),
    duration: String (required),
    genre: String (required),
    category: String (enum: USA, Vietnam, China, Korea, Other),
    director: String,
    description: String,
    cast: [String],
    tags: [String],
    views: Number,
    revenue: String,
    status: String (enum: Hoạt động, Tạm dừng, Đã xóa),
    createdAt: Date,
    updatedAt: Date
}
```

## API Endpoints

### 1. Upload Movie (POST /api/upload)
Upload phim với file hình ảnh và video.

**FormData:**
- `title` (required) - Tên phim
- `subtitle` - Phụ đề
- `year` (required) - Năm sản xuất
- `duration` (required) - Thời lượng
- `genre` (required) - Thể loại
- `category` - Quốc gia (default: USA)
- `director` - Đạo diễn
- `description` - Mô tả
- `quality` - Chất lượng (default: HD)
- `episode` - Tập (default: Full)
- `rating` - Đánh giá
- `image` (required) - File hình ảnh
- `video` (required) - File video

### 2. Get Movies (GET /api/movies)
Lấy danh sách phim với các tham số:

**Query Parameters:**
- `category` - Lọc theo quốc gia
- `genre` - Lọc theo thể loại
- `year` - Lọc theo năm
- `status` - Lọc theo trạng thái
- `search` - Tìm kiếm theo tên, đạo diễn, thể loại
- `page` - Trang hiện tại (default: 1)
- `limit` - Số phim mỗi trang (default: 10)

**Response:**
```json
{
    "movies": [...],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 50,
        "pages": 5
    }
}
```

### 3. Create Movie (POST /api/movies)
Tạo phim mới (không có file upload).

**Body:**
```json
{
    "title": "Tên phim",
    "subtitle": "Phụ đề",
    "image": "/path/to/image",
    "video": "/path/to/video",
    "year": "2023",
    "duration": "120 phút",
    "genre": "Hành động",
    "category": "USA",
    "director": "Đạo diễn",
    "description": "Mô tả phim",
    "quality": "HD",
    "episode": "Full",
    "rating": "8.5"
}
```

### 4. Get Movie by ID (GET /api/movies/[id])
Lấy thông tin chi tiết phim theo ID.

### 5. Update Movie (PUT /api/movies/[id])
Cập nhật thông tin phim.

**Body:** JSON object với các trường cần cập nhật.

### 6. Delete Movie (DELETE /api/movies/[id])
Xóa phim (soft delete - chỉ đổi status thành "Đã xóa").

## Cách sử dụng

### 1. Chạy Seed Data
```bash
node seed-movies.js
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Truy cập Dashboard
- Dashboard: `http://localhost:3000/dashboard/movies`
- API: `http://localhost:3000/api/movies`

### 4. Upload Phim Mới
1. Vào Dashboard Movies
2. Click nút "Thêm"
3. Điền thông tin phim
4. Chọn file hình ảnh và video
5. Click "Thêm phim"

### 5. Quản lý Phim
- **Tìm kiếm**: Nhập tên phim, đạo diễn hoặc thể loại
- **Lọc**: Chọn quốc gia từ dropdown
- **Xóa**: Click icon thùng rác và confirm
- **Pagination**: Sử dụng nút Trước/Sau

## File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── movies/
│   │   │   ├── route.ts          # GET, POST /api/movies
│   │   │   └── [id]/route.ts     # GET, PUT, DELETE /api/movies/[id]
│   │   └── upload/
│   │       └── route.ts          # POST /api/upload
│   └── dashboard/
│       └── movies/
│           └── page.tsx          # Dashboard quản lý phim
├── components/
│   ├── components-homepage/
│   │   └── USAMovies.jsx         # Component hiển thị phim Mỹ
│   └── forms/
│       ├── AddMovieForm.jsx      # Form thêm phim
│       └── AddMovieForm.css      # CSS cho form
└── lib/
    ├── config/
    │   └── db.js                 # Database connection
    └── models/
        └── movie.js              # Movie model
```

## Lưu ý

1. **File Upload**: Files được lưu trong `public/uploads/movies/`
2. **Database**: Sử dụng MongoDB Atlas
3. **Image Support**: Hỗ trợ tất cả định dạng hình ảnh
4. **Video Support**: Hỗ trợ tất cả định dạng video
5. **Error Handling**: Có fallback data khi API lỗi
6. **Responsive**: Giao diện responsive trên mobile

## Mở rộng

Để thêm tính năng mới:
1. Thêm trường vào Movie schema
2. Cập nhật API endpoints
3. Cập nhật form và UI components
4. Test với seed data mới
