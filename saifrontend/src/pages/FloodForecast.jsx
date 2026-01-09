import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const INDIA_STATES = [
  { abbreviation: "AN", name: "Andaman and Nicobar Islands" },
  { abbreviation: "AP", name: "Andhra Pradesh" },
  { abbreviation: "AR", name: "Arunachal Pradesh" },
  { abbreviation: "AS", name: "Assam" },
  { abbreviation: "BR", name: "Bihar" },
  { abbreviation: "CG", name: "Chandigarh" },
  { abbreviation: "CH", name: "Chhattisgarh" },
  { abbreviation: "DH", name: "Dadra and Nagar Haveli" },
  { abbreviation: "DD", name: "Daman and Diu" },
  { abbreviation: "DL", name: "Delhi" },
  { abbreviation: "GA", name: "Goa" },
  { abbreviation: "GJ", name: "Gujarat" },
  { abbreviation: "HR", name: "Haryana" },
  { abbreviation: "HP", name: "Himachal Pradesh" },
  { abbreviation: "JK", name: "Jammu and Kashmir" },
  { abbreviation: "JH", name: "Jharkhand" },
  { abbreviation: "KA", name: "Karnataka" },
  { abbreviation: "KL", name: "Kerala" },
  { abbreviation: "LD", name: "Lakshadweep" },
  { abbreviation: "MP", name: "Madhya Pradesh" },
  { abbreviation: "MH", name: "Maharashtra" },
  { abbreviation: "MN", name: "Manipur" },
  { abbreviation: "ML", name: "Meghalaya" },
  { abbreviation: "MZ", name: "Mizoram" },
  { abbreviation: "NL", name: "Nagaland" },
  { abbreviation: "OR", name: "Odisha" },
  { abbreviation: "PY", name: "Puducherry" },
  { abbreviation: "PB", name: "Punjab" },
  { abbreviation: "RJ", name: "Rajasthan" },
  { abbreviation: "SK", name: "Sikkim" },
  { abbreviation: "TN", name: "Tamil Nadu" },
  { abbreviation: "TS", name: "Telangana" },
  { abbreviation: "TR", name: "Tripura" },
  { abbreviation: "UP", name: "Uttar Pradesh" },
  { abbreviation: "UK", name: "Uttarakhand" },
  { abbreviation: "WB", name: "West Bengal" }
];

// Custom marker icons for different flood conditions
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [20, 20]
  });
};

function FitBounds({ coords }) {
  const map = useMap();
  
  useEffect(() => {
    if (coords && coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [coords, map]);
  
  return null;
}

function FloodForecast() {
  const [loading, setLoading] = useState(false);
  const [selectedState, setSelectedState] = useState('');
  const [serverResp, setServerResp] = useState(null);
  const [switchIsOn, setSwitchIsOn] = useState(false);

  const fetchData = async (state) => {
    if (!state) return;

    setServerResp(null);
    setLoading(true);

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const endpoint = switchIsOn ? 'forcastmap' : 'forcast';
      const response = await fetch(
        `${apiEndpoint}/api/floodmanagement/${endpoint}/?search=${state}`
      );
      const data = await response.json();
      setServerResp(data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Error fetching flood forecast data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedState) {
      fetchData(selectedState);
    }
  }, [switchIsOn]);

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    fetchData(state);
  };

  const getMarkerColor = (condition) => {
    if (condition === 'Severe') return '#ef4960';
    if (condition === 'Above Normal') return '#e6ff00';
    return '#3c54ff';
  };

  const getRowColor = (resp) => {
    const conditions = [
      resp.Flood_Condition1,
      resp.Flood_Condition2,
      resp.Flood_Condition3,
      resp.Flood_Condition4,
      resp.Flood_Condition5
    ];
    
    if (conditions.includes('Severe')) return 'bg-red-200';
    if (conditions.includes('Above Normal')) return 'bg-yellow-200';
    return 'bg-blue-200';
  };

  const coords = serverResp?.filter(data => 
    data.latitude !== "0.0000000000000000" && 
    data.longitude !== "0.0000000000000000"
  ).map(data => [parseFloat(data.latitude), parseFloat(data.longitude)]) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Controls */}
      <div className="relative z-10 p-4 space-y-3">
        {/* Map View Toggle */}
        <div className="bg-white border rounded-lg p-3 flex justify-between items-center">
          <span className="text-xl font-semibold">MapView</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={switchIsOn}
              onChange={() => setSwitchIsOn(!switchIsOn)}
              disabled={loading}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {/* State Dropdown */}
        <select
          value={selectedState}
          onChange={handleStateChange}
          className="w-full p-3 border rounded-lg bg-white"
        >
          <option value="">Select a State</option>
          {INDIA_STATES.map((state) => (
            <option key={state.abbreviation} value={state.name}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {/* Map View */}
      {switchIsOn && (
        <div className="h-[calc(100vh-200px)] w-full">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {serverResp?.slice(0, 10).map((data, index) => {
              if (data.latitude !== "0.0000000000000000" && data.longitude !== "0.0000000000000000") {
                return (
                  <Marker
                    key={index}
                    position={[parseFloat(data.latitude), parseFloat(data.longitude)]}
                    icon={createCustomIcon(getMarkerColor(data.Flood_Condition1))}
                  >
                    <Popup>
                      <div className="text-sm">
                        <p><strong>Site Name:</strong> {data.Site_Name}</p>
                        <p><strong>River:</strong> {data.River}</p>
                        <p><strong>District:</strong> {data.District}</p>
                        <p><strong>State:</strong> {data.State}</p>
                        <p><strong>Day:</strong> {data.Day1}</p>
                        <p><strong>Flood Condition:</strong> {data.Flood_Condition1}</p>
                      </div>
                    </Popup>
                  </Marker>
                );
              }
              return null;
            })}

            {coords.length > 0 && <FitBounds coords={coords} />}
          </MapContainer>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg z-[1000]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-full" style={{ backgroundColor: '#ef4960' }}></div>
              <span className="text-sm">Flood Condition: Severe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full" style={{ backgroundColor: '#eb9f9f' }}></div>
              <span className="text-sm">Flood Condition: Above Normal</span>
            </div>
          </div>
        </div>
      )}

      {/* Table View */}
      {!switchIsOn && (
        <div className="p-4">
          {loading && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          )}
          
          <div className="overflow-x-auto border rounded-lg">
            <table className="min-w-full bg-white">
              <thead className="bg-blue-50">
                <tr>
                  {['Site Name', 'River', 'District', 'Day', 'Flood Condition', 'Max WL', 'Day', 'Flood Condition', 'Max WL', 'Day', 'Flood Condition', 'Max WL', 'Day', 'Flood Condition', 'Max WL', 'Day', 'Flood Condition', 'Max WL'].map((header, i) => (
                    <th key={i} className="px-4 py-2 text-left text-sm font-semibold border-2 border-blue-200 min-w-[150px]">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {serverResp?.map((resp, index) => (
                  <tr key={index} className={getRowColor(resp)}>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Site_Name}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.River}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.District}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Day1}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Flood_Condition1}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Max_WL1}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Day2}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Flood_Condition2}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Max_WL2}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Day3}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Flood_Condition3}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Max_WL3}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Day4}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Flood_Condition4}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Max_WL4}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Day5}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Flood_Condition5}</td>
                    <td className="px-4 py-2 border-2 border-blue-200">{resp.Max_WL5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default FloodForecast;
