import React from "react";
import { RxCross1 } from "react-icons/rx";

const SeeUserData = ({ userDivData, userDiv, setuserDiv }) => {
  return (
    <>
      <div
        className={`${userDiv} top-0 left-0 h-screen w-full bg-black/60 z-40`}
        onClick={() => setuserDiv("hidden")}
      ></div>

      <div
        className={`${userDiv} top-0 left-0 h-screen w-full flex items-center justify-center z-50 px-4`}
      >
        <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
          <div className="flex items-center justify-between border-b pb-3">
            <h1 className="text-2xl font-semibold text-zinc-800">
              User Information
            </h1>

            <button
              onClick={() => setuserDiv("hidden")}
              className="text-xl text-zinc-600 hover:text-red-500 transition-all duration-300"
            >
              <RxCross1 />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-zinc-800">
            <div className="bg-zinc-100 rounded-lg p-3">
              <p className="text-sm text-zinc-500">Username</p>
              <p className="font-semibold">{userDivData.username}</p>
            </div>

            <div className="bg-zinc-100 rounded-lg p-3">
              <p className="text-sm text-zinc-500">Email</p>
              <p className="font-semibold break-all">{userDivData.email}</p>
            </div>

            <div className="bg-zinc-100 rounded-lg p-3">
              <p className="text-sm text-zinc-500">Building No</p>
              <p className="font-semibold">{userDivData.buildingNo}</p>
            </div>

            <div className="bg-zinc-100 rounded-lg p-3">
              <p className="text-sm text-zinc-500">Street No</p>
              <p className="font-semibold">{userDivData.streetNo}</p>
            </div>

            <div className="bg-zinc-100 rounded-lg p-3">
              <p className="text-sm text-zinc-500">Pincode</p>
              <p className="font-semibold">{userDivData.pincode}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SeeUserData;