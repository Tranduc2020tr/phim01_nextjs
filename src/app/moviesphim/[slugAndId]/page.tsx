import "./page.scss";
import Header from "../../../components/layout/header/header";
import Footer from "../../../components/layout/footer/Footer";

export default function Page(): JSX.Element {
  return (
    <div className="container">
      <div className="header">
        <Header />
      </div>

      <div className="main">
        <div className="container-video">
          <div className="info-video">
            <h1>Xem phim Trần Anh Đức</h1>
          </div>

          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
            }}
          >
            <iframe
              src="https://geo.dailymotion.com/player.html?video=x9rzq4u"
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                left: 0,
                top: 0,
                overflow: "hidden",
                border: "none",
              }}
              allowFullScreen
              title="Dailymotion Video Player"
              allow="web-share"
            ></iframe>
          </div>
        </div>

        <div className="wc-main">
          <div className="wc-main-left">
            <div className="wc-img">
              <img src="/assets/img/vuonglam.jpg" alt="" />
            </div>
            <div className="wc-main-left-top-right-info">
              <h3>Bậc thầy hoà giải 2025</h3>
              <p>trần anh đức</p>
              <div className="flex-item">
                <p>T13</p>
                <p>phần 1</p>
                <p>2025</p>
                <p>tập 9</p>
              </div>

              <div className="flex-item">
                <p>Đời thường</p>
                <p>hài</p>
                <p>tâm lý</p>
              </div>
            </div>
            <div className="info-mota">
              <h4>Mô tả</h4>
              <p>
                Bậc Thầy Hòa Giải (Shin's Project) theo chân một chuyên gia đàm
                phán tiếng tăm lẫy lừng nhưng hiện đã giải nghệ về làm chủ một
                quán gà rán bình dân. Dù đã giấu kín thân phận và quá khứ, ông
                vẫn liên tục bị cuốn vào đủ loại tranh chấp trong khu phố, từ
                những người hàng xóm ồn ào
              </p>
            </div>
          </div>

          <div className="wc-main-right">
            <div className="chlid-header">
              <h1>Đề xuất cho bạn </h1>
            </div>
            <div className="wc-main-right1">
              <div className="movies-wc">
                <div className="wc-img">
                  <img src="/assets/img/vuonglam.jpg" alt="" />
                </div>
                <div className="movies-wc-info">
                  <a href="#">Vạch tội</a>
                  <p>no Mery</p>
                  <div className="flex-items-wc">
                    <p>T13</p>
                    <p>phần 1</p>
                    <p>2025</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="wc-main-right1">
              <div className="movies-wc">
                <div className="wc-img">
                  <img src="/assets/img/vuonglam.jpg" alt="" />
                </div>
                <div className="movies-wc-info">
                  <a href="#">Vạch tội</a>
                  <p>no Mery</p>
                  <div className="flex-items-wc">
                    <p>T13</p>
                    <p>phần 1</p>
                    <p>2025</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="wc-main-right1">
              <div className="movies-wc">
                <div className="wc-img">
                  <img src="/assets/img/vuonglam.jpg" alt="" />
                </div>
                <div className="movies-wc-info">
                  <a href="#">Vạch tội</a>
                  <p>no Mery</p>
                  <div className="flex-items-wc">
                    <p>T13</p>
                    <p>phần 1</p>
                    <p>2025</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="wc-main-right1">
              <div className="movies-wc">
                <div className="wc-img">
                  <img src="/assets/img/vuonglam.jpg" alt="" />
                </div>
                <div className="movies-wc-info">
                  <a href="#">Vạch tội</a>
                  <p>no Mery</p>
                  <div className="flex-items-wc">
                    <p>T13</p>
                    <p>phần 1</p>
                    <p>2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}
