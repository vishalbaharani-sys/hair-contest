
import React, { useState } from 'react';
import { Category, Submission } from '../types';
import GalleryViewer from './GalleryViewer';

interface JudgeViewProps {
  categories: Category[];
  submissions: Submission[];
}

const JudgeView: React.FC<JudgeViewProps> = ({ categories, submissions }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categories[0]?.id || null);
  const [viewingSubmission, setViewingSubmission] = useState<Submission | null>(null);

  const filteredSubmissions = submissions.filter(s => s.categoryId === selectedCategory);

  return (
    <div className="p-8">
      <header className="mb-12">
        <h1 className="text-4xl font-light tracking-tighter mb-6">CURATED SUBMISSIONS</h1>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-all border ${
                selectedCategory === cat.id 
                  ? 'bg-white text-slate-900 border-white' 
                  : 'text-slate-400 border-slate-700 hover:border-slate-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </header>

      {filteredSubmissions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <i className="fas fa-camera-retro text-5xl mb-4"></i>
          <p>No submissions found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredSubmissions.map(sub => (
            <div 
              key={sub.id} 
              className="group cursor-pointer"
              onClick={() => setViewingSubmission(sub)}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-slate-800">
                <img 
                  src={sub.images[0]} 
                  alt={sub.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-sm font-bold tracking-widest uppercase">{sub.title}</p>
                  <p className="text-xs text-slate-300">3 Photos • {sub.participantName}</p>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">{sub.title}</h3>
                <p className="text-slate-400 text-sm">{sub.participantName}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {viewingSubmission && (
        <GalleryViewer 
          submission={viewingSubmission} 
          onClose={() => setViewingSubmission(null)} 
        />
      )}
    </div>
  );
};

export default JudgeView;
