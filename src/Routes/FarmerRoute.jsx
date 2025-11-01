import React from 'react';
import useAuth from '../Hooks/useAuth';
import Loading from '../Components/Loading/Loading';
import { Navigate } from 'react-router';
import useUserRole from '../Hooks/useUserRole';

const FarmerRoute = ({children}) => {

    const {user, loading} = useAuth();
    const {role, roleLoading} = useUserRole();

    if (loading || roleLoading) {
        return <Loading></Loading>
    }

    if (!user || role !== 'farmer') {
        return <Navigate to={'/forbidden'}></Navigate>
    }

    return children
};

export default FarmerRoute;