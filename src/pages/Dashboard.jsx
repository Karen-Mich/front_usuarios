import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useUsuarios } from '../hooks/useUsuarios';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { 
    usuarios, 
    loading, 
    error, 
    pagination,
    fetchUsuarios, 
    deleteUsuario 
  } = useUsuarios();

  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    loadUsuarios();
  }, [currentPage]);

  const loadUsuarios = async () => {
    try {
      await fetchUsuarios({ page: currentPage, limit: 10 });
    } catch (err) {
      setLocalError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUsuario(id);
      setShowDeleteModal(null);
      loadUsuarios();
    } catch (err) {
      setLocalError(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">Panel de Usuarios</h1>
        <div className="dashboard-user-info">
          <span className="dashboard-user-name">
            {user?.nombre} {user?.apellido} ({user?.rol})
          </span>
          <button onClick={handleLogout} className="btn-primary">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="dashboard-main">
        <div className="dashboard-actions-bar">
          <h2>Lista de Usuarios</h2>
          <button onClick={() => navigate('/register')} className="btn-primary">
            + Nuevo Usuario
          </button>
        </div>

        <ErrorMessage 
          message={error || localError} 
          onClose={() => setLocalError('')} 
        />

        {loading ? (
          <Loading message="Cargando usuarios..." />
        ) : (
          <>
            {/* Tabla de usuarios */}
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="dashboard-no-data">
                        No hay usuarios registrados
                      </td>
                    </tr>
                  ) : (
                    usuarios.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>{usuario.id}</td>
                        <td>{usuario.nombre}</td>
                        <td>{usuario.apellido}</td>
                        <td>{usuario.email}</td>
                        <td>
                          <span className={`dashboard-badge ${
                            usuario.rol === 'admin' 
                              ? 'dashboard-badge-admin' 
                              : 'dashboard-badge-usuario'
                          }`}>
                            {usuario.rol}
                          </span>
                        </td>
                        <td>
                          <div className="dashboard-actions">
                            <button
                              onClick={() => navigate(`/usuarios/${usuario.id}/editar`)}
                              className="dashboard-btn-edit"
                            >
                              ✏️ Editar
                            </button>
                            <button
                              onClick={() => setShowDeleteModal(usuario)}
                              className="dashboard-btn-delete"
                            >
                              🗑️ Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Paginación */}
            {totalPages > 1 && (
              <div className="dashboard-pagination">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className={`btn-primary ${currentPage === 1 ? 'dashboard-btn-disabled' : ''}`}
                >
                  ← Anterior
                </button>
                
                <span className="dashboard-page-info">
                  Página {currentPage} de {totalPages}
                </span>
                
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className={`btn-primary ${currentPage === totalPages ? 'dashboard-btn-disabled' : ''}`}
                >
                  Siguiente →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal de confirmación */}
      {showDeleteModal && (
        <div className="dashboard-modal-overlay" onClick={() => setShowDeleteModal(null)}>
          <div className="dashboard-modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirmar Eliminación</h3>
            <p>
              ¿Estás seguro de eliminar al usuario{' '}
              <strong>{showDeleteModal.nombre} {showDeleteModal.apellido}</strong>?
            </p>
            <div className="dashboard-modal-actions">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="dashboard-btn-secondary"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(showDeleteModal.id)}
                className="dashboard-btn-danger"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;