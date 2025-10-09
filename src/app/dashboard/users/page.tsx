"use client";
import React, { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import './page.scss';

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

export default function page() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@email.com', password: '123456' },
    { id: 2, name: 'Trần Thị B', email: 'tranthib@email.com', password: '123456' },
    { id: 3, name: 'Lê Văn C', email: 'levanc@email.com', password: '123456' }
  ]);

  const handleDelete = (id: number) => {
    if (window.confirm('Bạn có chắc muốn xóa?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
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
                <th>ID</th>
                <th>Tên</th>
                <th>Email</th>
                <th>Password</th>
                <th className="text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td className="user-name">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.password}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-edit">
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="btn-delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <div className="empty-state">
              Chưa có dữ liệu
            </div>
          )}
        </div>
      </div>
    </div>
  );
}