import React from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';
import { Page } from '../types';

// A helper to create Lucide icons from the global object
const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title, activePage, setActivePage }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen}
        activePage={activePage}
        setActivePage={setActivePage} 
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center p-4 bg-white border-b border-gray-200">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden">
            <Icon name="Menu" className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline text-sm text-gray-700">
              Welcome, {user?.name.split(' ')[0]}!
            </span>
            <Button onClick={logout} size="sm" variant="outline">
              <Icon name="LogOut" className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div key={activePage} className="animate-fadeInUp opacity-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;