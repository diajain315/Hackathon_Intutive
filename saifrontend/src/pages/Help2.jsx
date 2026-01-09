import React, { useRef, useContext, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FiRefreshCw } from 'react-icons/fi';
import 'leaflet/dist/leaflet.css';

// Import contexts when ready
// import { AuthContext } from '../context/AuthContext';
// import { HelpContext } from '../context/HelpContext';
import { CustomHelpCallout } from '../components/CustomCallout';

// Fix Leaflet marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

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

function Help2() {
  // Uncomment when contexts ready
  // const { getRequestData, allRequestData, getRequestDataById } = useContext(HelpContext);
  // const { userToken, setUserToken } = useContext(AuthContext);

  const [allRequestData, setAllRequestData] = useState(null);
  const [markerData, setMarkerData] = useState(null);
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  const getRequestData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/help/`, {
        headers: token ? {
          'Authorization': `Bearer ${token}`
        } : {}
      });
      
      if (response.ok) {
        const data = await response.json();
        setAllRequestData(data);
      } else {
        alert('Token expired. Please login again.');
      }
    } catch (error) {
      console.error('Error fetching help requests:', error);
    }
  };

  const getRequestDataById = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/help/${id}/`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return await response.json();
    } catch (error) {
      console.error('Error fetching marker data:', error);
    }
  };

  useEffect(() => {
    // Load initial data
    getRequestData();
  }, []);

  const handleMarkerClick = async (dataId) => {
    // const data = await getRequestDataById(userToken?.token?.access, dataId);
    // setMarkerData(data);
    setShowBottomSheet(true);
  };

  const handleRefresh = () => {
    // getRequestData(userToken?.token?.access);
    getRequestData();
  };

  const coords = allRequestData?.map(data => [
    parseFloat(data.latitude),
    parseFloat(data.longitude)
  ]) || [];

  return (
    <div className="relative w-full h-screen">
      {/* OpenStreetMap */}
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {allRequestData?.map((data) => (
          <Marker
            key={data.id}
            position={[parseFloat(data.latitude), parseFloat(data.longitude)]}
            eventHandlers={{
              click: () => handleMarkerClick(data.id)
            }}
          />
        ))}

        {coords.length > 0 && <FitBounds coords={coords} />}
      </MapContainer>

      {/* Refresh Button */}
      <button
        onClick={handleRefresh}
        className="absolute top-5 right-5 z-[1000] bg-white p-3 rounded-full shadow-lg hover:bg-gray-100"
      >
        <FiRefreshCw size={24} />
      </button>

      {/* Bottom Sheet */}
      {showBottomSheet && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-[1000] p-6 max-h-[30vh] overflow-y-auto">
          <button
            onClick={() => setShowBottomSheet(false)}
            className="absolute top-2 right-4 text-2xl text-gray-500"
          >
            ×
          </button>
          <CustomHelpCallout data={markerData} />
        </div>
      )}
    </div>
  );
}

export default Help2;
