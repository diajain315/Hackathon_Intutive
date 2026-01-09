import React, { createContext, useState } from 'react';

export const CrowdContext = createContext();

export const CrowdProvider = ({ children }) => {
  const [crowdData, setCrowdData] = useState(null);
  const [userCrowdData, setUserCrowdData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get all crowd source data
  const getCrowdData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsource/`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      console.log('Crowd data:', data);
      setCrowdData(data);
    } catch (error) {
      console.error('Error fetching crowd data:', error);
    }
  };

  // Send crowd source data with image
  const sendCrowdData = async (token, longitude, latitude, category, description, imageFile) => {
    setIsLoading(true);

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const fileName = `${Math.floor(Date.now() / 1000)}_${latitude}_${longitude}.jpg`;

      const formData = new FormData();
      formData.append('latitude', String(latitude));
      formData.append('longitude', String(longitude));
      formData.append('description', description);
      formData.append('category', category);
      
      // For web, imageFile is a File object from input
      if (imageFile) {
        formData.append('image', imageFile, fileName);
      }

      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsource/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
          // Don't set Content-Type - browser will set it with boundary for FormData
        },
        body: formData
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Data submitted successfully!\nID: ${result.id}\nCreated at: ${result.created_at}`);
        return true;
      } else {
        alert('Failed to submit data');
        return false;
      }
    } catch (error) {
      console.error('Error sending crowd data:', error);
      alert(`Error: ${error}`);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Get current user's crowd source data
  const getCurrentUserCrowdData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsourcelist/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      setUserCrowdData(result);
    } catch (error) {
      console.error('Error fetching user crowd data:', error);
      alert(`Error: ${error}`);
    }
  };

  // Update crowd data (placeholder)
  const updateCrowdData = () => {
    console.log('updateCrowdData');
  };

  // Delete crowd data by ID
  const deleteCrowdData = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsourcedetails/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('Data successfully deleted');
        // Refresh user data
        getCurrentUserCrowdData(token);
        return true;
      } else {
        alert('Failed to delete data');
        return false;
      }
    } catch (error) {
      console.error('Error deleting crowd data:', error);
      alert(`Error: ${error}`);
      return false;
    }
  };

  // Get crowd data by ID
  const getCrowdDataById = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/crowdsourcedetails/${id}/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      console.log('Crowd data by ID:', result);
      return result;
    } catch (error) {
      console.error('Error fetching crowd data by ID:', error);
      throw error;
    }
  };

  return (
    <CrowdContext.Provider
      value={{
        crowdData,
        getCrowdData,
        sendCrowdData,
        updateCrowdData,
        deleteCrowdData,
        getCrowdDataById,
        getCurrentUserCrowdData,
        userCrowdData,
        isLoading
      }}
    >
      {children}
    </CrowdContext.Provider>
  );
};
