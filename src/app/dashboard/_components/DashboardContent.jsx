import './dashboard.scss';
import Widget from '../../../components/page/componets-dashboard/widget/Widget';
import Featured from '../../../components/page/componets-dashboard/featured/Featured';
import Charts from '../../../components/page/componets-dashboard/charts/Charts';

export default function DashboardContent() {
    return (
        <>
            <div className="widgets">
                <Widget type="user"/>
                <Widget type="movie"/>
                <Widget type="revenue"/>
                <Widget type="views"/>
            </div>

            <div className="charts">
                <Charts />
                <Featured />
            </div>
        </>
    );
}


