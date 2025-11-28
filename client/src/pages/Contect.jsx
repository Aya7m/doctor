import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const Contect = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="">
        <p className="my-6 text-center text-xl"><span className="text-gray-600">CONTACT</span> Us</p>

        <div className="flex flex-col  max-w-5xl mx-auto md:flex-row gap-6 sm:px-6 md:px-12">
          <img src={assets.contact_image} alt="contact" className="w-100 bg-cover" />
          <div>
            <p className="text-gray-600 my-3 font-bold">Our OFFICE</p>

            <p className=" mt-3 text-gray-500">54709 Willms Station Suite 350,<br/> Washington, USA</p>

            <div className="flex flex-col my-3 text-gray-500">
              <p>Tel: (415) 555‑0132</p>
              <p>Email: greatstackdev@gmail.com</p>
            </div>
            <p className="text-lg font-semibold text-gray-600 my-3">Careers at PRESCRIPTO</p>
            <p className="text-gray-500">Learn more about our teams and job openings.</p>

            <button className="mt-5 border-2 border-gray-200 px-4 py-2 hover:bg-primary hover:text-white transition-all duration-500 cursor-pointer">Explore Jobs</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contect;
