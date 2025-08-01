import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthProvider';
import LoginPage from './components/auth/LoginPage';
import AdminPage from './components/auth/AdminPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardPage from './components/dashboard/DashboardPage';
import ModulePage from './components/modules/ModulePage';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<Navigate to="/login" />} />
              
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />

              <Route path="/module/:moduleId" element={
                <ProtectedRoute>
                  <ModulePage />
                </ProtectedRoute>
              } />

              <Route path="/admin" element={
                <ProtectedRoute adminOnly={true}>
                  <AdminPage />
                </ProtectedRoute>
              } />
              
            </Routes>
          </main>
          <footer className="bg-gray-100 text-center py-4 text-sm text-gray-600 border-t border-gray-200">
            Creado por <a href="https://morispolanco.github.io/edu/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 hover:underline">Moris Polanco</a> con Google Gemini.
          </footer>
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;