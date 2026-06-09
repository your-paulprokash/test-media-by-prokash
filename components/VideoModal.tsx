import React from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string; // This now expects the full <iframe ...> string
  orientation?: 'horizontal' | 'vertical';
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoUrl, orientation = 'horizontal' }) => {
  if (!isOpen || !videoUrl) return null;

  const isVertical = orientation === 'vertical';
  // Adjust sizing based on orientation
  const containerClass = isVertical 
    ? 'w-full max-w-sm h-[80vh]' 
    : 'w-full max-w-5xl aspect-video';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dark Backdrop */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Player Container */}
      <div 
        className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl flex flex-col ${containerClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors border border-white/10 group"
          aria-label="Close video"
        >
          <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>

        {/* The Player - Renders the raw iframe code */}
        {/* We use specific CSS classes to force the injected iframe to be responsive */}
        <div 
          className="w-full h-full bg-black [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:object-cover"
          dangerouslySetInnerHTML={{ __html: videoUrl }}
        />
      </div>
    </div>
  );
};

export default VideoModal;