// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

// Create and export the context
export const AuthContext = createContext();

// Custom hook to use AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const register = async ({ email, name, password, password2, contact }) => {
    setLoading(true);

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/user/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name, password, password2, contact })
      });

      const data = await response.json();

      if (data.msg === "Registration Success!") {
        localStorage.setItem('userToken', JSON.stringify(data));
        setUserToken(data);
        alert('Registration successful!');
        return true;
      } else {
        alert('Registration failed: Enter valid data');
        return false;
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert(`Error: ${error}`);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signin = async ({ email, password }) => {
    setLoading(true);

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/user/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.msg === "Login Success!") {
        localStorage.setItem('userToken', JSON.stringify(data));
        setUserToken(data);
        await getUserDetails(data.token.access);
        return true;
      } else {
        alert('Login failed: Enter valid credentials');
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      alert(`Error: ${error}`);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getUserDetails = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/user/profile/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.name) {
        setUserInfo(data);
        localStorage.setItem('userInfo', JSON.stringify(data));
      } else if (data.code === "token_not_valid") {
        logOut();
        alert('Session expired. Please login again.');
        return "Token Expired";
      }
    } catch (error) {
      console.error('getUserDetails error:', error);
      return `Token Expired or Network Issue: ${error}`;
    }
  };

  const isLoggedIn = () => {
    try {
      const tokenData = localStorage.getItem('userToken');
      if (tokenData) {
        const parsed = JSON.parse(tokenData);
        setUserToken(parsed);
        
        if (parsed.token?.access) {
          getUserDetails(parsed.token.access);
        }
      }
    } catch (error) {
      console.error('isLoggedIn error:', error);
    }
  };

  const logOut = () => {
    try {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userInfo');
      setUserToken(null);
      setUserInfo(null);
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        register,
        signin,
        isLoggedIn,
        getUserDetails,
        setUserToken,
        userToken,
        userInfo,
        loading,
        logOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
