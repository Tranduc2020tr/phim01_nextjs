import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      default: "movie-link",
    },
    video: {
      type: String,
      required: true,
    },

    videotrailer: {
      type: String,
      required: true,
    },

    dailymotion_video_id: {
      type: String,
      default: null,
    },

    dailymotion_video_url: {
      type: String,
      default: null,
    },

    dailymotion_iframe: {
      type: String,
      default: null,
    },
    episode: {
      type: String,
      default: "Full",
    },
    quality: {
      type: String,
      enum: ["HD", "FHD", "4K", "8K"],
      default: "HD",
    },
    year: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      enum: [
        "Hành động",
        "Tình cảm",
        "Hài hước",
        "Kinh dị",
        "Khoa học viễn tưởng",
        "Phiêu lưu",
        "Tâm lý",
        "Lãng mạn",
        "Gia đình",
        "Võ thuật",
        "Chiến tranh",
        "Kỳ ảo",
        "Tài liệu",
        "Hoạt hình",
        "Khác",
      ],
      default: "Hành động",
    },
    category: {
      type: String,
      enum: ["Vietnam", "USA", "China", "Korea", "Other"],
      default: "USA",
    },
    director: {
      type: String,
      trim: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    revenue: {
      type: String,
      default: "$0",
    },
    status: {
      type: String,
      enum: ["Hoạt động", "Tạm dừng", "Đã xóa"],
      default: "Hoạt động",
    },
    description: {
      type: String,
      trim: true,
    },
    cast: [
      {
        type: String,
      },
    ],
    tags: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

movieSchema.index({ title: "text", genre: "text", director: "text" });
movieSchema.index({ category: 1 });
movieSchema.index({ year: 1 });
movieSchema.index({ status: 1 });

const Movie = mongoose.models.Movie || mongoose.model("Movie", movieSchema);

export default Movie;
