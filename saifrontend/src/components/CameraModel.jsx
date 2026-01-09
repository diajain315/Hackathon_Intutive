import React, { useRef, useState } from 'react';

export default function CameraModel() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [previewVisible, setPreviewVisible] = useState(false);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert('Camera access denied: ' + err.message);
    }
  };

  const takePicture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    if (canvas && video) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      
      const imageData = canvas.toDataURL('image/jpeg');
      setCapturedImage(imageData);
      setPreviewVisible(true);
      
      // Stop camera stream
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    }
  };

  const retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    startCamera();
  };

  const savePhoto = () => {
    // Return image data to parent component
    console.log('Photo saved:', capturedImage);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {!stream && !previewVisible ? (
        <button
          onClick={startCamera}
          className="px-8 py-3 bg-indigo-600 text-white font-bold rounded hover:bg-indigo-700"
        >
          Take picture
        </button>
      ) : previewVisible && capturedImage ? (
        <CameraPreview 
          photo={capturedImage} 
          retakePicture={retakePicture}
          savePhoto={savePhoto}
        />
      ) : (
        <div className="relative w-full h-screen">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={takePicture}
              className="w-16 h-16 bg-white rounded-full border-4 border-gray-300 hover:bg-gray-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}

const CameraPreview = ({ photo, retakePicture, savePhoto }) => {
  return (
    <div className="relative w-full h-screen">
      <img src={photo} alt="Captured" className="w-full h-full object-cover" />
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-around bg-gray-700 bg-opacity-75 p-4">
        <button
          onClick={retakePicture}
          className="px-6 py-2 text-white text-xl font-semibold"
        >
          Re-take
        </button>
        <button
          onClick={savePhoto}
          className="px-6 py-2 text-white text-xl font-semibold"
        >
          Save photo
        </button>
      </div>
    </div>
  );
};
