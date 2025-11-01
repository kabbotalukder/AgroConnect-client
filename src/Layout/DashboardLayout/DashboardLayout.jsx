import React, { useRef } from 'react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router';
import { FiHome, FiUser, FiBookOpen, FiX, FiCheckCircle, FiUsers, FiLayers, FiPlusCircle, FiCreditCard, FiPackage, FiShoppingBag } from 'react-icons/fi';
import useUserRole from '../../Hooks/useUserRole';
import useAuth from '../../Hooks/useAuth';

const DashboardLayout = () => {

    const drawerRef = useRef();

    const closeDrawer = () => {
        if (drawerRef.current) {
            drawerRef.current.checked = false;
        }
    };
    const { role, roleLoading } = useUserRole();

    return (
        <div className="drawer lg:drawer-open">
            {/* Checkbox controlling the drawer */}
            <input
                id="dashboard-drawer"
                type="checkbox"
                className="drawer-toggle"
                ref={drawerRef}
            />

            <div className="drawer-content flex flex-col">
                {/* Top navbar for small devices */}
                <div className="navbar bg-base-300 w-full lg:hidden shadow-md">
                    <div className="flex-none">
                        <label htmlFor="dashboard-drawer" className="btn btn-square btn-ghost">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2">Dashboard</div>
                </div>

                {/* Page content */}
                <Outlet />
            </div>

            <div className="drawer-side">
                <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
                <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4 shadow-lg rounded-r-2xl space-y-2">

                    {/* Logo with close X on small devices */}
                    <div className="flex items-center justify-between mb-6">
                        <div className='flex items-center gap-2'>
                            <h1 className='text-3xl font-semibold'><span className='text-[#1A8748]'>Agro</span>Connect</h1>
                            <button
                                onClick={closeDrawer}
                                className="cursor-pointer p-2 rounded-full hover:bg-base-300 transition lg:hidden"
                            >
                                <FiX className="text-2xl text-gray-600" />
                            </button>
                        </div>
                    </div>

                    {/* Nav Links */}
                    <li>
                        <NavLink
                            to="/dashboard/profile"
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                            }
                            onClick={closeDrawer}
                        >
                            <FiUser className="text-xl" /> My Profile
                        </NavLink>
                    </li>

                    {/* farmer layout */}
                    {
                        !roleLoading && role === 'farmer' &&
                        <>
                            <li>
                                <NavLink
                                    to="/dashboard/myStore"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiBookOpen className="text-xl" /> My Store
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/dashboard/myProducts"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiPackage className="text-xl" /> My Products
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/dashboard/addProduct"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiPlusCircle className="text-xl" /> Add Product
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/dashboard/myOrders"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiShoppingBag className="text-xl" /> My Orders
                                </NavLink>
                            </li>

                        </>
                    }

                    {/* Admin Layout */}
                    {
                        !roleLoading && role === 'admin' &&
                        <>
                            <li>
                                <NavLink
                                    to="/dashboard/teacherRequests"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiCheckCircle className="text-xl" /> All Users
                                </NavLink>
                            </li>

                        </>
                    }

                    {/* buyer layout */}

                    {
                        !roleLoading && role === 'buyer' &&
                        <>
                            <li>
                                <NavLink
                                    to="/dashboard/myOrders"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                                    }
                                    onClick={closeDrawer}
                                >
                                    <FiPlusCircle className="text-xl" />My Orders
                                </NavLink>
                            </li>


                        </>
                    }


                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-[#07A698] hover:text-white ${isActive ? 'bg-[#07A698] text-white' : ''}`
                            }
                            onClick={() => {}}
                        >
                            <FiUser className="text-xl" /> Logout
                        </NavLink>
                    </li>


                </ul>
            </div>

            <ScrollRestoration />
        </div>
    );
};

export default DashboardLayout;