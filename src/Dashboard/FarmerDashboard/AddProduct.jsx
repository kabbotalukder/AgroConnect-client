import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth'; // your custom auth hook
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from 'react-toastify';

const AddProduct = () => {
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
        try {
            // 1. Get store info by owner email
            const storeRes = await axiosSecure.get(`/store/by-email/${user.email}`);
            if (!storeRes.data.success) {
                toast.error("Store not found for this user");
                return;
            }

            const storeId = storeRes.data.store._id;

            data.itemSold = 0;
            data.coverPic = coverPic;
            data.email = user.email
            data.status = 'active';
            data.storeId = storeId;  // associate product with store

            // 3. Save product
            const res = await axiosSecure.post('/product', data);
            if (res.data.success) {
                toast.success("Product added successfully");
                reset();
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to add product");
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
                Add Products
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Product Name */}
                <div>
                    <label className="label font-semibold">Product Name</label>
                    <input
                        type="text"
                        {...register('productName', { required: true })}
                        placeholder="Enter product name"
                        className="input input-bordered w-full"
                    />
                    {errors.productName && (
                        <p className="text-red-400 text-sm">Product name is required</p>
                    )}
                </div>

                {/* product price */}
                <div>
                    <label className="label font-semibold">Product Price (BDT)</label>
                    <input
                        type="text"
                        {...register('productPrice', { required: true })}
                        placeholder="Product price"
                        className="input input-bordered w-full"
                    />
                    {errors.productPrice && (
                        <p className="text-red-400 text-sm">Product Price is required</p>
                    )}
                </div>

                {/* Product Quantity */}
                <div>
                    <label className="label font-semibold">Product Quantity (KG)</label>
                    <input
                        type="text"
                        {...register('productQuantity', { required: true })}
                        placeholder="Product Quantity(KG)"
                        className="input input-bordered w-full"
                    />
                    {errors.productQuantity && (
                        <p className="text-red-400 text-sm">Product Quantity is required</p>
                    )}
                </div>


                {/* Store Cover Image */}
                <div>
                    <label className="label font-semibold">Product Image</label>
                    <input
                        type="file"
                        onChange={handleImageUpload}
                        className="file-input file-input-bordered w-full"
                        required
                    />
                </div>

                {/* Submit Button */}
                <div className="text-center pt-4">
                    <button
                        type="submit"
                        className="btn bg-[#1A8748] hover:bg-[#14733c] text-white w-full"
                    >
                        Add Product
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;
