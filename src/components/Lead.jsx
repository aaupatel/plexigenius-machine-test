import { Edit2, Plus, Trash2, UserCircleIcon } from 'lucide-react';
import React, { useState } from 'react';
import Modal from './Modal';
import LeadForm from './LeadForm';

const Lead = ({data, onAddLead, onUpdateLead, onDeleteLead}) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingLead, setEditingLead] = useState(null)

    const handleOpenModal =()=>{
      setEditingLead(null);
      setIsModalOpen(true);
    }

    const handleOpenEditModal = (lead) => {
      setEditingLead(lead);
      setIsModalOpen(true);
    }

    const handleCloseModal = () => {
      setIsModalOpen(false)
      setEditingLead(null)
    }

    const handleFormSubmit = (formData) =>{
      if (formData.id) {
        onUpdateLead(formData)
      } else {
        onAddLead(formData)
      }
      handleCloseModal();
    }

    const handleDelete = (leadId) =>{
      if (window.confirm("Are you Sure you want to delete the lead?")) {
        onDeleteLead(leadId)        
      }
    }

    return (
      <div className="px-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Leads</h1>

          <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingLead ? "Edit Lead" : "Add Lead"}>
            <LeadForm
            onSubmit={handleFormSubmit}
            onCancel={handleCloseModal}
            initialData={editingLead}
            employeeList={data}
            />
          </Modal>
          <button className="flex items-center bg-[#FF3A3A] px-2 py-2 rounded"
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
              <th className="p-2">Tags</th>
              <th className="p-2">Image</th>
              <th className="p-2">Status</th>
              <th className="p-2">Employee</th>
              <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((lead, index) => (
                <tr key={lead.id} className=" hover:bg-gray-100">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2 text-[#FF3A3A] font-medium">
                    {lead.company}
                  </td>
                  <td className="p-2">{lead.email}</td>
                  <td className="p-2">{lead.phone}</td>
                  <td className="p-2">
                    <div className="flex flex-wrap gap-1">
                      {lead.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[#FF3A3A] text-xs font-semibold px-2 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-2">
                    <UserCircleIcon size={24} className="text-gray-400" />
                  </td>
                  <td className="p-2">{lead.status}</td>
                  <td className="p-2">{lead.employees ? lead.employees.join(', ') : 'NA'}</td>
                  <td className="p-2">
                    <div className="flex space-x-2">
                      <button onClick={()=> handleOpenEditModal(lead)} className="text-gray-500 hover:text-blue-500 hover:cursor-pointer">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={()=> handleDelete(lead.id)} className="text-gray-500 hover:text-red-500 hover:cursor-pointer">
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

export default Lead;
