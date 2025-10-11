import Navbar from '../../components/page/componets-dashboard/navbar/Navbar';
import Sidebar from '../../components/page/componets-dashboard/sidebar/Sidebar';
import './_components/dashboard.scss';

export default function DashboardLayout({ children }) {
    return (
        <div className="home">
            <Sidebar />
            <div className="home-container">
                <Navbar />
                <div className="content-scroll">
                    {children}
                </div>
            </div>
        </div>
    );
}
