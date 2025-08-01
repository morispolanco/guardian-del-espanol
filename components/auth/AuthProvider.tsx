import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, UserProgress } from '../../types';

export interface AuthContextType {
  currentUser: User | null;
  users: User[];
  isLoading: boolean;
  login: (username: string, password: string) => User;
  logout: () => void;
  addUser: (username: string, password: string, isAdmin: boolean) => void;
  updateUser: (user: User) => void;
  deleteUser: (userId: string) => void;
  updateUserProgress: (moduleId: string, progress: Partial<UserProgress[string]>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('guardian_users');
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        const initialUsers: User[] = [
          { id: '1', username: 'admin', password: 'mita1962', isAdmin: true, progress: {} },
          { id: '2', username: 'demo', password: 'demo123', isAdmin: false, progress: {} },
        ];
        localStorage.setItem('guardian_users', JSON.stringify(initialUsers));
        setUsers(initialUsers);
      }

      const storedCurrentUser = localStorage.getItem('guardian_currentUser');
      if (storedCurrentUser) {
        setCurrentUser(JSON.parse(storedCurrentUser));
      }
    } catch (error) {
      console.error("Failed to access localStorage", error);
    } finally {
        setIsLoading(false);
    }
  }, []);

  const saveUsers = (updatedUsers: User[]) => {
    localStorage.setItem('guardian_users', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
  };
  
  const saveCurrentUser = (user: User | null) => {
    if (user) {
        localStorage.setItem('guardian_currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('guardian_currentUser');
    }
    setCurrentUser(user);
  };

  const login = (username: string, password: string): User => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      saveCurrentUser(user);
      return user;
    }
    throw new Error('Nombre de usuario o contraseña incorrectos');
  };
  
  const logout = () => {
    saveCurrentUser(null);
  };

  const addUser = (username: string, password: string, isAdmin: boolean) => {
    if (users.some(u => u.username === username)) {
      throw new Error('El nombre de usuario ya existe');
    }
    const newUser: User = {
      id: new Date().toISOString(),
      username,
      password,
      isAdmin,
      progress: {},
    };
    saveUsers([...users, newUser]);
  };
  
  const updateUser = (updatedUser: User) => {
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    saveUsers(updatedUsers);
    if (currentUser?.id === updatedUser.id) {
        saveCurrentUser(updatedUser);
    }
  };

  const deleteUser = (userId: string) => {
    const userToDelete = users.find(u => u.id === userId);
    if (userToDelete?.username === 'admin') {
        return;
    }
    saveUsers(users.filter(u => u.id !== userId));
  };
  
  const updateUserProgress = useCallback((moduleId: string, progressUpdate: Partial<UserProgress[string]>) => {
    if (!currentUser) return;
    
    const updatedUser: User = {
      ...currentUser,
      progress: {
        ...currentUser.progress,
        [moduleId]: {
          ...(currentUser.progress?.[moduleId] || { badges: [] }),
          ...progressUpdate
        }
      }
    };

    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    saveUsers(updatedUsers);
    saveCurrentUser(updatedUser);
  }, [currentUser, users]);


  const value: AuthContextType = {
    currentUser,
    users,
    isLoading,
    login,
    logout,
    addUser,
    updateUser,
    deleteUser,
    updateUserProgress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
