// import React, { useState, useEffect } from 'react';

// function LiveWeather() {
//   const [coordinates, setCoordinates] = useState(null);
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const getLocation = async () => {
//     if (!navigator.geolocation) {
//       alert('Geolocation is not supported by your browser');
//       setLoading(false);
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const coords = {
//           lat: position.coords.latitude,
//           lon: position.coords.longitude
//         };
//         setCoordinates(coords);
//         await fetchWeatherData(coords);
//       },
//       (error) => {
//         console.error('Error getting location:', error);
//         setLoading(false);
//       }
//     );
//   };

//   const fetchWeatherData = async (coords) => {
//     try {
//       const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
//       const response = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${apiKey}`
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

//   const handleRefresh = () => {
//     if (coordinates) {
//       setLoading(true);
//       fetchWeatherData(coordinates);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
//         <h1 className="text-2xl font-semibold mb-4">LiveWeather</h1>
//         <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       {/* Header */}
//       <button
//         onClick={handleRefresh}
//         className="w-full max-w-2xl mx-auto mb-6 text-2xl font-semibold text-center bg-white rounded-2xl border border-black p-3 hover:bg-gray-50 transition"
//       >
//         {weatherData ? weatherData.name : 'LiveWeather'}
//       </button>

//       {/* Weather Card */}
//       {weatherData && (
//         <div className="max-w-2xl mx-auto bg-indigo-700 bg-opacity-90 rounded-lg p-6 text-white shadow-xl">
//           {/* Temperature */}
//           <div className="text-center mb-6">
//             <p className="text-6xl font-bold">
//               {Math.round(weatherData.main.temp)}°C
//             </p>
//           </div>

//           {/* Details */}
//           <div className="flex items-center justify-between">
//             <div className="space-y-2">
//               <p className="text-lg">
//                 Feels like {Math.round(weatherData.main.feels_like)}°C
//               </p>
//               <p className="text-lg">
//                 Humidity {weatherData.main.humidity}%
//               </p>
//             </div>

//             <div className="flex flex-col items-center">
//               <img
//                 src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
//                 alt="Weather icon"
//                 className="w-24 h-24"
//               />
//               <p className="text-sm capitalize mt-2">
//                 {weatherData.weather[0].description}
//               </p>
//             </div>
//           </div>

//           {/* Additional Info */}
//           <div className="mt-6 pt-6 border-t border-white border-opacity-30 grid grid-cols-2 gap-4">
//             <div>
//               <p className="text-sm opacity-75">Min Temp</p>
//               <p className="text-xl font-semibold">
//                 {Math.round(weatherData.main.temp_min)}°C
//               </p>
//             </div>
//             <div>
//               <p className="text-sm opacity-75">Max Temp</p>
//               <p className="text-xl font-semibold">
//                 {Math.round(weatherData.main.temp_max)}°C
//               </p>
//             </div>
//             <div>
//               <p className="text-sm opacity-75">Wind Speed</p>
//               <p className="text-xl font-semibold">
//                 {weatherData.wind.speed} m/s
//               </p>
//             </div>
//             <div>
//               <p className="text-sm opacity-75">Pressure</p>
//               <p className="text-xl font-semibold">
//                 {weatherData.main.pressure} hPa
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default LiveWeather;
import React, { useState, useEffect } from 'react';
import { FiArrowLeft, FiRefreshCw, FiThermometer, FiWind, FiCloud, FiMapPin } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function LiveWeather() {
  const navigate = useNavigate();
  const [coordinates, setCoordinates] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  // Get user's location
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = { lat: position.coords.latitude, lon: position.coords.longitude };
        setCoordinates(coords);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to get location');
        setLoading(false);
      }
    );
  };

  // Fetch weather
  const fetchWeatherData = async (coords) => {
    if (!coords) return; // prevent fetch if coords not ready
    try {
      setIsFetching(true);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${apiKey}`
      );
      if (response.ok) {
        const data = await response.json();
        setWeatherData(data);
      } else {
        console.error('Failed to fetch weather:', response.status);
      }
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
      setIsFetching(false);
    }
  };

  // Run on mount
  useEffect(() => {
    getLocation();
  }, []);

  // Fetch when coordinates are set & auto-refresh every 5 min
  useEffect(() => {
    if (coordinates) {
      fetchWeatherData(coordinates);
      const interval = setInterval(() => fetchWeatherData(coordinates), 300000); // 5 min
      return () => clearInterval(interval);
    }
  }, [coordinates]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-indigo-700">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white"></div>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-700 text-white gap-4">
        <p className="text-xl">Fetching weather data...</p>
        <button
          onClick={() => fetchWeatherData(coordinates)}
          disabled={!coordinates}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
        >
          <FiRefreshCw /> Retry
        </button>
      </div>
    );
  }

  const { main, weather, wind, name } = weatherData;

  return (
    <div
      className="min-h-screen bg-cover bg-center px-8 py-8"
      style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
    >
      <div className="max-w-3xl mx-auto backdrop-blur-md bg-white/20 rounded-xl shadow-lg p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6 text-white">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <FiArrowLeft /> Back
          </button>

          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FiCloud /> Live Weather
          </h1>

          <button
            onClick={() => fetchWeatherData(coordinates)}
            disabled={isFetching}
            className="p-2 bg-indigo-600 rounded-full hover:bg-indigo-700 text-white disabled:opacity-50"
          >
            <FiRefreshCw size={24} className={isFetching ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Weather Card */}
        <div className="bg-indigo-700 bg-opacity-90 rounded-xl p-6 text-white shadow-xl hover:scale-105 transform transition">
          <div className="text-center mb-6">
            <p className="text-6xl font-bold">{Math.round(main.temp)}°C</p>
            <p className="capitalize text-xl">{weather[0].description}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-center">
            <div className="flex flex-col items-center">
              <FiThermometer size={32} className="mb-1" />
              <p className="text-sm">Feels Like</p>
              <p className="font-semibold">{Math.round(main.feels_like)}°C</p>
            </div>
            <div className="flex flex-col items-center">
              <FiWind size={32} className="mb-1" />
              <p className="text-sm">Wind</p>
              <p className="font-semibold">{wind.speed} m/s</p>
            </div>
            <div className="flex flex-col items-center">
              <FiMapPin size={32} className="mb-1" />
              <p className="text-sm">Location</p>
              <p className="font-semibold">{name}</p>
            </div>
            <div className="flex flex-col items-center">
              <FiCloud size={32} className="mb-1" />
              <p className="text-sm">Pressure</p>
              <p className="font-semibold">{main.pressure} hPa</p>
            </div>
          </div>

          {/* Min & Max Temp */}
          <div className="mt-6 pt-6 border-t border-white border-opacity-30 grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="text-sm opacity-75">Min Temp</p>
              <p className="text-xl font-semibold">{Math.round(main.temp_min)}°C</p>
            </div>
            <div>
              <p className="text-sm opacity-75">Max Temp</p>
              <p className="text-xl font-semibold">{Math.round(main.temp_max)}°C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveWeather;
