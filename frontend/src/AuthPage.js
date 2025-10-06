import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api'; // Ներմուծում ենք api օբյեկտը

// --- Login Form Component ---
const LoginForm = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleLogin = async (event) => {
        event.preventDefault();
        setMessage({ text: '', type: '' });

        if (!email || !password) {
            return setMessage({ type: 'error', text: 'Խնդրում ենք լրացնել բոլոր դաշտերը' });
        }

        try {
            const { data } = await api.post('/auth/login', { email, password });
            localStorage.setItem('access_token', data.access_token);
            navigate('/', { replace: true }); // ✅ Ուղղորդում ենք դեպի գլխավոր էջ
        } catch (error) {
            const text = error.response?.data?.message || 'Մուտքի սխալ։';
            setMessage({ type: 'error', text });
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <div className="mb-4">
                <label htmlFor="login-email" className="block text-gray-700 text-sm font-bold mb-2">
                    Էլեկտրոնային հասցե
                </label>
                <input
                    type="email"
                    id="login-email"
                    placeholder="your.email@clinic.am"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div className="mb-6">
                <label htmlFor="login-password" className="block text-gray-700 text-sm font-bold mb-2">
                    Գաղտնաբառ
                </label>
                <input
                    type="password"
                    id="login-password"
                    placeholder="••••••••"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            {message.text && (
                <div className={`mb-4 text-center text-sm font-bold ${message.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>
                    {message.text}
                </div>
            )}
            <div className="flex items-center justify-between">
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                >
                    Մուտք
                </button>
            </div>
        </form>
    );
};

// --- Register Form Component ---
const RegisterForm = ({ onRegisterSuccess }) => {
    const [clinicName, setClinicName] = useState('');
    const [adminName, setAdminName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage({ text: '', type: '' });

        if (!clinicName || !adminName || !email || !password) {
            return setMessage({ type: 'error', text: 'Խնդրում ենք լրացնել բոլոր դաշտերը' });
        }

        try {
            await api.post('/auth/register-clinic', { clinicName, adminName, email, password });
            setMessage({ type: 'success', text: 'Կլինիկան հաջողությամբ գրանցվեց։ Խնդրում ենք անցնել Մուտք բաժին։' });
            if (onRegisterSuccess) setTimeout(() => onRegisterSuccess(), 1200);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Գրանցման սխալ։' });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
             <div className="mb-4">
                <label htmlFor="clinicName" className="block text-gray-700 text-sm font-bold mb-2">
                    Կլինիկայի Անվանումը
                </label>
                <input
                    type="text"
                    id="clinicName"
                    placeholder="Օրինակ՝ Prime Dental Clinic"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                />
            </div>
            <div className="mb-4">
                <label htmlFor="adminName" className="block text-gray-700 text-sm font-bold mb-2">
                    Կլինիկայի ղեկավարի անուն
                </label>
                <input
                    type="text"
                    id="adminName"
                    placeholder="Օրինակ՝ Արամ Արամյան"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                />
            </div>
            <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                    Էլեկտրոնային հասցե
                </label>
                <input
                    type="email"
                    id="email"
                    placeholder="aram@clinic.am"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div className="mb-6">
                <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
                    Գաղտնաբառ
                </label>
                <input
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            {message.text && (
                <div className={`mb-4 text-center text-sm font-bold ${message.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>
                    {message.text}
                </div>
            )}
            <div className="flex items-center justify-between">
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                >
                    Գրանցվել
                </button>
            </div>
        </form>
    );
};

// --- Main AuthPage Component ---
function AuthPage() {
    const [activeTab, setActiveTab] = useState('register');

    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <div className="flex border-b mb-6">
                    <button
                        onClick={() => setActiveTab('register')}
                        className={`w-1/2 py-2 text-center font-bold ${activeTab === 'register' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-500'}`}
                    >
                        Գրանցում
                    </button>
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`w-1/2 py-2 text-center font-bold ${activeTab === 'login' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-500'}`}
                    >
                        Մուտք
                    </button>
                </div>
                {activeTab === 'register'
                    ? <RegisterForm onRegisterSuccess={() => setActiveTab('login')} />
                    : <LoginForm />
                }
            </div>
        </div>
    );
}

export default AuthPage;

