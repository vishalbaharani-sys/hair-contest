
import React, { useState } from 'react';
import { Category, Submission } from '../types';

interface ParticipantViewProps {
  categories: Category[];
  userSubmissions: Submission[];
  onSubmit: (data: { categoryId: string, title: string, images: string[] }) => void;
}

const ParticipantView: React.FC<ParticipantViewProps> = ({ categories, userSubmissions, onSubmit }) => {
  const [selectedCat, setSelectedCat] = useState('');
  const [title, setTitle] = useState('');
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 3) {
      alert('Max 3 images allowed');
      return;
    }
    
    // In a real app, we'd upload to Cloud Storage (S3/GCS). 
    // Here we use local previews for the demo.
    // Fix: Explicitly cast File to Blob to satisfy URL.createObjectURL requirements.
    const newPreviews = files.map(file => URL.createObjectURL(file as Blob));
    setPreviews(newPreviews);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCat || !title || previews.length === 0) return;
    onSubmit({ categoryId: selectedCat, title, images: previews });
    setPreviews([]);
    setTitle('');
    setSelectedCat('');
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold">Your Submissions</h1>
        <p className="text-slate-400 mt-2">Submit your best work. Limit: 1 per category, 3 photos per submission.</p>
      </header>

      {/* Already Submitted */}
      {userSubmissions.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-slate-300">Previous Submissions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userSubmissions.map(sub => (
              <div key={sub.id} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex gap-4">
                <img src={sub.images[0]} className="w-20 h-20 object-cover rounded-lg" alt="" />
                <div>
                  <h4 className="font-bold">{sub.title}</h4>
                  <p className="text-sm text-slate-400">Category: {categories.find(c => c.id === sub.categoryId)?.name}</p>
                  <span className="mt-2 inline-block px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded uppercase font-bold tracking-tighter">Locked</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submission Form */}
      <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <i className="fas fa-upload text-blue-500"></i> New Submission
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Select Category</label>
              <select 
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                required
              >
                <option value="">Choose Category...</option>
                {categories.filter(c => c.isOpen && !userSubmissions.some(s => s.categoryId === c.id)).map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Work Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Moonlight Reflection"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Photos (Min 1, Max 3)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-700 border-dashed rounded-xl hover:border-blue-500/50 transition-colors">
              <div className="space-y-1 text-center">
                <i className="fas fa-images text-4xl text-slate-600 mb-3"></i>
                <div className="flex text-sm text-slate-400">
                  <label className="relative cursor-pointer bg-slate-900 rounded-md font-medium text-blue-500 hover:text-blue-400">
                    <span>Upload files</span>
                    <input type="file" multiple accept="image/*" className="sr-only" onChange={handleFileChange} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
              </div>
            </div>
          </div>

          {previews.length > 0 && (
            <div className="grid grid-cols-3 gap-4">
              {previews.map((src, i) => (
                <div key={i} className="relative aspect-[3/4] rounded-lg overflow-hidden border border-slate-600">
                  <img src={src} className="w-full h-full object-cover" />
                  <div className="absolute top-1 left-1 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold">IMG {i+1}</div>
                </div>
              ))}
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
            Submit Entry <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ParticipantView;
