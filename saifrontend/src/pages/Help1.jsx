import React, { useState, useEffect, useContext } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Import contexts when ready
// import { HelpContext } from '../context/HelpContext';
// import { AuthContext } from '../context/AuthContext';

// Fix Leaflet marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapCenter({ position }) {
  const map = useMap();
  
  useEffect(() => {
    if (position) {
      map.flyTo(position, 13);
    }
  }, [position, map]);
  
  return null;
}

function Help1() {
  // Uncomment when contexts ready
  // const { sendRequestData } = useContext(HelpContext);
  // const { userToken, setUserToken } = useContext(AuthContext);

  const [location, setLocation] = useState(null);
  const [typeOfEmergency, setTypeOfEmergency] = useState('');

  const emergencyTypes = [
    { label: 'Flood', value: 'Flood' },
    { label: 'Medical Help', value: 'Medical Help' },
    { label: 'Food and Shelter', value: 'Food and Shelter' }
  ];

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enable location services.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const handleSubmit = async () => {
    if (!typeOfEmergency) {
      alert('Please select type of emergency');
      return;
    }

    if (!location) {
      alert('Location not available');
      return;
    }

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      
      // Mock token - replace with actual context
      // const token = userToken?.token?.access;
      
      const response = await fetch(`${apiEndpoint}/api/help/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          latitude: location.latitude,
          longitude: location.longitude,
          TypeOfEmergency: typeOfEmergency
        })
      });

      if (response.ok) {
        alert('Help request submitted successfully!');
        setTypeOfEmergency('');
      } else {
        alert('Failed to submit help request');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting help request');
    }
  };

  const defaultCenter = [20.5937, 78.9629];
  const mapCenter = location ? [location.latitude, location.longitude] : defaultCenter;

  return (
    <div className="relative w-full h-screen">
      {/* OpenStreetMap */}
      <MapContainer
        center={mapCenter}
        zoom={5}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {location && (
          <>
            <Marker 
              position={[location.latitude, location.longitude]}
              draggable={true}
              eventHandlers={{
                dragend: (e) => {
                  const marker = e.target;
                  const position = marker.getLatLng();
                  setLocation({
                    latitude: position.lat,
                    longitude: position.lng
                  });
                }
              }}
            />
            <MapCenter position={[location.latitude, location.longitude]} />
          </>
        )}
      </MapContainer>

      {/* Location Display */}
      <div className="absolute top-4 left-12 right-12 bg-white rounded-lg shadow-md p-2 z-[1000]">
        <div className="flex items-center gap-2">
          <span className="text-red-500 text-2xl">📍</span>
          {location ? (
            <span className="text-lg">
              {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </span>
          ) : (
            <span className="text-lg">Getting current location...</span>
          )}
        </div>
      </div>

      {/* Emergency Type Dropdown */}
      <div className="absolute bottom-32 left-4 right-4 bg-white rounded-lg shadow-xl p-5 z-[1000]">
        <select
          value={typeOfEmergency}
          onChange={(e) => setTypeOfEmergency(e.target.value)}
          className="w-full p-3 border rounded-lg text-center text-base"
        >
          <option value="">Select type of Emergency</option>
          {emergencyTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="absolute bottom-4 left-12 right-12 h-12 bg-red-500 text-white text-xl font-semibold rounded-lg hover:bg-red-600 disabled:bg-gray-400 z-[1000]"
      >
        Submit
      </button>
    </div>
  );
}

export default Help1;
