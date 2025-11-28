import React, { useContext, useState } from "react";
import { assets } from "../assets/assets_frontend/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const{userToken,setUserToken,userData}=useContext(AppContext)
  
  const logout=async()=>{
    setUserToken(false)
    localStorage.removeItem('userToken')
  }
  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-300">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          alt="logo"
          className="w-44 cursor-pointer"
        />
        <ul className="hidden md:flex font-medium items-center gap-5">
          <NavLink to="/">
            <li className="py-1">Home</li>

            <hr className="border-none outline-none h-0.5 w-3/5 m-auto bg-primary hidden" />
          </NavLink>

          <NavLink to="/doctors">
            <li className="py-1">All Doctors</li>

            <hr className="border-none outline-none h-0.5 w-3/5 m-auto bg-primary hidden" />
          </NavLink>

          <NavLink to="/about">
            <li className="py-1">About</li>

            <hr className="border-none outline-none h-0.5 w-3/5 m-auto bg-primary hidden" />
          </NavLink>

          <NavLink to="/contact">
            <li className="py-1">Contact</li>

            <hr className="border-none outline-none h-0.5 w-3/5 m-auto bg-primary hidden" />
          </NavLink>
        </ul>
        <div className="flex items-center gap-4">
          {userToken &&userData ? (
            <div className="flex items-center gap-3 cursor-pointer group relative">
              <img
                src={userData.image}
                alt="photo"
                className="w-8 rounded-full"
              />
              <img
                src={assets.dropdown_icon}
                alt="drop-menu"
                className="w-2.5"
              />
              <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 hidden group-hover:block">
                <div className="bg-stone-100 rounded flex flex-col gap-4 p-3 min-w-48 transition-all duration-100">
                  <p
                    onClick={() => navigate("/profile")}
                    className="hover:text-black cursor-pointer"
                  >
                    My Profile
                  </p>
                  <p
                    onClick={() => navigate("/myappontements")}
                    className="hover:text-black cursor-pointer"
                  >
                    My Appointments
                  </p>
                  <p
                    onClick={logout}
                    className="hover:text-black cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block cursor-pointer"
            >
              Create Account
            </button>
          )}

          <img onClick={()=>setShowMenu(true)} src={assets.menu_icon} alt="menu-icon" className="w-6 md:hidden" />

          {/* mobile menu */}
          <div className={`${showMenu?'w-full fixed':'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
            <div className="flex items-center justify-between px-5 py-6">
                <img className="w-36" src={assets.logo} alt="" />
                <img className="w-12" onClick={()=>setShowMenu(false)} src={assets.cross_icon} alt="" />
            </div>

            <ul className="flex flex-col items-center justify-center gap-4 font-medium">
                <NavLink  onClick={()=>setShowMenu(false)} to="/"><p className={'px-4 py-2 rounded inline-block'}>Home</p></NavLink>
                <NavLink onClick={()=>setShowMenu(false)} to="/doctors"><p className={'px-4 py-2 rounded inline-block'}>All Doctors</p></NavLink>
                <NavLink onClick={()=>setShowMenu(false)} to="/about"><p className={'px-4 py-2 rounded inline-block'}>About</p></NavLink>
                <NavLink onClick={()=>setShowMenu(false)} to="/contact"><p className={'px-4 py-2 rounded inline-block'}>Contact</p></NavLink>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
