import React, { useCallback, useRef, useState } from 'react';
import { Upload, Camera, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      onImageSelected(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const startCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please upload a file instead.");
      setShowCamera(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const base64 = canvas.toDataURL('image/jpeg');
        stopCamera();
        onImageSelected(base64);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      {showCamera ? (
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-black">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-96 object-cover transform scale-x-[-1]" 
          />
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
             <button 
              onClick={stopCamera}
              className="p-3 rounded-full bg-red-500/80 text-white hover:bg-red-600 transition-colors backdrop-blur-sm"
            >
              <X size={24} />
            </button>
            <button 
              onClick={capturePhoto}
              className="p-3 rounded-full bg-white/90 text-black hover:bg-white transition-colors backdrop-blur-sm"
            >
              <Camera size={32} />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative group cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 h-64 flex flex-col items-center justify-center gap-4
            ${isDragging 
              ? 'border-blue-500 bg-blue-500/10' 
              : 'border-slate-600 hover:border-blue-400 bg-slate-800/50 hover:bg-slate-800'
            }`}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange} 
          />
          
          <div className="p-4 rounded-full bg-slate-700 group-hover:bg-blue-500/20 transition-colors">
            <Upload className="w-8 h-8 text-blue-400" />
          </div>
          
          <div className="text-center px-4">
            <p className="text-lg font-medium text-slate-200">
              Drop your selfie here, or click to upload
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Supports JPG, PNG, WEBP
            </p>
          </div>

          <div className="absolute bottom-4 right-4" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={startCamera}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium transition-colors border border-slate-600"
            >
              <Camera size={16} />
              Use Camera
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
