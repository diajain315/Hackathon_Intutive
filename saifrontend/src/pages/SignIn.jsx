// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiEye, FiEyeOff } from 'react-icons/fi';
// import { AuthContext } from '../context/AuthContext';

// function SignIn() {
//   const navigate = useNavigate();
  
//   // Use context's signin and loading
//   const { signin, loading } = useContext(AuthContext);
  
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [hidePassword, setHidePassword] = useState(true);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!email || !password) {
//       alert('Please fill all fields');
//       return;
//     }
    
//     // Call signin from context
//     const success = await signin({ email, password });
    
//     if (success) {
//       navigate('/');
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       handleSubmit(e);
//     }
//   };

//   return (
//     <div 
//       className="min-h-screen flex items-end bg-cover bg-center"
//       style={{
//         backgroundImage: `url('/images/signup_signin_bg_img.jpg')`,
//       }}
//     >
//       {/* Bottom Card */}
//       <div className="w-full bg-white rounded-t-[50px] pt-12 pb-8 px-6 min-h-[60vh]">
//         <div className="max-w-md mx-auto">
//           {/* Email Input */}
//           <div className="mb-6 border-b border-gray-300 pb-2">
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Email"
//               className="w-full text-xl p-3 focus:outline-none"
//               autoComplete="email"
//             />
//           </div>

//           {/* Password Input */}
//           <div className="mb-8 border-b border-gray-300 pb-2 flex items-center">
//             <input
//               type={hidePassword ? 'password' : 'text'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               onKeyPress={handleKeyPress}
//               placeholder="Password"
//               className="flex-1 text-xl p-3 focus:outline-none"
//               autoComplete="current-password"
//             />
//             <button
//               onClick={() => setHidePassword(!hidePassword)}
//               className="p-2"
//               type="button"
//             >
//               {hidePassword ? <FiEyeOff size={24} /> : <FiEye size={24} />}
//             </button>
//           </div>

//           {/* Login Button */}
//           {loading ? (
//             <div className="flex justify-center py-4">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-black"></div>
//             </div>
//           ) : (
//             <button
//               onClick={handleSubmit}
//               className="w-full bg-black text-white text-2xl py-3 rounded-full hover:bg-gray-800 transition"
//             >
//               Login
//             </button>
//           )}

//           {/* Register Link */}
//           <div className="mt-16 text-center">
//             <span className="text-base">Don't have account? </span>
//             <button
//               onClick={() => navigate('/signup')}
//               className="text-base font-bold hover:underline"
//             >
//               Register
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

function SignIn() {
  const navigate = useNavigate();
  const { signin, loading } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    const success = await signin({ email, password });
    if (success) navigate('/');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit(e);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Card */}
      <div className="relative w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl px-8 py-10 mx-4">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-[#0B3C5D] tracking-wide">
            Flood Early Warning System
          </h1>

          <div className="w-12 h-1 bg-[#0B3C5D] mx-auto my-3 rounded-full"></div>

          <p className="text-sm text-gray-600 leading-relaxed">
            Secure access for citizens and emergency authorities
          </p>
        </div>

        {/* Email */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {/* Password */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg mb-6 focus-within:ring-2 focus-within:ring-blue-300">
          <input
            type={hidePassword ? 'password' : 'text'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-4 py-3 outline-none rounded-l-lg"
          />
          <button
            type="button"
            onClick={() => setHidePassword(!hidePassword)}
            className="px-4 text-gray-600 hover:text-black"
          >
            {hidePassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-[#0B3C5D] text-white py-3 rounded-lg font-medium hover:bg-[#092E47] transition shadow-md"
        >
          {loading ? 'Signing In…' : 'Sign In Securely'}
        </button>

        {/* Footer */}
        <p className="text-sm text-center mt-6 text-gray-600">
          New user?{' '}
          <button
            onClick={() => navigate('/signup')}
            className="text-[#0B3C5D] font-semibold hover:underline"
          >
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
