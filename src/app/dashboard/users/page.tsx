"use client";
import React, { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import './page.scss';

// Bỏ password khỏi interface client
interface User {
  _id: string; // Nên dùng _id từ MongoDB
  name: string;
  email: string;
}

const UserPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 1. ĐỊNH NGHĨA HÀM `fetchUsers` TRƯỚC
  const fetchUsers = async () => {
    try {
      console.log('Bắt đầu fetch users...');
      const response = await fetch('/api/user');
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        throw new Error(errorData.message || 'Lỗi khi tải danh sách người dùng');
      }

      const data = await response.json();
      console.log('API Response data:', data);
      
      if (!data.success) {
        throw new Error(data.message || 'API trả về không thành công');
      }
      
      setUsers(data.users || []);

    } catch (err: any) {
      console.error('Fetch users error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. SỬ DỤNG HÀM TRONG useEffect SAU KHI ĐÃ ĐỊNH NGHĨA
  useEffect(() => {
    fetchUsers();
  }, []);

  // Các câu lệnh return sớm (early return) nên đặt sau các hook và hàm
  if (loading) {
    return <div>Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div>Lỗi: {error}</div>;
  }

  return (
    <div className="users-page">
      <div className="simple-table-container">
        <div className="simple-table-wrapper">
          <div className="simple-table-card">
            <div className="simple-table-header">
              <h1 className="simple-table-title">Danh Sách Người Dùng</h1>
              <button className="btn-add">
                <Plus size={20} />
                Thêm
              </button>
            </div>

          <table className="simple-table">
            <thead>
              <tr>
                <th>Tên</th>
                <th>Email</th>
                <th className="text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {/* 3. SỬA LẠI LOGIC HIỂN THỊ KHI RỖNG */}
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td className="user-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-edit">
                          <Pencil size={16} />
                        </button>
                        <button className="btn-delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="empty-state text-center">
                    Chưa có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPage;