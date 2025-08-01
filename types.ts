import React from 'react';

export interface UserProgress {
  [moduleId: string]: {
    quizScore?: number;
    exerciseCompleted?: boolean;
    badges: string[];
  };
}

export interface User {
  id: string;
  username: string;
  password: string; 
  isAdmin: boolean;
  progress: UserProgress;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  concepts: string[];
  icon: React.ReactNode;
  topic: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizData {
    questions: QuizQuestion[];
}