import React from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets_admin/assets";

const Appointments = () => {
  const {
    appontments,
    setAppontments,
    getAppontments,
    token,
    cancleAppontment,
  } = useContext(AdminContext);

  const { calculateAge, slotDateFormit, currence } = useContext(AppContext);
  useEffect(() => {
    if (token) {
      getAppontments();
    }
  }, [token]);

  return (
    <div className="w-full max-w-6xl mt-5">
      <p className="text-lg font-medium mb-3">All Appointments</p>
      <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[80vh] overflow-y-scroll">
        <div className="hidden border-b sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6">
          <p>#</p>
          <p>patient</p>
          <p>age</p>
          <p>data & time</p>
          <p>doctor</p>
          <p>fees</p>
          <p>action</p>
        </div>
        {appontments.map((item, index) => (
          <div
            key={index}
            className="flex flex-wrap justify-between max-sm:gap-2 sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50 "
          >
            <p className="max-sm:hidden">{index + 1}</p>
            <div className="flex items-center gap-2">
              <img
                className="w-8 rounded-full"
                src={item.userData.image}
                alt="image"
              />
              <p>{item.userData.name}</p>
            </div>
            <p className="max-sm:hidden">{calculateAge(item?.userData?.dob)}</p>
            <p>
              {slotDateFormit(item.slotDate)},{item.slotTime}
            </p>

            <div className="flex items-center gap-2">
              <img
                className="w-8 rounded-full bg-gray-400"
                src={item.docData.image}
                alt="image"
              />
              <p>{item.docData.name}</p>
            </div>
            <p>
              {item.amount} {currence}
            </p>
            {item.cancelled ? (
              <p className="text-sm text-red-400 font-medium">cancelled</p>
            ) : item.isCompleted ? (
              <p className="text-green-500 text-sm font-medium">completed</p>
            ) : (
              <img
                onClick={() => cancleAppontment(item._id)}
                src={assets.cancel_icon}
                alt="cancle"
                className="w-10 cursor-pointer"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;
