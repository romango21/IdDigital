import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function MiDispositivoEstudiante() {
  const [dispositivo, setDispositivo] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/dispositivos?estudiante=${email}`)
      .then(res => setDispositivo(res.data[0]))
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
              <i className="fas fa-user-graduate"></i>
            </div>
            <div>
              <p className="font-medium">María López</p>
              <p className="text-xs text-gray-400">10°A - Matrícula: #ID-001</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/estudiante/calificaciones" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-star mr-2"></i> Calificaciones
          </Link>
          <Link to="/estudiante/asignaturas" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-book mr-2"></i> Asignaturas
          </Link>
          <Link to="/estudiante/asistencias" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-calendar-check mr-2"></i> Asistencia
          </Link>
          <Link to="/estudiante/dispositivo" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
            <i className="fas fa-id-card mr-2"></i> Mi Dispositivo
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
              <h2 className="text-xl font-bold text-gray-800">Mi Dispositivo ID Digital</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500 relative">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <i className="fas fa-user-graduate"></i>
                  </div>
                  <span className="font-medium">María L.</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-4">
          {/* Device Tab */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Device Status */}
            <div className="bg-white rounded-lg p-6 shadow card-shadow">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Estado de Mi Dispositivo</h3>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full flex items-center">
                  <i className="fas fa-circle text-xs mr-1"></i> Conectado
                </span>
              </div>
              <div className="bg-gray-50 border-2 border-blue-400 rounded-xl p-8 text-center mb-6">
                <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                  <i className="fas fa-id-card text-4xl"></i>
                </div>
                <p className="font-bold text-xl text-gray-800">ID Digital #001</p>
                <p className="text-sm text-gray-600">Asignado a: María López</p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse delay-100"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse delay-200"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-600 font-medium">Batería:</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Última conexión:</span>
                  <span className="font-medium">Hoy, 8:15 AM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Versión firmware:</span>
                  <span className="font-medium">v2.4.1</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Estado operativo:</span>
                  <span className="font-medium text-green-600 flex items-center">
                    <i className="fas fa-check-circle mr-1"></i> Listo para responder
                  </span>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <button className="bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center">
                  <i className="fas fa-sync-alt mr-2"></i> Actualizar
                </button>
                <button className="bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition flex items-center justify-center">
                  <i className="fas fa-question-circle mr-2"></i> Ayuda
                </button>
              </div>
            </div>
            {/* Puedes seguir migrando el historial de respuestas aquí */}
            {dispositivo && (
              <div className="bg-white rounded-xl shadow p-4 mb-4">
                <h4 className="font-bold">{dispositivo.codigo}</h4>
                <p>Estado: {dispositivo.estado}</p>
                <p>Batería: {dispositivo.bateria}%</p>
                <p>Versión: {dispositivo.version}</p>
                <p>Última conexión: {dispositivo.ultima_conexion}</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
