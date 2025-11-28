import React from "react";
import { useContext } from "react";
import { useState } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import toast from "react-hot-toast";
import { DoctorContext } from "../context/DoctorContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [state, setState] = useState("Admin");
  const navigate = useNavigate();


  const { token, setToken, backendUrl } = useContext(AdminContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { dtoken, setDtoken } = useContext(DoctorContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (state === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        });
        if (data.success) {
          console.log(data.token);

          localStorage.setItem("token", data.token);
          setToken(data.token);
         
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        });
        if (data.success) {
          setDtoken(data.token);
          localStorage.setItem("dtoken", data.token);
          console.log(data.token);
         
          
          
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="mi-h-[80vh] flex items-center">
        <div className="flex flex-col gap-3 items-start m-auto p-8 min-w-[340px] sm:min-w-96 border border-gray-200 rounded-lg shadow-2xl text-sm mt-24">
          <p className="font-semibold text-2xl">
            <span className="text-indigo-600">{state} </span>Login
          </p>

          <div className="w-full">
            <p>Email</p>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-200 rounded w-full p-2 mt-1"
              type="email"
              required
            />
          </div>

          <div className="w-full">
            <p>Password</p>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-200 rounded w-full p-2 mt-1"
              type="password"
              required
            />
          </div>
          <button className="text-indigo-600 rounded-2xl border border-indigo-400 p-4 py-2 w-full my-5 hover:bg-indigo-600 hover:text-white">
            Login
          </button>
          {state === "Admin" ? (
            <p>
              Doctor Login ?
              <span
                className="cursor-pointer underline text-indigo-500"
                onClick={() => setState("Doctor")}
              >
                click here
              </span>
            </p>
          ) : (
            <p>
              Admin Login ?{" "}
              <span
                className="cursor-pointer underline text-indigo-500"
                onClick={() => setState("Admin")}
              >
                click here
              </span>
            </p>
          )}
        </div>
      </form>
    </>
  );
};

export default Login;
