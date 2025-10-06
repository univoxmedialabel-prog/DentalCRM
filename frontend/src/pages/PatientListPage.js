import React, { useState, useEffect } from 'react';
import api from '../api'; // <-- ԿԱՐԵՎՈՐ Է: Ներմուծում ենք մեր նոր ստեղծած api.js-ը

// Նոր բուժառու ավելացնելու մոդալ պատուհանը
const AddPatientModal = ({ isOpen, onClose, onSave }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [attendingDoctorId, setAttendingDoctorId] = useState('');
    const [doctors, setDoctors] = useState([]);
    const [error, setError] = useState('');

    // Այս ֆունկցիան կաշխատի, երբ պատուհանը բացվի՝ բժիշկների ցուցակը ստանալու համար
    useEffect(() => {
        if (isOpen) {
            const fetchDoctors = async () => {
                try {
                    // Շուտով մենք կստեղծենք այս endpoint-ը Backend-ում
                    const response = await api.get('/users/doctors'); 
                    setDoctors(response.data);
                } catch (error) {
                    console.error("Error fetching doctors:", error);
                }
            };
            fetchDoctors();
        }
    }, [isOpen]);


    const handleSubmit = async () => {
        if (!firstName || !lastName || !phone) {
            setError('Անուն, Ազգանուն և Հեռախոսահամար դաշտերը պարտադիր են');
            return;
        }
        
        const newPatient = { 
            firstName, 
            lastName, 
            phone, 
            birthDate: birthDate || null,
            attendingDoctorId: attendingDoctorId ? parseInt(attendingDoctorId, 10) : null 
        };
        onSave(newPatient);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Ավելացնել նոր բուժառու</h2>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Անուն"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                    <input
                        type="text"
                        placeholder="Ազգանուն"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                    <input
                        type="text"
                        placeholder="Հեռախոսահամար"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                    <input
                        type="date"
                        placeholder="Ծննդյան ամսաթիվ"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                    {/* Նոր դաշտ՝ բժշկին ընտրելու համար */}
                    <select
                        value={attendingDoctorId}
                        onChange={(e) => setAttendingDoctorId(e.target.value)}
                        className="w-full p-2 border rounded"
                    >
                        <option value="">Ընտրել բժշկին (ոչ պարտադիր)</option>
                        {doctors.map(doctor => (
                            <option key={doctor.id} value={doctor.id}>
                                {doctor.firstName} {doctor.lastName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex justify-end mt-6 space-x-2">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Չեղարկել</button>
                    <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Պահպանել</button>
                </div>
            </div>
        </div>
    );
};


// Բուժառուների ցուցակի հիմնական էջը
function PatientListPage() {
    const [patients, setPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [generalError, setGeneralError] = useState('');
    
    // Այս ֆունկցիան կաշխատի, երբ էջը բացվի՝ բուժառուների ցուցակը ստանալու համար
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await api.get('/patients');
                setPatients(response.data);
            } catch (error) {
                console.error("Error fetching patients:", error);
                setGeneralError('Տվյալները ստանալուց առաջացավ սխալ։');
            }
        };

        fetchPatients();
    }, []); // Դատարկ զանգվածը նշանակում է, որ սա կաշխատի միայն մեկ անգամ՝ էջը բացվելիս

    // Այս ֆունկցիան կաշխատի, երբ մոդալ պատուհանում սեղմենք «Պահպանել»
    const handleSavePatient = async (newPatient) => {
        try {
            const response = await api.post('/patients', newPatient);
            
            // Թարմացնում ենք ցուցակը՝ նորից հարցում անելով սերվերին
            const updatedPatients = await api.get('/patients');
            setPatients(updatedPatients.data);

            setIsModalOpen(false); // Փակում ենք պատուհանը
            setGeneralError(''); // Մաքրում ենք սխալները
        } catch (error) {
            console.error("Error saving patient:", error);
            setGeneralError(error.response?.data?.message || 'Առաջացավ սխալ։');
        }
    };

    return (
        <div className="p-6">
             <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Բուժառուների Ցանկ</h1>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    + Ավելացնել բուժառու
                </button>
            </div>
            {generalError && <p className="text-red-500 mb-4">{generalError}</p>}
            <table className="min-w-full bg-white">
                <thead className="bg-gray-200">
                    <tr>
                        <th className="py-2 px-4 text-left">Անուն Ազգանուն</th>
                        <th className="py-2 px-4 text-left">Հեռախոսահամար</th>
                        <th className="py-2 px-4 text-left">Գրանցման Ամսաթիվ / Ժամ</th>
                        <th className="py-2 px-4 text-left">Ծննդյան Թիվ</th>
                        <th className="py-2 px-4 text-left">Բուժող Բժիշկ</th>
                        <th className="py-2 px-4 text-left">Գործողություններ</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map(patient => (
                        <tr key={patient.id} className="border-b hover:bg-gray-50">
                            <td className="py-2 px-4">{patient.firstName} {patient.lastName}</td>
                            <td className="py-2 px-4">{patient.phone}</td>
                            <td className="py-2 px-4">{new Date(patient.registrationDate).toLocaleDateString()}</td>
                            <td className="py-2 px-4">{patient.birthDate ? new Date(patient.birthDate).toLocaleDateString() : '-'}</td>
                            <td className="py-2 px-4">{patient.attendingDoctor ? `${patient.attendingDoctor.firstName} ${patient.attendingDoctor.lastName}` : 'Նշված չէ'}</td>
                            <td className="py-2 px-4">
                                <button className="text-blue-500 hover:text-blue-700 mr-2">✏️</button>
                                <button className="text-red-500 hover:text-red-700">🗑️</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <AddPatientModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSavePatient}
            />
        </div>
    );
}

export default PatientListPage;

