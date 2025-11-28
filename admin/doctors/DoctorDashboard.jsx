import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../src/context/DoctorContext";
import { useEffect } from "react";
import { assets } from "../src/assets/assets_admin/assets";
import { AppContext } from "../src/context/AppContext";

const DoctorDashboard = () => {
  const { getDashboardData, dashboardData, setDashboardData, dtoken } =
    useContext(DoctorContext);
    const{slotDateFormit}=useContext(AppContext)
  useEffect(() => {
    if (dtoken) {
      getDashboardData();
    }
  }, [dtoken]);
  return dashboardData &&<div className="m-5">
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 text-gray-100 cursor-pointer hover:scale-105 transition-all">
              <img src={assets.earning_icon} alt="" />
              <div className="text-gray-900 items-center font-semibold">
                <p>{dashboardData.earning}</p>
                <p>Earning</p>
              </div>
            </div>
  
            <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 text-gray-100 cursor-pointer hover:scale-105 transition-all">
              <img src={assets.appointments_icon} alt="" />
              <div className="text-gray-900 items-center font-semibold">
                <p>{dashboardData.appontments}</p>
                <p>appoientments</p>
              </div>
            </div>
  
            <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 text-gray-100 cursor-pointer hover:scale-105 transition-all">
              <img src={assets.patients_icon} alt="" />
              <div className="text-gray-900 items-center font-semibold">
                <p>{dashboardData.patients}</p>
                <p>patients</p>
              </div>
            </div>
          </div>
  
          <div className="bg-white">
            <div className="flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t border">
              <img src={assets.list_icon} alt="" />
              <p className="font-semibold">Latest Booking</p>
            </div>
  
            <div className="pt-4 border border-t-0">
              {dashboardData.lastAppoientments.map((item,index)=>(
                <div className="flex items-center gap-4 px-6 py-3 hover:bg-gray-100" key={index}>
                  <img className="rounded-full w-10" src={item.docData.image} alt="" />
                  <div className="flex-1 text-sm">
                    <p>{item.docData.name}</p>
                    <p className="text-gray-900">{slotDateFormit(item.slotDate)}</p>
                  </div>
  
                  {item.cancelled?<p  className="text-sm text-red-400 font-medium">cancelled</p>:  <img onClick={()=>cancleAppontment(item._id)} src={assets.cancel_icon} alt="cancle" className="w-10 cursor-pointer" />}
  
                </div>
              ))}
            </div>
          </div>
        </div>
};

export default DoctorDashboard;
