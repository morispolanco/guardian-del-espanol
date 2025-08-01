import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = login(username, password);
      if (user.isAdmin) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="h-full bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 tracking-tight">El Guardián del Español</h1>
            <p className="mt-2 text-lg text-gray-600">Un viaje interactivo por las dudas de nuestro idioma</p>
        </div>
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Iniciar sesión</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="username"
              label="Nombre de usuario"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Input
              id="password"
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div>
              <Button type="submit" className="w-full">
                Entrar
              </Button>
            </div>
          </form>
          <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-md text-sm text-indigo-700">
            <p className="font-semibold">Cuenta de demostración:</p>
            <p>Usuario: <span className="font-mono">demo</span></p>
            <p>Contraseña: <span className="font-mono">demo123</span></p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
