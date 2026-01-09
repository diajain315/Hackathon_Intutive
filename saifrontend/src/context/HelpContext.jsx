import React, { createContext, useState } from 'react';

export const HelpContext = createContext();

export const HelpProvider = ({ children }) => {
  const [userRequestData, setUserRequestData] = useState(null);
  const [allRequestData, setAllRequestData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Send help request
  const sendRequestData = async (token, latitude, longitude, TypeOfEmergency) => {
    setIsLoading(true);

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/help/`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          latitude: String(latitude),
          longitude: String(longitude),
          TypeOfEmergency: String(TypeOfEmergency)
        })
      });

      const result = await response.text();
      
      if (response.ok) {
        alert('Help request submitted successfully!');
        return true;
      } else {
        alert(`Response: ${result}`);
        return false;
      }
    } catch (error) {
      console.error('Error sending request:', error);
      alert(`Error: ${error}`);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Get current user's help requests
  const getCurrentUserRequestData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/helplist/`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      setUserRequestData(result);
    } catch (error) {
      console.error('Error fetching user requests:', error);
    }
  };

  // Get all help requests (from all users)
  const getRequestData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/help/`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      setAllRequestData(result);
    } catch (error) {
      console.error('Error fetching all requests:', error);
    }
  };

  // Delete help request by ID
  const deleteRequestData = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/helpdetails/${id}/`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.text();

      if (response.ok && result.length === 0) {
        alert('Request successfully deleted');
        // Refresh user data
        getCurrentUserRequestData(token);
        return true;
      } else {
        alert('Request not deleted');
        return false;
      }
    } catch (error) {
      console.error('Error deleting request:', error);
      alert(`Error: ${error}`);
      return false;
    }
  };

  // Get help request by ID
  const getRequestDataById = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/floodmanagement/helpdetails/${id}/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      console.log('Request data by ID:', result);
      return result;
    } catch (error) {
      console.error('Error fetching request by ID:', error);
      throw error;
    }
  };

  return (
    <HelpContext.Provider
      value={{
        sendRequestData,
        getCurrentUserRequestData,
        getRequestData,
        deleteRequestData,
        getRequestDataById,
        userRequestData,
        allRequestData,
        isLoading
      }}
    >
      {children}
    </HelpContext.Provider>
  );
};
