import React, { useState, useRef, useContext, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FiRefreshCw } from 'react-icons/fi';

// You'll need to create/import these contexts
// import { CrowdContext } from '../context/CrowdSource';
// import { AuthContext } from '../context/AuthContext';

// Fix Leaflet marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to fit map bounds to markers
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

function Contribute02() {
  // Uncomment when contexts are ready
  // const { getCrowdData, crowdData, getCrowdDataById } = useContext(CrowdContext);
  // const { userToken } = useContext(AuthContext);

  // Mock data for now
  const [crowdData, setCrowdData] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [markerData, setMarkerData] = useState(null);
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  const getCrowdData = async (token) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/crowdsource/`, {
        headers: token ? {
          'Authorization': `Bearer ${token}`
        } : {}
      });
      const data = await response.json();
      setCrowdData(data);
    } catch (error) {
      console.error('Error fetching crowd data:', error);
    }
  };

  const getCrowdDataById = async (token, id) => {
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/crowdsource/${id}/`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching marker data:', error);
    }
  };

  useEffect(() => {
    getCrowdData();
  }, []);

  const handleMarkerClick = async (dataId) => {
    // const data = await getCrowdDataById(userToken?.token?.access, dataId);
    setSelectedMarker(dataId);
    // setMarkerData(data);
    setShowBottomSheet(true);
  };

  const coords = crowdData?.map(data => [
    parseFloat(data.latitude),
    parseFloat(data.longitude)
  ]) || [];

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {crowdData?.map((data) => (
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
        onClick={() => getCrowdData()}
        className="absolute top-5 right-5 z-[1000] bg-white p-3 rounded-full shadow-lg hover:bg-gray-100"
      >
        <FiRefreshCw size={24} />
      </button>

      {/* Bottom Sheet - using simple slide-up panel */}
      {showBottomSheet && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-[1000] p-6 max-h-[50vh] overflow-y-auto">
          <button
            onClick={() => setShowBottomSheet(false)}
            className="absolute top-2 right-4 text-2xl text-gray-500"
          >
            ×
          </button>
          <div>
            <h3 className="text-xl font-bold mb-2">Marker Details</h3>
            {markerData ? (
              <div>
                <p><strong>Category:</strong> {markerData.category}</p>
                <p><strong>Description:</strong> {markerData.description}</p>
                <p><strong>Location:</strong> {markerData.latitude}, {markerData.longitude}</p>
              </div>
            ) : (
              <p>Loading...</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Contribute02;
