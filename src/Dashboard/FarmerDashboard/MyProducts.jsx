import React, { useState, useEffect } from 'react';
import useAuth from '../../Hooks/useAuth'; // your custom auth hook
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from 'react-toastify';

const ProductCard = ({ product, handleEdit, handleDelete }) => {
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
                    src={product.coverPic}
                    className="w-full h-full object-cover"/>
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
                        {product.productName}
                    </h3>
                    <span className="text-xl font-extrabold text-gray-900 ml-4">
                        {product.productPrice} BDT
                    </span>
                </div>

                {/* Unit and Total Sold Row */}
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <p className="font-medium">
                        Supply Unit: {product.productQuantity}
                    </p>
                    <p>
                        Total sold: <span className="font-semibold text-gray-600">{product.itemSold}</span>
                    </p>
                </div>
            </div>

            {/* Action Buttons (Click functionality removed) */}
            <div className="flex p-4 pt-0 gap-3">

                {/* Edit Button (Green) */}
                <button
                    className="flex-1 flex items-center justify-center bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-150 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-green-500/50"
                    onClick={() => handleEdit(product.id)}
                >
                    {EditIcon}
                    Edit
                </button>

                {/* Delete Button (Red) */}
                <button
                    className="flex-1 flex items-center justify-center bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-150 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-red-600/50"
                    onClick={() => handleDelete(product._id)}
                >
                    {TrashIcon}
                    Delete
                </button>
            </div>
        </div>
    );
};

const MyProducts = () => {

  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // 1. Get store info by owner email
                const productRes = await axiosSecure.get(`/product/by-email/${user.email}`);
                if (!productRes.data.success) {
                    toast.error("Product not found for this user");
                    return;
                }
                // console.log("Fetched Products:", productRes.data.products); // Log the fetched data
                setProducts(productRes.data.products);

            } catch (err) {
                console.error(err);
                toast.error("Failed to add product");
            }
        };

        fetchProducts();
    }, [user.email]); // Dependency array ensures this runs when user.email changes

    const handleEdit = (productId) => {
        console.log("Edit product with ID:", productId);
        // Navigate to the edit page or open a modal for editing
        // Example: navigate(`/edit-product/${productId}`);
    };

    const handleDelete = async (productId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        try {
            const deleteRes = await axiosSecure.delete(`/product/${productId}`);
            if (deleteRes.data.success) {
                toast.success("Product deleted successfully");
                // Update the state to reflect the deletion
                setProducts((prevProducts) => prevProducts.filter(product => product._id !== productId));
            } else {
                toast.error("Failed to delete product");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while deleting the product");
        }
    };

    console.log(products);

    return (
        <div className='p-10'>
            <h1 className='text-3xl font-bold mb-10'>My Products</h1>
            <div className='grid grid-cols-4 '>
                {!products.length ? <p>There are no products.</p>
                : products.map ((product) => (
                  <ProductCard product={product} handleEdit={handleEdit} handleDelete={handleDelete}/>
                ))
                }
            </div>
        </div>
    );
};

export default MyProducts;
