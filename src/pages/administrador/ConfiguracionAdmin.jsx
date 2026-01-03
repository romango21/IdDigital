// iddigital/src/pages/administrador/ConfiguracionAdmin.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useLogout from "../../hooks/useLogout"; // Ajusta la ruta si es necesario
import api from "../../api/axios";

const ConfiguracionAdmin = () => {
  const logout = useLogout();
  const [config, setConfig] = useState({});

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/configuraciones?usuario=${email}`)
      .then(res => setConfig(res.data))
      .catch(err => console.error(err));
  }, []);

  const actualizarConfig = async (nuevaConfig) => {
    const email = localStorage.getItem("usuarioEmail");
    try {
      const res = await api.put(`/configuraciones?usuario=${email}`, nuevaConfig);
      setConfig(res.data);
      alert("Configuración actualizada");
    } catch (err) {
      alert("Error al actualizar configuración");
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside className="sidebar bg-gray-800 text-white w-64 flex-shrink-0 hidden md:block">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-700">
          <i className="fas fa-id-card text-2xl text-blue-400"></i>
          <h1 className="text-xl font-bold">ID Digital</h1>
        </div>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <i className="fas fa-user-shield"></i>
              </div>
              <span className="absolute -bottom-1 -right-1 admin-badge text-xs px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-800">
                Admin
              </span>
            </div>
            <div>
              <p className="font-medium">Admin Principal</p>
              <p className="text-xs text-gray-400">Nivel de acceso: Máximo</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/admin/usuarios" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-users mr-2"></i> Usuarios
          </Link>
          <Link to="/admin/salones" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-door-open mr-2"></i> Salones
          </Link>
          <Link to="/admin/profesores" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-chalkboard-teacher mr-2"></i> Profesores
          </Link>
          <Link to="/admin/reportes" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-chart-bar mr-2"></i> Reportes
          </Link>
          <Link to="/admin/configuracion" className="block py-2 px-3 bg-gray-700 rounded-lg transition">
            <i className="fas fa-cog mr-2"></i> Configuración
          </Link>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button
            onClick={logout}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition"
          >
            <i className="fas fa-sign-out-alt mr-2"></i> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="bg-white shadow p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Configuración</h2>
        </header>
        <section className="p-6">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Preferencias Generales</h3>
            <div className="flex flex-col md:flex-row md:space-x-8">
              <div className="mb-4 md:mb-0">
                <label className="block text-gray-700 font-medium mb-2">Tema de la plataforma</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option>Claro</option>
                  <option>Oscuro</option>
                  <option>Automático</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Idioma</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option>Español</option>
                  <option>Inglés</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Notificaciones</h3>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700">Recibir notificaciones por correo</span>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Alertas de seguridad</span>
              <label className="switch">
                <input type="checkbox" />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Gestión de la cuenta</h3>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Nombre de usuario</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value="admin"
                readOnly
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Correo electrónico</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value="admin@iddigital.com"
                readOnly
              />
            </div>
            <button className="py-2 px-4 bg-red-500 hover:bg-red-600 rounded-lg text-white font-semibold transition">
              Cambiar contraseña
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ConfiguracionAdmin;