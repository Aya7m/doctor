// MyAppontements

import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "./Payment";


// تحميل Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const MyAppontements = () => {
  const { backendUrl, userToken, getDoctorList } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);

  const [clientSecret, setClientSecret] = useState("");
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  const months = [
    " ",
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  const slotDateFormit = (slotDate) => {
    const [day, month, year] = slotDate.split("_");
    return `${day} ${months[Number(month)]} ${year}`;
  };

  // جلب المواعيد
  const getAppointments = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { userToken },
      });
      if (data.success) setAppointments(data.appointments.reverse());
    } catch (error) {
      toast.error(error.message);
    }
  };

  // الغاء موعد
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancle`,
        { appontmentId: appointmentId },
        { headers: { userToken } }
      );
      if (data.success) {
        toast.success(data.message);
        getAppointments();
        getDoctorList();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // تحضير الدفع
  const handlePayment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/payment-stripe`,
        { appontmentId: appointmentId },
        { headers: { userToken } }
      );

      if (data.success) {
        setClientSecret(data.clientSecret);
        setSelectedAppointmentId(appointmentId);
        setShowPayment(true);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // تحديث UI بعد الدفع
  const handlePaymentSuccess = (appointmentId) => {
    setAppointments(prev =>
      prev.map(appt =>
        appt._id === appointmentId ? { ...appt, payment: true } : appt
      )
    );
    setShowPayment(false);
  };

  useEffect(() => {
    if (userToken) getAppointments();
  }, [userToken]);

  return (
    <div className="max-w-7xl mx-auto">
      <p className="pb-3 mt-12 font-medium text-xl text-zinc-600 border-b">
        My appointments
      </p>

      <div>
        {appointments.map((doctor, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-3 border-b"
          >
            <div>
              <img
                className="w-32 bg-indigo-50"
                src={doctor.docData.image}
                alt=""
              />
            </div>

            <div className="flex-1 text-sm text-zinc-600">
              <p className="font-semibold text-neutral-700">{doctor.docData.name}</p>
              <p>{doctor.docData.speciality}</p>
              <p className="mt-1 font-medium text-zinc-700">Address:</p>
              <p className="text-sm">{doctor.docData.address.line1}</p>
              <p className="text-sm">{doctor.docData.address.line2}</p>
              <p className="mt-5">
                <span className="text-neutral-800 font-semibold">Time & Date:</span>{" "}
                {slotDateFormit(doctor.slotDate)}
              </p>
            </div>

            <div className="flex flex-col justify-end gap-2">
              {!doctor.cancelled && !doctor.payment  && !doctor.isCompleted &&(
                <button
                  onClick={() => handlePayment(doctor._id)}
                  className="text-sm text-stone-500 text-center py-2 sm:min-w-48 border rounded cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
                >
                  Pay Online
                </button>
              )}

              {doctor.payment && !doctor.isCompleted&&(
                <button className="text-green-600 text-sm text-center py-2 sm:min-w-48 rounded border">Paid</button>
              )}

              {!doctor.cancelled&& !doctor.payment  && !doctor.isCompleted&& (
                <button
                  onClick={() => cancelAppointment(doctor._id)}
                  className="text-sm text-stone-500 text-center py-2 sm:min-w-48 border rounded cursor-pointer hover:bg-red-600 hover:text-white transition-all duration-300"
                >
                  Cancel appointment
                </button>
              )}

              {doctor.cancelled && !doctor.isCompleted&& (
                <button className="text-sm text-red-500 text-center py-2 sm:min-w-48 border rounded cursor-pointer transition-all duration-300">
                  Appointment cancelled
                </button>
              )}
              {doctor.isCompleted&&<button className="sm:min-w-48 py-2 border border-green-500 rounded text-green-500">isCompleted</button>}

              {showPayment && selectedAppointmentId === doctor._id && clientSecret && (
                <div className="mt-4">
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <PaymentForm
                      clientSecret={clientSecret}
                      backendUrl={backendUrl}
                      userToken={userToken}
                      appointmentId={doctor._id}
                      onSuccess={() => handlePaymentSuccess(doctor._id)}
                    />
                  </Elements>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAppontements;
