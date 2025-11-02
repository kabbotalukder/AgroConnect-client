import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const BuyerRegister = () => {
  const { createUser, signImWithGoogle, setUser, updateUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = '/buyerLayout/allStores';
  const axiosSecure = useAxiosSecure();

  const [userNID, setUserNID] = useState('');
  const [coverPic, setCoverPic] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: null, lng: null });
  const [locationAllowed, setLocationAllowed] = useState(false); // ✅ control register availability

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [showPass, setShowPass] = useState(false);

  // 🌍 Get user's location once component mounts
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setLocationAllowed(true); // ✅ location allowed
          console.log("📍 User location:", pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
          console.warn("⚠️ Location access denied or unavailable:", err.message);
          setLocationAllowed(false); // ❌ not allowed
          toast.error("Please allow location access to register.");
        }
      );
    } else {
      toast.error("Your browser does not support geolocation.");
    }
  }, []);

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

  const onSubmit = async (data) => {
    if (!locationAllowed) {
      toast.error('You must allow location access to register.');
      return;
    }

    if (!coverPic) {
      toast.error('Please upload an image before submitting.');
      return;
    }

    const { email, password } = data;
    createUser(email, password)
      .then(async (userCredential) => {
        const user = userCredential.user;

        const buyerInfo = {
          email: data.email,
          displayName: data.name,
          role: 'buyer',
          licencePic: coverPic,
          userNID: data.nid,
          createdAt: new Date().toISOString(),
          location: userLocation, // ✅ include location
        };

        const userRes = await axiosSecure.post('/register/buyer', buyerInfo);
        if (userRes.data.insertedId) {
          toast.success("Buyer profile created successfully");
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
      .catch((error) => {
        console.error(error.message);
      });
  };

  const handleGoogleSignIn = () => {
    if (!locationAllowed) {
      toast.error('You must allow location access to register with Google.');
      return;
    }

    signImWithGoogle()
      .then(async (userCredential) => {
        const user = userCredential.user;
        const buyerInfo = {
          email: user.email,
          displayName: user.displayName,
          userNID: userNID,
          role: 'buyer',
          licencePic: coverPic,
          createdAt: new Date().toISOString(),
          location: userLocation,
        };
        const userRes = await axiosSecure.post('/register/buyer', buyerInfo);
        if (userRes.data.success) {
          setUser(user);
          toast.success("Buyer profile created successfully");
          navigate(from);
        }
      })
      .catch((error) => {
        console.error(error.message);
      });
  };

  useEffect(() => {
    reset();
  }, []);

  return (
    <div className='flex justify-center items-center flex-col my-10 gap-10'>
      <h1 className="text-5xl font-semibold mb-5">Buyer Registration</h1>
      <div className='flex flex-col justify-start items-center w-100'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="fieldset">

            {/* Name */}
            <label className="label">Your Name</label>
            <input type="text" {...register('name', { required: true })} className="input min-w-96" placeholder="Your Name" />
            {errors.name && <p className='text-red-400'>Name is required</p>}

            {/* NID */}
            <label className="label">NID Number</label>
            <input type="text" {...register('nid', { required: true })} className="input min-w-96" placeholder="NID Number" />
            {errors.nid && <p className='text-red-400'>NID Number is required</p>}

            {/* Email */}
            <label className="label">Email</label>
            <input type="email" {...register('email', { required: true })} className="input min-w-96" placeholder="Email" />
            {errors.email && <p className='text-red-400'>Email is required</p>}

            {/* Mobile */}
            <label className="label">Mobile Number</label>
            <input type="number" {...register('number', { required: true })} className="input min-w-96" placeholder="Mobile Number" />
            {errors.number && <p className='text-red-400'>Mobile Number is required</p>}

            {/* Trade License */}
            <div>
              <label className="label font-semibold">Trade License Image</label>
              <input
                type="file"
                onChange={handleImageUpload}
                className="file-input file-input-bordered w-full"
                accept="image/*"
              />
              {uploading && <p className="text-sm text-blue-500 mt-1">Uploading image...</p>}
            </div>

            {/* Password */}
            <label className="label">Password</label>
            <div className='relative'>
              <input
                type={showPass ? 'text' : 'password'}
                className="input min-w-96 mb-2"
                placeholder="Your password"
                {...register('password', { required: true, minLength: 6 })}
              />
              <button onClick={() => setShowPass(!showPass)} type='button' className='btn btn-ghost btn-xs absolute top-2 right-2'>
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password?.type === 'required' && <p className='text-red-400'>Password is required</p>}
            {errors.password?.type === 'minLength' && <p className='text-red-400'>Password must be at least 6 characters long</p>}

            {/* 🌍 Show location if available */}
            {userLocation.lat && userLocation.lng && (
              <p className="text-green-600 mt-3 text-sm">
                ✅ Location captured: <b>{userLocation.lat.toFixed(4)}</b>, <b>{userLocation.lng.toFixed(4)}</b>
              </p>
            )}

            <button
              className="btn bg-[#1A8748] text-white mt-4"
              disabled={!locationAllowed} // ❌ disable if no location
            >
              Register
            </button>
          </fieldset>
        </form>

        <p className='my-5'>Already have an account? <Link to={'/buyerLayout/login'} className='text-[#1CC362]'>Login</Link></p>
        <div className="divider">OR</div>
        <button
          onClick={handleGoogleSignIn}
          disabled={!locationAllowed} // ❌ also disable Google button if no location
          className="btn w-full bg-white text-black border-[#e5e5e5]"
        >
          <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
              <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
              <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
              <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
            </g>
          </svg>
          Login with Google
        </button>
      </div>
      <ScrollRestoration />
    </div>
  );
};

export default BuyerRegister;
