// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// function SignUp() {
//   const navigate = useNavigate();
  
//   // Use context's register and loading
//   const { register, loading } = useContext(AuthContext);
  
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [password2, setPassword2] = useState('');
//   const [contact, setContact] = useState('');

//   const pswdRegEx = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,16}$/;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!name || !email || !password || !password2 || !contact) {
//       alert('Please fill all fields');
//       return;
//     }

//     if (!pswdRegEx.test(password)) {
//       alert('Password must contain at least one symbol, one digit, one uppercase, one lowercase, and be 8-16 characters long');
//       return;
//     }

//     if (password !== password2) {
//       alert('Passwords do not match');
//       return;
//     }

//     // Call register from context
//     const success = await register({ email, name, password, password2, contact });
    
//     if (success) {
//       navigate('/');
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
//           {/* Name Input */}
//           <div className="mb-6 border-b border-gray-300 pb-2">
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Name"
//               className="w-full text-xl p-3 focus:outline-none"
//             />
//           </div>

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
//           <div className="mb-2 border-b border-gray-300 pb-2">
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Password"
//               className="w-full text-xl p-3 focus:outline-none"
//             />
//           </div>

//           {/* Password Validation Message */}
//           {!pswdRegEx.test(password) && password.length > 0 && (
//             <p className="text-red-500 text-sm mb-4">
//               Password should have min one Symbol, one Digit and length 8 to 16
//             </p>
//           )}

//           {/* Confirm Password Input */}
//           <div className="mb-2 border-b border-gray-300 pb-2">
//             <input
//               type="password"
//               value={password2}
//               onChange={(e) => setPassword2(e.target.value)}
//               placeholder="Retype Password"
//               className="w-full text-xl p-3 focus:outline-none"
//             />
//           </div>

//           {/* Password Match Validation */}
//           {password !== password2 && password2.length > 0 && (
//             <p className="text-red-500 text-sm mb-4">
//               Password not match
//             </p>
//           )}

//           {/* Mobile Input */}
//           <div className="mb-8 border-b border-gray-300 pb-2">
//             <input
//               type="tel"
//               value={contact}
//               onChange={(e) => setContact(e.target.value)}
//               placeholder="Mobile"
//               className="w-full text-xl p-3 focus:outline-none"
//             />
//           </div>

//           {/* Register Button */}
//           {loading ? (
//             <div className="flex justify-center py-4">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-black"></div>
//             </div>
//           ) : (
//             <button
//               onClick={handleSubmit}
//               className="w-full bg-black text-white text-2xl py-3 rounded-full hover:bg-gray-800 transition"
//             >
//               Register
//             </button>
//           )}

//           {/* SignIn Link */}
//           <div className="mt-16 text-center">
//             <span className="text-base">Already have an account? </span>
//             <button
//               onClick={() => navigate('/signin')}
//               className="text-base font-bold hover:underline"
//             >
//               SignIn
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SignUp;
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function SignUp() {
  const navigate = useNavigate();
  const { register, loading } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [contact, setContact] = useState('');

  const pswdRegEx =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,16}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !password2 || !contact) {
      alert('Please fill all required fields');
      return;
    }

    if (!pswdRegEx.test(password)) {
      alert(
        'Password must contain uppercase, lowercase, number, symbol and be 8–16 characters long'
      );
      return;
    }

    if (password !== password2) {
      alert('Passwords do not match');
      return;
    }

    const success = await register({
      name,
      email,
      password,
      password2,
      contact,
    });

    // if (success) navigate('/');
    if (success) navigate('/signin');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Card */}
      <div className="relative w-full max-w-lg bg-white/95 backdrop-blur rounded-2xl shadow-2xl px-8 py-10 mx-4">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-[#0B3C5D]">
            Create an Account
          </h1>
          <div className="w-12 h-1 bg-[#0B3C5D] mx-auto my-3 rounded-full"></div>
          <p className="text-sm text-gray-600">
            Register to receive alerts and safety updates
          </p>
        </div>

        {/* Name */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {/* Email */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@email.com"
          autoComplete="email"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {/* Password */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Strong password"
          className="w-full mb-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {!pswdRegEx.test(password) && password.length > 0 && (
          <p className="text-xs text-red-500 mb-3">
            Must include uppercase, lowercase, number, symbol (8–16 chars)
          </p>
        )}

        {/* Confirm Password */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Confirm Password
        </label>
        <input
          type="password"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          placeholder="Re-enter password"
          className="w-full mb-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {password !== password2 && password2.length > 0 && (
          <p className="text-xs text-red-500 mb-3">
            Passwords do not match
          </p>
        )}

        {/* Mobile */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Mobile Number
        </label>
        <input
          type="tel"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="10-digit mobile number"
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-[#0B3C5D] text-white py-3 rounded-lg font-medium hover:bg-[#092E47] transition shadow-md"
        >
          {loading ? 'Creating Account…' : 'Register Securely'}
        </button>

        {/* Footer */}
        <p className="text-sm text-center mt-6 text-gray-600">
          Already registered?{' '}
          <button
            onClick={() => navigate('/signin')}
            className="text-[#0B3C5D] font-semibold hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
