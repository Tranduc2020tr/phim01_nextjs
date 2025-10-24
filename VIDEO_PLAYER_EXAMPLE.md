// Ví dụ dữ liệu từ MongoDB và cách render video player

// 1. Dữ liệu từ MongoDB có thể có các trường sau:
const exampleMovieData = {
  _id: "507f1f77bcf86cd799439011",
  title: "Avengers: Endgame",
  subtitle: "Earth's Mightiest Heroes",
  image: "/uploads/movies/images/avengers-poster.jpg",
  video: "/uploads/movies/videos/avengers-main.mp4", // Video local
  videotrailer: "/uploads/movies/videos/avengers-trailer.mp4", // Trailer local
  
  // Các trường Dailymotion (có thể có hoặc không)
  dailymotion_video_id: "x9sl59u", // ID video trên Dailymotion
  dailymotion_video_url: "https://www.dailymotion.com/video/x9sl59u", // URL video
  dailymotion_iframe: `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;"><iframe src="https://geo.dailymotion.com/player.html?video=x9sl59u" style="width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden; border:none;" allowfullscreen title="Dailymotion Video Player" allow="web-share"></iframe></div>`, // Full HTML iframe
  
  episode: "Full",
  quality: "4K",
  year: "2019",
  duration: "181 phút",
  genre: "Hành động, Phiêu lưu",
  category: "USA",
  director: "Anthony Russo, Joe Russo",
  description: "Sau khi Thanos thực hiện thành công Snap...",
  rating: "8.4",
  views: 15420,
  cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo"]
};

// 2. Logic render video player sẽ hoạt động như sau:

// CASE 1: Có dailymotion_iframe (full HTML) - Ưu tiên cao nhất
if (movie.dailymotion_iframe) {
  // Render trực tiếp HTML từ database
  return <div dangerouslySetInnerHTML={{ __html: movie.dailymotion_iframe }} />;
}

// CASE 2: Có dailymotion_video_id - Tạo iframe từ ID
if (movie.dailymotion_video_id) {
  return (
    <iframe
      src={`https://geo.dailymotion.com/player.html?video=${movie.dailymotion_video_id}`}
      style={{ width: "100%", height: "100%", position: "absolute", left: 0, top: 0 }}
      allowFullScreen
      title="Dailymotion Video Player"
      allow="web-share"
    />
  );
}

// CASE 3: Có dailymotion_video_url - Sử dụng URL trực tiếp
if (movie.dailymotion_video_url) {
  return (
    <iframe
      src={movie.dailymotion_video_url}
      style={{ width: "100%", height: "100%", position: "absolute", left: 0, top: 0 }}
      allowFullScreen
      title="Dailymotion Video Player"
      allow="web-share"
    />
  );
}

// CASE 4: Fallback về video local
return (
  <video
    src={movie.video}
    controls
    style={{ width: "100%", height: "100%", position: "absolute", left: 0, top: 0 }}
  >
    Trình duyệt của bạn không hỗ trợ video.
  </video>
);

// 3. Kết quả cuối cùng sẽ là:
// - Nếu có dailymotion_iframe: Render HTML trực tiếp từ DB
// - Nếu có dailymotion_video_id: Tạo iframe với geo.dailymotion.com/player.html?video=ID
// - Nếu có dailymotion_video_url: Sử dụng URL trực tiếp
// - Nếu không có gì: Fallback về video HTML5 local

