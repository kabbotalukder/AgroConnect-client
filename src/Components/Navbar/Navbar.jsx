import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";

const Navbar = () => {
    const { user, logOut } = useAuth(); 
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            navigate("/");
            await logOut();
            toast.success("Logged out successfully");
        } catch (error) {
            console.error("Logout failed:", error);
            toast.error("Logout failed, try again");
        }
    };

    return (
        <div className="navbar bg-base-300 shadow-sm px-6 flex justify-between sticky top-0 z-50">
            <div className="flex-1">
                <Link to="/" className="text-2xl font-bold">
                    <span className="text-[#1A8748]">Agro</span>Connect
                </Link>
            </div>

            <div className="flex-none">
                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="font-semibold text-gray-700">{user.displayName}</span>



                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="btn btn-sm bg-[#1A8748] hover:bg-[#14733c] text-white"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <NavLink
                        to="/buyerLayout/login"
                        className="text-[#1A8748] font-semibold btn btn-ghost hover:bg-[#1CC362] hover:text-white"
                    >
                        Login
                    </NavLink>
                )}
            </div>
        </div>
    );
};

export default Navbar;
