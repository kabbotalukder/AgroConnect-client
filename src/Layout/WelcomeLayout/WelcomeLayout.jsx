import React from 'react';
import { Outlet } from 'react-router';

const WelcomeLayout = () => {
    return (
        <div>
            <div className='flex justify-between items-center px-8 py-4 mb-20'>
                <h1 className='text-3xl font-semibold'><span className='text-[#1A8748]'>Agro</span>Connect</h1>
                <div></div>
            </div>
            <div className='container mx-auto'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default WelcomeLayout;