import React from 'react';

const ProductCard = () => {
    const product = {
      name: 'Cauliflower (ফুলকপি)',
      price: 80,
      unit: '1',
      totalSold: 277,
      currency: 'Tk',
      imageUrl: 'https://placehold.co/400x300/f0fff0/000?text=Fresh+Cauliflower'
    };
  
    // Inline SVG components
    const CartIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
    );
  
    const EditIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path>
      </svg>
    );
  
    const TrashIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
        <path d="M3 6h18"></path>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        <line x1="10" x2="10" y1="11" y2="17"></line>
        <line x1="14" x2="14" y1="11" y2="17"></line>
      </svg>
    );
  
    return (
      <div className="w-full max-w-xs bg-white rounded-xl shadow-2xl overflow-hidden transform transition-transform duration-300 ease-in-out">
        
        {/* Product Image */}
        <div className="relative w-full aspect-[4/3] bg-gray-200">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            // Fallback in case the placeholder fails
            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x300/4f46e5/ffffff?text=Image+Unavailable" }}
          />
          {/* Optional: Overlay/Badge for context */}
          <div className="absolute top-0 right-0 m-2 p-1 bg-white/80 backdrop-blur-sm rounded-full shadow-md text-gray-700">
            {CartIcon}
          </div>
        </div>
  
        {/* Product Details */}
        <div className="p-4 pt-3">
          
          {/* Name and Price Row */}
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-lg font-semibold text-gray-800 leading-tight">
              {product.name}
            </h3>
            <span className="text-xl font-extrabold text-gray-900 ml-4">
              {product.price} {product.currency}
            </span>
          </div>
  
          {/* Unit and Total Sold Row */}
          <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
            <p className="font-medium">
              Supply Unit: {product.unit}
            </p>
            <p>
              Total sold: <span className="font-semibold text-gray-600">{product.totalSold}</span>
            </p>
          </div>
        </div>
  
        {/* Action Buttons (Click functionality removed) */}
        <div className="flex p-4 pt-0 gap-3">
          
          {/* Edit Button (Green) */}
          <button
            className="flex-1 flex items-center justify-center bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-150 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-green-500/50"
          >
            {EditIcon}
            Edit
          </button>
          
          {/* Delete Button (Red) */}
          <button
            className="flex-1 flex items-center justify-center bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-150 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-red-600/50"
          >
            {TrashIcon}
            Delete
          </button>
        </div>
        
      </div>
    );
  };

const MyProducts = () => {


    return (
        <div className='p-10'>
            <h1 className='text-3xl font-bold mb-10'>My Products</h1>
            <div className='flex flex-wrap justify-between space-y-15'>
                <ProductCard />
            </div>
        </div>
    );
};

export default MyProducts;