import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  console.log(speciality);

  const[showFilter,setShowFilter]=useState(false)

  
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  const navigate = useNavigate();
   const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
    

      setFilteredDoctors(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilteredDoctors(doctors);
    }
  };
  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div className="max-w-7xl mx-auto">
      <p className="text-gray-600">Browse through the doctors specialist.</p>
      <button onClick={()=>setShowFilter(prev=>!prev)}>Filters</button>

      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <div className="flex-col gap-4 text-sm text-gray-600">
          <p onClick={()=>speciality==='General physician'?navigate('/doctors'):navigate('/doctors/General physician')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='General physician'?"bg-indigo-100 text-black":""}`}>General physician</p>
          <p onClick={()=>speciality==='Gynecologist'?navigate('/doctors'):navigate('/doctors/Gynecologist')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='Gynecologist'?'bg-indigo-100 text-black':""}`}>Gynecologist</p>
          <p onClick={()=>speciality==='Dermatologist'?navigate('/doctors'):navigate('/doctors/Dermatologist')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='Dermatologist'?"bg-indigo-100 text-black":""}`}>Dermatologist</p>
          <p onClick={()=>speciality==='Pediatricians'?navigate('/doctors'):navigate('/doctors/Pediatricians')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='Pediatricians'?"bg-indigo-100 text-black":""}`}>Pediatricians</p>
          <p onClick={()=>speciality==='Neurologist'?navigate('/doctors'):navigate('/doctors/Neurologist')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='Neurologist'?"bg-indigo-100 text-black":""}`}>Neurologist</p>
          <p onClick={()=>speciality==='Gastroenterologist'?navigate('/doctors'):navigate('/doctors/Gastroenterologist')} className={`w-[100vw] sm:w-auto pl-3 pr-16 border border-gray-200 py-1.5  rounded transition-all cursor-pointer mt-3 ${speciality==='Gastroenterologist'?"bg-indigo-100 text-black":""}`}>Gastroenterologist</p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0">
          {filteredDoctors.map((doctor, index) => (
            <div
              onClick={() => navigate(`/appontement/${doctor._id}`)}
              key={index}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-300 "
            >
              <img
                src={doctor.image}
                alt={doctor.name}
                className="bg-blue-50"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="h-2 w-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
              </div>
              <p className="text-2xl text-center">{doctor.name}</p>
              <p className="text-center text-sm text-gray-500">
                {doctor.speciality}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
