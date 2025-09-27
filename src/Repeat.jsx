import React from "react";

import { FaSearch } from "react-icons/fa";
import Users from "./Users";
import Data from "./Data";

const Repeat = () => {
  return (
    <>
      <div className="">
        <div className="flex items-center border-3 justify-between border-black rounded-t-[10px] rounded-b-[10px] mt-5 p-3 bg-gradient-to-r w-[40%] mx-auto px-[2rem] from-black to-red-500 text-white ">
          <h1 className="font-bold p-2 text-5xl">chat</h1>
          <FaSearch className="text-3xl cursor-pointer" />
        </div>
        <div className="p-3 my-3 w-[40%] border-5 rounded-t-[10px] rounded-b-[10px] border-red-500  mx-auto px-[2rem]">
          <h1 className="font-semibold text-4xl text-center  mb-2">
            5 BIRTHDAYS LEFT
          </h1>
          <hr className="w-full" />
          <Users />
          {/* <Users />
          <Users /> */}
          <button
            className="p-2 rounded-[10px] my-3 text-2xl w-full bg-red-500 text-black font-bold 
hover:bg-black hover:text-red-500 hover:scale-95 hover:shadow-2xl 
transition-all duration-300 ease-in-out cursor-pointer"
          >
            REMOVE ALL
          </button>
        </div>
      </div>
    </>
  );
};

export default Repeat;
