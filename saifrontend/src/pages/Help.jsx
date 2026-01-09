import React, { useState } from 'react';
import { HelpProvider } from '../context/HelpContext';
import Help1 from './Help1';
import Help2 from './Help2';
import Help3 from './Help3';

export default function Help() {
  const [activeTab, setActiveTab] = useState('add');

  const tabs = [
    { id: 'add', label: 'Request Help', component: Help1 },
    { id: 'show', label: 'All Requests', component: Help2 },
    { id: 'your', label: 'Your Requests', component: Help3 },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <HelpProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Tab Navigation */}
        <div className="bg-white shadow-md">
          <div className="flex border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 text-center font-medium transition ${
                  activeTab === tab.id
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </HelpProvider>
  );
}
