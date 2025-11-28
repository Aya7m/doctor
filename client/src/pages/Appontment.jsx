import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import toast from "react-hot-toast";
import axios from "axios";

// book-appointment
const Appontment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { doctors, currencey, getDoctorList, userToken, backendUrl } =
    useContext(AppContext);
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [docInfo, setDocInfo] = useState(null);
  const [slotDoc, setSlotDoc] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const scrollRef = useRef(null);

  // --- Mouse Drag Scroll ---
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const mouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const mouseLeave = () => (isDown.current = false);
  const mouseUp = () => (isDown.current = false);

  const mouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // --- Fetch Doctor Info ---
  useEffect(() => {
    const doc = doctors.find((d) => d._id === docId);

    setDocInfo(doc);
  }, [doctors, docId]);

  // --- Generate Slots ---
  useEffect(() => {
    if (!docInfo) return;

    let today = new Date();
    let allSlots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(today);
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDay() === currentDate.getDay()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
        currentDate.setMinutes(0);
      }

      let Timeslots = [];
      while (currentDate <= endTime) {
        let formatTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        const day = currentDate.getDay();
        const month = currentDate.getMonth() + 1;
        const year = currentDate.getFullYear();
        const slotDate = day + "_" + month + "_" + year;

        const isSlotAvailable =
          docInfo.slots_booked[slotDate] &&
          docInfo.slots_booked[slotDate].includes(formatTime)
            ? false
            : true;

        if (isSlotAvailable) {
          Timeslots.push({ dateTime: new Date(currentDate), time: formatTime });
        }

        // ⚠ زيادة الوقت دائمًا لتجنب الحلقة اللا نهائية
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      allSlots.push(Timeslots);
    }

    setSlotDoc(allSlots);
  }, [docInfo]);

  const bookAppontment = async () => {
    try {
      if (!userToken) {
        toast.error("login first to book appointment");
        return navigate("/login");
      }

      const date = slotDoc[slotIndex][0].dateTime;
      let day = date.getDay();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      if (!slotTime) {
        toast.error("Please select time");
        return;
      }

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { userToken } }
      );
      if (data.success) {
        toast.success(data.message);
        getDoctorList();
        navigate("/myappontements");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    docInfo && (
      <div className="max-w-7xl mx-auto">
        {/* Doctor Details */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img
              className="bg-primary w-full sm:max-w-72 rounded-lg"
              src={docInfo.image}
              alt="image"
            />
          </div>

          <div className="flex-1 flex flex-col border border-gray-200 rounded-lg p-6 py-8 bg-white gap-6">
            <p className="flex items-center gap-2 text-2xl font-semibold">
              {docInfo.name}{" "}
              <img src={assets.verified_icon} alt="icon" className="w-4 h-4" />
            </p>
            <div className="text-sm text-gray-600 flex gap-3 items-center">
              <p className="font-light text-xs">
                {docInfo.degree}-{docInfo.speciality}
              </p>
              <button className="px-4 py-1.5 border border-gray-200 rounded-2xl">
                {docInfo.experience}
              </button>
            </div>

            {/* About */}
            <div>
              <p className="flex items-center gap-2 text-black">
                About
                <img
                  src={assets.info_icon}
                  alt="icon"
                  className="text-sm w-3"
                />
              </p>
              <p className="text-gray-600 mt-2 max-w-[700px]">
                {docInfo.about}
              </p>
            </div>

            <div>
              <p>
                Appointment fee:{" "}
                <span className="text-black font-bold">
                  {currencey} {docInfo.fees}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Booking Days */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll hide-scrollbar mt-4">
            {slotDoc.map((daySlots, idx) => (
              <div
                key={idx}
                onClick={() => setSlotIndex(idx)}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                  slotIndex === idx
                    ? "bg-primary text-white"
                    : "border border-gray-100"
                }`}
              >
                <p>
                  {daySlots[0] && daysOfWeek[daySlots[0].dateTime.getDay()]}
                </p>
                <p>{daySlots[0] && daySlots[0].dateTime.getDate()}</p>
              </div>
            ))}
          </div>

          {/* Slots Horizontal Scroll */}
          <div
            ref={scrollRef}
            className="flex items-center gap-2 w-full mt-4 overflow-x-scroll hide-scrollbar cursor-grab"
            onMouseDown={mouseDown}
            onMouseLeave={mouseLeave}
            onMouseUp={mouseUp}
            onMouseMove={mouseMove}
          >
            {slotDoc[slotIndex]?.map((slot, idx) => (
              <p
                key={idx}
                onClick={() => setSlotTime(slot.time)}
                className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                  slot.time === slotTime
                    ? "bg-primary text-white"
                    : "text-gray-400 border border-gray-300"
                }`}
              >
                {slot.time.toLowerCase()}
              </p>
            ))}
          </div>

          <button
            onClick={bookAppontment}
            className="bg-primary text-white rounded-full text-sm font-light px-14 py-3 mt-5"
          >
            Book an appointment
          </button>
        </div>
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
};

export default Appontment;
