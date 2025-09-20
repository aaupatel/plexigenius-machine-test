import { LucideX } from 'lucide-react';
import React from 'react';

const Modal = ({isOpen, onClose, title, children}) => {
    if (!isOpen) {
        return null
    }
    return (
      <div
        className="fixed inset-0 bg-opacity-50 z-40 flex justify-center items-center"
      >
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 z-50"
        >
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
            <button
              className="text-gray-500 hover:text-gray-800"
              onClick={()=> isOpen}
            >
            </button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    );
}

export default Modal;
