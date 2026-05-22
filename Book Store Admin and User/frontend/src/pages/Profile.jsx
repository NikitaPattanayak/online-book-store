import axios from "axios";
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "../components/Profile/Sidebar";
import Loader from "./Loader";
import MobileBar from "../components/Profile/MobileBar";

const Profile = () => {
  const [ProfileData, setProfileData] = useState(null);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const navigate = useNavigate();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    if (isLoggedIn === false) {
      navigate("/");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-user-information",
          { headers }
        );
        setProfileData(response.data.data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchProfile();
  }, [isLoggedIn, navigate]);

  if (!ProfileData) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-zinc-900 px-2 md:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="w-full lg:w-1/6 bg-zinc-800 rounded-lg">
          <Sidebar ProfileData={ProfileData} />
        </div>

        <div className="w-full lg:w-5/6 rounded-lg">
          <div className="lg:hidden mb-4">
            <MobileBar />
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Profile;