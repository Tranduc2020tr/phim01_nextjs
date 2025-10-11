"use client";

import React, { useState, useEffect } from 'react'
import { Pencil, Trash2, Plus } from 'lucide-react'
import AddMovieForm from '../../../components/forms/AddMovieForm'
import EditMovieForm from '../../../components/forms/EditMovieForm.jsx'
import './page.scss'



interface Movie {
    _id: string;
    title: string;
    director: string;
    year: string;
    genre: string;
    views: number;
    revenue: string;
    rating: string;
    status: string;
    image: string;
}

const Page = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

    useEffect(() => {
        fetchMovies();
    }, [currentPage, searchTerm, filterCategory]);

    const fetchMovies = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: currentPage.toString(),
                limit: '10'
            });

            if (searchTerm) {
                params.append('search', searchTerm);
            }
            if (filterCategory) {
                params.append('category', filterCategory);
            }

            const response = await fetch(`/api/movies?${params}`);
            
            if (!response.ok) {
                throw new Error('Lỗi khi tải danh sách phim');
            }
            
            const data = await response.json();
            setMovies(data.movies);
            setTotalPages(data.pagination.pages);
        } catch (error) {
            console.error('Lỗi fetch phim:', error);
            // Fallback data nếu API lỗi
            setMovies([{
                _id: '1',
                title: 'The Shawshank Redemption',
                director: 'Frank Darabont',
                year: '1994',
                genre: 'Drama',
                views: 15420,
                revenue: '$28.3M',
                rating: '9.3',
                status: 'Hoạt động',
                image: '/assets/img/anh1.png'
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (movieId: string) => {
        console.log('Delete button clicked for movie ID:', movieId);
        
        if (!confirm('Bạn có chắc muốn xóa phim này?')) {
            console.log('User cancelled delete');
            return;
        }

        try {
            console.log('Sending DELETE request to:', `/api/movies/${movieId}`);
            const response = await fetch(`/api/movies/${movieId}`, {
                method: 'DELETE'
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            if (response.ok) {
                const result = await response.json();
                console.log('Delete successful:', result);
                
                // Xóa phim khỏi danh sách (hard delete)
                setMovies(movies.filter(movie => movie._id !== movieId));
                console.log('Updated movies list after delete');
                alert('Xóa phim thành công!');
            } else {
                const errorData = await response.json();
                console.error('Delete failed:', errorData);
                alert(`Lỗi khi xóa phim: ${errorData.error || 'Lỗi không xác định'}`);
            }
        } catch (error) {
            console.error('Lỗi xóa phim:', error);
            alert('Lỗi khi xóa phim!');
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setCurrentPage(1);
        fetchMovies();
    };

    const handleAddSuccess = (newMovie: any) => {
        // Thêm phim mới vào danh sách
        setMovies(prev => [newMovie, ...prev]);
        setShowAddForm(false);
    };

    const handleEdit = (movie: Movie) => {
        setEditingMovie(movie);
    };

    const handleEditSuccess = (updatedMovie: Movie) => {
        // Cập nhật phim trong danh sách
        setMovies(prev => prev.map(movie => 
            movie._id === updatedMovie._id ? updatedMovie : movie
        ));
        setEditingMovie(null);
    };

    const handleCancelEdit = () => {
        setEditingMovie(null);
    };

    return (
        <div className="container-movies">
            <div className="simple-table-container">
                <div className="simple-table-wrapper">
                    <div className="simple-table-card">
                        <div className="simple-table-header">
                            <div className='controll-movies'>
                                <h1 className="simple-table-title">Danh Sách Phim</h1>
                                <form onSubmit={handleSearch} className="search-movies">
                                    <input 
                                        type="text" 
                                        placeholder='Tìm kiếm phim...' 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                   
                                </form>

                                <div className='controll-movies-right'>
                                    <select 
                                        value={filterCategory} 
                                        onChange={(e) => setFilterCategory(e.target.value)}
                                        className='theloai'
                                    >
                                        <option value="">Tất cả thể loại</option>
                                        <option value="USA">Phim Mỹ</option>
                                        <option value="Vietnam">Phim Việt</option>
                                        <option value="China">Phim Trung</option>
                                        <option value="Korea">Phim Hàn</option>
                                    </select>
                                    
                                    <button className="btn-export">
                                        Xuất
                                    </button>
                                    <button 
                                        className="btn-add"
                                        onClick={() => setShowAddForm(true)}
                                    >
                                        <Plus size={20} />
                                        Thêm
                                    </button>
                                </div>
                            </div>
                        </div>

                        {loading ? (
                            <div className="loading-state">
                                Đang tải dữ liệu...
                            </div>
                        ) : (
                            <>
                                <table className="simple-table">
                                    <thead>
                                        <tr>
                                            <th>Poster</th>
                                            <th>Tên Phim</th>
                                            <th>Thể Loại</th>
                                            <th>Lượt Xem</th>
                                            <th>Doanh Thu</th>
                                            <th>Đánh Giá</th>
                                            <th>Trạng Thái</th>
                                            <th className="text-center">Thao Tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {movies.length > 0 ? movies.map((movie) => (
                                            <tr key={movie._id}>
                                                <td>
                                                    <img 
                                                        src={movie.image} 
                                                        alt={movie.title} 
                                                        style={{width: 48, height: 64, objectFit: 'cover', borderRadius: 8}} 
                                                    />
                                                </td>
                                                <td>
                                                    <div className="user-name">{movie.title}</div>
                                                    <div style={{opacity:.8, fontSize:12}}>
                                                        {movie.director} • {movie.year}
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="badge-genre">{movie.genre}</span>
                                                </td>
                                                <td>{movie.views.toLocaleString()}</td>
                                                <td>{movie.revenue}</td>
                                                <td>
                                                    <span className="rating">★ {movie.rating}</span>
                                                </td>
                                                <td>
                                                    <span className="chip-status">{movie.status}</span>
                                                </td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button 
                                                            className="btn-edit"
                                                            onClick={() => handleEdit(movie)}
                                                            title={`Chỉnh sửa phim "${movie.title}"`}
                                                        >
                                                            <Pencil size={16} />
                                                        </button>
                                                        <button 
                                                            className="btn-delete"
                                                            onClick={() => handleDelete(movie._id)}
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan={8} className="empty-state">
                                                    Không có dữ liệu
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="pagination">
                                        <button 
                                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                            disabled={currentPage === 1}
                                        >
                                            Trước
                                        </button>
                                        <span>
                                            Trang {currentPage} / {totalPages}
                                        </span>
                                        <button 
                                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                            disabled={currentPage === totalPages}
                                        >
                                            Sau
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {showAddForm && (
                <AddMovieForm 
                    onClose={() => setShowAddForm(false)}
                    onSuccess={handleAddSuccess}
                />
            )}

            {editingMovie && (
                <EditMovieForm 
                    movie={editingMovie}
                    onClose={handleCancelEdit}
                    onSuccess={handleEditSuccess}
                />
            )}
        </div>
    )
}

export default Page