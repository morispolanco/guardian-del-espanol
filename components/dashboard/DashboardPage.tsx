import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { MODULES } from '../../constants';
import ModuleCard from './ModuleCard';
import Button from '../ui/Button';

const DashboardPage: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const getModuleProgress = (moduleId: string) => {
    const progress = currentUser?.progress?.[moduleId];
    if (!progress) return 0;
    
    let completedCount = 0;
    const totalTasks = 2; // Quiz and Written Exercise
    if (progress.quizScore !== undefined) completedCount++;
    if (progress.exerciseCompleted) completedCount++;
    
    return (completedCount / totalTasks) * 100;
  }

  if (!currentUser) {
    return null; // or a loading spinner
  }

  const isDemoUser = currentUser.username === 'demo';
  const allowedDemoModules = ['fonetica', 'morfologia'];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bienvenido, {currentUser.username}</h1>
            <p className="text-gray-500">Explora los módulos y perfecciona tu español</p>
          </div>
          <Button onClick={handleLogout} variant="secondary">Cerrar sesión</Button>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map(module => {
                const isLocked = isDemoUser && !allowedDemoModules.includes(module.id);
                return (
                  <ModuleCard 
                    key={module.id} 
                    module={module}
                    progress={getModuleProgress(module.id)}
                    isLocked={isLocked}
                    onClick={() => navigate(`/module/${module.id}`)}
                  />
                )
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;