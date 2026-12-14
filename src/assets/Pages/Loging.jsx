import React from "react";

const Loging = ({settoggle , RagexObj }) => {


  
  return (
    <div className="w-full h-screen bg-[#ffff] flex justify-center flex-col items-center ">
      <form className="w-130 h-100 p-12 rounded-2xl shadow-2xl shadow-black bg-[#ffff] gap-6 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-semibold">Login Page</h1>

    

        <div className="w-130 h-8 flex justify-center items-center gap-5 cursor-pointer">
          <label htmlFor="email" className="text-2xl ">
            <i className="ri-mail-fill"></i>
          </label>
          <input
            id="email"
            className="border w-90 p-2 rounded-sm  h-10 "
            type="email"
            placeholder="Email"
            onChange={()=>{}}
          />
          {

          }
        </div>

        <div className="w-130 h-8 flex justify-center items-center gap-5 cursor-pointer">
          <label htmlFor="Password" className="text-2xl">
            <i className="ri-lock-password-fill"></i>{" "}
          </label>
          <input
            id="Password"
            className=" border w-90 p-2 rounded-sm  h-10 "
            type="password"
            placeholder="Password"
          />
        </div>

        <button className="bg-blue-800 w-35 h-10 rounded-sm font-bold text-amber-50 text-xl">Login</button>

        <p>
          Not have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => settoggle((prev) => !prev)}
          >
            Ragister here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Loging;
