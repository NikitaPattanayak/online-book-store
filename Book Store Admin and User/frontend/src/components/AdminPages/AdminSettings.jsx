import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    adminName: "",
    adminEmail: "",
    storeName: "BookHeaven",
    storeAddress: "Bhubaneswar, Odisha",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchAdminInfo = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-user-information",
          { headers }
        );

        const user = response.data.data;

        setSettings((prev) => ({
          ...prev,
          adminName: user.username || "",
          adminEmail: user.email || "",
        }));
      } catch (error) {
        console.log(error);
      }
    };

    fetchAdminInfo();
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setSettings({
      ...settings,
      [name]: value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (
        settings.currentPassword === "" &&
        settings.newPassword === "" &&
        settings.confirmPassword === ""
      ) {
        alert("Settings saved successfully");
        return;
      }

      if (
        !settings.currentPassword ||
        !settings.newPassword ||
        !settings.confirmPassword
      ) {
        alert("All password fields are required");
        return;
      }

      if (settings.newPassword.length < 6) {
        alert("New password must be at least 6 characters");
        return;
      }

      if (settings.newPassword !== settings.confirmPassword) {
        alert("New password and confirm password do not match");
        return;
      }

      const response = await axios.put(
        "http://localhost:1000/api/v1/change-password",
        {
          currentPassword: settings.currentPassword,
          newPassword: settings.newPassword,
          confirmPassword: settings.confirmPassword,
        },
        { headers }
      );

      alert(response.data.message);

      setSettings((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="min-h-screen p-3 md:p-6 bg-zinc-950 text-zinc-100">
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Admin Settings
        </h1>
        <p className="text-zinc-400 mt-2">
          Manage admin profile, security and store settings
        </p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Admin Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-zinc-400 text-sm">Admin Name</label>
              <input
                type="text"
                name="adminName"
                value={settings.adminName}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>

            <div>
              <label className="text-zinc-400 text-sm">Admin Email</label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Change Password
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-zinc-400 text-sm">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={settings.currentPassword}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>

            <div>
              <label className="text-zinc-400 text-sm">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={settings.newPassword}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>

            <div>
              <label className="text-zinc-400 text-sm">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={settings.confirmPassword}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Store Settings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-zinc-400 text-sm">Store Name</label>
              <input
                type="text"
                name="storeName"
                value={settings.storeName}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>

            <div>
              <label className="text-zinc-400 text-sm">Store Address</label>
              <input
                type="text"
                name="storeAddress"
                value={settings.storeAddress}
                onChange={change}
                className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;