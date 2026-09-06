import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, Page } from '../types';

// A helper to create Lucide icons from the global object
const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

interface NavLinkProps {
  icon: string;
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, children, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out transform ${
      active
        ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md'
        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
    }`}
  >
    <Icon name={icon} className="w-5 h-5 mr-3" />
    <span className="flex-1 text-left">{children}</span>
  </button>
);

const getNavLinks = (role: UserRole) => {
    const defaultLinks = [
        { icon: 'LayoutDashboard', label: 'Dashboard', page: Page.Dashboard },
        { icon: 'User', label: 'Profile', page: Page.Profile },
        { icon: 'Users', label: 'Networking', page: Page.Networking },
        { icon: 'Calendar', label: 'Events', page: Page.Events },
        { icon: 'BookUser', label: 'Mentoring', page: Page.Mentoring },
        { icon: 'Briefcase', label: 'Career', page: Page.Career },
        { icon: 'HandCoins', label: 'Donations', page: Page.Donations },
        { icon: 'Bell', label: 'Notifications', page: Page.Notifications },
    ];

    if (role === UserRole.Admin) {
        return [
            { icon: 'LayoutDashboard', label: 'Dashboard', page: Page.Dashboard },
            { icon: 'Shield', label: 'Admin Panel', page: Page.Dashboard }, // Assuming admin panel is on dashboard
            { icon: 'Users', label: 'Manage Users', page: Page.Networking },
            { icon: 'Calendar', label: 'Manage Events', page: Page.Events },
            { icon: 'BookUser', label: 'Mentoring', page: Page.Mentoring },
            { icon: 'HandCoins', label: 'Donations', page: Page.Donations },
        ];
    }

    // Return default links for Student, Alumni, and Faculty
    return defaultLinks;
}

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, activePage, setActivePage }) => {
    const { user } = useAuth();
    if (!user) return null;
    const navLinks = getNavLinks(user.role);

    const handleNavClick = (page: Page) => {
        setActivePage(page);
        if (isOpen) {
            setIsOpen(false); // Close sidebar on mobile after navigation
        }
    };

  return (
    <>
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsOpen(false)}
        ></div>
        <div
            className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 w-64 z-40 transform transition-transform md:relative md:translate-x-0 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
                <svg className="h-8 w-8 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z" />
                </svg>
                <span className="text-xl font-bold text-gray-800">AlumniConnect</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="md:hidden">
                <Icon name="X" className="h-6 w-6" />
            </button>
        </div>
        <nav className="p-4">
            <ul className="space-y-2">
                {navLinks.map((link) => (
                    <li key={link.label}>
                        <NavLink 
                          icon={link.icon} 
                          active={activePage === link.page}
                          onClick={() => handleNavClick(link.page)}
                        >
                          {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
             <div className="p-4 bg-gray-100 rounded-lg">
                <h4 className="font-semibold text-sm text-gray-800">Welcome, {user.name}!</h4>
                <p className="text-xs text-gray-600">Role: {user.role}</p>
            </div>
        </div>
        </div>
    </>
  );
};

export default Sidebar;