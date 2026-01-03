import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function DispositivosProfesor() {
  const [dispositivos, setDispositivos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [codigo, setCodigo] = useState("");

  useEffect(() => {
    fetchDispositivos();
  }, []);

  const fetchDispositivos = () => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/dispositivos?profesor=${email}`)
      .then(res => setDispositivos(res.data))
      .catch(err => console.error(err));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post("/dispositivos", { codigo });
    setShowModal(false);
    setCodigo("");
    fetchDispositivos();
  };

  const handleDelete = async id => {
    await api.delete(`/dispositivos/${id}`);
    fetchDispositivos();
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
          <Link to="/profesor/dispositivos" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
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
              <h2 className="text-xl font-bold text-gray-800">Dispositivos Vinculados</h2>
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
          <div className="flex justify-end mb-4">
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center transition"
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus mr-2"></i> Vincular Dispositivo
            </button>
          </div>

          {/* Modal para vincular dispositivo */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
              <form
                className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
                onSubmit={handleSubmit}
              >
                <h3 className="font-bold mb-4">Vincular Nuevo Dispositivo</h3>
                <input
                  value={codigo}
                  onChange={e => setCodigo(e.target.value)}
                  placeholder="Código del dispositivo"
                  className="w-full mb-2 p-2 border rounded"
                  required
                />
                <div className="flex justify-end space-x-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
                  <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Vincular</button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Current Device */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">Dispositivo actual</h3>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Activo</span>
              </div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-blue-100 flex items-center justify-center">
                  <i className="fas fa-laptop text-blue-500 text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-medium">MacBook Pro (2021)</h4>
                  <p className="text-sm text-gray-500">Safari 15.1 • macOS Monterey</p>
                  <p className="text-xs text-gray-400 mt-1">Conectado ahora</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Dirección IP:</span>
                  <span className="font-medium">192.168.1.45</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Última actividad:</span>
                  <span className="font-medium">Hace 2 minutos</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ubicación aproximada:</span>
                  <span className="font-medium">Lima, PE</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <button className="w-full py-2 px-4 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition flex items-center justify-center">
                  <i className="fas fa-sign-out-alt mr-2"></i> Cerrar sesión en este dispositivo
                </button>
              </div>
            </div>
            {dispositivos.map(dispositivo => (
              <div key={dispositivo.id} className="bg-white rounded-xl shadow p-4 mb-4">
                <h4 className="font-bold">{dispositivo.codigo}</h4>
                <p>Estado: {dispositivo.estado}</p>
                <p>Batería: {dispositivo.bateria}%</p>
                <p>Última conexión: {dispositivo.ultima_conexion}</p>
                <div className="flex space-x-2 mt-2">
                  <button onClick={() => handleDelete(dispositivo.id)} className="px-3 py-1 bg-red-500 text-white rounded">Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
