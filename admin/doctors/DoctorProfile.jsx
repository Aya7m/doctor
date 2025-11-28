import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../src/context/DoctorContext";
import { useEffect } from "react";
import { AppContext } from "../src/context/AppContext";
import { useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";

const DoctorProfile = () => {
  const { profileData, setProfileData, getProfileDaata, dtoken } =
    useContext(DoctorContext);
  const { currence, backendUrl } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async () => {
    const updateData = {
      address: profileData.address,
      fees: profileData.fees,
      available: profileData.available,
    };
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dtoken } }
      );
      if (data.success) {
        toast.success(data.message);
        setIsEdit(false)
        getProfileDaata()
      }else{
         toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    if (dtoken) {
      getProfileDaata();
    }
  }, [dtoken]);
  return (
    profileData && (
      <div className="flex flex-col gap-4 m-5">
        <div>
          <img
            className="bg-indigo-500 rounded-lg sm:max-w-64 w-full"
            src={profileData.image}
            alt="image"
          />
        </div>

        <div className="flex-1 border border-stone-50 rounded-lg p-8 py-7 bg-white">
          <p className="text-gray-700 font-medium flex items-center gap-2 text-3xl">
            {profileData.name}
          </p>
          <div className="mt-1 flex items-center text-gray-600">
            <p>
              {profileData.degree}-{profileData.speciality}
            </p>
            <button>{profileData.experience}</button>
          </div>

          <div>
            <p className="text-neutral-700 mt-3 text-sm flex items-center gap-1 font-medium">
              About:
            </p>
            <p className="mt-1 text-sm text-gray-600 max-w-[700px]">
              {profileData.about}
            </p>
          </div>
          <p className="text-gray-500 font-medium mt-5">
            Fees :
            {isEdit ? (
              <input
                type="number"
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                }
                value={profileData.fees}
              />
            ) : (
              profileData.fees
            )}{" "}
            <span className="text-gray-800">{currence} </span>
          </p>

          <div className="flex gap-2 py-3">
            <p>Address:</p>
            <div className="text-gray-700 text-sm">
              {isEdit ? (
                <input
                  className="text"
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line1: e.target.value },
                    }))
                  }
                  value={profileData.address.line1}
                />
              ) : (
                profileData.address.line1
              )}
              <br />
              {isEdit ? (
                <input
                  className="text"
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line2: e.target.value },
                    }))
                  }
                  value={profileData.address.line2}
                />
              ) : (
                profileData.address.line2
              )}
            </div>
          </div>

          <div className="flex gap-1 pt-2">
            <input
              onChange={() =>
                isEdit &&
                setProfileData((prev) => ({
                  ...prev,
                  available: !prev.available,
                }))
              }
              checked={profileData.available}
              type="checkbox"
              name=""
              id=""
            />
            <label htmlFor="">Available</label>
          </div>

          {isEdit ? (
            <button
              onClick={updateProfile}
              className="mt-5 px-4 py-2 rounded-full text-sm border border-indigo-400 cursor-pointer hover:bg-indigo-500 hover:border-white hover:text-white"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="mt-5 px-4 py-2 rounded-full text-sm border border-indigo-400 cursor-pointer hover:bg-indigo-500 hover:border-white hover:text-white"
            >
              Edit
            </button>
          )}
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
