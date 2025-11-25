import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EditarUsuario from './pages/EditarUsuario';  // 👈 AGREGAR
import './styles/App.css';
import { ErrorProvider } from './context/ErrorContext';

function App() {
  return (
    <BrowserRouter>
    <ErrorProvider> 
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* 👇 AGREGAR ESTA RUTA */}
          <Route
            path="/usuarios/:id/editar"
            element={
              <ProtectedRoute>
                <EditarUsuario />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
      </ErrorProvider>
    </BrowserRouter>
  );
}

export default App;