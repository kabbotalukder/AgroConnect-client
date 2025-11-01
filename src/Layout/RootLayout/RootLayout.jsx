import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../Components/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div className=" ">
      {/* Navbar */}
      <Navbar></Navbar>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
