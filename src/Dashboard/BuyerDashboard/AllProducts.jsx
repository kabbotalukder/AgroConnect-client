import React, { useState, useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from 'react-toastify';

const StarIcon = () => (
    <svg className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 24 24">
      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.917 1.48-8.279L.001 9.306l8.332-1.151L12 .587z"/>
    </svg>
  );
  
  const LocationPinIcon = () => (
    <svg className="w-5 h-5 text-gray-500 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
    </svg>
  );
  
  const BookmarkIcon = () => (
    <svg className="w-5 h-5 text-gray-500 fill-current hover:text-red-500 transition duration-150 cursor-pointer" viewBox="0 0 24 24">
      <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
    </svg>
  );
  
  const UserCircleIcon = () => (
    <svg className="w-12 h-12 text-gray-800 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
    </svg>
  );
  
  const StoreComponent = (storeData) => {
  
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-sm md:max-w-md border border-gray-100 transform hover:scale-[1.01] transition-transform duration-300">
  
          {/* Image Section */}
          <div className="relative h-48 sm:h-56">
            <img
              src={storeData.storeData.coverPic}
              className="w-full h-full object-cover"
            />
            {/* Black Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
            {/* Products Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="text-white text-2xl font-semibold truncate">
                {storeData.storeData.storeName}
              </p>
            </div>
          </div>
  
          {/* Content Section */}
          <div className="p-4 flex flex-col space-y-4">
            
            {/* Seller Info Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <UserCircleIcon /> {/* User Icon */}
                <div className="flex flex-col">
                  <h2 className="text-lg font-semibold text-gray-900">{storeData.storeData.ownerName}</h2>
                  {/* Rating and Distance Row */}
                  <div className="flex items-center space-x-1 mt-1">
                    <div className="flex space-x-0.5">
                      {/* Render 4 full stars visually */}
                      {[...Array(storeData.storeData.rating)].map((_, i) => <StarIcon key={`star-${i}`} />)}
                    </div>
                    <span className="text-sm font-medium text-gray-600">({storeData.storeData.rating})</span>
                  </div>
                </div>
              </div>
              
              {/* Bookmark and Distance */}
              <div className="flex flex-col items-end space-y-1">
                <BookmarkIcon /> {/* Bookmark Icon */}
                <div className="flex items-center space-x-1">
                  <LocationPinIcon /> {/* Location Pin Icon */}
                  <span className="text-base font-semibold text-gray-700">{storeData.storeData.location}</span>
                </div>
              </div>
            </div>
            
            {/* Go to Store Button */}
            <button
              className="w-full bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-3 rounded-lg shadow-sm transition duration-300 ease-in-out transform hover:scale-[1.02] active:scale-100 focus:outline-none"
              onClick={() => console.log('Go to store clicked!')}
            >
              Go to store
            </button>
          </div>
        </div>  
    );
  };

const AllProducts = () => {

    const { user } = useAuth();
    const [stores, setStores] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const storesRes = await axiosSecure.get(`/store`);
                setStores(storesRes.data);

            } catch (err) {
                console.error(err);
                toast.error("Failed to get stores");
            }
        };
        fetchStores(); // Corrected function call
    }, []); // Dependency array ensures this runs when the component mounts

    const filteredStores = stores.filter(store =>
        store.storeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h1 className='text-3xl font-bold mb-10 border-b-1 pb-2'>Browse Farmer Shops</h1>

            {/* Search Input */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by store name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none"
                />
            </div>

            <div className='grid grid-cols-3 gap-10 justify-items-center'>
                {
                    filteredStores.map((store) => (
                        <StoreComponent storeData={store}/>
                    ))
                }
            </div>
        </div>
    );
};

export default AllProducts;