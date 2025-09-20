import { Edit2, Trash2 } from 'lucide-react';
import React from 'react';

const Logout = ({ onLogout }) => {
  
  return (
    <div className="fixed inset-0 bg-opacity-50 z-40 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 z-50">
        <div className="flex justify-center items-center border-b pb-3 mb-4">
          <div className="space-x-3 pt-4">
            <h3 className="text-3xl font-semibold text-center text-gray-800 mb-6">
              Are You Sure Want To Log Out?
            </h3>
            <button
              type="submit"
              onClick={onLogout}
              className="px-4 py-2 bg-[#FF3A3A] text-white rounded mb-5"
            >
              Logout
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
