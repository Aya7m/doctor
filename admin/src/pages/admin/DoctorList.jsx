import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorList = () => {
    
  const { token, doctors, fetchAllDoctors , changeAvailibility} = useContext(AdminContext);

  useEffect(() => {
    if (token) {
      fetchAllDoctors();
    }
  }, [token]);
  return <div className="m-5 overflow-y-scroll max-h-[90vh]">
    <h1 className="text-lg font-medium">All Doctors</h1>
    <div className="w-full flex flex-wrap gap-4 pt-5 gap-y-6">
      {
        doctors.map((doctor,index)=>(
          <div className="border border-indigo-200 rounded-lg max-w-56 overflow-hidden cursor-pointer group" key={index}>
            <img src={doctor.image} alt="img" className="bg-white group-hover:bg-indigo-400 transition-all duration-300 h-50 object-cover " />
            <div className="p-4">
              <p className="text-neutral-800 text-lg font-medium">{doctor.name}</p>
              <p className="text-zinc-500 text-sm">{doctor.speciality}</p>
              <div className="mt-4 flex gap-2 items-center text-sm">
    
                <input onChange={()=>(changeAvailibility(doctor._id))} type="checkbox" checked={doctor.available} />
                <p>available</p>
              </div>

            </div>

          </div>
        ))
      }
    </div>
  </div>;
};

export default DoctorList;
