import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, ScrollRestoration, useNavigate } from 'react-router';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const FarmerRegister = () => {
    const { createUser, signImWithGoogle, setUser, updateUser } = useAuth();
    const navigate = useNavigate();
    const from = '/dashboard';
    const axiosSecure = useAxiosSecure();

    const [userNID, setUserNID] = useState('');
    const [userLocation, setUserLocation] = useState({ lat: null, lng: null });
    const [locationAllowed, setLocationAllowed] = useState(false);
    const [locationRequested, setLocationRequested] = useState(false); // Track if user clicked "Add Location"

    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [showPass, setShowPass] = useState(false);

    // ✅ Request location only when button is clicked
    const requestLocation = async () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const loc = {
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude
                    };
                    setUserLocation(loc);
                    setLocationAllowed(true);
                    toast.success("Location captured successfully!");

                    // ✅ Save to locations collection
                    try {
                        const res = await axiosSecure.post('/location', {
                            lat: loc.lat,
                            lng: loc.lng,
                            createdAt: new Date().toISOString()
                        });
                        if (res.data.insertedId) {
                            toast.success("Location saved in database.");
                        }
                    } catch (err) {
                        console.error("Location save failed:", err);
                        toast.error("Failed to save location.");
                    }
                },
                (err) => {
                    setLocationAllowed(false);
                    toast.error("Location access denied. You cannot register without allowing location.");
                }
            );
            setLocationRequested(true);
        } else {
            toast.error("Geolocation is not supported by this browser.");
        }
    };


    const onSubmit = (data) => {
        if (!locationAllowed) {
            toast.error('You must allow location access to register.');
            return;
        }

        createUser(data.email, data.password)
            .then(async (userCredential) => {
                const user = userCredential.user;

                const farmerInfo = {
                    email: data.email,
                    displayName: data.name,
                    role: 'farmer',
                    userNID: data.nid,
                    createdAt: new Date().toISOString(),
                    location: userLocation,
                };

                const userRes = await axiosSecure.post('/register/farmer', farmerInfo);
                if (userRes.data.insertedId) {
                    toast.success("Farmer profile created successfully");
                    navigate(from);
                }

                setUserNID(data.nid);

                const userProfile = { displayName: data.name };
                updateUser(userProfile)
                    .then(() => {
                        setUser({ ...user, displayName: data.name });
                        toast.success("Your Profile has been created");
                        navigate(from);
                    });
            })
            .catch((error) => console.error(error.message));
    };

    const handleGoogleSignIn = () => {
        if (!locationAllowed) {
            toast.error('You must allow location access to register with Google.');
            return;
        }

        signImWithGoogle()
            .then(async (userCredential) => {
                const user = userCredential.user;
                const farmerInfo = {
                    email: user.email,
                    displayName: user.displayName,
                    userNID: userNID,
                    role: 'farmer',
                    createdAt: new Date().toISOString(),
                    location: userLocation,
                };
                const userRes = await axiosSecure.post('/register/farmer', farmerInfo);
                if (userRes.data.success) {
                    setUser(user);
                    toast.success("Farmer profile created successfully");
                    navigate(from);
                }
            })
            .catch((error) => console.error(error.message));
    };

    return (
        <div className='flex justify-center items-center flex-col my-10 gap-10'>
            <h1 className="text-5xl font-semibold mb-5">Farmer Registration</h1>
            <div className='flex flex-col justify-start items-center w-100'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        {/* Name */}
                        <label className="label">Your Name</label>
                        <input
                            type="text"
                            {...register('name', { required: true })}
                            className="input min-w-96"
                            placeholder="Your Name"
                        />
                        {errors.name && <p className='text-red-400'>Name is required</p>}

                        {/* NID */}
                        <label className="label">NID Number</label>
                        <input
                            type="text"
                            {...register('nid', { required: true })}
                            className="input min-w-96"
                            placeholder="NID Number"
                        />
                        {errors.nid && <p className='text-red-400'>NID Number is required</p>}

                        {/* Email */}
                        <label className="label">Email</label>
                        <input
                            type="email"
                            {...register('email', { required: true })}
                            className="input min-w-96"
                            placeholder="Email"
                        />
                        {errors.email && <p className='text-red-400'>Email is required</p>}

                        {/* Password */}
                        <label className="label">Password</label>
                        <div className='relative'>
                            <input
                                type={showPass ? 'text' : "password"}
                                className="input min-w-96 mb-2"
                                placeholder="Your password"
                                {...register("password", { required: true, minLength: 6 })}
                            />
                            <button
                                onClick={() => setShowPass(!showPass)}
                                type='button'
                                className='btn btn-ghost btn-xs absolute top-2 right-2'
                            >
                                {showPass ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        {errors.password?.type === "required" && <p className='text-red-400'>Password is required</p>}
                        {errors.password?.type === "minLength" && <p className='text-red-400'>Password must be at least 6 characters long</p>}

                        {/* Add Location button */}
                        {!locationRequested && (
                            <button
                                type="button"
                                onClick={requestLocation}
                                className="btn bg-blue-500 text-white mt-3"
                            >
                                Add Location
                            </button>
                        )}

                        {/* 🌍 Display captured location */}
                        {userLocation.lat && userLocation.lng && (
                            <p className="text-green-600 mt-3 text-sm">
                                ✅ Location captured: <b>{userLocation.lat.toFixed(4)}</b>, <b>{userLocation.lng.toFixed(4)}</b>
                            </p>
                        )}

                        {/* Register button */}
                        <button
                            className="btn bg-[#1A8748] text-white mt-4"
                            disabled={!locationAllowed}
                        >
                            Register
                        </button>
                    </fieldset>
                </form>

                <p className='my-5'>Already have an account? <Link to={'/farmerLogin'} className='text-[#1CC362]'>Login</Link></p>
                <div className="divider">OR</div>
                {/* <button
                    onClick={handleGoogleSignIn}
                    disabled={!locationAllowed}
                    className="btn w-full bg-white text-black border-[#e5e5e5]"
                >
                    Login with Google
                </button> */}
                <button onClick={handleGoogleSignIn}
                    disabled={!locationAllowed} className="btn bg-white text-black border-[#e5e5e5] w-full">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
            <ScrollRestoration />
        </div>
    );
};

export default FarmerRegister;
