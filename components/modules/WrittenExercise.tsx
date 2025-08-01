import React, { useState, useEffect, useCallback } from 'react';
import { Module } from '../../types';
import { generateWrittenExercise, validateWrittenExercise } from '../../services/geminiService';
import { useAuth } from '../../hooks/useAuth';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';

interface WrittenExerciseProps {
  module: Module;
}

const WrittenExercise: React.FC<WrittenExerciseProps> = ({ module }) => {
  const [exerciseText, setExerciseText] = useState('');
  const [correction, setCorrection] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [isCurrentExerciseDone, setIsCurrentExerciseDone] = useState(false);
  const { currentUser, updateUserProgress } = useAuth();
  
  const isModuleMarkedAsComplete = currentUser?.progress?.[module.id]?.exerciseCompleted;

  const getNewExercise = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setFeedback('');
    setCorrection('');
    setIsCurrentExerciseDone(false);
    try {
      const text = await generateWrittenExercise(module.topic);
      setExerciseText(text);
      setCorrection(text);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [module.topic]);

  useEffect(() => {
    getNewExercise();
  }, [getNewExercise]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setFeedback('');
    try {
      let validationFeedback = await validateWrittenExercise(exerciseText, correction);
      
      validationFeedback = validationFeedback.replace(/^\s*\*\s/gm, '- ');
      validationFeedback = validationFeedback.replace(/[*#]/g, '');

      setFeedback(validationFeedback);
      setIsCurrentExerciseDone(true);
      if (!isModuleMarkedAsComplete) {
        updateUserProgress(module.id, { exerciseCompleted: true });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-2">Ejercicio escrito</h2>
        <p className="text-gray-600 mb-4">Corrige el siguiente párrafo. Presta atención a los errores relacionados con {module.topic.toLowerCase()}.</p>

        {isLoading && <Spinner />}
        {error && !isLoading && <p className="text-red-500 bg-red-50 p-3 rounded-md">{error}</p>}
        
        {!isLoading && !error && (
          <form onSubmit={handleSubmit}>
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
              <textarea
                value={correction}
                onChange={(e) => setCorrection(e.target.value)}
                className="w-full h-32 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isCurrentExerciseDone || isSubmitting}
                aria-label="párrafo para corregir"
              />
            </div>
            <div className="flex items-center space-x-4">
                <Button type="submit" disabled={isCurrentExerciseDone || isSubmitting || isLoading}>
                    {isSubmitting ? 'Validando...' : (isCurrentExerciseDone ? 'Validado' : 'Validar corrección')}
                </Button>
                <Button type="button" variant="secondary" onClick={getNewExercise} disabled={isLoading || isSubmitting}>
                  Generar nuevo ejercicio
                </Button>
            </div>
          </form>
        )}

        {feedback && (
          <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-md">
            <h3 className="font-semibold text-lg text-indigo-800 mb-2">Retroalimentación</h3>
            <p className="text-gray-800 whitespace-pre-wrap font-normal">{feedback}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default WrittenExercise;
