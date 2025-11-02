import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth'; // your custom auth hook
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from 'react-toastify';

const StarIcon = () => (
    <svg className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 24 24">
      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.917 1.48-8.279L.001 9.306l8.332-1.151L12 .587z" />
    </svg>
  );
  
  const LocationPinIcon = () => (
    <svg className="w-5 h-5 text-gray-500 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
    </svg>
  );
  
  const UserCircleIcon = () => (
    <svg className="w-12 h-12 text-gray-800 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
    </svg>
  );

const MyStore = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [coverPic, setCoverPic] = useState('');
    const [stores, setStores] = useState([]);
    const [store, setStore] = useState('');
    const [location, setLocation] = useState('');
    const [storeBanner, setStoreBanner] = useState('');
    const [rating, setRating] = useState('');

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
    }, []);

    useEffect(() => {
        const userStore = stores.find((store) => store.ownerEmail === user.email);
        if (userStore) {
            setStore(userStore.storeName);
            setLocation(userStore.location);
            setStoreBanner(userStore.coverPic);
            setRating(userStore.rating);
        }
    }, [stores, user.email]);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    const onSubmit = async (data) => {
        data.coverPic = coverPic
        data.products = 0;
        data.itemsSold = 0;
        data.rating = 0;
        data.status = 'active';
        console.log('Store Created:', data);
        const res = await axiosSecure.post('/store', data);
        if (res.data.success) {
            toast.success("Store created successfully");
            reset();
        }
    };


    const handleImageUpload = async (e) => {
        const image = e.target.files[0];

        if (!image) return;

        const formData = new FormData();
        formData.append('file', image);
        formData.append('upload_preset', "AgroConnect");
        formData.append('cloud_name', "dmevu6h2h");

        try {
            const res = await axios.post(
                "https://api.cloudinary.com/v1_1/dmevu6h2h/image/upload",
                formData
            );

            // console.log('Uploaded image URL:', res.data.secure_url);
            setCoverPic(res.data.secure_url);
        } catch (error) {
            console.error("Cloudinary upload failed:", error);
        }
    };

    return (
        <div className='flex items-center justify-center min-h-[80vh]'>
            <div className="max-w-2xl mx-auto p-8 bg-base-100 rounded-2xl mt-2">
                {
                    store ?
                    <div></div>
                    :
                    <h2 className="text-3xl font-bold text-center mb-4 text-[#000000]">
                        Create Your Store
                    </h2>
                }
                {
                    store ?
                     <div className='flex flex-col justify-center items-center'>
                        <h2 className="text-3xl font-bold text-center mb-4 text-[#000000]">
                            Store Information
                        </h2>
                        <div className="w-2xl bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                            
                            {/* Image Section */}
                            <div className="relative h-48 sm:h-56">
                            <img
                                src={storeBanner}
                                className="w-full h-full object-cover"
                            />
                            {/* Black Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-70"></div>
                            {/* Products Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-3">
                                <p className="text-white text-2xl font-semibold truncate">
                                {store}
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
                                    <h2 className="text-lg font-semibold text-gray-900">{user.displayName}</h2>
                                    {/* Rating and Distance Row */}
                                    <div className="flex items-center space-x-1 mt-1">
                                    <div className="flex space-x-0.5">
                                        {/* Render 4 full stars visually */}
                                        {[...Array(rating)].map((_, i) => <StarIcon key={`star-${i}`} />)}
                                    </div>
                                    <span className="text-sm font-medium text-gray-600">({rating})</span>
                                    </div>
                                </div>
                                </div>
                    
                                {/* Bookmark and Distance */}
                                <div className="flex flex-col items-end space-y-1">
                                <div className="flex items-center space-x-1">
                                    <LocationPinIcon /> {/* Location Pin Icon */}
                                    <span className="text-base font-semibold text-gray-700">{location}</span>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                    :
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Store Name */}
                        <div>
                            <div>
                                <label className="label font-semibold">Store Name</label>
                                <input
                                    type="text"
                                    {...register('storeName', { required: true })}
                                    placeholder="Enter store name"
                                    className="input input-bordered w-full"
                                />
                            </div>
                            {errors.storeName && (
                                <p className="text-red-400 text-sm">Store name is required</p>
                            )}
                        </div>

                        {/* Owner Name */}
                        <div>
                            <label className="label font-semibold">Owner Name</label>
                            <input
                                type="text"
                                defaultValue={user?.displayName || ''}
                                {...register('ownerName', { required: true })}
                                placeholder="Owner name" readOnly
                                className="input input-bordered w-full"
                            />
                            {errors.ownerName && (
                                <p className="text-red-400 text-sm">Owner name is required</p>
                            )}
                        </div>

                        {/* Owner Email */}
                        <div>
                            <label className="label font-semibold">Owner Email</label>
                            <input
                                type="email"
                                defaultValue={user?.email || ''}
                                {...register('ownerEmail', { required: true })}
                                placeholder="Owner email"
                                className="input input-bordered w-full"
                                readOnly
                            />
                            {errors.ownerEmail && (
                                <p className="text-red-400 text-sm">Owner email is required</p>
                            )}
                        </div>


                        {/* Store Cover Image */}
                        <div>
                            <label className="label font-semibold">Store Cover Image</label>
                            <input
                                type="file"
                                onChange={handleImageUpload}
                                className="file-input file-input-bordered w-full"
                                required
                            />
                        </div>


                        {/* Location */}
                        <div>
                            <div>
                                <label className="label font-semibold">Location</label>
                                <input
                                    type="text"
                                    {...register('location', { required: true })}
                                    placeholder="Store Location"
                                    className="input input-bordered w-full"
                                />
                            </div>
                            <input
                                
                            />
                            {errors.location && (
                                <p className="text-red-400 text-sm">Location is required</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="text-center pt-4">
                            <button
                                type="submit"
                                className="btn bg-green-500 hover:bg-green-600 text-white w-full"
                            >
                                Create Store
                            </button>
                        </div>
                    </form>
                }
            </div>
        </div>
    );
};

export default MyStore;
