"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./sidebar.scss";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/");
  };

  const menuItems = [
    { path: "/dashboard", icon: "fi fi-br-home", label: "Dashboard" },
    { path: "/dashboard/users", icon: "fi fi-br-circle-user", label: "User" },
    {
      path: "/dashboard/movies",
      icon: "fi fi-br-clapperboard-play",
      label: "Quản lý phim",
    },
    {
      path: "/dashboard/coupons",
      icon: "fi fi-bs-benefit-porcent",
      label: "Quản lý mã giảm giá",
    },
    { path: "/dashboard/settings", icon: "fi fi-bs-gears", label: "Setting" },
  ];

  return (
    <div className="sidebar_container">
      <div className="top">
        <span className="logo"> Streamvibe</span>
      </div>
      <hr />

      <div className="center">
        <ul>
          {menuItems.map((item) => {
            const isActive =
              item.path === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.path);
            return (
              <li key={item.path} className={isActive ? "active" : ""}>
                <Link href={item.path}>
                  <span>
                    <i className={item.icon}></i>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
          <li onClick={handleLogout}>
            <span>
              <i className="fi fi-bs-sign-out-alt"></i>Logout
            </span>
          </li>
        </ul>
      </div>
      <div className="bottom">
        <div className="color-option"></div>
        <div className="color-option"></div>
      </div>
    </div>
  );
};

export default Sidebar;
