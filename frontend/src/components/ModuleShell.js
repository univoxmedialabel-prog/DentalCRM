import React, { useState, useEffect } from 'react';

function ModuleShell({ title, menuItems, pageComponents }) {
    // Determine the initial active tab from localStorage or default to the first menu item
    const [activeTab, setActiveTab] = useState(() => {
        const savedTab = localStorage.getItem(`activeTab_${title}`);
        return savedTab || (menuItems.length > 0 ? menuItems[0].id : '');
    });

    // Save the active tab to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem(`activeTab_${title}`, activeTab);
    }, [activeTab, title]);

    const ActiveComponent = pageComponents[activeTab];

    return (
        <div>
            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-800 mb-6">{title}</h1>
            
            {/* Submenu Container with bottom border */}
            <div className="border-b border-gray-200 mb-6">
                 <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-300 ${
                                activeTab === item.id 
                                ? 'bg-white text-blue-600 shadow' 
                                : 'text-gray-600 hover:bg-gray-300'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Render the active component */}
            <div>
                {ActiveComponent ? ActiveComponent : <div>Էջը դեռ ստեղծված չէ։</div>}
            </div>
        </div>
    );
}

export default ModuleShell;

