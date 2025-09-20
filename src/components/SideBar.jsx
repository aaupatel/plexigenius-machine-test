import { IdCardLanyard, LayoutDashboard, LogOut, Phone } from 'lucide-react';
import React from 'react';

const SideBar = ({ setView, current }) => {
  // console.log(current)
  return (
    <div className="h-screen w-64 py-10 px-12 bg-white border-r border-gray-200 p-4 flex flex-col">
      <div className="mb-9">
        <button className="text-white bg-[#FF3A3A] px-8 py-2 rounded-xl font-semibold text-sm">
          Connect CRM
        </button>
      </div>
      <div className="flex flex-col gap-2 text-2xl mt-6">
        <h1
          onClick={() => setView("dashboard")}
          className="text-left hover:font-semibold hover:bg-[#FFF6F6] hover:text-[#FF3A3A] flex items-center gap-1 px-2 py-2 rounded-lg"
        >
          <LayoutDashboard className="" />
          <span>Dashboard</span>
        </h1>
        <h1
          onClick={() => setView("leads")}
          className="text-left hover:font-semibold hover:bg-[#FFF6F6] hover:text-[#FF3A3A] flex items-center gap-1 px-2 py-2 rounded-lg"
        >
          <Phone className="" />
          <span>Leads</span>
        </h1>
        <h1
          onClick={() => setView("employees")}
          className="text-left hover:font-semibold hover:bg-[#FFF6F6] hover:text-[#FF3A3A] flex items-center gap-1 px-2 py-2 rounded-lg"
        >
          <IdCardLanyard className="" />
          <span>Employees</span>
        </h1>
        <h1
          onClick={() => setView("logout")}
          className="text-left hover:font-semibold hover:bg-[#FFF6F6] hover:text-[#FF3A3A] flex items-center gap-1 px-2 py-2 rounded-lg"
        >
          <LogOut className="" />
          <span>Logout</span>
        </h1>
      </div>
    </div>
  );
};

export default SideBar;
