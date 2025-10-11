"use client";
import React from "react";
import "./header.css";
import { useState, useEffect } from "react";

import Cookies from "js-cookie";
import Link from "next/link";




function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = Cookies.get('token');
    const userData = Cookies.get('userData');
    if (token) {
      setIsLogin(true);
      if (userData) {
        try {
          setUser(JSON.parse(userData));

        } catch (error) {
          console.log("lỗi" + error);
        }
      }
    }
  }, []);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <>

      <div className="header">
        <div className="menu-header">
          <div className="main-left">
            <img src="/assets/img/Logo.png" alt="" className="image" />
          </div>
          <div className="main-center">
            <ul>
              <li>
                <a href="/">Trang chủ</a>
              </li>
              <li className="has-megamenu">
                <a href="javascript:void(0)" onClick={(e) => e.preventDefault()}>
                  Thể loại <i className="fi fi-br-angle-down"></i>
                </a>

                <div className="megamenu">
                  <div>
                    <h4>Hành động</h4>
                    <a href="/">Võ thuật</a>
                    <a href="/">Siêu anh hùng</a>
                    <a href="/">Chiến tranh</a>
                  </div>
                  <div>
                    <h4>Tình cảm</h4>
                    <a href="/">Lãng mạn</a>
                    <a href="/">Gia đình</a>
                    <a href="/">Thanh xuân</a>
                  </div>
                  <div>
                    <h4>Kinh dị</h4>
                    <a href="/">Ma quái</a>
                    <a href="/">Tâm lý</a>
                    <a href="/">Trinh thám</a>
                  </div>
                  <div>
                    <h4>Khác</h4>
                    <a href="/">Hoạt hình</a>
                    <a href="/">Phiêu lưu</a>
                    <a href="/">Hài hước</a>
                  </div>
                </div>
              </li>
              <li>
                <a href="/">Phim lẻ</a>
              </li>
              <li>
                <a href="/">Phim tập</a>
              </li>
              <li className="has-megamenu">
                <a href="javascript:void(0)" onClick={(e) => e.preventDefault()}>
                  Quốc gia <i className="fi fi-br-angle-down"></i>
                </a>
                <div className="megamenu">
                  <div>
                    <h4>Châu Á</h4>
                    <a href="/">Việt Nam</a>
                    <a href="/">Hàn Quốc</a>
                    <a href="/">Nhật Bản</a>
                    <a href="/">Trung Quốc</a>
                  </div>
                  <div>
                    <h4>Châu Âu</h4>
                    <a href="/">Anh</a>
                    <a href="/">Pháp</a>
                    <a href="/">Đức</a>
                    <a href="/">Nga</a>
                  </div>
                  <div>
                    <h4>Châu Mỹ</h4>
                    <a href="/">Mỹ</a>
                    <a href="/">Canada</a>
                    <a href="/">Brazil</a>
                    <a href="/">Mexico</a>
                  </div>
                  <div>
                    <h4>Khác</h4>
                    <a href="/">Ấn Độ</a>
                    <a href="/">Úc</a>
                    <a href="/">Thái Lan</a>
                  </div>
                </div>
              </li>
              <li>
                <a href="/">Hỗ trợ</a>
              </li>
            </ul>
          </div>

          <div className="menu-right">
            <div className={`search ${isSearchOpen ? 'open' : ''}`}>
              <input
                type="text"
                placeholder="Tìm kiếm phim"
                className={isSearchOpen ? 'show' : ''}
              />
              <svg
                width="34"
                height="34"
                viewBox="0 0 34 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                onClick={toggleSearch}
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

            <div className="user">
              {isLogin ? (
                <>
                  {user?.role === "admin" ? (
                    <Link href="/dashboard" style={{ marginRight: '15px' }}>
                      <i className="fi fi-br-shield-check"></i>
                      Quản trị
                    </Link>
                  ) : (
                    <Link href="/profile">
                      <i className="fi fi-br-user"></i>
                      Tài Khoản
                    </Link>
                  )}
                </>
              ) : (
                <Link href="/login">
                  <i className="fi fi-br-user"></i>
                  Thành Viên
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;