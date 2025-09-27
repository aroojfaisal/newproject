import React from "react";

const Input = () => {
  const [show, setShow] = useState("");
  console.log(show);

  return (
    <>
      <div className="p-4 shadow-xl w-1/2 mx-auto">
        <h1 className="font-bold text-2xl text-center my-3">AGE FORM</h1>
        <form className="w-1/2 mx-auto">
          <label htmlFor="">
            <input
              type="text"
              value={show}
              className="shadow-lg w-full border border-black focus:border-red-500 outline-0 p-3"
              placeholder="enter your age.."
            ></input>
            <p className="text-red-500 font-semibold text-[1.1rem]">
              your age is not above 18!
            </p>
          </label>
        </form>
      </div>
    </>
  );
};

export default Input;
