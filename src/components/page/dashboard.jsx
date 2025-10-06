"use client";
import React from "react";
import "./dashboard.css";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

function dashboard() {
    const router = useRouter();

    const handleLogout = () => {
        Cookies.remove('token');
        Cookies.remove('userData');
        router.push('/');
    };

    return (
        <>
            <div className="container-dashboard">
                <div className="container-dashboard-letf">
                    <div className="title-dashboard">
                        <h1>Dashboard</h1>
                    </div>
                    <div className="menu-dashboard">
                        <h2>Main  menu</h2>
                        <div className="menu-dashboard-list">
                            <ul>
                                <li><a href=""><i className="fi fi-br-home"></i> Dashboard</a></li>
                                <li><a href=""><i className="fi fi-br-circle-user"></i>Quản lý người dùng</a></li>
                                <li><a href=""><i className="fi fi-br-clapperboard-play"></i>  Quản lý phim</a></li>
                                <li><a href=""><i className="fi fi-bs-document"></i>Quản lý nội dung và danh mục</a></li>
                                
                                <li><a href=""><i className="fi fi-br-credit-card"></i>Quản lý thanh toán</a></li>
                                <li><a href=""><i className="fi fi-br-chart-line-up"></i>Tính năng review và đánh giá phim</a></li>
                                <li><a href=""><i className="fi fi-br-user-headset"></i>Hỗ trợ khách hàng</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

               <div className="logout">
                 <button onClick={handleLogout} className="logout-btn">
                Đăng xuất
              </button>
               </div>   
            </div>
        </>
    );
}
export default dashboard;