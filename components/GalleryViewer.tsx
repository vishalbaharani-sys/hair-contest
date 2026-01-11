
import React, { useState, useEffect } from 'react';
import { Submission } from '../types';

interface GalleryViewerProps {
  submission: Submission;
  onClose: () => void;
}

const GalleryViewer: React.FC<GalleryViewerProps> = ({ submission, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % submission.images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + submission.images.length) % submission.images.length);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-4">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl hover:text-gray-400 transition-colors"
      >
        <i className="fas fa-times"></i>
      </button>

      <div className="w-full max-w-6xl flex items-center justify-between">
        <button onClick={prev} className="p-4 text-white text-4xl hover:bg-white/10 rounded-full transition-all">
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="flex-1 flex flex-col items-center">
          <img 
            src={submission.images[currentIndex]} 
            alt={submission.title}
            className="max-h-[80vh] w-auto shadow-2xl rounded-sm object-contain"
          />
          <div className="mt-8 text-center">
            <h2 className="text-xl font-bold tracking-widest uppercase">{submission.title}</h2>
            <p className="text-gray-400 mt-1">Artist: {submission.participantName}</p>
            <div className="flex gap-2 mt-4 justify-center">
              {submission.images.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1 w-8 rounded-full transition-all ${idx === currentIndex ? 'bg-white' : 'bg-gray-700'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <button onClick={next} className="p-4 text-white text-4xl hover:bg-white/10 rounded-full transition-all">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default GalleryViewer;
