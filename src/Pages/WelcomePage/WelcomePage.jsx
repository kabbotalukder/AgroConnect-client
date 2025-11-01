import React from 'react';
import { Link } from 'react-router';

const WelcomePage = () => {
    return (
        <div className='flex justify-center items-center flex-col'>
            <h1 className='text-5xl font-medium mb-16'>Welcome to <span className='text-[#1A8748]'>Agro</span>Connect</h1>

            <p className='text-3xl font-normal mb-3'>Are you a Farmer or Buyer?</p>
            <div className='flex flex-col justify-center items-center gap-3 mt-5'>
                <Link to={'/farmerLogin'} className='px-10.5 py-3 rounded-xl hover:scale-105 hover:bg-[#1B8748] transition-all bg-[#1CC362] text-white'>Farmer</Link>
                <Link to={'/buyerLayout/allProducts'} className='px-12 py-3 rounded-xl hover:scale-105 hover:bg-[#1B8748] transition-all bg-[#1CC362] text-white'>Buyer</Link>
            </div>
        </div>
    );
};

export default WelcomePage;