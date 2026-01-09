import React from 'react';
import { useNavigate } from 'react-router-dom';
import Background1 from '../components/Background';

function First() {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Background1 />
      </div>

      {/* Content */}
      <div className="text-center mb-12">
        <h1 className="text-white text-5xl font-bold mb-2">
          SIH Project
        </h1>
        <h2 className="text-white text-5xl font-bold">
          Flood Management
        </h2>
      </div>

      {/* Buttons */}
      <div className="space-y-4 w-full max-w-sm">
        <button
          onClick={() => navigate('/signin')}
          className="w-full px-8 py-3 bg-white text-indigo-700 text-base font-medium rounded-full hover:bg-gray-100 transition shadow-lg"
        >
          Sign in to your Account
        </button>
        
        <button
          onClick={() => navigate('/signup')}
          className="w-full px-8 py-3 bg-white text-indigo-700 text-base font-medium rounded-full hover:bg-gray-100 transition shadow-lg"
        >
          Create New Account
        </button>
      </div>
    </div>
  );
}

export default First;
