import { useState } from 'react'
import Dashboard from './components/Dashboard'
import SideBar from './components/SideBar'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Lead from './components/Lead'
import { leadsData } from './data/leads'
import { employeesData } from './data/employees'
import Employees from './components/Employees'
import Logout from './components/Logout'

function App() {
  const [isLoggedIn, SetLoggedIn] = useState(false);
  const [currentView, SetCurrentView] = useState('dashboard');

  const [leads, setLeads] = useState(leadsData);
  const [employees, setEmployees] = useState(employeesData);

  const addLead = (newLead) =>{
    const newId = leads.length > 0 ? Math.max(...leads.map(l => l.id)) + 1 : 1;
    setLeads(prev => [...prev, {...newLead, id: newId}]);
  }

  const addEmployee = (newEmployee) => {
    const newId = employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 1;
    setEmployees((prev) => [...prev, { ...newEmployee, id: newId }]);
  }

  const updateLead = (updateLead) => {
    setLeads(prev => prev.map(lead => (lead.id === updateLead.id ? updateLead : lead)))
  }

  const updateEmployee = (updateEmployee) => {
    setEmployees((prev) => prev.map((emp) => (emp.id === updateEmployee.id ? updateEmployee : emp))
    );
  };

  const deleteLead = (leadId) => {
    setLeads(prev => prev.filter(lead => lead.id !== leadId));
  }

  const deleteEmployee = (employeeId) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== employeeId));
  };

  const handleLogin = () => {
    SetLoggedIn(true);
  }

  const handleLogout =()=>{
    SetLoggedIn(false)
    setView("dashboard");
  }

  const setView = (view) => {
    if (view == 'login') {
      SetLoggedIn(false)
      SetCurrentView('dashboard');
    } else {
      SetCurrentView(view)
    }
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  const renderview = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard leads={leads.length} employees={employees.length}/>;
      case 'leads':
        return <Lead data={leads}
        onAddLead={addLead}
        onUpdateLead={updateLead}
        onDeleteLead={deleteLead}
        />;
      case 'employees':
        return <Employees data={employees}
        onAddEmployee={addEmployee}
        onUpdateEmployee={updateEmployee}
        onDeleteEmployee={deleteEmployee}
        />
      case 'logout':
        return <Logout onLogout={handleLogout} />;
      default:
        return (
          <Dashboard
            leads={leads.length}
            employees={employees.length}
          />
        );
    }
  }
  return (
    <div className='flex bg-white'>
      <SideBar setView={setView} current={currentView}/>
      <main className='flex-1'>
        <div><Navbar/></div>
        {renderview()}
      </main>
    </div>
  );
}

export default App
