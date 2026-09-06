import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Navigate, Outlet } from 'react-router-dom';

const PublicRoutes: React.FC = () => {
    const { user } = useAuth();

    if (user && user.role !== UserRole.Admin) {
        return <Outlet />;
    } else if (user && user.role === UserRole.Admin) {
        return <Navigate to="/admin" />;
    } else {
        return <Outlet />;
    }
};

export default PublicRoutes;
