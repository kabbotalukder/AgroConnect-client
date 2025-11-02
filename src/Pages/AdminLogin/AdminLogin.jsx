import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import useAuth from '../../Hooks/useAuth';
import { toast } from 'react-toastify';


const AdminLogin = () => {
    const {  loginUser, setUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate()
    const from = '/dashboard';
    const [errorMsg, setErrormsg] = useState('');


    const { register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();
    const [showPass, setShowPass] = useState(false);


    // setErrormsg('')
    const onSubmit = data => {
        const { email, password } = data;
        loginUser(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                setUser(user);
                toast.success("You have successfully logged in");
                navigate(from);
            })
            .catch((error) => {

                const errorMessage = error.message;
                setErrormsg(errorMessage);
            });
    }
    useEffect(() => {
        reset();
    }, []);


    return (
        <div className=' my-10 gap-10 flex flex-col justify-center items-center '>
            <div className='flex flex-col justify-center items-center '>
                <h1 className="text-5xl font-semibold mb-10">Admin Login</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">

                        <label className="label">Email</label>
                        <input type="email" {...register('email', {
                            required: true
                        })} className="input min-w-96 " required placeholder="Email" />

                        {errors.email?.type === "required" && (
                            <p className='text-red-400'>Email is required</p>
                        )}

                        <label className="label">Password</label>
                        <div className='relative'>
                            <input
                                type={showPass ? 'text' : "password"}
                                className="input min-w-96 mb-2"
                                placeholder="Your password"
                                {...register("password", {
                                    required: true,
                                    minLength: 6,
                                },
                                )} />
                            <button onClick={() => setShowPass(!showPass)} type='button' className='btn btn-ghost btn-xs absolute top-2 right-2 '>
                                {
                                    showPass ? <FaEyeSlash /> : <FaEye />
                                }
                            </button>
                        </div>
                        {errors.password?.type === "required" && (
                            <p className='text-red-400'>Password is required</p>
                        )}
                        {errors.password?.type === "minLength" && (
                            <p className='text-red-400'>Password must be at least 6 characters long</p>
                        )}
                        {
                            errorMsg && errorMsg == 'Firebase: Error (auth/invalid-credential).' && <p className='text-red-400'>You have entered Wrong Password</p>
                        }


                        <div><a className="link link-hover">Forgot password?</a></div>

                        <button className="btn bg-[#1CC362] text-white mt-4">Login</button>

                    </fieldset>
                </form>
                
            </div>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default AdminLogin;