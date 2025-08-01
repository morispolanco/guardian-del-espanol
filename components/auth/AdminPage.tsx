import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import { useNavigate } from 'react-router-dom';

const AdminPage: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ username: '', password: '', isAdmin: false });

  const handleOpenModal = (user: User | null = null) => {
    setEditingUser(user);
    if (user) {
      setFormData({ username: user.username, password: '', isAdmin: user.isAdmin });
    } else {
      setFormData({ username: '', password: '', isAdmin: false });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({ ...editingUser, ...formData, password: formData.password || editingUser.password });
    } else {
      addUser(formData.username, formData.password, formData.isAdmin);
    }
    handleCloseModal();
  };
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de administración</h1>
        <Button onClick={handleLogout} variant="secondary">Cerrar sesión</Button>
      </header>
      
      <div className="flex justify-end mb-4">
        <Button onClick={() => handleOpenModal()}>Añadir usuario</Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Acciones</span></th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {users.map(user => (
                <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.username}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.isAdmin ? 'Admin' : 'Usuario'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <Button onClick={() => handleOpenModal(user)} variant="secondary" className="text-sm py-1 px-2">Editar</Button>
                    <Button onClick={() => deleteUser(user.id)} variant="danger" className="text-sm py-1 px-2" disabled={user.username === 'admin'}>Borrar</Button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <Card className="w-full max-w-md p-6">
            <h2 className="text-2xl font-bold mb-4">{editingUser ? 'Editar usuario' : 'Añadir nuevo usuario'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Nombre de usuario" name="username" value={formData.username} onChange={handleFormChange} required />
              <Input label="Contraseña" name="password" type="password" placeholder={editingUser ? 'Dejar en blanco para no cambiar' : ''} value={formData.password} onChange={handleFormChange} required={!editingUser} />
              <div className="flex items-center">
                <input id="isAdmin" name="isAdmin" type="checkbox" checked={formData.isAdmin} onChange={handleFormChange} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                <label htmlFor="isAdmin" className="ml-2 block text-sm text-gray-900">¿Es administrador?</label>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancelar</Button>
                <Button type="submit">Guardar</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
