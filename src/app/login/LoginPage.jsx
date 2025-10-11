"use client";
import React, { useState } from 'react';
import './LoginPage.css';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState('');
    const [error, setError] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const router = useRouter();

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setError('');
        setEmail('');
        setPassword('');
        setUser('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        if (!isLogin && !user) {
            setError('Vui lòng nhập tên người dùng');
            return;
        }

        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
            const body = isLogin 
                ? { email, password }
                : { email, password, user: user };

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            const data = await res.json();

            if (res.ok) {
                if (isLogin) {
                    const { token, user } = data;
                    Cookies.set('token', token, { expires: 1 / 24 });
                    Cookies.set('userData', JSON.stringify(user), { expires: 1 / 24 }); // Store user data in cookies
                    
                    // Kiểm tra role để chuyển hướng
                    if (user.role === 'admin') {
                        router.push('/dashboard');
                    } else {
                        router.push('/');
                    }
                } else {
                    setError('Đăng ký thành công! Vui lòng đăng nhập.');
                    setIsLogin(true);
                    setEmail('');
                    setPassword('');
                    setUser('');
                }
            } else {
                setError(data.message || 'Đã có lỗi xảy ra');
            }
        } catch (error) {
            console.error('API Error:', error);
            setError('Lỗi không thể kết nối với server');
        }
    }

    return (
        <div className="login-wrapper">
            <div className="login-background">
                <img
                    src="./../../assets/img/login1.jpg"
                    alt="Login illustration"
                    className="logo-login"
                />
            </div>
            <div className="back-to-home">
                <Link href="/" className="back-link">
                    <i className="fi fi-br-angle-left"></i> Trở về trang chủ
                </Link>
            </div>

            <div className="login-content">


                <div className={`login-box ${!isLogin ? 'expanded' : ''}`}>
                    {isLogin ? (
                        // Form Đăng Nhập
                        <div className="form-container">
                            <div className="login-image-side">
                                <img
                                    src="./../../assets/img/vuonglam.jpg"
                                    alt="Welcome illustration"
                                />
                                <div className="image-overlay">
                                    <h2>Chào mừng bạn đến với</h2>
                                    <h1>Hệ thống quản lý</h1>
                                    <p>Đăng nhập hoặc đăng ký để tiếp tục</p>
                                </div>
                            </div>

                            <div className="login-form">
                                <div className="form-header">
                                    <h1>Đăng Nhập</h1>
                                    <p>
                                        Nếu bạn chưa có tài khoản, {' '}
                                        <a
                                            href="#"
                                            onClick={(e) => { e.preventDefault(); toggleForm(); }}
                                            className="toggle-link"
                                        >
                                            đăng ký ngay
                                        </a>
                                    </p>
                                </div>
                                <div className="form-group">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="error-message">
                                        <p>{error}</p>
                                    </div>
                                )}

                                <div className="quenmk">
                                    <a href="#">Quên mật khẩu?</a>
                                </div>

                                <div className="form-group">
                                    <button type="submit" onClick={handleSubmit}>
                                        Đăng Nhập
                                    </button>
                                </div>



                            </div>
                        </div>
                    ) : (
                        // Form Đăng Ký
                        <div className="form-container">
                            <div className="login-image-side">
                                <img
                                    src="./../../assets/img/vuonglam.jpg"
                                    alt="Welcome illustration"
                                />
                                <div className="image-overlay">
                                    <h2>Chào mừng bạn đến với</h2>
                                    <h1>Hệ thống quản lý</h1>
                                    <p>Đăng nhập hoặc đăng ký để tiếp tục</p>
                                </div>
                            </div>

                            <div className="login-form">

                                <div className="form-header register-header">
                                    <h1>Đăng Ký</h1>
                                    <p>
                                        Đã có tài khoản? {' '}
                                        <a
                                            href="#"
                                            onClick={(e) => { e.preventDefault(); toggleForm(); }}
                                            className="toggle-link"
                                        >
                                            đăng nhập ngay
                                        </a>
                                    </p>
                                </div>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        placeholder="Họ và tên"
                                        value={user}
                                        onChange={(e) => setUser(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <input
                                        type="password"
                                        placeholder="Xác nhận Password"
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="error-message">
                                        <p>{error}</p>
                                    </div>
                                )}

                                <div className="form-group">
                                    <button type="submit" onClick={handleSubmit}>
                                        Đăng Ký
                                    </button>
                                </div>


                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default LoginPage;