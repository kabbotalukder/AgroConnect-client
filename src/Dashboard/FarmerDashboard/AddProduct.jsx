import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddProduct = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [coverPic, setCoverPic] = useState(null);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  // ✅ Upload to Cloudinary
  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    if (!image) return;

    setUploading(true);

    const formData = new FormData();
    formData.append('file', image);
    formData.append('upload_preset', 'AgroConnect');
    formData.append('cloud_name', 'dmevu6h2h');

    try {
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/dmevu6h2h/image/upload',
        formData
      );
      setCoverPic(res.data.secure_url);
      
    } catch (err) {
      console.error('Cloudinary upload failed:', err);
      toast.error('Failed to upload image.');
    } finally {
      setUploading(false);
    }
  };

  // ✅ Submit Product Data
  const onSubmit = async (data) => {
    if (!coverPic) {
      toast.error('Please upload an image before submitting.');
      return;
    }

    try {
      // 1. Get store info by owner email
      const storeRes = await axiosSecure.get(`/store/by-email/${user.email}`);
      if (!storeRes.data.success) {
        toast.error('Store not found for this user.');
        return;
      }

      const storeId = storeRes.data.store._id;

      // 2. Prepare product data
      const productData = {
        productName: data.productName,
        productPrice: data.productPrice,
        productQuantity: data.productQuantity,
        itemSold: 0,
        coverPic, // ✅ always from Cloudinary upload
        email: user.email,
        status: 'active',
        storeId
      };

      // 3. Save to backend
      const res = await axiosSecure.post('/product', productData);
      if (res.data.success) {
        toast.success('Product added successfully!');
        reset();
        setCoverPic(null);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to add product.');
    }
  };

  return (
    <div className='flex items-center justify-center min-h-[80vh]'>
      <div className="max-w-2xl mx-auto p-8 bg-base-100 rounded-2xl mt-2">
        <h2 className="text-3xl font-bold text-center mb-4 text-[#000000]">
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

          {/* Product Price */}
          <div>
            <label className="label font-semibold">Product Price (BDT)</label>
            <input
              type="number"
              {...register('productPrice', { required: true })}
              placeholder="Enter product price"
              className="input input-bordered w-full"
            />
            {errors.productPrice && (
              <p className="text-red-400 text-sm">Product price is required</p>
            )}
          </div>

          {/* Product Quantity */}
          <div>
            <label className="label font-semibold">Product Quantity (KG)</label>
            <input
              type="number"
              {...register('productQuantity', { required: true })}
              placeholder="Enter product quantity"
              className="input input-bordered w-full"
            />
            {errors.productQuantity && (
              <p className="text-red-400 text-sm">Product quantity is required</p>
            )}
          </div>

          {/* Product Image Upload */}
          <div>
            <label className="label font-semibold">Product Image</label>
            <input
              type="file"
              onChange={handleImageUpload}
              className="file-input file-input-bordered w-full"
              accept="image/*"
            />

            {uploading && (
              <p className="text-sm text-blue-500 mt-1">Uploading image...</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="text-center pt-4">
            <button
              type="submit"
              disabled={uploading}
              className={`btn  bg-green-500 hover:bg-green-600 text-white w-full ${
                uploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {uploading ? 'Uploading...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
