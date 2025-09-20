import React from 'react';

const Dashboard = ({ leads, employees }) => {
  return (
    <div className="px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        CRM Admin Dashboard
      </h1>
      <p className="text-gray-700 font-base">
        Total number of Subadmin in CRM.
      </p>
      <div className="flex items-center space-x-6 max-w-2xl">
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex-1">
          <h1 className="text-3xl font-bold">Leads</h1>
          <p className="text-gray-700 font-base">
            Total number of leads in CRM.
          </p>
          <h1 className="text-4xl font-bold">{leads}</h1>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex-1">
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="text-gray-700 font-base">
            Total number of employees in CRM.
          </p>
          <h1 className="text-4xl font-bold">{employees}</h1>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
