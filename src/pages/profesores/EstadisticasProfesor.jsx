import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function EstadisticasProfesor() {
  const [estadisticas, setEstadisticas] = useState([]);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/estadisticas?profesor=${email}`)
      .then(res => setEstadisticas(res.data))
      .catch(err => console.error(err));
  }, []);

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
          <Link to="/profesor/estadisticas" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
            <i className="fas fa-chart-bar mr-2"></i> Estadísticas
          </Link>
          <Link to="/profesor/dispositivos" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-id-card mr-2"></i> Dispositivos
          </Link>
          <Link to="/profesor/configuracion" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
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
              <h2 className="text-xl font-bold text-gray-800">Estadísticas del Profesor</h2>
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
          {/* Tabs Navigation */}
          <div className="flex border-b border-gray-200 mb-6">
            <button className="px-4 py-2 font-medium active-tab">
              <i className="fas fa-chart-pie mr-2"></i> Resumen
            </button>
            <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
              <i className="fas fa-users mr-2"></i> Clases
            </button>
            <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
              <i className="fas fa-question-circle mr-2"></i> Preguntas
            </button>
            <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
              <i className="fas fa-file-alt mr-2"></i> Exámenes
            </button>
          </div>

          {/* Overview Tab Content */}
          <div>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {estadisticas.map(est => (
                <div key={est.id} className="bg-white rounded-xl shadow p-4 mb-4">
                  <h4 className="font-bold">{est.titulo}</h4>
                  <p>{est.valor}</p>
                  {/* Puedes mostrar gráficos o tablas aquí */}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
