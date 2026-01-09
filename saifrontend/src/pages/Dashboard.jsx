// import React, { useContext, useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FiCloud,
//   FiDroplet,
//   FiHome,
//   FiUsers,
//   FiShield,
//   FiPhone,
//   FiAlertCircle,
//   FiThermometer,
//   FiWind
// } from 'react-icons/fi';
// import { WiHumidity, WiBarometer } from 'react-icons/wi';

// // Import context when ready
// // import { AuthContext } from '../context/AuthContext';

// function Dashboard() {
//   const navigate = useNavigate();
  
//   // Uncomment when context ready
//   // const { userInfo } = useContext(AuthContext);
  
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const menuItems = [
//     { id: 'a', label: 'Live Weather', icon: FiCloud, path: '/live-weather' },
//     { id: 'b', label: 'Inundation', icon: FiDroplet, path: '/inundation' },
//     { id: 'c', label: 'Flood Forecast', icon: FiHome, path: '/flood-forecast' },
//     { id: 'd', label: 'Help', icon: FiUsers, path: '/help' },
//     { id: 'e', label: 'Contribute', icon: FiUsers, path: '/contribute' },
//     { id: 'g', label: 'Safety Tips', icon: FiShield, path: '/safety-tips' },
//     { id: 'h', label: 'Emergency Contact', icon: FiPhone, path: '/emergency-contacts' },
//     { id: 'i', label: 'SOS', icon: FiAlertCircle, path: '/sos' },
//   ];

//   const getLocation = async () => {
//     try {
//       if (!navigator.geolocation) {
//         alert('Geolocation is not supported by your browser');
//         return;
//       }

//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const { latitude, longitude } = position.coords;
//           await fetchWeather(latitude, longitude);
//         },
//         (error) => {
//           console.error('Error getting location:', error);
//           // Fallback to default location
//           fetchWeather(20.5937, 78.9629);
//         }
//       );
//     } catch (error) {
//       console.error('Error:', error);
//       setLoading(false);
//     }
//   };

//   const fetchWeather = async (lat, lon) => {
//     try {
//       const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
//       const response = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
//       );

//       if (response.ok) {
//         const data = await response.json();
//         setWeatherData(data);
//       } else {
//         alert('Failed to fetch weather data');
//       }
//     } catch (error) {
//       console.error('Error fetching weather:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getLocation();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-indigo-700">
//         <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-indigo-700 pb-20">
//       {/* Weather Section */}
//       {weatherData && (
//         <div className="text-white p-6">
//           {/* Temperature & Icon */}
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <p className="text-6xl font-bold">
//                 {Math.round(weatherData.main.temp)}°C
//               </p>
//             </div>
//             <div className="flex flex-col items-center">
//               <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center shadow-lg">
//                 <img
//                   src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
//                   alt="Weather icon"
//                   className="w-full h-full"
//                 />
//               </div>
//               <p className="text-sm mt-2 capitalize">
//                 {weatherData.weather[0].description}
//               </p>
//             </div>
//           </div>

//           {/* Location */}
//           <div className="text-center mb-4">
//             <p className="text-2xl font-semibold">{weatherData.name}</p>
//           </div>

//           {/* Divider */}
//           <hr className="border-white border-opacity-50 my-4" />

//           {/* Weather Details */}
//           <div className="space-y-4 mt-6">
//             {/* Min/Max Temp */}
//             <div className="flex justify-around items-center">
//               <div className="flex items-center gap-2">
//                 <FiThermometer size={28} />
//                 <span>Min {Math.round(weatherData.main.temp_min)}°C</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <FiThermometer size={28} />
//                 <span>Max {Math.round(weatherData.main.temp_max)}°C</span>
//               </div>
//             </div>

//             {/* Pressure, Humidity, Wind */}
//             <div className="flex justify-around items-center">
//               <div className="flex flex-col items-center gap-1 min-w-[30%]">
//                 <WiBarometer size={32} />
//                 <span className="text-sm">Pressure</span>
//                 <span className="text-sm">{weatherData.main.pressure}hPa</span>
//               </div>
//               <div className="flex flex-col items-center gap-1 min-w-[30%]">
//                 <WiHumidity size={32} />
//                 <span className="text-sm">Humidity</span>
//                 <span className="text-sm">{weatherData.main.humidity}%</span>
//               </div>
//               <div className="flex flex-col items-center gap-1 min-w-[30%]">
//                 <FiWind size={28} />
//                 <span className="text-sm">Wind</span>
//                 <span className="text-sm">{weatherData.wind.speed}m/s</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Menu Grid - Fixed bottom sheet style */}
//       <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[50vh] overflow-y-auto">
//         <div className="grid grid-cols-2 gap-4 p-6">
//           {menuItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => navigate(item.path)}
//               className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-all hover:scale-105"
//               style={{
//                 boxShadow: '0 4px 20px rgba(79, 54, 233, 0.2)'
//               }}
//             >
//               <item.icon size={40} className="text-gray-800" />
//               <span className="text-sm font-medium text-center">{item.label}</span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FiCloud,
//   FiDroplet,
//   FiHome,
//   FiUsers,
//   FiShield,
//   FiPhone,
//   FiAlertCircle,
//   FiThermometer,
//   FiWind,
//   FiMapPin,
//   FiNavigation,
//   FiBell,
//   FiCheckCircle,
//   FiInfo
// } from 'react-icons/fi';
// import { WiHumidity, WiBarometer } from 'react-icons/wi';

// function Dashboard() {
//   const navigate = useNavigate();
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [floodAlert, setFloodAlert] = useState({
//     active: true,
//     level: 'moderate',
//     message: 'Flood risk detected in your area. Stay alert.'
//   });

//   const menuItems = [
//     { id: 'a', label: 'Live Weather', icon: FiCloud, path: '/live-weather', color: 'from-blue-500 to-cyan-400' },
//     { id: 'b', label: 'Inundation', icon: FiDroplet, path: '/inundation', color: 'from-blue-600 to-indigo-500' },
//     { id: 'c', label: 'Flood Forecast', icon: FiHome, path: '/flood-forecast', color: 'from-orange-500 to-red-400' },
//     { id: 'd', label: 'Help', icon: FiUsers, path: '/help', color: 'from-green-500 to-emerald-400' },
//     { id: 'e', label: 'Contribute', icon: FiUsers, path: '/contribute', color: 'from-purple-500 to-pink-400' },
//     { id: 'f', label: 'Info', icon: FiInfo, path: '#', color: 'from-gray-600 to-gray-400' },
//     { id: 'g', label: 'Safety Tips', icon: FiShield, path: '/safety-tips', color: 'from-yellow-500 to-amber-400' },
//     { id: 'h', label: 'Emergency', icon: FiPhone, path: '/emergency-contacts', color: 'from-red-500 to-rose-400' },
//     { id: 'i', label: 'SOS Alert', icon: FiAlertCircle, path: '/sos', color: 'from-red-600 to-pink-500' }
//   ];

//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       fetchWeather(20.5937, 78.9629);
//       return;
//     }
//     navigator.geolocation.getCurrentPosition(
//       (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
//       () => fetchWeather(20.5937, 78.9629)
//     );
//   };

//   const fetchWeather = async (lat, lon) => {
//     try {
//       const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
//       );
//       const data = await res.json();
//       setWeatherData(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getLocation();
//   }, []);

//   const getWeatherBg = () => {
//     if (!weatherData) return 'from-[#0f172a] to-[#1e293b]';
//     const main = weatherData.weather[0].main.toLowerCase();
//     if (main.includes('rain')) return 'from-slate-800 to-slate-900';
//     if (main.includes('cloud')) return 'from-slate-700 to-slate-800';
//     if (main.includes('clear')) return 'from-sky-800 to-blue-900';
//     if (main.includes('storm')) return 'from-indigo-950 to-purple-900';
//     return 'from-[#0f172a] to-[#1e293b]';
//   };

//   const getFloodAlertColor = () => {
//     switch(floodAlert.level) {
//       case 'low': return 'bg-green-500';
//       case 'moderate': return 'bg-amber-500';
//       case 'high': return 'bg-orange-500';
//       case 'severe': return 'bg-red-600';
//       default: return 'bg-amber-500';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
//         <div className="text-center">
//           <div className="h-16 w-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//           <p className="text-white text-lg font-medium">Loading flood monitoring system...</p>
//           <p className="text-gray-400 text-sm mt-2">Preparing real-time data</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`h-screen w-screen bg-gradient-to-br ${getWeatherBg()} text-white overflow-hidden flex`}>
      
//       {/* Left Panel - Main Content (70%) */}
//       <div className="h-full w-[70%] p-8 flex flex-col gap-6 overflow-hidden">
        
//         {/* Header Section */}
//         <div className="flex justify-between items-start">
//           <div>
//             <div className="flex items-center gap-2 mb-1">
//               <div className="h-2 w-2 bg-cyan-400 rounded-full animate-pulse"></div>
//               <p className="text-sm font-medium text-cyan-300 uppercase tracking-wider">Flood Management System</p>
//             </div>
//             <h1 className="text-3xl font-bold">Flood Early Warning</h1>
//             <p className="text-gray-300 mt-1">Real-time monitoring & emergency coordination</p>
//           </div>
//           <button className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 hover:bg-white/20 transition-all">
//             <FiBell size={22} />
//           </button>
//         </div>

//         {/* Location Card */}
//         <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10 max-w-md">
//           <FiMapPin className="text-cyan-300" size={20} />
//           <div className="flex-1">
//             <p className="text-sm text-gray-300">Current Location</p>
//             <p className="font-medium text-lg">{weatherData?.name || 'Loading...'}</p>
//           </div>
//           <FiNavigation className="text-cyan-300" size={18} />
//         </div>

//         {/* Flood Alert Card */}
//         {floodAlert.active && (
//           <div className={`${getFloodAlertColor()} rounded-2xl p-6 shadow-lg max-w-2xl`}>
//             <div className="flex items-center gap-4">
//               <FiAlertCircle size={28} className="text-white" />
//               <div className="flex-1">
//                 <div className="flex items-center justify-between mb-2">
//                   <p className="font-bold text-xl">Flood Alert: {floodAlert.level.toUpperCase()}</p>
//                   <span className="text-sm bg-white/30 px-4 py-1.5 rounded-full font-semibold">ACTIVE</span>
//                 </div>
//                 <p className="text-base opacity-90">{floodAlert.message}</p>
//                 <div className="flex gap-3 mt-4">
//                   <button className="bg-white/30 hover:bg-white/40 text-sm py-2 px-4 rounded-lg font-medium transition-all">
//                     View Details
//                   </button>
//                   <button className="bg-white text-amber-700 hover:bg-gray-100 text-sm py-2 px-4 rounded-lg font-medium transition-all">
//                     Safety Guidelines
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Weather Dashboard */}
//         {weatherData && (
//           <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl flex-1 overflow-y-auto">
//             <div className="mb-8">
//               <h2 className="text-2xl font-bold mb-2">Weather Dashboard</h2>
//               <p className="text-gray-300">Real-time weather conditions in your area</p>
//             </div>

//             <div className="grid grid-cols-3 gap-6">
//               {/* Main Weather Card */}
//               <div className="col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-6xl font-bold">{Math.round(weatherData.main.temp)}°C</p>
//                     <p className="text-xl capitalize mt-2 font-medium">{weatherData.weather[0].description}</p>
//                     <p className="text-gray-300 mt-4">Feels like {Math.round(weatherData.main.feels_like)}°C</p>
//                   </div>
//                   <img 
//                     src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`} 
//                     alt="weather" 
//                     className="w-40 h-40"
//                   />
//                 </div>
//               </div>

//               {/* Weather Metrics Grid */}
//               <div className="space-y-4">
//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-blue-500/20 rounded-lg">
//                       <FiThermometer size={22} className="text-blue-300" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-300">Temperature</p>
//                       <p className="text-2xl font-bold">{Math.round(weatherData.main.temp)}°C</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-cyan-500/20 rounded-lg">
//                       <WiHumidity size={26} className="text-cyan-300" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-300">Humidity</p>
//                       <p className="text-2xl font-bold">{weatherData.main.humidity}%</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-purple-500/20 rounded-lg">
//                       <FiWind size={22} className="text-purple-300" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-300">Wind Speed</p>
//                       <p className="text-2xl font-bold">{weatherData.wind.speed} m/s</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Additional Stats */}
//               <div className="col-span-3 grid grid-cols-4 gap-4 mt-6">
//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <p className="text-sm text-gray-300 mb-2">Min Temperature</p>
//                   <p className="text-2xl font-bold">{Math.round(weatherData.main.temp_min)}°C</p>
//                 </div>
//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <p className="text-sm text-gray-300 mb-2">Max Temperature</p>
//                   <p className="text-2xl font-bold">{Math.round(weatherData.main.temp_max)}°C</p>
//                 </div>
//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <p className="text-sm text-gray-300 mb-2">Pressure</p>
//                   <p className="text-2xl font-bold">{weatherData.main.pressure} hPa</p>
//                 </div>
//                 <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
//                   <p className="text-sm text-gray-300 mb-2">Visibility</p>
//                   <p className="text-2xl font-bold">{(weatherData.visibility / 1000).toFixed(1)} km</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Right Panel - Navigation (30%) */}
//       <div className="h-full w-[30%] bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-xl border-l border-white/10 flex flex-col p-8">
        
//         {/* Right Panel Header */}
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold mb-2">Quick Actions</h2>
//           <p className="text-gray-300">Access emergency tools and features</p>
//         </div>

//         {/* SOS Emergency Button */}
//         <button 
//           onClick={() => navigate('/sos')}
//           className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all mb-8 flex items-center justify-center gap-3 text-lg"
//         >
//           <FiAlertCircle size={24} />
//           <span>EMERGENCY SOS</span>
//         </button>

//         {/* Module Grid */}
//         <div className="grid grid-cols-2 gap-4 flex-1 overflow-y-auto pr-2">
//           {menuItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => item.path !== '#' && navigate(item.path)}
//               className="bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center gap-3 border border-white/10 hover:border-white/20 transition-all group"
//             >
//               <div className={`p-4 rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}>
//                 <item.icon size={24} className="text-white" />
//               </div>
//               <span className="text-sm font-semibold text-center">{item.label}</span>
//               <div className="h-1 w-8 bg-transparent group-hover:bg-cyan-400 transition-all rounded-full"></div>
//             </button>
//           ))}
//         </div>

//         {/* Status Footer */}
//         <div className="mt-8 pt-6 border-t border-white/10">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
//               <span className="text-sm">System Online</span>
//             </div>
//             <div className="text-right">
//               <p className="text-sm text-gray-300">Last updated</p>
//               <p className="font-semibold">Just now</p>
//             </div>
//           </div>
//           <div className="mt-4 bg-amber-500/20 border border-amber-500/30 rounded-lg p-3">
//             <div className="flex items-center gap-2">
//               <FiCheckCircle size={16} className="text-amber-400" />
//               <span className="text-sm font-medium">Flood Risk: MODERATE</span>
//             </div>
//             <p className="text-xs text-amber-300/80 mt-1">Monitor alerts regularly</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// export default Dashboard;



// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FiCloud,
//   FiDroplet,
//   FiShield,
//   FiPhone,
//   FiAlertTriangle,
//   FiMapPin,
// } from 'react-icons/fi';
// import { WiHumidity, WiWindy } from 'react-icons/wi';

// function Dashboard() {
//   const navigate = useNavigate();
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const menuItems = [
//     { label: 'Live Weather', icon: FiCloud, path: '/live-weather' },
//     { label: 'Flood Forecast', icon: FiDroplet, path: '/flood-forecast' },
//     { label: 'Safety Tips', icon: FiShield, path: '/safety-tips' },
//     { label: 'Emergency', icon: FiPhone, path: '/emergency-contacts' },
//   ];

//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       fetchWeather(20.5937, 78.9629);
//       return;
//     }
//     navigator.geolocation.getCurrentPosition(
//       (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
//       () => fetchWeather(20.5937, 78.9629)
//     );
//   };

//   const fetchWeather = async (lat, lon) => {
//     try {
//       const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
//       );
//       const data = await res.json();
//       setWeatherData(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getLocation();
//   }, []);

//   if (loading) {
//     return (
//       <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
//         <p className="text-gray-600 text-lg">Loading dashboard...</p>
//       </div>
//     );
//   }

//   return (

//     <div className="min-h-screen bg-gradient-to-br bg-white/95 backdrop-blur rounded-2xl shadow-2xl from-blue-50 via-white to-blue-100 p-6">
      
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-800">
//           Flood Monitoring Dashboard
//         </h1>
//         <p className="text-gray-500 mt-1">
//           Real-time weather and flood awareness system
//         </p>
//       </div>

//       {/* Location & Alert */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white rounded-xl p-5 shadow-sm flex items-center gap-4">
//           <FiMapPin className="text-blue-500" size={24} />
//           <div>
//             <p className="text-sm text-gray-500">Current Location</p>
//             <p className="font-semibold text-gray-800">
//               {weatherData?.name || 'Unknown'}
//             </p>
//           </div>
//         </div>

//         <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-center gap-4">
//           <FiAlertTriangle className="text-red-500" size={24} />
//           <p className="text-sm text-red-700">
//             Moderate flood risk detected. Stay alert and follow safety guidelines.
//           </p>
//         </div>
//       </div>

//       {/* Weather Card */}
//       <div className="bg-white rounded-2xl p-6 shadow-sm mb-10">
//         <div className="flex flex-col md:flex-row items-center justify-between">
//           <div>
//             <p className="text-gray-500 text-sm">Current Temperature</p>
//             <p className="text-5xl font-bold text-gray-800 mt-2">
//               {Math.round(weatherData.main.temp)}°C
//             </p>
//             <p className="text-gray-600 capitalize mt-1">
//               {weatherData.weather[0].description}
//             </p>
//           </div>

//           <img
//             src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
//             alt="weather"
//             className="w-32 h-32"
//           />
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
//           <div className="flex items-center gap-3">
//             <WiHumidity size={28} className="text-blue-500" />
//             <div>
//               <p className="text-sm text-gray-500">Humidity</p>
//               <p className="font-semibold">{weatherData.main.humidity}%</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <WiWindy size={28} className="text-blue-500" />
//             <div>
//               <p className="text-sm text-gray-500">Wind Speed</p>
//               <p className="font-semibold">{weatherData.wind.speed} m/s</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <FiCloud size={24} className="text-blue-500" />
//             <div>
//               <p className="text-sm text-gray-500">Clouds</p>
//               <p className="font-semibold">{weatherData.clouds.all}%</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
//         {menuItems.map((item, index) => (
//           <button
//             key={index}
//             onClick={() => navigate(item.path)}
//             className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col items-center gap-3"
//           >
//             <item.icon size={22} className="text-blue-500" />
//             <span className="text-sm font-semibold text-gray-700">
//               {item.label}
//             </span>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;


// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FiCloud,
//   FiDroplet,
//   FiActivity,
//   FiShield,
//   FiUsers,
//   FiPhone,
//   FiMapPin,
//   FiAlertCircle,
//   FiAlertTriangle
// } from 'react-icons/fi';

// function Dashboard() {
//   const navigate = useNavigate();
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Clean modules list, no duplicates
//   const modules = [
//     { label: 'Live Weather', icon: FiCloud, path: '/live-weather' },
//     { label: 'Inundation Map', icon: FiDroplet, path: '/inundation' },
//     { label: 'Flood Forecast', icon: FiActivity, path: '/flood-forecast' },
//     { label: 'Safety Tips', icon: FiShield, path: '/safety-tips' },
//     { label: 'Help Center', icon: FiUsers, path: '/help' },
//     { label: 'Emergency', icon: FiPhone, path: '/emergency-contacts' },
//     { label: 'Contribute', icon: FiUsers, path: '/contribute' },
//     { label: 'SOS', icon: FiAlertCircle, path: '/sos' },
//   ];

//   const getLocation = () => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
//       () => fetchWeather(20.5937, 78.9629) // fallback
//     );
//   };

//   const fetchWeather = async (lat, lon) => {
//     try {
//       const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
//       );
//       const data = await res.json();
//       setWeatherData(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getLocation();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#3b5c9b] text-white">
//         Loading dashboard...
//       </div>
//     );
//   }

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center px-10 py-8"
//       style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
//     >
//       {/* Header */}
//       <div className="text-white mb-8">
//         <h1 className="text-3xl font-bold">Flood Monitoring Dashboard</h1>
//         <p className="text-white/80 mt-1">
//           Real-time flood and weather awareness system
//         </p>
//       </div>

//       {/* Top Cards */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
//         {/* Weather Card */}
//         <div className="bg-[#eef2f7] rounded-2xl p-6 shadow-sm flex justify-between">
//           <div>
//             <div className="flex items-center gap-2 text-gray-600 mb-4">
//               <FiMapPin />
//               <span>{weatherData?.name}</span>
//             </div>
//             <p className="text-4xl font-semibold text-gray-800">
//               {Math.round(weatherData.main.temp)}°C
//             </p>
//             <p className="text-gray-500 capitalize">
//               {weatherData.weather[0].description}
//             </p>

//             <div className="flex gap-6 mt-6 text-sm text-gray-600">
//               <span>Humidity: {weatherData.main.humidity}%</span>
//               <span>Wind: {weatherData.wind.speed} m/s</span>
//             </div>
//           </div>

//           <img
//             src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
//             alt="weather"
//             className="w-20 h-20"
//           />
//         </div>

//         {/* Alert Card */}
//         <div className="bg-[#fff1f1] border border-red-200 rounded-2xl p-6">
//           <div className="flex items-center gap-3 text-red-600 mb-2">
//             <FiAlertTriangle />
//             <h3 className="font-semibold">Flood Alert: Moderate Risk</h3>
//           </div>
//           <p className="text-sm text-red-500">
//             There is a moderate risk of flooding in your area. Stay informed and follow safety guidelines.
//           </p>
//         </div>
//       </div>

//       {/* Modules */}
//       <div>
//         <h2 className="text-white text-lg font-semibold mb-4">System Modules</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {modules.map((item, index) => (
//             <button
//               key={index}
//               onClick={() => navigate(item.path)}
//               className="bg-[#eef2f7] rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-md transition"
//             >
//               <item.icon size={24} className="text-[#3b5c9b]" />
//               <span className="text-sm font-medium text-gray-700">
//                 {item.label}
//               </span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiCloud,
  FiDroplet,
  FiActivity,
  FiShield,
  FiUsers,
  FiPhone,
  FiMapPin,
  FiAlertTriangle,
  FiAlertCircle
} from 'react-icons/fi';

function Dashboard() {
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  const modules = [
    { label: 'Live Weather', icon: FiCloud, path: '/live-weather' },
    { label: 'Inundation Map', icon: FiDroplet, path: '/inundation' },
    { label: 'Flood Forecast', icon: FiActivity, path: '/flood-forecast' },
    { label: 'Safety Tips', icon: FiShield, path: '/safety-tips' },
    { label: 'Help Center', icon: FiUsers, path: '/help' },
    { label: 'Emergency', icon: FiPhone, path: '/emergency-contacts' },
    { label: 'Contribute', icon: FiUsers, path: '/contribute' },
    { label: 'SOS', icon: FiAlertCircle, path: '/sos' },
  ];

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      () => fetchWeather(20.5937, 78.9629) // fallback
    );
  };

  const fetchWeather = async (lat, lon) => {
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const data = await res.json();
      setWeatherData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#3b5c9b] text-white">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center px-10 py-8"
      style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
    >
      {/* Header */}
      <div className="text-white mb-8">
        <h1 className="text-3xl font-bold">Flood Monitoring Dashboard</h1>
        <p className="text-white/80 mt-1">
          Real-time flood and weather awareness system
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

        {/* Weather Card */}
        <div className="bg-[#eef2f7] rounded-2xl p-6 shadow-sm flex justify-between hover:shadow-md transition-shadow duration-300">
          <div>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <FiMapPin />
              <span>{weatherData?.name}</span>
            </div>
            <p className="text-4xl font-semibold text-gray-800">
              {Math.round(weatherData.main.temp)}°C
            </p>
            <p className="text-gray-500 capitalize">
              {weatherData.weather[0].description}
            </p>

            <div className="flex gap-6 mt-6 text-sm text-gray-600">
              <span>{weatherData.main.humidity}% Humidity</span>
              <span>{weatherData.wind.speed} m/s Wind</span>
            </div>
          </div>

          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt="weather"
            className="w-20 h-20 transform transition-transform duration-300 hover:scale-110"
          />
        </div>

        {/* Alert Card */}
        <div className="bg-[#fff1f1] border border-red-200 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 text-red-600 mb-2">
            <FiAlertTriangle />
            <h3 className="font-semibold">Flood Alert: Moderate Risk</h3>
          </div>
          <p className="text-sm text-red-500">
            There is a moderate risk of flooding in your area. Stay informed and follow safety guidelines.
          </p>
        </div>
      </div>

      {/* Modules */}
      <div>
        <h2 className="text-white text-lg font-semibold mb-4">System Modules</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {modules.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="bg-[#eef2f7] rounded-xl p-6 flex flex-col items-center gap-3
                         transform transition-all duration-300 hover:scale-105
                         hover:bg-[#dbe2f1] hover:shadow-lg"
            >
              <div className="transform transition-transform duration-300 hover:-translate-y-1 hover:scale-110">
                <item.icon size={28} className="text-[#3b5c9b]" />
              </div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

