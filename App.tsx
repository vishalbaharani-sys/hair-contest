
import React, { useState } from 'react';
import { User, UserRole, Category, Submission } from './types';
import { MOCK_CATEGORIES, MOCK_SUBMISSIONS } from './constants';
import JudgeView from './components/JudgeView';
import AdminDashboard from './components/AdminDashboard';
import ParticipantView from './components/ParticipantView';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [submissions, setSubmissions] = useState<Submission[]>(MOCK_SUBMISSIONS);

  const loginAs = (role: UserRole) => {
    const user: User = {
      id: role === UserRole.PARTICIPANT ? 'user-part' : 'user-other',
      name: role.charAt(0) + role.slice(1).toLowerCase() + ' User',
      email: `${role.toLowerCase()}@contest.pro`,
      role
    };
    setCurrentUser(user);
  };

  const handleToggleCategory = (id: string) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, isOpen: !c.isOpen } : c));
  };

  const handleNewSubmission = (data: { categoryId: string, title: string, images: string[] }) => {
    if (!currentUser) return;
    const newSub: Submission = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      participantName: currentUser.name,
      categoryId: data.categoryId,
      title: data.title,
      images: data.images,
      submittedAt: new Date().toISOString()
    };
    setSubmissions(prev => [...prev, newSub]);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/20">
              <i className="fas fa-scissors text-3xl text-white"></i>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">HAIR CONTEST PRO</h1>
            <p className="text-slate-400 mt-3 text-lg">Elite photography platform for professional stylists.</p>
          </div>

          <div className="grid gap-4">
            <button 
              onClick={() => loginAs(UserRole.JUDGE)}
              className="group bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-5 rounded-2xl text-left transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                  <i className="fas fa-gavel"></i>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Enter as Judge</h3>
                  <p className="text-slate-500 text-sm">Review submissions in high-resolution.</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => loginAs(UserRole.PARTICIPANT)}
              className="group bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-5 rounded-2xl text-left transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <i className="fas fa-user-plus"></i>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Enter as Participant</h3>
                  <p className="text-slate-500 text-sm">Upload your work and manage entries.</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => loginAs(UserRole.ADMIN)}
              className="group bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-5 rounded-2xl text-left transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  <i className="fas fa-shield-halved"></i>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Administrator</h3>
                  <p className="text-slate-500 text-sm">Configure categories and users.</p>
                </div>
              </div>
            </button>
          </div>
          
          <p className="mt-12 text-slate-600 text-xs tracking-widest uppercase font-semibold">Private & Secure Portal</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold tracking-tight text-xl">
            <span className="text-blue-500"><i className="fas fa-scissors"></i></span>
            HCP <span className="text-slate-500 font-light">CONTEST</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs text-slate-500 uppercase tracking-tighter font-bold">{currentUser.role}</p>
              <p className="text-sm font-medium">{currentUser.name}</p>
            </div>
            <button 
              onClick={() => setCurrentUser(null)}
              className="text-slate-400 hover:text-white px-3 py-2 rounded-lg transition-colors"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto">
        {currentUser.role === UserRole.ADMIN && (
          <AdminDashboard categories={categories} toggleCategory={handleToggleCategory} />
        )}
        {currentUser.role === UserRole.JUDGE && (
          <JudgeView categories={categories} submissions={submissions} />
        )}
        {currentUser.role === UserRole.PARTICIPANT && (
          <ParticipantView 
            categories={categories} 
            userSubmissions={submissions.filter(s => s.userId === currentUser.id)}
            onSubmit={handleNewSubmission}
          />
        )}
      </main>

      <footer className="py-6 border-t border-slate-900 text-center text-slate-600 text-xs">
        &copy; 2023 Hair Contest Pro Platform • Built for Visual Excellence
      </footer>
    </div>
  );
};

export default App;
