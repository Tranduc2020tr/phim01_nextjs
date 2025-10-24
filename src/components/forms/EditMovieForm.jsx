import React, { useState, useEffect } from "react";
import {
  X,
  Upload,
  Film,
  Image,
  Video,
  Check,
  AlertCircle,
} from "lucide-react";
import "./AddMovieForm.css";
import { toast } from "react-toastify";

const EditMovieForm = ({ movie, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: movie.title || "",
    subtitle: movie.subtitle || "",
    year: movie.year || "",
    duration: movie.duration || "",
    genre: movie.genre || "",
    category: movie.category || "USA",
    director: movie.director || "",
    description: movie.description || "",
    quality: movie.quality || "HD",
    episode: movie.episode || "Full",
    rating: movie.rating || "0.0",
    revenue: movie.revenue || "$0",
    status: movie.status || "Hoạt động",
  });

  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [trailerFile, setTrailerFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState({
    image: 0,
    video: 0,
    trailer: 0,
  });

  useEffect(() => {
    // Khởi tạo form data với dữ liệu phim hiện tại
    setFormData({
      title: movie.title || "",
      subtitle: movie.subtitle || "",
      year: movie.year || "",
      duration: movie.duration || "",
      genre: movie.genre || "",
      category: movie.category || "USA",
      director: movie.director || "",
      description: movie.description || "",
      quality: movie.quality || "HD",
      episode: movie.episode || "Full",
      rating: movie.rating || "0.0",
      revenue: movie.revenue || "$0",
      status: movie.status || "Hoạt động",
    });
  }, [movie]);

  const validateFile = (file, type) => {
    const maxSizeMB = type === "image" ? 5 : 500;
    const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
    const allowedVideoTypes = ["video/mp4", "video/mkv", "video/webm"];

    if (!file) return false;

    if (type === "image" && !allowedImageTypes.includes(file.type)) {
      setError("Hình ảnh chỉ hỗ trợ định dạng JPEG, PNG hoặc WebP");
      return false;
    }

    if (type !== "image" && !allowedVideoTypes.includes(file.type)) {
      setError("Video chỉ hỗ trợ định dạng MP4, MKV hoặc WebM");
      return false;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Kích thước file ${type} vượt quá ${maxSizeMB}MB`);
      return false;
    }

    return true;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file && validateFile(file, type)) {
      if (type === "image") {
        setImageFile(file);
      } else if (type === "trailer") {
        setTrailerFile(file);
      } else if (type === "video") {
        setVideoFile(file);
      }
      setError("");
    } else {
      if (type === "image") setImageFile(null);
      else if (type === "trailer") setTrailerFile(null);
      else if (type === "video") setVideoFile(null);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.year || !formData.duration) {
      setError("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Real progress tracking
      const updateProgress = (fileType, progress) => {
        setUploadProgress((prev) => ({
          ...prev,
          [fileType]: progress,
        }));
      };

      // Bắt đầu upload
      if (imageFile) updateProgress("image", 10);
      if (trailerFile) updateProgress("trailer", 10);
      if (videoFile) updateProgress("video", 10);

      // Tạo FormData để gửi
      const formDataToSend = new FormData();

      // Thêm các trường text
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      // Thêm file nếu có
      if (imageFile) {
        formDataToSend.append("image", imageFile);
        updateProgress("image", 50);
      }
      if (trailerFile) {
        formDataToSend.append("trailer", trailerFile);
        updateProgress("trailer", 50);
      }
      if (videoFile) {
        formDataToSend.append("video", videoFile);
        updateProgress("video", 50);
        console.log(
          "🎬 Video file sẽ được upload lên Dailymotion:",
          videoFile.name
        );
      }

      // Gửi request PUT để cập nhật phim
      const response = await fetch(`/api/movies/${movie._id}`, {
        method: "PUT",
        body: formDataToSend,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Cập nhật phim thất bại");
      }

      if (imageFile) updateProgress("image", 100);
      if (trailerFile) updateProgress("trailer", 100);
      if (videoFile) updateProgress("video", 100);

      // Hiển thị kết quả
      console.log("Update result:", result);

      // Kiểm tra kết quả Dailymotion upload nếu có
      let successMessage = "Cập nhật phim thành công!";

      if (videoFile && result.dailymotionData) {
        successMessage += "\n🎬 DAILYMOTION UPLOAD THÀNH CÔNG!";
        successMessage +=
          "\n✅ Video đã được upload, publish và cập nhật lên Dailymotion thành công!";
        console.log("Dailymotion upload data:", result.dailymotionData);

        if (result.dailymotionData.video_url) {
          successMessage += `\n🔗 Video URL: ${result.dailymotionData.video_url}`;
        }
        if (result.dailymotionData.video_id) {
          successMessage += `\n🎬 Video ID: ${result.dailymotionData.video_id}`;
        }
      } else if (videoFile && result.dailymotionError) {
        successMessage += `\n⚠️ Video được lưu local (Dailymotion Error: ${result.dailymotionError})`;
      } else if (videoFile) {
        successMessage += `\n⚠️ Video được lưu local (Không có video file được upload lên Dailymotion)`;
      }

      setTimeout(() => {
        toast.success(successMessage);
        onSuccess && onSuccess(result.movie || result);
        onClose();
      }, 500);
    } catch (err) {
      console.error("Lỗi:", err);
      setError(`Lỗi khi cập nhật phim: ${err.message}`);
      toast.error(`Lỗi khi cập nhật phim: ${err.message}`);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setUploadProgress({ image: 0, video: 0, trailer: 0 });
      }, 500);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-header-content">
            <Film size={28} />
            <h2>Chỉnh Sửa Phim</h2>
          </div>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="form-content-horizontal">
          {/* Left Column - Thông tin cơ bản */}
          <div className="form-column">
            <div className="form-section">
              <h3>
                <Film size={20} />
                Thông tin cơ bản
              </h3>

              {/* Thông tin cơ bản về phim */}
              <div className="form-group">
                <label>
                  Tên phim <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Nhập tên phim..."
                />
              </div>

              <div className="form-group">
                <label>Phụ đề</label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleInputChange}
                  placeholder="Tên phụ đề (tùy chọn)"
                />
              </div>

              <div className="form-group">
                <label>Mô tả</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Nhập mô tả về bộ phim..."
                />
              </div>

              {/* Thông tin chi tiết */}
              <div className="form-grid-2">
                <div className="form-group">
                  <label>
                    Năm phát hành <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    placeholder="VD: 2025"
                  />
                </div>
                <div className="form-group">
                  <label>
                    Thời lượng <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="VD: 120 phút"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>
                    Thể loại <span className="required">*</span>
                  </label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleInputChange}
                  >
                    <option value="Hành động">Hành động</option>
                    <option value="Tình cảm">Tình cảm</option>
                    <option value="Hài hước">Hài hước</option>
                    <option value="Kinh dị">Kinh dị</option>
                    <option value="Khoa học viễn tưởng">
                      Khoa học viễn tưởng
                    </option>
                    <option value="Phiêu lưu">Phiêu lưu</option>
                    <option value="Tâm lý">Tâm lý</option>
                    <option value="Lãng mạn">Lãng mạn</option>
                    <option value="Gia đình">Gia đình</option>
                    <option value="Võ thuật">Võ thuật</option>
                    <option value="Chiến tranh">Chiến tranh</option>
                    <option value="Kỳ ảo">Kỳ ảo</option>
                    <option value="Tài liệu">Tài liệu</option>
                    <option value="Hoạt hình">Hoạt hình</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Quốc gia</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="USA">Phim Mỹ</option>
                    <option value="Vietnam">Phim Việt</option>
                    <option value="China">Phim Trung</option>
                    <option value="Korea">Phim Hàn</option>
                    <option value="Other">Khác</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Đạo diễn</label>
                <input
                  type="text"
                  name="director"
                  value={formData.director}
                  onChange={handleInputChange}
                  placeholder="Tên đạo diễn..."
                />
              </div>

              {/* Thông tin kỹ thuật */}
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Chất lượng</label>
                  <select
                    name="quality"
                    value={formData.quality}
                    onChange={handleInputChange}
                  >
                    <option value="HD">HD</option>
                    <option value="FHD">FHD</option>
                    <option value="4K">4K</option>
                    <option value="8K">8K</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Tập phim</label>
                  <input
                    type="text"
                    name="episode"
                    value={formData.episode}
                    onChange={handleInputChange}
                    placeholder="VD: Full, Tập 1"
                  />
                </div>
              </div>

              {/* Thông tin đánh giá và thống kê */}
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Đánh giá</label>
                  <input
                    type="text"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    placeholder="VD: 8.5"
                  />
                </div>
                <div className="form-group">
                  <label>Doanh thu</label>
                  <input
                    type="text"
                    name="revenue"
                    value={formData.revenue}
                    onChange={handleInputChange}
                    placeholder="VD: $100M"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Trạng thái</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Hoạt động">Hoạt động</option>
                  <option value="Tạm dừng">Tạm dừng</option>
                  <option value="Đã xóa">Đã xóa</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column - Tải lên file */}
          <div className="form-column">
            <div className="form-section">
              <h3>
                <Upload size={20} />
                Tải lên file
              </h3>

              <div className="file-upload-area">
                <label className="file-upload-label">
                  <Image size={32} className="file-upload-icon" />
                  <span className="file-upload-text">
                    Hình ảnh poster <span className="required">*</span>
                  </span>
                  <span className="file-upload-hint">
                    JPEG, PNG, WebP (Tối đa 5MB)
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleFileChange(e, "image")}
                    style={{ display: "none" }}
                  />
                  <span className="file-upload-btn">Chọn file</span>
                </label>
                {imageFile ? (
                  <div className="file-info">
                    <div className="file-info-row">
                      <span className="file-name">
                        <Check size={16} style={{ color: "#10b981" }} />
                        <span>{imageFile.name}</span>
                      </span>
                      <span className="file-size">
                        {formatFileSize(imageFile.size)}
                      </span>
                    </div>
                    {loading && uploadProgress.image > 0 && (
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div
                            className="progress-fill image"
                            style={{ width: `${uploadProgress.image}%` }}
                          />
                        </div>
                        <span className="progress-text">
                          {Math.round(uploadProgress.image)}%
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="file-info">
                    <span>Hiện tại: {movie.image}</span>
                  </div>
                )}
              </div>

              <div className="file-upload-area">
                <label className="file-upload-label">
                  <Video size={32} className="file-upload-icon" />
                  <span className="file-upload-text">
                    Video trailer <span className="required">*</span>
                  </span>
                  <span className="file-upload-hint">
                    MP4, MKV, WebM (Tối đa 500MB)
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/mkv,video/webm"
                    onChange={(e) => handleFileChange(e, "trailer")}
                    style={{ display: "none" }}
                  />
                  <span className="file-upload-btn">Chọn file</span>
                </label>
                {trailerFile ? (
                  <div className="file-info">
                    <div className="file-info-row">
                      <span className="file-name">
                        <Check size={16} style={{ color: "#10b981" }} />
                        <span>{trailerFile.name}</span>
                      </span>
                      <span className="file-size">
                        {formatFileSize(trailerFile.size)}
                      </span>
                    </div>
                    {loading && uploadProgress.trailer > 0 && (
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div
                            className="progress-fill trailer"
                            style={{ width: `${uploadProgress.trailer}%` }}
                          />
                        </div>
                        <span className="progress-text">
                          {Math.round(uploadProgress.trailer)}%
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="file-info">
                    <span>Hiện tại: {movie.trailer || "Chưa có trailer"}</span>
                  </div>
                )}
              </div>

              <div className="file-upload-area">
                <label className="file-upload-label">
                  <Film size={32} className="file-upload-icon" />
                  <span className="file-upload-text">
                    Video chính{" "}
                    <span style={{ color: "#10b981", fontSize: "12px" }}>
                      (Tùy chọn - Upload lên Dailymotion)
                    </span>
                  </span>
                  <span className="file-upload-hint">
                    MP4, MKV, WebM (Tối đa 500MB) - Tự động upload lên
                    Dailymotion
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/mkv,video/webm"
                    onChange={(e) => handleFileChange(e, "video")}
                    style={{ display: "none" }}
                  />
                  <span className="file-upload-btn">Chọn file</span>
                </label>
                {videoFile ? (
                  <div className="file-info">
                    <div className="file-info-row">
                      <span className="file-name">
                        <Check size={16} style={{ color: "#10b981" }} />
                        <span>{videoFile.name}</span>
                        <span
                          style={{
                            color: "#10b981",
                            fontSize: "12px",
                            marginLeft: "8px",
                          }}
                        >
                          (Sẽ upload lên Dailymotion)
                        </span>
                      </span>
                      <span className="file-size">
                        {formatFileSize(videoFile.size)}
                      </span>
                    </div>
                    {loading && uploadProgress.video > 0 && (
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div
                            className="progress-fill video"
                            style={{
                              width: `${uploadProgress.video}%`,
                              backgroundColor: "#10b981",
                            }}
                          />
                        </div>
                        <span
                          className="progress-text"
                          style={{ color: "#10b981" }}
                        >
                          {Math.round(uploadProgress.video)}% - Uploading to
                          Dailymotion
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="file-info">
                    <span>Hiện tại: {movie.video || "Chưa có video"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button
            type="button"
            onClick={onClose}
            className="btn-cancel"
            disabled={loading}
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="btn-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                Đang cập nhật...
              </>
            ) : (
              <>
                <Upload size={18} />
                Cập nhật phim
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditMovieForm;
