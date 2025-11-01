import React from 'react';
import useUserRole from '../../Hooks/useUserRole';
import Loading from '../../Components/Loading/Loading';
import AdminHome from './AdminHome';
import FarmerHome from './FarmerHome';
import BuyerHome from './BuyerHome';

const DashboardHome = () => {

    const {role, roleLoading} = useUserRole();

    if (roleLoading) {
        return <Loading></Loading>;
    }

    
    if (role == 'farmer') {
        return <FarmerHome></FarmerHome>
    }
    if (role == 'admin') {
        return <AdminHome></AdminHome>
    }
    if (role == 'buyer') {
        return <BuyerHome></BuyerHome>
    }


    return (
        <div>
            
        </div>
    );
};

export default DashboardHome;