
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, Page } from '../types';
import DashboardLayout from '../components/DashboardLayout';

// Import all page components
import StudentDashboard from './student/StudentDashboard';
import AlumniDashboard from './alumni/AlumniDashboard';
import FacultyDashboard from './faculty/FacultyDashboard';
import AdminDashboard from './admin/AdminDashboard';
import Profile from './Profile';
import Networking from './Networking';
import Events from './Events';
import Mentoring from './Mentoring';
import Donations from './Donations';
import Career from './Career';
import Notifications from './Notifications';
import Chatbot from '../components/Chatbot';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activePage, setActivePage] = useState<Page>(Page.Dashboard);

  const renderDashboardByRole = () => {
    switch (user?.role) {
      case UserRole.Student:
        return <StudentDashboard setActivePage={setActivePage} />;
      case UserRole.Alumni:
        return <AlumniDashboard setActivePage={setActivePage} />;
      case UserRole.Faculty:
        return <FacultyDashboard setActivePage={setActivePage} />;
      case UserRole.Admin:
        return <AdminDashboard setActivePage={setActivePage} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-xl text-red-600">Error: Invalid User Role</h2>
            <p className="text-gray-700 mt-2">Your user role is not recognized. Please contact support.</p>
            <button onClick={logout} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Logout
            </button>
          </div>
        );
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case Page.Dashboard:
        return renderDashboardByRole();
      case Page.Profile:
        return <Profile />;
      case Page.Networking:
        return <Networking />;
      case Page.Events:
        return <Events />;
      case Page.Mentoring:
        return <Mentoring />;
      case Page.Donations:
        return <Donations />;
      case Page.Career:
        return <Career />;
      case Page.Notifications:
        return <Notifications />;
      default:
        return renderDashboardByRole();
    }
  };

  return (
    <>
      <DashboardLayout 
        title={activePage.toString()}
        activePage={activePage}
        setActivePage={setActivePage}
      >
        {renderContent()}
      </DashboardLayout>
      <Chatbot />
    </>
  );
};

export default Dashboard;
