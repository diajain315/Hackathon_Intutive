import React, { useState, useEffect, useContext } from 'react';
import { MapContainer, TileLayer, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Import contexts when ready
// import { CrowdContext } from '../context/CrowdSource';
// import { AuthContext } from '../context/AuthContext';

const RESPONSE = [
  {
    "id": 10,
    "created_at": "2022-08-15T16:03:38.412700Z",
    "latitude": "13.0728973000000000",
    "longitude": "80.2744058000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/flood1.jpeg",
    "description": "Whole Road is flooded .",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 11,
    "created_at": "2022-08-15T16:05:36.264295Z",
    "latitude": "13.0682274000000000",
    "longitude": "80.2684724000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/flood2.jpg",
    "description": "High Water level , so please stay in your houses .",
    "owner": "sameer.borkar.cs@ghrietn.raisoni.net"
  },
  {
    "id": 12,
    "created_at": "2022-08-15T16:07:09.063120Z",
    "latitude": "13.0671028000000000",
    "longitude": "80.2531579000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/flood3.jpg",
    "description": "Advised to stay inside your houses.",
    "owner": "pawan.sharnagate.cs@ghrietn.raisoni.net"
  },
  {
    "id": 13,
    "created_at": "2022-08-15T16:08:23.145522Z",
    "latitude": "13.1009829000000000",
    "longitude": "80.1498089000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/flood4.jpg",
    "description": "floods floods everywhere .",
    "owner": "shraddha@gmail.com"
  },
  {
    "id": 14,
    "created_at": "2022-08-15T16:15:18.932001Z",
    "latitude": "31.4339937000000000",
    "longitude": "76.8471347000000000",
    "category": "Landslide",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/landslide1.jpg",
    "description": "landslide is occured !!!!",
    "owner": "sameer.borkar.cs@ghrietn.raisoni.net"
  },
  {
    "id": 15,
    "created_at": "2022-08-15T16:16:11.872371Z",
    "latitude": "31.2808583000000000",
    "longitude": "76.7374468000000000",
    "category": "Landslide",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/landslide.jpg",
    "description": "landslice",
    "owner": "shraddha@gmail.com"
  },
  {
    "id": 16,
    "created_at": "2022-08-25T10:23:54.391941Z",
    "latitude": "19.0251146000000000",
    "longitude": "72.8505197000000000",
    "category": "Landslide",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/1661423028_19.0251146_72.8505197.jpg.jpg",
    "description": "Landslide",
    "owner": "sameer.borkar.cs@ghrietn.raisoni.net"
  },
  {
    "id": 19,
    "created_at": "2022-08-26T09:03:54.409160Z",
    "latitude": "72.8640619000000000",
    "longitude": "19.0550609000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/flood4_sKXPLMt.jpg",
    "description": "floods",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 20,
    "created_at": "2022-08-26T09:04:56.190206Z",
    "latitude": "19.0561262000000000",
    "longitude": "72.8654565000000000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst.JPG",
    "description": "test",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 21,
    "created_at": "2022-08-26T09:07:30.622339Z",
    "latitude": "19.0581945209909000",
    "longitude": "72.8653713406250000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_InUDl5l.JPG",
    "description": ",",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 22,
    "created_at": "2022-08-26T09:08:09.578295Z",
    "latitude": "19.0581482932697000",
    "longitude": "72.8660267150379000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_yFfOfVx.JPG",
    "description": "",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 23,
    "created_at": "2022-08-26T09:10:54.317575Z",
    "latitude": "19.0581945210118000",
    "longitude": "72.8669559772859000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_hRnJBfh.JPG",
    "description": ".",
    "owner": "pawan.sharnagate.cs@ghrietn.raisoni.net"
  },
  {
    "id": 24,
    "created_at": "2022-08-26T09:15:10.646946Z",
    "latitude": "19.0565857880095000",
    "longitude": "72.8645594588568000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_FF3nHKC.JPG",
    "description": "19.056585788009475, 72.86455945885676",
    "owner": "shraddha@gmail.com"
  },
  {
    "id": 25,
    "created_at": "2022-08-26T09:23:51.762269Z",
    "latitude": "19.0575011035276000",
    "longitude": "72.8651267979135000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_kNbhB5G.JPG",
    "description": "",
    "owner": "sameer.borkar.cs@ghrietn.raisoni.net"
  },
  {
    "id": 26,
    "created_at": "2022-08-26T09:27:15.879329Z",
    "latitude": "19.0590173726822000",
    "longitude": "72.8678265493070000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_EiayB0i.JPG",
    "description": "19.0590173726822, 72.86782654930698",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 27,
    "created_at": "2022-08-26T09:30:15.998772Z",
    "latitude": "19.0594334197169000",
    "longitude": "72.8678656761385000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_xXl4AzD.JPG",
    "description": "19.059433419716893, 72.86786567613848",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 28,
    "created_at": "2022-08-26T09:32:21.773761Z",
    "latitude": "19.0585735880281000",
    "longitude": "72.8668190333959000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_bjv1Sy3.JPG",
    "description": "19.058573588028118, 72.86681903339594",
    "owner": "shantanunimkar19@gmail.com"
  },
  {
    "id": 29,
    "created_at": "2022-08-26T09:35:11.933349Z",
    "latitude": "19.0578339442991000",
    "longitude": "72.8652050515967000",
    "category": "Flood",
    "image": "http://192.168.137.29:8000/media/crowdsourcing/single_ngp-cst_FGAmSV8.JPG",
    "description": "",
    "owner": "sameer.borkar.cs@ghrietn.raisoni.net"
  }
];

function Inundation() {
  const [location, setLocation] = useState(null);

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
        }
      );
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div className="relative w-full h-screen">
      {/* OpenStreetMap with flood zones */}
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Flood zone circles */}
        {RESPONSE.map((data) => (
          <Circle
            key={data.id}
            center={[parseFloat(data.latitude), parseFloat(data.longitude)]}
            radius={50}
            pathOptions={{
              fillColor: '#edd528',
              fillOpacity: 0.6,
              color: '#d4b821',
              weight: 2
            }}
          />
        ))}
      </MapContainer>

      {/* Location Display */}
      <button
        onClick={getCurrentLocation}
        className="absolute top-4 left-4 right-4 bg-white bg-opacity-90 rounded-lg shadow-md p-2 z-[1000] border"
      >
        <div className="flex items-center gap-2">
          <span className="text-red-500 text-2xl">📍</span>
          {location ? (
            <span className="text-lg">
              {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </span>
          ) : (
            <span className="text-lg">Current Location</span>
          )}
        </div>
      </button>
    </div>
  );
}

export default Inundation;
