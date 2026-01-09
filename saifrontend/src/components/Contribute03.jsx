import React, { useContext, useEffect, useState } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

// Import contexts when ready
// import { CrowdContext } from '../context/CrowdSource';
// import { AuthContext } from '../context/AuthContext';

function Contribute03() {
  // Uncomment when contexts ready
  // const { userToken, setUserToken } = useContext(AuthContext);
  // const { userCrowdData, getCurrentUserCrowdData, deleteCrowdData } = useContext(CrowdContext);

  const [userCrowdData, setUserCrowdData] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const getCurrentUserCrowdData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsourcelist/`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setUserCrowdData(data);
    } catch (error) {
      console.error('Error fetching user data:', error);
      alert('Token expired. Please login again.');
    }
  };

  const deleteCrowdData = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      await fetch(`${apiEndpoint}/api/crowdsource/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      alert('Data deleted successfully');
      getCurrentUserCrowdData(token);
    } catch (error) {
      console.error('Error deleting data:', error);
    }
  };

  useEffect(() => {
    // getCurrentUserCrowdData(userToken?.token?.access);
  }, []);

  const handleRefresh = () => {
    setIsFetching(true);
    // getCurrentUserCrowdData(userToken?.token?.access);
    setIsFetching(false);
  };

  return (
    <div className="w-full h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            CrowdSource Data Submitted By You
          </h2>
          <button
            onClick={handleRefresh}
            className="p-2 hover:bg-gray-200 rounded-full"
          >
            <FiRefreshCw size={24} />
          </button>
        </div>

        {/* Data List */}
        {userCrowdData && userCrowdData.length > 0 ? (
          <div className="space-y-4">
            {userCrowdData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md p-4 border border-gray-200"
              >
                <p className="mb-2">
                  <strong>Category:</strong> {item.category}
                </p>
                <p className="mb-2">
                  <strong>Created At:</strong> {new Date(item.created_at).toLocaleString()}
                </p>
                <p className="mb-2">
                  <strong>Description:</strong> {item.description}
                </p>
                <p className="mb-4">
                  <strong>ID:</strong> {item.id}
                </p>
                
                <div className="flex justify-end">
                  <button
                    onClick={() => deleteCrowdData('token', item.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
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

export default Contribute03;
