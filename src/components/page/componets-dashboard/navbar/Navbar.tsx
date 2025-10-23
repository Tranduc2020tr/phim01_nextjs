import React from "react";
import "./navbar.scss";

const Navbar = () => {
  return (
    <div className="navbar_container">
      <div className="wrapper">
        <div className="search-phim">
          <input type="text" placeholder="Search..." />
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M29.75 29.75L22.388 22.388M22.388 22.388C24.3108 20.4653 25.5 17.809 25.5 14.875C25.5 9.00697 20.743 4.25 14.875 4.25C9.00697 4.25 4.25 9.00697 4.25 14.875C4.25 20.743 9.00697 25.5 14.875 25.5C17.809 25.5 20.4653 24.3108 22.388 22.388Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="items">
          <div className="item">
            <i className="fi fi-bs-bell"></i>
            <i className="fi fi-br-envelope"></i>
            <div className="profile">
              <img
                src="https://cdn11.dienmaycholon.vn/filewebdmclnew/public/userupload/files/Image%20FP_2024/avatar-cute-3.jpg"
                alt=""
              />
              <p>trần anh đức</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
