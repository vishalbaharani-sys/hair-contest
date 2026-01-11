
import React from 'react';
import { Category } from '../types';

interface AdminDashboardProps {
  categories: Category[];
  toggleCategory: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ categories, toggleCategory }) => {
  return (
    <div className="p-8">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Control Center</h1>
          <p className="text-slate-400 mt-2">Manage categories, status, and system configuration.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg font-semibold transition-all">
          <i className="fas fa-plus mr-2"></i> New Category
        </button>
      </header>

      <div className="grid gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">{cat.name}</h3>
              <p className="text-slate-400 text-sm">{cat.description}</p>
            </div>
            <div className="flex items-center gap-6">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${cat.isOpen ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {cat.isOpen ? 'Active' : 'Closed'}
              </span>
              <button 
                onClick={() => toggleCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${cat.isOpen ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30' : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'}`}
              >
                {cat.isOpen ? 'Close Submissions' : 'Open Submissions'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
