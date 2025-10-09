import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    link: {
        type: String,
        default: 'movie-link'
    },
    video: {
        type: String,
        required: true
    },
    episode: {
        type: String,
        default: 'Full'
    },
    quality: {
        type: String,
        enum: ['HD', 'FHD', '4K', '8K'],
        default: 'HD'
    },
    rating: {
        type: String,
        default: '0.0'
    },
    year: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Vietnam', 'USA', 'China', 'Korea', 'Other'],
        default: 'USA'
    },
    director: {
        type: String,
        trim: true
    },
    views: {
        type: Number,
        default: 0
    },
    revenue: {
        type: String,
        default: '$0'
    },
    status: {
        type: String,
        enum: ['Hoạt động', 'Tạm dừng', 'Đã xóa'],
        default: 'Hoạt động'
    },
    description: {
        type: String,
        trim: true
    },
    cast: [{
        type: String
    }],
    tags: [{
        type: String
    }]
}, {
    timestamps: true
});

// Tạo index để tìm kiếm nhanh hơn
movieSchema.index({ title: 'text', genre: 'text', director: 'text' });
movieSchema.index({ category: 1 });
movieSchema.index({ year: 1 });
movieSchema.index({ status: 1 });

const Movie = mongoose.models.Movie || mongoose.model('Movie', movieSchema);

export default Movie;
