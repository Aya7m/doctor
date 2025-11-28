import { createContext, useEffect, useState } from "react";
import { doctors } from "../assets/assets_frontend/assets";
import axios from "axios";
import { toast } from "react-hot-toast";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND;
  const [userToken, setUserToken] = useState(
    localStorage.getItem("userToken") ? localStorage.getItem("userToken") : ""
  );

  const [doctors, setDoctors] = useState([]);

  const [userData, setUserData] = useState(null);
  const currencey = "$";

  const getDoctorList = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/list");
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const loadUserProfileData = async () => {
    try {
      if (!userToken) return;

      const { data } = await axios.get(`${backendUrl}/api/user/get-profile`, {
        headers: { usertoken: userToken }, // lowercase
      });

      if (data.success) {
        setUserData(data.userData);
        console.log("Loaded userData:", data.userData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    getDoctorList();
  }, []);

  useEffect(() => {
    if (userToken) {
      loadUserProfileData();
    } else {
      setUserData(null);
    }
  }, [userToken]);

  const value = {
    doctors,
    currencey,
    userToken,
    setUserToken,
    backendUrl,
    loadUserProfileData,
    userData,
    setUserData,
    getDoctorList,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
