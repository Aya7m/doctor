import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets_admin/assets";
import { DoctorContext } from "../context/DoctorContext";

const Sidebar = () => {
  const { token } = useContext(AdminContext);
  const { dtoken } = useContext(DoctorContext);

  return (
    <div className="min-h-screen border-r bg-white">
      {token && (
        <ul className="mt-5 text-gray-600">
          <NavLink
            to="/admin-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>

          <NavLink
            to="/all-appointments"
            className={({ isActive }) =>
              `px-3 md:px-9 py-3.5 flex items-center gap-3 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>

          <NavLink
            to="/add-doctor"
            className={({ isActive }) =>
              `px-3 md:px-9 py-3.5 flex items-center gap-3 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.add_icon} alt="" />
            <p className="hidden md:block">Add Doctors</p>
          </NavLink>

          <NavLink
            to="/list-doctors"
            className={({ isActive }) =>
              `px-3 md:px-9 py-3.5 flex items-center gap-3 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.people_icon} alt="" />
            <p className="hidden md:block">Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dtoken && (
        <ul className="mt-5 text-gray-600">
          <NavLink
            to="/doctor-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>

          <NavLink
            to="/doctor-appontments"
            className={({ isActive }) =>
              `px-3 md:px-9 py-3.5 flex items-center gap-3 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>

          <NavLink
            to="/doctor-profile"
            className={({ isActive }) =>
              `px-3 md:px-9 py-3.5 flex items-center gap-3 md:min-w-72 cursor-pointer ${
                isActive ? "bg-indigo-50 border-r-4 border-indigo-500" : ""
              }`
            }
          >
            <img src={assets.people_icon} alt="" />
            <p className="hidden md:block">Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
