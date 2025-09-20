import { Edit2, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import Modal from './Modal';
import LeadForm from './LeadForm';

const Employees = ({data, onAddEmployee, onUpdateEmployee, onDeleteEmployee}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
      const [editingEmployee, setEditingEmployee] = useState(null)
  
      const handleOpenModal =()=>{
        setEditingEmployee(null);
        setIsModalOpen(true);
      }
  
      const handleOpenEditModal = (employee) => {
        setEditingEmployee(employee);
        setIsModalOpen(true);
      }
  
      const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingEmployee(null)
      }
  
      const handleFormSubmit = (formData) =>{
        if (formData.id) {
          onUpdateEmployee(formData)
        } else {
          onAddEmployee(formData)
        }
        handleCloseModal();
      }
  
      const handleDelete = (employeeId) =>{
        if (window.confirm("Are you Sure you want to delete the lead?")) {
          onDeleteEmployee(employeeId)        
        }
      }
    return (
      <div className="px-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Employees</h1>

          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            title={editingEmployee ? "Edit Employee" : "Add Employee"}
          >
            <LeadForm
              onSubmit={handleFormSubmit}
              onCancel={handleCloseModal}
              initialData={editingEmployee}
              employeeList={data}
            />
          </Modal>
          <button
            className="flex items-center bg-[#FF3A3A] px-2 py-2 rounded"
            onClick={handleOpenModal}
          >
            <Plus /> Add Lead
          </button>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="border-b to-gray-500 bg-[#FFF6F6]">
              <tr>
              <th className="p-2">Serial No.</th>
              <th className="p-2">Company</th>
              <th className="p-2">Email</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Position</th>
              <th className="p-2">Number of Leads</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((employee, index) => (
                <tr key={employee.id} className=" hover:bg-gray-100">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2 text-[#FF3A3A] font-medium">
                    {employee.company}
                  </td>
                  <td className="p-2">{employee.email}</td>
                  <td className="p-2">{employee.phone}</td>
                  <td className="p-2">{employee.position}</td>
                  <td className="p-2">{employee.nol}</td>
                  <td className="p-2">
                    <span className="px-2 py-1 rounded text-xs font-medium text-[#FF3A3A] border">
                      {employee.status}
                    </span>
                  </td>
                  <td className="p-2">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenEditModal(employee)}
                        className="text-gray-500 hover:text-blue-500 hover:cursor-pointer"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(employee.id)}
                        className="text-gray-500 hover:text-red-500 hover:cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
}

export default Employees;
