import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBell,
  FiHome,
  FiHelpCircle,
  FiUsers,
  FiThumbsUp,
  FiPhone,
  FiLogOut,
  FiAlertCircle
} from 'react-icons/fi';

import { AuthContext } from '../context/AuthContext';

function CustomDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { userInfo, logOut } = useContext(AuthContext);

  const menuItems = [
    { label: 'Notifications', icon: FiBell, path: '/notifications' },
    { label: 'Home', icon: FiHome, path: '/dashboard' },
    { label: 'Help', icon: FiHelpCircle, path: '/help/request' },
    { label: 'Contribute', icon: FiUsers, path: '/contribute/add' },
    { label: "Safety Tips", icon: FiThumbsUp, path: '/safety-tips' },
    { label: 'Emergency Contacts', icon: FiPhone, path: '/emergency-contacts' },
    { label: 'SOS', icon: FiAlertCircle, path: '/sos' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onClose?.();
  };

  const handleLogout = () => {
    logOut();
    navigate('/signin');
    onClose?.();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-indigo-700 h-48 flex flex-col justify-center px-6">
          <img
            src="/images/SIHicon.png"
            alt="Logo"
            className="w-24 h-24 mb-4"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/100';
            }}
          />
          <p className="text-white text-xl">
            Hello, {userInfo?.name || 'Guest'}
          </p>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-t-3xl -mt-4 pt-6 px-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 192px)' }}>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                className="w-full flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <item.icon size={24} />
                <span className="text-base">{item.label}</span>
              </button>
            ))}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition mt-4"
            >
              <FiLogOut size={24} />
              <span className="text-base">Log Out</span>
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}

export default CustomDrawer;
