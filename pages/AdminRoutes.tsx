import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoutes: React.FC = () => {
    const { user } = useAuth();

    if (user && user.role === UserRole.Admin) {
        return <Outlet />;
    } else {
        return <Navigate to="/" />;
    }
};

export default AdminRoutes;
