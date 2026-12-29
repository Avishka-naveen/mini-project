import React, { useState } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { AppContext } from '../../Context/Appcontext';
import { toast } from 'react-toastify';
import { data } from 'react-router-dom';

function ContactSupport({setSupportModelVisible}) {
    const [formData, setFormData] = useState({
        email: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);
    const {backendUrl}=useContext(AppContext)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

           const response=await axios.post(backendUrl+"/api/customer/contactSupport",{email:formData.email,message:formData.message});
           if(response.data.success){
            toast.success(response.data.message)
            setFormData("");
            setSupportModelVisible(false)
           }

       
        } catch (error) {
            console.error(error);
           
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm'>
        
        <div className="min-h-screen  flex items-center justify-center px-4 py-10 sm:py-12">

            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">

                <div className="text-center mb-7 sm:mb-8">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-md">
                        <span className="text-white text-2xl">✉</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Contact Support
                    </h1>

                    <p className="text-sm sm:text-base text-gray-500 mt-2">
                        Have a question or need help? Send us a message.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            required
                            className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Message
                        </label>

                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your issue or question..."
                            rows="6"
                            required
                            maxLength={2000}
                            className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    >
                        {loading ? 'Sending...' : 'Send Message'}
                    </button>


                </form>
                <button onClick={() => setSupportModelVisible(false)}
                    className="w-full bg-red-600 mt-4 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                    Cancel
                </button>
                <p className="text-center text-xs sm:text-sm text-gray-400 mt-6">
                    QuickHire Support Team
                </p>

            </div>
        </div>
        </div>
        </>
      
    );
}

export default ContactSupport;