import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col items-center gap-2 my-16 text-gray-900 md:mx-10">
        <div className="text-center">
          <h1 className="text-2xl font-medium">Top Doctors to Book</h1>
          <p className="text-sm text-center text-gray-700">
            Simply browse through our extensive list of trusted doctors.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0">
          {doctors.slice(0, 10).map((doctor, index) => (
            <div
              onClick={() => navigate(`/appontement/${doctor._id}`)}
              key={index}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-300 "
            >
              <img
                src={doctor.image}
                alt={doctor.name}
                className="bg-blue-50 h-50 w-full object-contain"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className={`h-2 w-2${doctor.available?'bg-green-500':'bg-gray-500'}  rounded-full`}></p>
                  <p>{doctor.available?'Available':'Not Available'}</p>
                </div>
              </div>
              <p className="text-2xl text-center">{doctor.name}</p>
              <p className="text-center text-sm text-gray-500">
                {doctor.speciality}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
          className="mt-12 bg-blue-50 text-gray-500 px-12 py-3 rounded-full"
        >
          more
        </button>
      </div>
    </div>
  );
};

export default TopDoctors;
