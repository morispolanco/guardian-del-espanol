import React, { useState, useEffect, useCallback } from 'react';
import { Module, QuizQuestion } from '../../types';
import { generateQuiz } from '../../services/geminiService';
import { useAuth } from '../../hooks/useAuth';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';

interface QuizProps {
  module: Module;
}

const Quiz: React.FC<QuizProps> = ({ module }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser, updateUserProgress } = useAuth();
  
  const savedScore = currentUser?.progress?.[module.id]?.quizScore;

  const fetchQuiz = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setQuestions([]);
    setIsFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);

    try {
      const quizData = await generateQuiz(module.topic);
      if (quizData && quizData.questions.length > 0) {
        setQuestions(quizData.questions);
      } else {
        setError("No se pudieron cargar las preguntas del quiz.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.id, module.topic]);

  useEffect(() => {
    if (savedScore === undefined) {
      fetchQuiz();
    } else {
      setIsFinished(true);
    }
  }, [module.id, fetchQuiz, savedScore]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        const finalScore = (score + (answer === questions[currentQuestionIndex].correctAnswer ? 1 : 0)) / questions.length * 100;
        updateUserProgress(module.id, { quizScore: finalScore });
        setIsFinished(true);
      }
    }, 1000);
  };
  
  if (isLoading) {
    return (
      <Card>
        <div className="p-6 text-center">
          <Spinner />
          <p className="mt-2 text-gray-600">Generando quiz...</p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <div className="p-6 text-center text-red-500 bg-red-50">
          <p>{error}</p>
          <Button onClick={fetchQuiz} className="mt-4">Intentar de nuevo</Button>
        </div>
      </Card>
    );
  }

  if (isFinished) {
    return (
      <Card>
        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-2">Quiz completado</h2>
          <p className="text-lg text-gray-700">Tu puntuación: <span className="font-bold text-indigo-600">{savedScore !== undefined ? savedScore.toFixed(0) : (score/questions.length * 100).toFixed(0)}%</span></p>
          { (savedScore === undefined || savedScore < 100) && <Button onClick={fetchQuiz} className="mt-4">Volver a intentar</Button>}
        </div>
      </Card>
    );
  }

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <Card>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-2">Quiz interactivo</h2>
        <p className="text-gray-600 mb-4">Pregunta {currentQuestionIndex + 1} de {questions.length}</p>
        
        <p className="font-semibold text-lg text-gray-800 mb-4">{currentQuestion.question}</p>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
             const isSelected = selectedAnswer === option;
             const isCorrect = currentQuestion.correctAnswer === option;
             let buttonClass = 'bg-white hover:bg-gray-100 text-gray-800 border-gray-300';
             if (isSelected) {
                buttonClass = isCorrect ? 'bg-green-500 border-green-500 text-white' : 'bg-red-500 border-red-500 text-white';
             } else if (selectedAnswer && isCorrect) {
                buttonClass = 'bg-green-500 border-green-500 text-white';
             }
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={!!selectedAnswer}
                className={`w-full text-left p-3 border rounded-md transition-colors duration-300 ${buttonClass}`}
              >
                {option}
              </button>
            )
          })}
        </div>
        
        {selectedAnswer && (
            <div className="mt-4 p-3 bg-indigo-50 border border-indigo-200 rounded-md">
                <p className="text-sm text-gray-800">{currentQuestion.explanation}</p>
            </div>
        )}

      </div>
    </Card>
  );
};

export default Quiz;
