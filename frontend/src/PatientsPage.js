import React from 'react';

// Սրանք մեր բուժառուների նախնական, օրինակելի տվյալներն են
const mockPatients = [
  { id: 1, name: 'Արամ Պողոսյան', phone: '093 112233', registrationDate: '01.10.2025', registrationTime: '10:30', dob: '15.05.1988' },
  { id: 2, name: 'Աննա Գրիգորյան', phone: '098 445566', registrationDate: '03.10.2025', registrationTime: '14:00', dob: '22.11.1992' },
  { id: 3, name: 'Կարեն Դավթյան', phone: '055 778899', registrationDate: '05.10.2025', registrationTime: '09:15', dob: '01.07.1975' },
];

function PatientsPage() {
  return (
    <div>
      {/* --- Page Header --- */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">Բուժառուներ</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
          + Ավելացնել բուժառու
        </button>
      </div>

      {/* --- Patients Table --- */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Անուն Ազգանուն</th>
              <th className="py-3 px-6 text-left">Հեռախոսահամար</th>
              <th className="py-3 px-6 text-left">Գրանցման Ամսաթիվ / Ժամ</th>
              <th className="py-3 px-6 text-left">Ծննդյան Թիվ</th>
              <th className="py-3 px-6 text-center">Գործողություններ</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {mockPatients.map((patient) => (
              <tr key={patient.id} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left whitespace-nowrap">
                  <span className="font-medium">{patient.name}</span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span>{patient.phone}</span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span>{patient.registrationDate} / {patient.registrationTime}</span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span>{patient.dob}</span>
                </td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center">
                    <button className="w-8 h-8 rounded-full bg-green-200 text-green-700 hover:bg-green-300 mr-2">✏️</button>
                    <button className="w-8 h-8 rounded-full bg-red-200 text-red-700 hover:bg-red-300">🗑️</button>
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

export default PatientsPage;

