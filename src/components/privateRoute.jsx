import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowed }) => {
  const tipoUsuario = localStorage.getItem("tipoUsuario");

  // Si no hay usuario logueado, redirige al login
  if (!tipoUsuario) {
    return <Navigate to="/login" replace />;
  }

  // Si el usuario no tiene permiso, redirige a su dashboard principal
  if (!allowed.includes(tipoUsuario)) {
    if (tipoUsuario === "estudiante") return <Navigate to="/estudiante/calificaciones" replace />;
    if (tipoUsuario === "profesor") return <Navigate to="/profesor/clases" replace />;
    if (tipoUsuario === "admin") return <Navigate to="/admin/usuarios" replace />;
    return <Navigate to="/login" replace />;
  }

  // Si tiene permiso, muestra el contenido
  return children;
};

export default PrivateRoute;
