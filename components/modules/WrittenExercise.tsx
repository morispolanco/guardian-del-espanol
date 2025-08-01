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
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { currentUser, updateUserProgress } = useAuth();
  
  const isCompleted = currentUser?.progress?.[module.id]?.exerciseCompleted;

  const fetchExercise = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setFeedback('');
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
    fetchExercise();
  }, [fetchExercise]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setFeedback('');
    try {
      let validationFeedback = await validateWrittenExercise(exerciseText, correction);
      
      // Replace list item asterisks with dashes
      validationFeedback = validationFeedback.replace(/^\s*\*\s/gm, '- ');
      // Remove all remaining asterisks and all hashtags
      validationFeedback = validationFeedback.replace(/[*#]/g, '');

      setFeedback(validationFeedback);
      updateUserProgress(module.id, { exerciseCompleted: true });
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
        {error && <p className="text-red-500 bg-red-50 p-3 rounded-md">{error}</p>}
        
        {!isLoading && !error && (
          <form onSubmit={handleSubmit}>
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
              <textarea
                value={correction}
                onChange={(e) => setCorrection(e.target.value)}
                className="w-full h-32 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isCompleted || isSubmitting}
                aria-label="párrafo para corregir"
              />
            </div>
            <div className="flex items-center space-x-4">
                <Button type="submit" disabled={isCompleted || isSubmitting || isLoading}>
                    {isSubmitting ? 'Validando...' : (isCompleted ? 'Completado' : 'Validar corrección')}
                </Button>
                {!isCompleted && <Button type="button" variant="secondary" onClick={fetchExercise} disabled={isLoading || isSubmitting}>Generar nuevo ejercicio</Button>}
            </div>
          </form>
        )}

        {isCompleted && !feedback && <p className="mt-4 text-green-700 bg-green-50 p-3 rounded-md">¡Ya has completado este ejercicio!</p>}

        {feedback && (
          <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-md">
            <h3 className="font-semibold text-lg text-indigo-800 mb-2">Retroalimentación</h3>
            <p className="text-gray-800 whitespace-pre-wrap">{feedback}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default WrittenExercise;