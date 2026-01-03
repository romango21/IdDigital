import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function ConfiguracionProfesor() {
  const [perfil, setPerfil] = useState({
    nombre: "",
    email: "",
    estado: "",
    miembroDesde: "",
    ultimaActualizacion: ""
  });

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/profesores/perfil?email=${email}`)
      .then(res => setPerfil(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = e => {
    setPerfil({ ...perfil, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await api.put(`/profesores/perfil`, perfil);
    // Opcional: recargar datos o mostrar mensaje de éxito
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <div className="sidebar bg-gray-800 text-white w-64 flex-shrink-0 hidden md:block">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-700">
          <i className="fas fa-id-card text-2xl text-blue-400"></i>
          <h1 className="text-xl font-bold">ID Digital</h1>
        </div>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
              <i className="fas fa-user"></i>
            </div>
            <div>
              <p className="font-medium">Prof. Carlos Pérez</p>
              <p className="text-xs text-gray-400">Matemáticas - Física</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/profesor/clases" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-users mr-2"></i> Mis Clases
          </Link>
          <Link to="/profesor/preguntas" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-question-circle mr-2"></i> Preguntas
          </Link>
          <Link to="/profesor/estadisticas" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-chart-bar mr-2"></i> Estadísticas
          </Link>
          <Link to="/profesor/dispositivos" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-id-card mr-2"></i> Dispositivos
          </Link>
          <Link to="/profesor/configuracion" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
            <i className="fas fa-cog mr-2"></i> Configuración
          </Link>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button className="w-full py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition">
            <i className="fas fa-sign-out-alt mr-2"></i> Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="md:hidden text-gray-600">
                <i className="fas fa-bars text-xl"></i>
              </button>
              <h2 className="text-xl font-bold text-gray-800">Configuración del Perfil</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <i className="fas fa-user"></i>
                  </div>
                  <span className="font-medium">Prof. Pérez</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-4">
          {/* Profile Settings Tabs */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                <button className="py-4 px-6 text-center border-b-2 font-medium text-sm active-tab">
                  <i className="fas fa-user mr-2"></i> Perfil
                </button>
                <button className="py-4 px-6 text-center border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">
                  <i className="fas fa-shield-alt mr-2"></i> Seguridad
                </button>
                <button className="py-4 px-6 text-center border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">
                  <i className="fas fa-bell mr-2"></i> Notificaciones
                </button>
                <button className="py-4 px-6 text-center border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">
                  <i className="fas fa-sliders-h mr-2"></i> Preferencias
                </button>
              </nav>
            </div>
            {/* Profile Tab Content */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                  <input
                    name="nombre"
                    value={perfil.nombre}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    name="email"
                    value={perfil.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">Activo</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Miembro desde</label>
                  <p className="text-sm">15 de Enero, 2020</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Última actualización</label>
                  <p className="text-sm">Hace 2 semanas</p>
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Guardar Cambios</button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
