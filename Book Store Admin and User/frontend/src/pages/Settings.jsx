import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import axios from "axios";

const Settings = () => {
  const [ProfileData, setProfileData] = useState(null);
  const [Value, setValue] = useState({
    buildingNo: "",
    streetNo: "",
    pincode: "",
  });

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const change = (e) => {
    const { name, value } = e.target;

    if (name === "pincode") {
      if (/^\d{0,6}$/.test(value)) {
        setValue({ ...Value, [name]: value });
      }
    } else {
      setValue({ ...Value, [name]: value });
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-user-information",
          { headers }
        );

        setProfileData(response.data.data);
        setValue({
          buildingNo: response.data.data.buildingNo || "",
          streetNo: response.data.data.streetNo || "",
          pincode: response.data.data.pincode || "",
        });
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchProfile();
  }, []);

  const updateAddress = async () => {
    try {
      if (!Value.buildingNo || !Value.streetNo || !Value.pincode) {
        alert("All address fields are required");
        return;
      }

      if (!/^\d{6}$/.test(Value.pincode)) {
        alert("Pincode must be exactly 6 digits");
        return;
      }

      const res = await axios.put(
        "http://localhost:1000/api/v1/update-user-address",
        Value,
        { headers }
      );

      alert(res.data.message);

      setProfileData((prev) => ({
        ...prev,
        buildingNo: Value.buildingNo,
        streetNo: Value.streetNo,
        pincode: Value.pincode,
      }));
    } catch (error) {
      alert(error.response?.data?.message || "Address update failed");
    }
  };

  return (
    <>
      {!ProfileData && <Loader />}

      {ProfileData && (
        <div className="h-[100%] p-0 md:p-4 text-zinc-100">
          <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
            Settings
          </h1>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div>
              <label>Username</label>
              <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">
                {ProfileData.username}
              </p>
            </div>

            <div>
              <label>Email</label>
              <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">
                {ProfileData.email}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col">
              <label>Building No</label>
              <input
                type="text"
                className="p-2 rounded bg-zinc-800 mt-2 font-semibold outline-none"
                placeholder="Building No"
                name="buildingNo"
                value={Value.buildingNo}
                onChange={change}
              />
            </div>

            <div className="flex flex-col">
              <label>Street No</label>
              <input
                type="text"
                className="p-2 rounded bg-zinc-800 mt-2 font-semibold outline-none"
                placeholder="Street No"
                name="streetNo"
                value={Value.streetNo}
                onChange={change}
              />
            </div>

            <div className="flex flex-col">
              <label>Pincode</label>
              <input
                type="text"
                className="p-2 rounded bg-zinc-800 mt-2 font-semibold outline-none"
                placeholder="Pincode"
                name="pincode"
                value={Value.pincode}
                onChange={change}
                maxLength={6}
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              className="bg-yellow-500 text-zinc-900 font-semibold px-4 py-2 rounded hover:bg-yellow-400 transition-all duration-300"
              onClick={updateAddress}
            >
              Update
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Settings;