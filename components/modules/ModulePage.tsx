import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MODULES } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';
import WrittenExercise from './WrittenExercise';
import Quiz from './Quiz';
import { useAuth } from '../../hooks/useAuth';

const ModulePage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const module = MODULES.find(m => m.id === moduleId);
  const isDemoUser = currentUser?.username === 'demo';
  const allowedDemoModules = ['fonetica', 'morfologia'];
  const isLocked = isDemoUser && moduleId && !allowedDemoModules.includes(moduleId);

  useEffect(() => {
    if (isLocked) {
      navigate('/dashboard', { replace: true });
    }
  }, [isLocked, navigate]);
  
  if (!module || isLocked) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Módulo no encontrado o no accesible</h2>
          <Button onClick={() => navigate('/dashboard')} className="mt-4">Volver al panel</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <Button onClick={() => navigate('/dashboard')} variant="secondary" className="mb-4">
            &larr; Volver al panel
          </Button>
          <div className="flex items-center space-x-4">
             <div className="flex-shrink-0">{module.icon}</div>
             <div>
                <h1 className="text-3xl font-bold text-gray-800">{module.title}</h1>
                <p className="text-lg text-gray-600 mt-1">{module.description}</p>
             </div>
          </div>
        </header>

        <div className="space-y-8">
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Píldoras de conocimiento</h2>
              <p className="text-gray-700 mb-4">
                Este módulo se centra en los siguientes conceptos clave. Explora los ejercicios a continuación para poner a prueba tu comprensión.
              </p>
              <ul className="list-disc list-inside space-y-2">
                {module.concepts.map((concept, index) => (
                  <li key={index} className="text-gray-700">{concept}</li>
                ))}
              </ul>
            </div>
          </Card>
          
          <WrittenExercise module={module} />

          <Quiz module={module} />
        </div>
      </div>
    </div>
  );
};

export default ModulePage;