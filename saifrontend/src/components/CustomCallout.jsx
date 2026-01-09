import React from 'react';

export function CustomCrowdCallout({ data }) {
  return (
    <div className="w-full flex flex-col items-center justify-center p-4">
      {data ? (
        <div className="w-full">
          <h3 className="text-2xl font-bold mb-3">
            Category: {data.category}
          </h3>
          <p className="mb-2">
            <strong>Owner:</strong> {data.owner}
          </p>
          <p className="mb-2">
            <strong>Created At:</strong> {new Date(data.created_at).toLocaleString()}
          </p>
          <p className="mb-2">
            <strong>Latitude:</strong> {data.latitude}
          </p>
          <p className="mb-2">
            <strong>Longitude:</strong> {data.longitude}
          </p>
          {data.image && (
            <img
              src={data.image}
              alt="Crowd data"
              className="w-full h-48 object-cover rounded-lg mt-3"
            />
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      )}
    </div>
  );
}

export function CustomHelpCallout({ data }) {
  return (
    <div className="w-full flex flex-col items-center justify-center p-4">
      {data ? (
        <div className="w-full">
          <h3 className="text-2xl font-bold mb-3">
            Category: {data.TypeOfEmergency}
          </h3>
          <p className="mb-2">
            <strong>Owner:</strong> {data.owner}
          </p>
          <p className="mb-2">
            <strong>Created At:</strong> {new Date(data.created_at).toLocaleString()}
          </p>
          <p className="mb-2">
            <strong>Updated At:</strong> {new Date(data.updated_at).toLocaleString()}
          </p>
          <p className="mb-2">
            <strong>Latitude:</strong> {data.latitude}
          </p>
          <p className="mb-2">
            <strong>Longitude:</strong> {data.longitude}
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      )}
    </div>
  );
}

export default CustomCrowdCallout;
