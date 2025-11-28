import { useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND;
  const [dtoken, setDtoken] = useState(
    localStorage.getItem("dtoken") ? localStorage.getItem("dtoken") : ""
  );

  const [appontments, setAppontments] = useState([]);
  const [dashboardData, setDashboardData] = useState(false);
  const[profileData,setProfileData]=useState(false)
  const getAppontments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/appontments", {
        headers: { dtoken },
      });
      if (data.success) {
        setAppontments(data.appontments);
        console.log(data.appontments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const completeApponntment = async (appontmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/appontment-complete",
        { appontmentId },
        { headers: { dtoken } }
      );
      if (data.success) {
        toast.success(data.message);
        getAppontments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const cancleApponntment = async (appontmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/appontment-canclled",
        { appontmentId },
        { headers: { dtoken } }
      );
      if (data.success) {
        toast.success(data.message);
        getAppontments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getDashboardData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/dashboard", {
        headers: { dtoken },
      });
      if (data.success) {
        setDashboardData(data.dashboardData);
        console.log(data.dashboardData);
        
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

    const getProfileDaata = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/profile", {
        headers: { dtoken },
      });
      if (data.success) {
        setProfileData(data.profileData)
        console.log(data.profileData);
        
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
//   const updateProfile=async()=>{

//   }
  const value = {
    backendUrl,
    dtoken,
    setDtoken,
    appontments,
    setAppontments,
    getAppontments,
    cancleApponntment,
    completeApponntment,
    getDashboardData,
    dashboardData,
    setDashboardData,
    profileData,
    setProfileData,getProfileDaata
  };
  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
