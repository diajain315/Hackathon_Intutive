import React, { useState } from 'react';
import { CrowdProvider } from '../context/CrowdContext';
import Contribute01 from '../components/Contribute01';
import Contribute03 from '../components/Contribute03';
import Contribute04 from '../components/Contribute04';

export default function Contribute() {
  const [activeTab, setActiveTab] = useState('add');

  const tabs = [
    { id: 'add', label: 'Add Data', component: Contribute01 },
    { id: 'show', label: 'Show Data', component: Contribute04 },
    { id: 'your', label: 'Your Data', component: Contribute03 },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <CrowdProvider>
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
        <div className="p-4">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </CrowdProvider>
  );
}
