import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [openBtn, setOpenBtn] = useState(false);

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

  const handleOpenBtn = () => {
    setOpenBtn((prev) => !prev);
  };

  return (
    <div className="navbar bg-base-300 shadow-sm px-6 flex justify-between sticky top-0 z-50">
      {/* Left Logo */}
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold">
          <span className="text-[#1A8748]">Agro</span>Connect
        </Link>
      </div>

      {/* Right Side */}
      <div className="flex-none relative">
        {user ? (
          <div className="flex items-center gap-4 relative">
            {/* User Name */}
            <button
              onClick={handleOpenBtn}
              className="font-semibold text-gray-700 hover:text-[#1A8748] transition"
            >
              {user.displayName}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="btn btn-sm bg-[#1A8748] hover:bg-[#14733c] text-white"
            >
              Logout
            </button>

            {/* Dropdown Button (slide-down effect) */}
            <div
              className={`absolute right-0 top-10 transform transition-all duration-300 ${
                openBtn
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-3 pointer-events-none"
              }`}
            >
              <NavLink to={'/dashboard'} className="btn btn-sm bg-[#1A8748] text-white w-32 shadow-md">
                Dashboard
              </NavLink>
            </div>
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
