import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth'; // your custom auth hook
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from 'react-toastify';

const MyStore = () => {
    const { user } = useAuth();
    const [coverPic, setCoverPic] = useState('');
    const axiosSecure = useAxiosSecure();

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
        <div className="max-w-2xl mx-auto p-8 bg-base-100 rounded-2xl mt-2">
            <h2 className="text-3xl font-bold text-center mb-4 text-[#1A8748]">
                Create Your Store
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Store Name */}
                <div>
                    <label className="label font-semibold">Store Name</label>
                    <input
                        type="text"
                        {...register('storeName', { required: true })}
                        placeholder="Enter store name"
                        className="input input-bordered w-full"
                    />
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
                    <label className="label font-semibold">Location</label>
                    <input
                        type="text"
                        {...register('location', { required: true })}
                        placeholder="Store Location"
                        className="input input-bordered w-full"
                    />
                    {errors.location && (
                        <p className="text-red-400 text-sm">Location is required</p>
                    )}
                </div>

                {/* Submit Button */}
                <div className="text-center pt-4">
                    <button
                        type="submit"
                        className="btn bg-[#1A8748] hover:bg-[#14733c] text-white w-full"
                    >
                        Create Store
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MyStore;
