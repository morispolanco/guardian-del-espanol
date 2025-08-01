import React from 'react';
import { Module } from './types';

const SoundIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.858 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.858l4.707-4.707a1 1 0 011.414 0V19.707a1 1 0 01-1.414 0L5.858 15z" /></svg>;
const PuzzleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" /></svg>;
const NetworkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>;
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const PencilIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>;
const WarningIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
export const LockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;


export const MODULES: Module[] = [
  {
    id: 'fonetica',
    title: 'Fonética y prosodia: el sonido de las palabras',
    description: 'Acentuación, diptongos, triptongos, hiatos y pronunciación de grafías conflictivas.',
    concepts: ['Reglas de acentuación', 'Diptongos e hiatos', 'Pronunciación correcta'],
    icon: <SoundIcon />,
    topic: 'Fonética y acentuación en español'
  },
  {
    id: 'morfologia',
    title: 'Morfología: la forma de las palabras',
    description: 'Formación de plurales, género, derivación y composición de palabras.',
    concepts: ['Formación de plurales', 'Género de los sustantivos', 'Prefijos y sufijos'],
    icon: <PuzzleIcon />,
    topic: 'Morfología española: plurales y género'
  },
  {
    id: 'sintaxis',
    title: 'Sintaxis: la construcción de oraciones',
    description: 'Concordancia, uso de preposiciones, pronombres (leísmo, laísmo, loísmo) y construcción de oraciones.',
    concepts: ['Concordancia verbal y nominal', 'Dequeísmo y queísmo', 'Leísmo, laísmo, loísmo'],
    icon: <NetworkIcon />,
    topic: 'Sintaxis española: concordancia y uso de preposiciones'
  },
  {
    id: 'lexico',
    title: 'Léxico y semántica: el significado de las palabras',
    description: 'Neologismos, arcaísmos, barbarismos, extranjerismos, homónimos y parónimos.',
    concepts: ['Extranjerismos y neologismos', 'Homónimos y parónimos', 'Uso de conjunciones'],
    icon: <BookOpenIcon />,
    topic: 'Léxico y semántica en español: falsos amigos y parónimos'
  },
  {
    id: 'ortografia',
    title: 'Ortografía y puntuación: la escritura correcta',
    description: 'Uso de mayúsculas, signos de puntuación, guiones, abreviaturas y siglas.',
    concepts: ['Uso de la coma', 'Uso de mayúsculas', 'Punto y coma vs. dos puntos'],
    icon: <PencilIcon />,
    topic: 'Ortografía y puntuación en español: uso de la coma y mayúsculas'
  },
  {
    id: 'errores',
    title: 'Errores comunes y falsos amigos',
    description: 'Errores frecuentes en el habla y la escritura, calcos lingüísticos y falsos amigos.',
    concepts: ['"Haber" vs "A ver"', '"Sino" vs "Si no"', 'Falsos amigos con el inglés'],
    icon: <WarningIcon />,
    topic: 'Errores comunes y falsos amigos en español'
  }
];