import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="">
        <p className="text-gray-600 text-2xl text-center font-semibold my-5">
          About <span className="text-gray-900">Us</span>
        </p>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <img src={assets.about_image} alt="image" className="w-100" />
          <div className="flex flex-col text-gray-600">
            <p className="my-6 max-w-2xl">
              Welcome to Prescripto, your trusted partner in managing your
              healthcare needs conveniently and efficiently. At Prescripto, we
              understand the challenges individuals face when it comes to
              scheduling doctor appointments and managing their health records.
            </p>
            <p className="my-6 max-w-2xl">
              Prescripto is committed to excellence in healthcare technology. We
              continuously strive to enhance our platform, integrating the
              latest advancements to improve user experience and deliver
              superior service. Whether you're booking your first appointment or
              managing ongoing care, Prescripto is here to support you every
              step of the way.
            </p>
            <p className="my-3 max-w-2xl text-gray-900">Our Vision</p>

            <p className="my-6 max-w-2xl">
              Our vision at Prescripto is to create a seamless healthcare
              experience for every user. We aim to bridge the gap between
              patients and healthcare providers, making it easier for you to
              access the care you need, when you need it.
            </p>
          </div>
        </div>

        <p className="text-gray-600 text-lg font-medium my-5">
          Why <span className="text-black">Choose Us</span>
        </p>

        <div className="flex flex-col md:flex-row mb-20">
            <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white text-gray-600 transition-all duration-300 cursor-pointer">
                <b>Efficiency:</b>
                <p>
                    Streamlined appointment scheduling that fits into your busy lifestyle.
                </p>
            </div>

             <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white text-gray-600 transition-all duration-300 cursor-pointer">
                <b>Convenience:</b>
                <p>
                    Access to a network of trusted healthcare professionals in your area.
                </p>
            </div>


            <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white text-gray-600 transition-all duration-300 cursor-pointer">
                <b>Personalization:</b>
                <p>
                    Tailored recommendations and reminders to help you stay on top of your health.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
