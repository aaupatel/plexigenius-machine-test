import React from 'react';

const EmployeeForm = ({onSubmit, onCancel, initialData}) => {
    const [formData, setFormData] = useState({
        company:"",
        email:"",
        phone:"",
        position:"0",
        nol:"50",
        status:"Active"
        })

        useEffect(()=>{
                if (initialData) {
                    setFormData({
                      company: initialData.company || "",
                      email: initialData.email || "",
                      phone: initialData.phone || "",
                      position: initialData.position || "",
                      nol:initialData.nol || "50",
                      status: initialData.status||"Active"
                    });
                }
            },[initialData])
        
            const handleChange = (e)=>{
                const {name, value }= e.target;
                setFormData(prev => ({...prev, [name]:value}))
            }
        
            const handleSubmit = (e)=>{
                e.preventDefault();
                const finalData ={
                    ...formData,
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
          htmlFor="Phone Number"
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
          htmlFor="position"
        >
          Position
        </label>
        <input
          type="text"
          name="position"
          placeholder="position"
          value={formData.position}
          onChange={handleChange}
          // required
          className="w-full p-2 border rounded"
        />
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="username"
        >
          No, of Leads
        </label>
        <input
          type="text"
          name="nol"
          placeholder="nol"
          value={formData.nol}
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
        <div className="space-x-3 pt-4">
          <button
            type="submit"
            className="px-4 py-2 bg-[#FF3A3A] w-full text-white rounded"
          >
            {initialData ? "Update" : "Add"} Lead
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    );
}

export default EmployeeForm;
