import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../src/context/DoctorContext";
import { useEffect } from "react";
import { AppContext } from "../src/context/AppContext";
import { assets } from "../src/assets/assets_admin/assets";

const DoctorAppontments = () => {
  const { dtoken, setDtoken, appontments, setAppontments, getAppontments ,cancleApponntment,completeApponntment} =
    useContext(DoctorContext);

  const { calculateAge ,slotDateFormit,currence} = useContext(AppContext);

  useEffect(() => {
    if (dtoken) {
      getAppontments();
    }
  }, [dtoken]);
  return (
    <div className="w-full max-w-7xl m-5">
      <p className="font-medium text-2xl mb-3">All Appontments</p>
      <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll">
        <div className="max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b">
          <p>#</p>
          <p>patient</p>
          <p>payment</p>
          <p>age</p>
          <p>fees</p>
          <p>action</p>
        </div>

        {appontments.reverse().map((item, index) => (
          <div className="flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 text-center text-gray-500 border-b" key={index}>
            <p className="max-sm:hidden">{index + 1}</p>
            <div className="flex items-center gap-2">
              <img className="w-8 rounded-full" src={item.userData.image} alt="image" />
              <p>{item.userData.name}</p>
            </div>
            <div className="text-sm inline border border-indigo-600 px-2 py-1 rounded-full">
              <p>{item.payment ? "Online" : "Cash"}</p>
            </div>
            <p className="max-sm:hidden">{calculateAge(item.userData.dob)}</p>
            <p>{slotDateFormit(item.slotDate)},{item.slotTime}</p>
            <p>{currence} {item.amount}</p>

            {item.cancelled?<p className="text-red-600 font-semibold">cancelled</p>:item.isCompleted?<p className="text-green-500 font-semibold">isCompleted</p>:<div className="flex">
              
              <img onClick={()=>cancleApponntment(item._id)} className="w-10 cursor-pointer" src={assets.cancel_icon} alt="cancle" />
              <img onClick={()=>completeApponntment(item._id)} className="w-10 cursor-pointer" src={assets.tick_icon} alt="cancle" />
            </div>}
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorAppontments;
