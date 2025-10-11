import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import './AddMovieForm.css';

const AddMovieForm = ({ onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        year: '',
        duration: '',
        genre: 'Hành động',
        category: 'USA',
        director: '',
        description: '',
        quality: 'HD',
        episode: 'Full',
        rating: '0.0'
    });
    
    const [imageFile, setImageFile] = useState(null);
    const [videoFile, setVideoFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (type === 'image') {
            setImageFile(file);
        } else {
            setVideoFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!imageFile || !videoFile) {
            setError('Vui lòng chọn file hình ảnh và video');
            return;
        }

        try {
            setLoading(true);
            setError('');

            
            const formDataToSend = new FormData();
            
           
            Object.keys(formData).forEach(key => {
                formDataToSend.append(key, formData[key]);
            });
            
            
            formDataToSend.append('image', imageFile);
            formDataToSend.append('video', videoFile);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formDataToSend
            });

            if (response.ok) {
                const result = await response.json();
                alert('Thêm phim thành công!');
                onSuccess && onSuccess(result.movie);
                onClose();
            } else {
                const errorData = await response.json();
                setError(errorData.error || 'Lỗi khi thêm phim');
            }
        } catch (err) {
            console.error('Lỗi:', err);
            setError('Lỗi khi thêm phim');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Thêm Phim Mới</h2>
                    <button onClick={onClose} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="movie-form">
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="form-row">
                        <div className="form-group">
                            <label>Tên phim *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Phụ đề</label>
                            <input
                                type="text"
                                name="subtitle"
                                value={formData.subtitle}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Năm *</label>
                            <input
                                type="text"
                                name="year"
                                value={formData.year}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Thời lượng *</label>
                            <input
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleInputChange}
                                placeholder="VD: 120 phút"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Thể loại *</label>
                            <select
                                name="genre"
                                value={formData.genre}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="Hành động">Hành động</option>
                                <option value="Tình cảm">Tình cảm</option>
                                <option value="Hài hước">Hài hước</option>
                                <option value="Kinh dị">Kinh dị</option>
                                <option value="Khoa học viễn tưởng">Khoa học viễn tưởng</option>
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

                    <div className="form-row">
                        <div className="form-group">
                            <label>Đạo diễn</label>
                            <input
                                type="text"
                                name="director"
                                value={formData.director}
                                onChange={handleInputChange}
                            />
                        </div>
                       
                    </div>

                    <div className="form-row">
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
                            <label>Tập</label>
                            <input
                                type="text"
                                name="episode"
                                value={formData.episode}
                                onChange={handleInputChange}
                                placeholder="VD: Full, Tập 1"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Mô tả</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows={3}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group file-group">
                            <label>Hình ảnh poster *</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, 'image')}
                                required
                            />
                            {imageFile && (
                                <div className="file-info">
                                    <Upload size={16} />
                                    {imageFile.name}
                                </div>
                            )}
                        </div>
                        <div className="form-group file-group">
                            <label>Video *</label>
                            <input
                                type="file"
                                accept="video/*"
                                onChange={(e) => handleFileChange(e, 'video')}
                                required
                            />
                            {videoFile && (
                                <div className="file-info">
                                    <Upload size={16} />
                                    {videoFile.name}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">
                            Hủy
                        </button>
                        <button type="submit" className="btn-submit" disabled={loading}>
                            {loading ? 'Đang thêm...' : 'Thêm phim'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddMovieForm;
