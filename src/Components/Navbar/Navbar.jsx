import React from "react";
import { Link, NavLink } from "react-router";


const Navbar = () => {
    return (
        <div className="navbar bg-base-300 shadow-sm px-6 flex justify-between sticky top-0 z-50">
            <div className="flex-1">
                <Link to="/" className="text-2xl font-bold">
                    <span className="text-[#1A8748]">Agro</span>Connect
                </Link>
            </div>

            <div className="flex-none">
                <NavLink
                    to="/login"
                    className="text-[#1A8748] font-semibold  btn btn-ghost hover:bg-[#1CC362] hover:text-white"
                >
                    Login
                </NavLink>
            </div>
        </div>
    );
};

export default Navbar;
