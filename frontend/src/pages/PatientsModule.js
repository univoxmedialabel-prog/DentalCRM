import React from 'react';
import ModuleShell from '../components/ModuleShell'; // FIX: Was missing
import PatientListPage from './PatientListPage'; // This needs to exist

// Define the menu items specifically for the Patients section
const patientSubMenu = [
    { id: 'list', label: 'Բուժառուների ցանկ' },
    { id: 'appointments', label: 'Այցելություններ' },
    { id: 'plans', label: 'Բուժման պլաններ' },
    { id: 'xray', label: 'Ռենտգեն-կաբինետ' },
    { id: 'insurance', label: 'Ապահովագրություն' },
    { id: 'blacklist', label: 'Սև ցուցակ' },
];

// FIX: This variable was missing
const patientPageComponents = {
    'list': <PatientListPage />,
    // We will add other components here as we build them, for example:
    // 'appointments': <AppointmentsPage />, 
};

// The PatientsModule is now very simple. It just configures the ModuleShell.
function PatientsModule() {
    return (
        <ModuleShell 
            title="Բուժառուներ"
            menuItems={patientSubMenu}
            pageComponents={patientPageComponents}
        />
    );
}

export default PatientsModule; // FIX: This ensures the default export exists.

