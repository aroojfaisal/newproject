import React from "react";
import dummyData from "./Data";
import { MdDelete } from "react-icons/md";
const Users = () => {
  return (
    <>
      {dummyData.map((items) => (
        <div key={items.id} className="flex gap-3   mb-3">
          <img
            src={items.image}
            className="w-[60px] object-contain"
            alt={items.name}
          />
          <div className="w-full ">
            <h1 className="font-bold text-2xl">{items.name}</h1>
            <div className="flex justify-between items-center">
              <p className="font-semibold text-grey ">{items.role}</p>
              <p className="font-bold text-4xl bg-red-500 p-1 rounded-[10px] hover:bg-black cursor-pointer hover:text-red-500 transition-all duration-300 hover:scale-95 ">
                <MdDelete />
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Users;
