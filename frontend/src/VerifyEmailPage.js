import React, { useState } from 'react';
import axios from 'axios';

// Այս կոմպոնենտը ցուցադրվում է, երբ պետք է հաստատել էլ. փոստը
// onVerifiedSuccess-ը ֆունկցիա է, որը կաշխատի, երբ հաստատումը հաջողվի
const VerifyEmailPage = ({ emailToVerify, onVerifiedSuccess }) => {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsSuccess(false);

    if (!code) {
      setMessage('Խնդրում ենք մուտքագրել հաստատման կոդը');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/auth/verify-email', {
        email: emailToVerify,
        code: code,
      });

      setMessage(response.data.message || 'Էլ. փոստը հաջողությամբ հաստատվեց։');
      setIsSuccess(true);
      
      // Կանչում ենք ծնող կոմպոնենտի ֆունկցիան, որպեսզի նա իմանա հաջողության մասին
      setTimeout(() => {
        onVerifiedSuccess();
      }, 2000); // 2 վայրկյան հետո ցույց տալ մուտքի էջը

    } catch (error) {
      setIsSuccess(false);
      setMessage(error.response?.data?.message || 'Սխալ։ Խնդրում ենք փորձել կրկին։');
    }
  };

  return (
    // Ավելացնում ենք կենտրոնացնող container
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Հաստատեք Ձեր Էլ. Փոստը
            </h1>
            <p className="text-center text-gray-600 mb-8">
                Մենք հաստատման կոդ ենք ուղարկել <span className="font-bold">{emailToVerify}</span> հասցեին։
            </p>

            <form onSubmit={handleSubmit} noValidate>
                {/* Verification Code Input */}
                <div className="mb-4">
                    <label htmlFor="verificationCode" className="block text-gray-700 text-sm font-semibold mb-2">
                        Հաստատման Կոդ
                    </label>
                    <input
                        type="text"
                        id="verificationCode"
                        placeholder="******"
                        className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        required
                    />
                </div>
                
                {/* Հաղորդագրությունների ցուցադրման բլոկ */}
                {message && (
                <div className={`mb-4 text-center text-sm font-bold p-3 rounded-md ${isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message}
                </div>
                )}

                {/* Submit Button */}
                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline w-full transition-colors duration-300"
                    >
                        Հաստատել
                    </button>
                </div>
            </form>
        </div>
    </div>
  );
};

export default VerifyEmailPage;

