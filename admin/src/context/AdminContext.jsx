import { useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );
  const backendUrl = import.meta.env.VITE_BACKEND;

  const [doctors, setDoctors] = useState([]);
  const [appontments, setAppontments] = useState([]);
  const [dashData, setDashData] = useState(false);

  const fetchAllDoctors = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/all-doctors",
        {},
        { headers: { token } }
      );
      if (data.success) {
        setDoctors(data.doctors);
        console.log(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const changeAvailibility = async (docId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/change-availibility",
        { docId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        fetchAllDoctors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAppontments = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/admin/get-appontments",
        { headers: { token } }
      );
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

  const cancleAppontment = async (appontmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/cancle-appontment",
        { appontmentId },
        { headers: { token } }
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

  const dashbordData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/admin/dashboard", {
        headers: { token },
      });
      if (data.success) {
        setDashData(data.dashboardData);
        console.log(data.dashboardData);
        
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const value = {
    token,
    setToken,
    backendUrl,
    fetchAllDoctors,
    doctors,
    changeAvailibility,
    appontments,
    setAppontments,
    getAppontments,
    cancleAppontment,
    dashbordData,
    dashData
  };
  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
