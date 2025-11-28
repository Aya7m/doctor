import React, { useContext, useState } from "react";

import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import axios from "axios";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const {
    userData,
    setUserData,
    userToken,
    setUserToken,
    backendUrl,
    loadUserProfileData,
  } = useContext(AppContext);

  const [image, setImage] = useState(false);
  const updateUserProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);
      formData.append("address", JSON.stringify(userData.address));
      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { userToken } }
      );
      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setEditMode(false)
        setImage(false)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const [editMode, setEditMode] = React.useState(false);
  return (
    userData && (
      <div className="max-w-5xl mx-auto my-5 sm:my-10 p-5 sm:p-10 border border-gray-300 rounded-lg">
        {editMode ? (
          <label htmlFor="image">
            <div className="inline-block relative cursor-pointer">
              <img
                className="w-36 rounded opacity-75"
                src={image ? URL.createObjectURL(image) : userData.image}
                alt=""
              />
              <img
                className="w-10 absolute bottom-12 right-12"
                src={image ? "" : assets.upload_icon}
                alt=""
              />
            </div>
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              name="image"
              id="image"
              hidden
            />
          </label>
        ) : (
          <img
            src={userData.image}
            alt="image"
            className="w-36 rounded-lg my-3"
          />
        )}

        {editMode ? (
          <input
            className="bg-gray-50 text-3xl font-medium max-w-60 mt-4"
            type="text"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
          />
        ) : (
          <p className="font-bold text-4xl my-5">{userData.name}</p>
        )}

        <hr className="bg-zinc-400 h-[1px] border-none" />

        <div>
          <p className="text-neutral-500 underline mt-4">CONTACT INFORMATION</p>

          <div className="flex items-center gap-10 text-gray-500 my-5">
            <p>Email id:</p>
            {editMode ? (
              <input
                className="bg-gray-50 text-sm font-medium max-w-60 mt-4 text-primary"
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
              />
            ) : (
              <span className="text-primary my-3">{userData.email}</span>
            )}
          </div>

          <div className="my-5 text-gray-500 flex flex-col md:flex-row items-center gap-10 ">
            <p>Phone:</p>
            {editMode ? (
              <input
                className="bg-gray-50 text-xl font-medium text-primary max-w-60 mt-4"
                type="text"
                value={userData.phone}
                onChange={(e) =>
                  setUserData({ ...userData, phone: e.target.value })
                }
              />
            ) : (
              <span>{userData.phone}</span>
            )}
          </div>

          <div className="flex flex-col md:flex-row items-center  gap-10 text-gray-500">
            <p>Address:</p>
            {editMode ? (
              <div className="flex flex-col text-sm text-gray-500">
                <input
                  className="bg-gray-50 text-sm font-medium max-w-60 mt-4"
                  type="text"
                  value={userData.address?.line1 || ""}
                  onChange={(e) =>
                    setUserData({
                      ...userData,
                      address: { ...userData.address, line1: e.target.value },
                    })
                  }
                />
                <input
                  className="bg-gray-50 text-sm font-medium max-w-60 mt-4"
                  type="text"
                  value={userData.address.line2 || ""}
                  onChange={(e) =>
                    setUserData({
                      ...userData,
                      address: { ...userData.address, line2: e.target.value },
                    })
                  }
                />
              </div>
            ) : (
              <span>
                {userData.address.line1}, {userData.address.line2}
              </span>
            )}
          </div>

          <p className="text-neutral-500 underline my-4">BASIC INFORMATION </p>
          <div className="grid grid-cols-[1fr_3fr] gap-y-2 mt-3 text-neutral-500">
            <p>Gender:</p>
            {editMode ? (
              <select
                value={userData.gender}
                onChange={(e) =>
                  setUserData({ ...userData, gender: e.target.value })
                }
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            ) : (
              <span>{userData.gender}</span>
            )}
          </div>
          <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-500 sm:mx-7">
            <p>Date of Birth:</p>
            {editMode ? (
              <input
                type="date"
                value={userData.dob}
                onChange={(e) =>
                  setUserData({ ...userData, dob: e.target.value })
                }
              />
            ) : (
              <span>{userData.dob}</span>
            )}
          </div>
        </div>

        <div className=" md:mx-5 sm:mx-auto">
          {editMode ? (
            <button
              onClick={updateUserProfile}
              className="mt-10 bg-primary text-white px-6 py-2 rounded-full"
            >
              Save Changes
            </button>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="mt-10 bg-primary text-white px-6 py-2 rounded-full"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    )
  );
};

export default ProfilePage;
