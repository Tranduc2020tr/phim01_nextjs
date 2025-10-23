import { useState } from "react";
import "./MoviesPhim.css";

export default function MoviesPhim() {
  const movies = [
    {
      id: 1,
      name: "Avengers: Endgame",
      description:
        "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
      image: "/assets/img/vuonglam.jpg",
    },
    {
      id: 2,
      name: "Spider-Man: No Way Home",
      description:
        "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help.",
      image: "/assets/img/vuonglam.jpg",
    },
    {
      id: 3,
      name: "Doctor Strange in the Multiverse of Madness",
      description:
        "Doctor Strange teams up with a mysterious teenage girl to travel through the multiverse.",
      image: "/assets/img/vuonglam.jpg",
    },
    {
      id: 4,
      name: "Black Panther: Wakanda Forever",
      description:
        "The people of Wakanda fight to protect their home from intervening world powers.",
      image: "/assets/img/vuonglam.jpg",
    },
    {
      id: 5,
      name: "Thor: Love and Thunder",
      description:
        "Thor enlists the help of Valkyrie, Korg and ex-girlfriend Jane Foster.",
      image: "/assets/img/vuonglam.jpg",
    },
    {
      id: 6,
      name: "Guardians of the Galaxy Vol. 3",
      description:
        "Still reeling from the loss of Gamora, Peter Quill rallies his team.",
      image: "/assets/img/vuonglam.jpg",
    },
  ];

  const [items, setItems] = useState(movies);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setItems((prev) => [...prev.slice(1), prev[0]]);

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500); // Match the CSS transition duration
  };

  const handlePrev = () => {
    setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  return (
    <div className="movies-phim-container">
      <div className="movies-phim-wrapper">
        <div className="movies-phim-content">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`carousel-item carousel-item-${index + 1}`}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              {index === 1 && (
                <div className="carousel-content">
                  <div className="carousel-title">{item.name}</div>
                  <div className="carousel-description">{item.description}</div>
                  <div className="touch-play">
                    <a href="/" className="button-play">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        id="Filled"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                      >
                        <path d="M20.492,7.969,10.954.975A5,5,0,0,0,3,5.005V19a4.994,4.994,0,0,0,7.954,4.03l9.538-6.994a5,5,0,0,0,0-8.062Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="button">
          <button
            onClick={handleNext}
            className="carousel-btn"
            disabled={isTransitioning}
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
