import React, { useState, useRef, useContext, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map centering
function MapCenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 13);
    }
  }, [position, map]);
  return null;
}

function Contribute01() {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [longitude, setLongitude] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [location, setLocation] = useState(null);
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const fileInputRef = useRef(null);

  const categories = ['Flood', 'Roads', 'Landslide', 'Safehouse'];

  // Get current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          setLocation(coords);
          setLatitude(coords.latitude);
          setLongitude(coords.longitude);
        },
        (error) => {
          alert('Error getting location: ' + error.message);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const handleImageCapture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!category || !description || !latitude || !longitude) {
      alert('Please fill all fields');
      return;
    }

    setIsLoading(true);
    
    const formData = {
      category,
      description,
      latitude: String(latitude),
      longitude: String(longitude),
      image
    };

    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const response = await fetch(`${apiEndpoint}/api/crowdsource/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Data submitted successfully!');
        // Reset form
        setCategory('');
        setDescription('');
        setImage(null);
      } else {
        alert('Submission failed');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const defaultCenter = [20.5937, 78.9629];
  const mapCenter = location ? [location.latitude, location.longitude] : defaultCenter;

  return (
    <div className="relative w-full h-screen">
      {/* OpenStreetMap with Leaflet */}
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
            <Marker position={[location.latitude, location.longitude]} />
            <MapCenter position={[location.latitude, location.longitude]} />
          </>
        )}
      </MapContainer>

      {/* Location Display */}
      <div className="absolute top-4 left-12 right-12 bg-gray-100 rounded-lg shadow-md p-2 z-[1000]">
        <div className="flex items-center gap-2">
          <span className="text-red-500 text-2xl">📍</span>
          {location ? (
            <span className="text-lg">
              {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </span>
          ) : (
            <span className="text-lg">Getting location...</span>
          )}
        </div>
      </div>

      {/* Form Panel */}
      <div className="absolute bottom-20 left-4 right-4 bg-white rounded-lg shadow-xl p-6 z-[1000]">
        {/* Category Dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 mb-4 border rounded-lg text-center"
        >
          <option value="">Select Data Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Description Input */}
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full p-3 mb-4 border rounded-lg text-center"
        />

        {/* Image Upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImageCapture}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full p-3 mb-4 border rounded-lg flex items-center justify-center gap-2"
        >
          {image ? 'Recapture Image' : 'Capture Image 📷'}
        </button>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="absolute bottom-4 left-12 right-12 h-12 bg-red-500 text-white text-xl font-semibold rounded-lg hover:bg-red-600 disabled:bg-gray-400 z-[1000]"
      >
        {isLoading ? 'Submitting...' : 'Submit'}
      </button>
    </div>
  );
}

export default Contribute01;
