import React, { useState } from "react";
import ShowCards from "./ShowCards";

const New = () => {
  const [Data, setData] = useState([]);

  const [multipleField, setMultipleFields] = useState({
    name: "",
    age: "",
    email: "",
    dob: "",
  });

  const { name, age, dob, email } = multipleField;

  const handleChange = (e) => {
    setMultipleFields({
      ...multipleField,
      [e.target.name]: e.target.value,
    });
  };

  const handleData = (e) => {
    e.preventDefault();
    setData([...Data, multipleField]);
    setMultipleFields({
      name: "",
      age: "",
      email: "",
      dob: "",
    });
  };

  const removeData = (id) => {
    let newUsers = Data.filter((items, index) => index !== id);
    setData(newUsers);
  };

  return (
    <>
      <div className="w-1/2 mx-auto p-8 mt-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-100">
        <form>
          <h2 className="text-2xl font-extrabold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            Add User Details
          </h2>

          <label
            htmlFor="name"
            className="block font-semibold text-gray-700 mt-3 mb-1"
          >
            NAME:
          </label>
          <input
            value={name}
            onChange={handleChange}
            type="text"
            className="w-full my-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
            placeholder="Enter your name..."
            name="name"
          />

          <label
            htmlFor="dob"
            className="block font-semibold text-gray-700 mt-3 mb-1"
          >
            DOB:
          </label>
          <input
            value={dob}
            onChange={handleChange}
            type="date"
            className="w-full my-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
            placeholder="Enter your DOB..."
            name="dob"
          />

          <label
            htmlFor="age"
            className="block font-semibold text-gray-700 mt-3 mb-1"
          >
            AGE:
          </label>
          <input
            value={age}
            onChange={handleChange}
            type="text"
            className="w-full my-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
            placeholder="Enter your age..."
            name="age"
          />

          <label
            htmlFor="email"
            className="block font-semibold text-gray-700 mt-3 mb-1"
          >
            EMAIL:
          </label>
          <input
            value={email}
            onChange={handleChange}
            type="email"
            className="w-full my-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
            placeholder="Enter your email..."
            name="email"
          />

          <button
            onClick={handleData}
            className="mt-5 w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg p-3 rounded-xl 
                hover:from-purple-500 hover:to-blue-500 transition-all duration-300 shadow-md"
          >
            Submit
          </button>
        </form>
      </div>

      <div className="w-full mt-[60px]">
        <h1
          className="text-5xl text-center font-extrabold text-transparent bg-clip-text 
               bg-gradient-to-r from-blue-300 to-purple-900 drop-shadow-lg mt-6"
        >
          {Data.length} Users Left!
        </h1>
      </div>
      <div className="container grid gap-4 grid-cols-4 mt-[50px] ">
        {Data.map((items, idx) => (
          <ShowCards key={idx} id={idx} {...items} removeData={removeData} />
        ))}
      </div>
    </>
  );
};

export default New;
