import React from "react";
import { motion } from "framer-motion";

const ShowCards = ({ id, name, age, email, dob, removeData }) => {
  // ✅ Now we receive id
  return (
    <motion.div
      className="bg-white/80 backdrop-blur-lg shadow-xl rounded-3xl p-6 w-80 mx-auto mt-6 border border-gray-100 
                 hover:shadow-2xl hover:border-blue-300 transition-all duration-500"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
          {name?.charAt(0)}
        </div>
      </div>

      <h2 className="text-2xl font-extrabold text-gray-800 text-center">
        {name}
      </h2>
      <p className="text-gray-500 text-center mb-4">{email}</p>

      <div className="flex justify-between text-gray-700 text-base mb-4">
        <span className="px-3 py-1 bg-blue-50 rounded-full text-sm">
          🎂 {dob}
        </span>
        <span className="px-3 py-1 bg-purple-50 rounded-full text-sm">
          🎯 {age} yrs
        </span>
      </div>

      <button
        className="w-full mt-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-full 
                   hover:from-purple-500 hover:to-blue-500 transition-all duration-300"
      >
        View Profile
      </button>
      <button
        onClick={() => removeData(id)} // ✅ id is now defined
        className="w-full mt-3 bg-red-400 py-2 rounded-full 
                   hover:from-red-500 hover:to-red-700 transition-all duration-300"
      >
        Delete
      </button>
    </motion.div>
  );
};

export default ShowCards;
