import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth'; // your auth hook
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const ProfileEdit = () => {
    const { user, updateUser, setUser } = useAuth();
    const [coverPic, setCoverPic] = useState(user?.photoURL || '');
    const from = '/dashboard/profile';
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();


    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        defaultValues: {
            name: user?.displayName || '',
        },
    });

    const onSubmit = async (data) => {
        console.log('Updated profile:', data);

        // update userinfo in the database
        const userInfo = {
            email: user.email,
            displayName: data.name,
            photoURL: coverPic,
        }
        const res = await axiosSecure.patch('/update/farmer', userInfo);


        // set image in the firebase
        const userProfile = {
            displayName: data.name,
            photoURL: coverPic
        }
        updateUser(userProfile)
            .then(() => {
                setUser({ ...user, displayName: data.name, photoURL: coverPic })
                toast.success("Your Profile has been Updated")
                navigate(from);
            })
        reset(data); // reset form with updated values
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
        <div className="flex items-center justify-center min-h-[80vh]   ">
            <div className="max-w-md mx-auto p-8 bg-base-100 rounded-2xl">
                <h2 className="text-2xl font-bold text-center mb-6 text-[#000000]">
                    Edit Profile
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="label font-semibold">Name</label>
                        <input
                            type="text"
                            {...register('name', { required: true })}
                            placeholder="Enter your name"
                            className="input input-bordered w-full"
                        />
                        {errors.name && (
                            <p className="text-red-400 text-sm">Name is required</p>
                        )}
                    </div>

                    {/* Profile Image */}
                    <div>
                        <label className="label font-semibold">Profile Picture</label>
                        <input
                            type="file"
                            onChange={handleImageUpload}
                            className="file-input file-input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Submit */}
                    <div className="text-center pt-4">
                        <button
                            type="submit"
                            className="btn bg-green-500 hover:bg-green-600 text-white w-full"
                        >
                            Update Profile
                        </button>
                    </div>
                </form>
            </div>
        </div>
        
    );
};

export default ProfileEdit;
