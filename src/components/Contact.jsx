import React from "react";
import layer1 from "../assets/Layer_1 (1).png";

const ContactSection = () => {
  return (
    <div className="flex items-center justify-center py-20 bg-white relative">
      <div className="flex flex-row items-center gap-12 p-6   rounded-lg max-w-5xl w-full">
        {/* Left Section */}
        <div className="flex flex-col items-center gap-6 w-[366px]">
          <img
            src={layer1}
            alt="BlueStar Logo"
            className="w-[250px] h-[50px] object-contain"
          />
          <p className="text-center text-gray-800 font-medium text-base leading-6">
            Join us in building timeless spaces, creating lasting values.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center gap-6 w-[366px]">
          <div className="flex flex-col gap-3 text-center">
            <h2 className="text-2xl font-semibold text-gray-900">
              Let’s Connect
            </h2>
            <p className="text-base font-medium text-gray-700">
              Have questions or ideas? Connect with us—we’re here to help bring
              your vision to life!
            </p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4 w-full">
            <input
              type="text"
              placeholder="Email"
              className="p-3 bg-[#E8F4FF] rounded outline-none placeholder:text-gray-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-3 bg-[#E8F4FF] rounded outline-none placeholder:text-gray-500"
            />
            <textarea
              placeholder="Message"
              className="p-3 bg-[#E8F4FF] rounded outline-none h-32 placeholder:text-gray-500"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 bg-[#1890FF] text-white font-medium rounded shadow hover:bg-blue-700 transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
