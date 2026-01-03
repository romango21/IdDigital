import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const CalificacionesEstudiante = () => {
  const [calificaciones, setCalificaciones] = useState([]);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/calificaciones?email=${email}`)
      .then(res => setCalificaciones(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* Sidebar */}
      <aside className="sidebar bg-white shadow-lg w-72 h-screen fixed">
        <div className="p-4 flex items-center justify-between border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-graduation-cap text-xl"></i>
            </div>
            <span className="ml-3 font-bold text-lg">ID Digital</span>
          </div>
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
            <Link to="/estudiante/calificaciones" className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 rounded-lg mb-2">
              <i className="fas fa-star text-blue-500 mr-3"></i>
              <span>Calificaciones</span>
            </Link>
            <Link to="/estudiante/asignaturas" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
              <i className="fas fa-book text-blue-500 mr-3"></i>
              <span>Asignaturas</span>
            </Link>
            <Link to="/estudiante/asistencias" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
              <i className="fas fa-user-check text-blue-500 mr-3"></i>
              <span>Asistencia</span>
            </Link>
            <Link to="/estudiante/dispositivo" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
              <i className="fas fa-id-card text-blue-500 mr-3"></i>
              <span>Mi Dispositivo</span>
            </Link>
          </nav>
        </div>
        <div className="absolute bottom-0 w-full p-4 border-t">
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
              <h1 className="text-3xl font-bold text-gray-800">Mis Calificaciones</h1>
              <p className="text-gray-600">Revisa tu desempeño académico por asignatura y período</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                <i className="fas fa-user-graduate text-blue-500 mr-2"></i>
                <span className="font-medium">María López - 10°A</span>
              </div>
            </div>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Período Académico</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Todos los períodos</option>
                  <option>Primer Trimestre</option>
                  <option selected>Segundo Trimestre</option>
                  <option>Tercer Trimestre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Asignatura</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Todas las asignaturas</option>
                  <option>Matemáticas</option>
                  <option>Física</option>
                  <option>Historia</option>
                  <option>Inglés</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Evaluación</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Todas las evaluaciones</option>
                  <option>Exámenes</option>
                  <option>Trabajos Prácticos</option>
                  <option>Participación</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tarjetas resumen */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Promedio General</p>
                  <h3 className="text-2xl font-bold text-blue-600">4.5</h3>
                  <p className="text-xs text-green-500 flex items-center">
                    <i className="fas fa-arrow-up mr-1"></i> 0.2 desde el último período
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                  <i className="fas fa-star"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Mejor Asignatura</p>
                  <h3 className="text-2xl font-bold text-green-600">Matemáticas</h3>
                  <p className="text-xs text-gray-500">Promedio: 4.7</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                  <i className="fas fa-book"></i>
                </div>
              </div>
            </div>
            {/* Puedes agregar más tarjetas aquí según tu HTML original */}
          </div>

          {/* Tabla de calificaciones */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow">
            <h2 className="text-2xl font-bold mb-4">Calificaciones</h2>
            <table className="w-full table-auto">
              <thead>
                <tr>
                  <th className="px-4 py-2">Asignatura</th>
                  <th className="px-4 py-2">Período</th>
                  <th className="px-4 py-2">Tipo</th>
                  <th className="px-4 py-2">Valor</th>
                  <th className="px-4 py-2">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {calificaciones.map(calif => (
                  <tr key={calif.id}>
                    <td className="border px-4 py-2">{calif.asignatura}</td>
                    <td className="border px-4 py-2">{calif.periodo}</td>
                    <td className="border px-4 py-2">{calif.tipo}</td>
                    <td className="border px-4 py-2">{calif.valor}</td>
                    <td className="border px-4 py-2">{calif.fecha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CalificacionesEstudiante;
