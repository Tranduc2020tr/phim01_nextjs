'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import './profile.css';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = Cookies.get('token');

      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const response = await fetch('/api/auth/profile', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        } else {
          // Token invalid, redirect to login
          Cookies.remove('token');
          router.push('/login');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [router]);

  const handleLogout = () => {
    Cookies.remove('token');
    router.push('/');
  };


  return (

    <div className="container-profile">
      <div className="profile-card">

        <>
          <div className='avatar'>
            <div className="avatar1">
              <div className="anh-avatar">
                <img src="/assets/img/vuonglam.jpg" alt="" />
              </div>
              <div className='anh-avatar-right'>
                <div className='fofile-avatar'>
                  <label>Tên đăng nhập:</label>
                  <span>{user ? user.name : ''}</span>
                </div>
                <p>Thông tin cá nhân</p>
              </div>
            </div>


           <div className="button-avatar">
             <button>
              <span>Chỉnh sửa</span>
            </button>
           </div>
          </div>

          {user && (
            <div className='user-info-container'>
              <div className="user-info">
              <div className="info-item">
                <label>Email:</label> <br />
                <span>{user.email}</span>
              </div>

              <div className="info-item">
                <label>Tên đăng nhập:</label> <br />
                <span>{user.name}</span>
              </div>

              

              <button onClick={handleLogout} className="logout-btn">
                Đăng xuất
              </button>
            </div>
            </div>
            
          )}
        </>

      </div>
    </div>
  );
}
