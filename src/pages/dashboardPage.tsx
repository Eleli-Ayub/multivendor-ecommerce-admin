import Sidebar from '../components/constants/Sidebar';
import OverviewDashboard from '../dashboard/OverviewDashboard';

const DashboardPage = () => {
    return (
        <div className="admin-shell flex">
            <Sidebar />
            <div className="admin-content">
                <OverviewDashboard />
            </div>
        </div>
    );
};

export default DashboardPage;
