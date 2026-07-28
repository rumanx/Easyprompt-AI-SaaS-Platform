import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed z-50 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-8 xl:px-32">
            <img
                src={assets.logo}
                alt="logo"
                className='w-36 sm:w-48 cursor-pointer'
                onClick={() => navigate("/")}
            />
            <button
                type="button"
                onClick={() => navigate('/ai')}
                className='rounded-full overflow-hidden ring-2 ring-white/80 shadow-sm hover:scale-105 transition'
            >
                <img src={assets.profile_img_1} alt="User profile" className='w-10 h-10 object-cover' />
            </button>
        </div>
    );
};

export default Navbar;
