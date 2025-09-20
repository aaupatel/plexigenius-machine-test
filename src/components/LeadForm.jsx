import React, { useEffect, useState } from 'react';

const LeadForm = ({onSubmit, onCancel, initialData, employeeList}) => {
    const [formData, setFormData] = useState({
        company:"",
        email:"",
        phone:"",
        tags:"",
        status:"",
        employees:[]
    })

    useEffect(()=>{
        if (initialData) {
            setFormData({
              company: initialData.company || "",
              email: initialData.email || "",
              phone: initialData.phone || "",
              tags: initialData.tags ? initialData.tags.join(', ') : '',
              status: initialData.status || "New",
              employees: initialData.employees || {}
            });
        }
    },[initialData])

    const handleChange = (e)=>{
        const {name, value }= e.target;
        setFormData(prev => ({...prev, [name]:value}))
    }

    const handleMultiSelectChange = (e) =>{
        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value)
        setFormData(prev => ({...prev, employees: selectedOptions}))
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        const finalData ={
            ...formData,
            tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
            id:initialData ? initialData.id : undefined,
        }
        onSubmit(finalData);
    }
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="username"
        >
          Company
        </label>
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="email"
        >
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="phone"
        >
          Phone
        </label>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          // required
          className="w-full p-2 border rounded"
        />
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="tag"
        >
          Tag
        </label>
        <input
          type="text"
          name="tags"
          placeholder="tag"
          value={formData.tags}
          onChange={handleChange}
          // required
          className="w-full p-2 border rounded"
        />
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="username"
        >
          Status
        </label>
        <input
          type="text"
          name="status"
          placeholder="Status"
          value={formData.status}
          onChange={handleChange}
          // required
          className="w-full p-2 border rounded"
        />
        <div>
          <label htmlFor="Employee">Employee</label>
          <select
            name="employees"
            multiple
            value={formData.employees}
            onChange={handleMultiSelectChange}
            className="w-full p-2 border rounded"
          >
            {employeeList.map((emp) => (
              <option key={emp.id} value={emp.name}>
                {emp.company}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col space-x-3 gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-[#FF3A3A] w-full text-white rounded"
          >{initialData ? 'Update' : 'Add'} Lead</button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >Cancel</button>
        </div>
      </form>
    );
}

export default LeadForm;
