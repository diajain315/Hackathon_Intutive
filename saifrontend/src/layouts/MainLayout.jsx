import React, { useContext, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { FiMenu, FiBell } from 'react-icons/fi';

import { AuthContext } from '../context/AuthContext';
import CustomDrawer from '../components/CustomDrawer';

// Import all pages
import Dashboard from '../pages/Dashboard';
import Notifications from '../pages/Notifications';
import LiveWeather from '../pages/LiveWeather';
import Inundation from '../pages/Inundation';
import FloodForecast from '../pages/FloodForecast';
import SafetyTips from '../pages/SafetyTips';
import EmergencyContacts from '../pages/EmergencyContacts';
import SOS from '../pages/SOS';
import Help from '../pages/Help';
import Contribute from '../pages/Contribute';
import IMDForecast from '../pages/IMDForecast';

export default function MainLayout() {
  const { getUserDetails, userInfo, userToken } = useContext(AuthContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch user details if not loaded
  useEffect(() => {
    if (!userInfo && userToken?.token?.access) {
      try {
        getUserDetails(userToken.token.access);
      } catch (error) {
        console.error('Error getting user details:', error);
      }
    }
  }, [userToken, userInfo]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-indigo-700 text-white shadow-md fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Menu Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 hover:bg-indigo-600 rounded-lg transition"
          >
            <FiMenu size={24} />
          </button>

          {/* Title */}
          <h1 className="text-xl font-semibold">Flood Management</h1>

          {/* Notification Bell */}
          <button
            onClick={() => navigate('/notifications')}
            className="p-2 hover:bg-indigo-600 rounded-lg transition"
          >
            <FiBell size={24} />
          </button>
        </div>
      </header>

      {/* Drawer */}
      <CustomDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Main Content */}
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/live-weather" element={<LiveWeather />} />
          <Route path="/inundation" element={<Inundation />} />
          <Route path="/flood-forecast" element={<FloodForecast />} />
          <Route path="/imd-forecast" element={<IMDForecast />} />
          <Route path="/safety-tips" element={<SafetyTips />} />
          <Route path="/emergency-contacts" element={<EmergencyContacts />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/help/*" element={<Help />} />
          <Route path="/contribute/*" element={<Contribute />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}
