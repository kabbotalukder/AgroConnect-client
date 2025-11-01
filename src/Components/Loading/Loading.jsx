import React from 'react';

const Loading = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <span 
                className="loading loading-bars loading-xl" 
                style={{ color: '#1A8748' }}
            ></span>
        </div>
    );
};

export default Loading;
