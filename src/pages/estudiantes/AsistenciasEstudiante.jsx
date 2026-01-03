import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function AsistenciasEstudiante() {
  const [asistencias, setAsistencias] = useState([]);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/asistencias?email=${email}`)
      .then(res => setAsistencias(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* Sidebar */}
      <aside className="bg-white shadow-lg w-72 h-screen fixed flex flex-col justify-between">
        <div>
          <div className="p-4 flex items-center justify-between border-b">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                <i className="fas fa-graduation-cap text-xl"></i>
              </div>
              <span className="ml-3 font-bold text-lg">ID Digital</span>
            </div>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-chevron-left"></i>
            </button>
          </div>
          <div className="p-4">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <i className="fas fa-user text-blue-500"></i>
              </div>
              <div className="ml-3">
                <p className="font-medium">María López</p>
                <p className="text-xs text-gray-500">10°A</p>
              </div>
            </div>
            <nav className="mt-6">
              <Link to="/estudiante/calificaciones" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                <i className="fas fa-star text-blue-500 mr-3"></i>
                <span>Calificaciones</span>
              </Link>
              <Link to="/estudiante/asignaturas" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                <i className="fas fa-book text-blue-500 mr-3"></i>
                <span>Asignaturas</span>
              </Link>
              <Link to="/estudiante/asistencias" className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 rounded-lg mb-2">
                <i className="fas fa-user-check text-blue-500 mr-3"></i>
                <span>Asistencia</span>
              </Link>
              <Link to="/estudiante/dispositivo" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                <i className="fas fa-id-card text-blue-500 mr-3"></i>
                <span>Mi Dispositivo</span>
              </Link>
              <Link to="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                <i className="fas fa-cog text-blue-500 mr-3"></i>
                <span>Ajustes</span>
              </Link>
            </nav>
          </div>
        </div>
        <div className="p-4 border-t">
          <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg">
            <i className="fas fa-sign-out-alt text-blue-500 mr-3"></i>
            <span>Cerrar sesión</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Mi Asistencia</h1>
              <p className="text-gray-600">Consulta tu historial de asistencia y estadísticas</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                <i className="fas fa-user-graduate text-blue-500 mr-2"></i>
                <span className="font-medium">María López - 10°A</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                <i className="fas fa-calendar-alt text-blue-500 mr-2"></i>
                <span className="font-medium">Octubre 2023</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Asistencia Total */}
            <div className="bg-white rounded-xl p-6 shadow card-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">Asistencia Total</p>
                  <h3 className="text-2xl font-bold mt-1">89%</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                  <i className="fas fa-chart-line text-xl"></i>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 rounded-full h-2" style={{ width: "89%" }}></div>
                </div>
              </div>
            </div>
            {/* Presente */}
            <div className="bg-white rounded-xl p-6 shadow card-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">Presente</p>
                  <h3 className="text-2xl font-bold mt-1">42</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-500">
                  <i className="fas fa-check-circle text-xl"></i>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 rounded-full h-2" style={{ width: "84%" }}></div>
                </div>
              </div>
            </div>
            {/* Puedes seguir migrando las demás tarjetas de estadísticas aquí */}
          </div>

          {/* Asistencia Table */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Historial de Asistencia</h2>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clase</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {asistencias.map(asist => (
                  <tr key={asist.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{asist.fecha}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asist.estado}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asist.clase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
