import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CustomerMenu from '../pages/CustomerMenu';
import KitchenDashboard from '../pages/KitchenDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import Login from '../pages/Login';
import { AuthProvider, AuthContext } from '../context/AuthContext';
import { SocketProvider } from '../context/SocketContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/login" replace />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/menu" element={<CustomerMenu />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/kitchen" 
              element={
                <ProtectedRoute allowedRole="kitchen">
                  <KitchenDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/menu" replace />} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}