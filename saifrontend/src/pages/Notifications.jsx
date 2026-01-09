// import React, { useEffect, useState } from 'react';
// import { FiRefreshCw, FiBell } from 'react-icons/fi';

// function Notifications() {
//   const [isFetching, setIsFetching] = useState(false);
//   const [userNotification, setUserNotification] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const getNotification = async () => {
//     try {
//       const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
//       const response = await fetch(`${apiEndpoint}/api/floodmanagement/broadcast/`);
      
//       if (response.ok) {
//         const data = await response.json();
//         setUserNotification(data);
//       } else {
//         console.error('Failed to fetch notifications');
//       }
//     } catch (error) {
//       console.error('Error fetching notifications:', error);
//       alert('Error loading notifications');
//     } finally {
//       setLoading(false);
//       setIsFetching(false);
//     }
//   };

//   useEffect(() => {
//     getNotification();
//   }, []);

//   const handleRefresh = () => {
//     setIsFetching(true);
//     getNotification();
//   };

//   const InfoCard = ({ item }) => {
//     return (
//       <div className="bg-white shadow-md rounded-lg p-4 mb-4 border-l-4 border-indigo-500">
//         <p className="text-lg mb-2">{item.msg}</p>
//         <p className="text-sm text-gray-500">
//           Created at: {new Date(item.created_at).toLocaleString()}
//         </p>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       <div className="max-w-4xl mx-auto">
//         {userNotification && userNotification.length > 0 ? (
//           <div className="w-full">
//             {/* Header */}
//             <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow">
//               <div className="flex items-center gap-3">
//                 <FiBell size={24} className="text-indigo-600" />
//                 <h2 className="text-xl font-semibold">New Notifications</h2>
//               </div>
//               <button
//                 onClick={handleRefresh}
//                 disabled={isFetching}
//                 className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50"
//               >
//                 <FiRefreshCw 
//                   size={24} 
//                   className={isFetching ? 'animate-spin' : ''}
//                 />
//               </button>
//             </div>

//             {/* Notification List */}
//             <div className="space-y-4">
//               {userNotification.map((item) => (
//                 <InfoCard key={item.id} item={item} />
//               ))}
//             </div>
//           </div>
//         ) : (
//           <div className="text-center py-12">
//             <FiBell size={64} className="mx-auto text-gray-400 mb-4" />
//             <p className="text-gray-500 text-lg">No Notifications</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Notifications;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiRefreshCw, FiBell, FiAlertTriangle, FiInfo, FiArrowLeft } from 'react-icons/fi';

function Notifications() {
  const navigate = useNavigate();
  const [isFetching, setIsFetching] = useState(false);
  const [userNotification, setUserNotification] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // Fetch notifications
  const getNotification = async () => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/broadcast/`);
      if (response.ok) {
        const data = await response.json();
        setUserNotification(data);
      } else {
        console.error('Failed to fetch notifications');
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      alert('Error loading notifications');
    } finally {
      setLoading(false);
      setIsFetching(false);
    }
  };

  useEffect(() => {
    getNotification();
  }, []);

  const handleRefresh = () => {
    setIsFetching(true);
    getNotification();
  };

  const filteredNotifications =
    filter === 'All'
      ? userNotification
      : userNotification.filter((item) => item.level === filter);

  const alertCounts = {
    High: userNotification.filter((n) => n.level === 'High').length,
    Moderate: userNotification.filter((n) => n.level === 'Moderate').length,
    Info: userNotification.filter((n) => n.level === 'Info').length,
  };

  const InfoCard = ({ item }) => {
    const getColor = () => {
      if (item.level === 'High') return 'red-500';
      if (item.level === 'Moderate') return 'yellow-500';
      return 'blue-500';
    };

    return (
      <div
        className={`bg-white shadow-md rounded-xl p-4 mb-4 border-l-4 hover:scale-105 transition transform cursor-pointer border-${getColor()}`}
      >
        <div className="flex items-center gap-3 mb-2">
          {item.level === 'High' ? (
            <FiAlertTriangle size={24} className="text-red-500" />
          ) : (
            <FiInfo size={24} className={`text-${getColor()}`} />
          )}
          <p className="text-gray-800 font-medium">{item.msg}</p>
        </div>
        <p className="text-sm text-gray-500">
          Created at: {new Date(item.created_at).toLocaleString()}
        </p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-indigo-700">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white"></div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center px-10 py-8"
      style={{ backgroundImage: `url('/images/signup_signin_bg_img.jpg')` }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6 text-white">
          <h1 className="text-3xl font-bold">Notifications Center</h1>

          <div className="flex items-center gap-4">
            {/* Back Button */}
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 bg-white hover:bg-gray-100 text-indigo-600 px-3 py-2 rounded-lg transition"
            >
              <FiArrowLeft />
              <span>Back</span>
            </button>

            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={isFetching}
              className="p-2 bg-white rounded-full hover:bg-gray-100 disabled:opacity-50"
            >
              <FiRefreshCw
                size={24}
                className={isFetching ? 'animate-spin text-indigo-600' : 'text-indigo-600'}
              />
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white/80 rounded-xl p-4 text-gray-800 shadow-lg hover:scale-105 transform transition">
            <p className="text-lg font-semibold">High Alerts</p>
            <p className="text-3xl font-bold">{alertCounts.High}</p>
          </div>
          <div className="bg-white/80 rounded-xl p-4 text-gray-800 shadow-lg hover:scale-105 transform transition">
            <p className="text-lg font-semibold">Moderate Alerts</p>
            <p className="text-3xl font-bold">{alertCounts.Moderate}</p>
          </div>
          <div className="bg-white/80 rounded-xl p-4 text-gray-800 shadow-lg hover:scale-105 transform transition">
            <p className="text-lg font-semibold">Info Alerts</p>
            <p className="text-3xl font-bold">{alertCounts.Info}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-6">
          {['All', 'High', 'Moderate', 'Info'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilter(lvl)}
              className={`px-4 py-2 rounded-full font-medium hover:scale-105 transform transition
                ${filter === lvl ? 'bg-white text-indigo-700 shadow-md' : 'bg-white/30 text-white'}`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        {filteredNotifications && filteredNotifications.length > 0 ? (
          <div>
            {filteredNotifications.map((item) => (
              <InfoCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white">
            <FiBell size={64} className="mx-auto mb-4" />
            <p className="text-lg">No Notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
