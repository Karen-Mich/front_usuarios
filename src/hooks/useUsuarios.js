import { useState } from 'react';
import { usuariosAPI } from '../api/usuarios.api';

export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });

  // Obtener lista de usuarios con paginación
  const fetchUsuarios = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await usuariosAPI.getAll(params);
      setUsuarios(response.data);
      setPagination({
        total: response.total,
        page: response.page,
        limit: response.limit,
      });
      
      return response;
    } catch (err) {
      const errorMsg = err.message || 'Error al obtener usuarios';
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Crear usuario
  const createUsuario = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const newUser = await usuariosAPI.create(userData);
      return newUser;
    } catch (err) {
      const errorMsg = err.message || 'Error al crear usuario';
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Actualizar usuario
  const updateUsuario = async (id, userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const updatedUser = await usuariosAPI.update(id, userData);
      
      // Actualizar en la lista local
      setUsuarios((prev) =>
        prev.map((user) => (user.id === id ? updatedUser : user))
      );
      
      return updatedUser;
    } catch (err) {
      const errorMsg = err.message || 'Error al actualizar usuario';
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Eliminar usuario
  const deleteUsuario = async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      await usuariosAPI.delete(id);
      
      // Remover de la lista local
      setUsuarios((prev) => prev.filter((user) => user.id !== id));
      
      return true;
    } catch (err) {
      const errorMsg = err.message || 'Error al eliminar usuario';
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return {
    usuarios,
    loading,
    error,
    pagination,
    fetchUsuarios,
    createUsuario,
    updateUsuario,
    deleteUsuario,
  };
};