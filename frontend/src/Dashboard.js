import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import the new module-level component, not the individual page
import PatientsModule from './pages/PatientsModule'; 

// This will be a map of our main modules
const mainModules = {
  patients: <PatientsModule />,
  // We will add other modules like FinancesModule, WarehouseModule here later
};

const menuItems = [
  { id: 'dashboard', label: 'Գլխավոր' },
  { id: 'patients', label: 'Բուժառուներ' },
  { id: 'schedule', label: 'Օրացույց' },
  { id: 'finances', label: 'Ֆինանսներ' },
  { id: 'warehouse', label: 'Պահեստ' },
];

// This component now decides which main module to show
const RenderPage = ({ page }) => {
  const ModuleComponent = mainModules[page];

  if (ModuleComponent) {
    return ModuleComponent;
  }

  // Fallback for main pages that are not yet created
  return (
    <h1 className="text-4xl font-bold text-gray-800">
      {menuItems.find(item => item.id === page)?.label}
    </h1>
  );
};

function Dashboard() {
  const [activePage, setActivePage] = useState(
    localStorage.getItem('activePage') || 'dashboard'
  );
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('activePage', activePage);
  }, [activePage]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('activePage');
    navigate('/auth');
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 border-b">
          PrimeDental
        </div>
        <nav className="flex-1 mt-4">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActivePage(item.id);
              }}
              className={`block py-3 px-6 text-gray-700 hover:bg-gray-200 transition-colors duration-200 ${
                activePage === item.id ? 'bg-blue-500 text-white hover:bg-blue-600' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Ելք
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <RenderPage page={activePage} />
      </main>
    </div>
  );
}

export default Dashboard;

