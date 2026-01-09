import React, { useContext, useEffect, useState } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

// Import contexts when ready
// import { AuthContext } from '../context/AuthContext';
// import { HelpContext } from '../context/HelpContext';

function Help3() {
  // Uncomment when contexts ready
  // const { getCurrentUserRequestData, userRequestData, deleteRequestData } = useContext(HelpContext);
  // const { userToken, setUserToken } = useContext(AuthContext);

  const [userRequestData, setUserRequestData] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const getCurrentUserRequestData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/help/user/`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUserRequestData(data);
      } else {
        alert('Token expired. Please login again.');
      }
    } catch (error) {
      console.error('Error fetching user requests:', error);
    }
  };

  const deleteRequestData = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/help/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('Request deleted successfully');
        // getCurrentUserRequestData(token);
        // Refresh data
        setUserRequestData(prev => prev.filter(item => item.id !== id));
      } else {
        alert('Failed to delete request');
      }
    } catch (error) {
      console.error('Error deleting request:', error);
    }
  };

  useEffect(() => {
    // getCurrentUserRequestData(userToken?.token?.access);
  }, []);

  const handleRefresh = () => {
    setIsFetching(true);
    // getCurrentUserRequestData(userToken?.token?.access);
    setIsFetching(false);
  };

  const InfoCard = ({ item }) => {
    return (
      <div className="bg-white shadow-md rounded-lg p-4 mb-5 border border-gray-200">
        <p className="mb-2">
          <strong>Type Of Emergency:</strong> {item.TypeOfEmergency}
        </p>
        <p className="mb-2">
          <strong>Created At:</strong> {new Date(item.created_at).toLocaleString()}
        </p>
        <p className="mb-2">
          <strong>Request Status:</strong> {item.RequestStatus}
        </p>
        <p className="mb-4">
          <strong>ID:</strong> {item.id}
        </p>
        
        <div className="flex justify-end">
          <button
            onClick={() => deleteRequestData('token', item.id)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {userRequestData && userRequestData.length > 0 ? (
          <div className="w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                Help Request Raised By You
              </h2>
              <button
                onClick={handleRefresh}
                className="p-2 hover:bg-gray-200 rounded-full"
              >
                <FiRefreshCw size={24} />
              </button>
            </div>

            {/* Request List */}
            <div className="space-y-4">
              {userRequestData.map((item) => (
                <InfoCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No Data Added</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Help3;
