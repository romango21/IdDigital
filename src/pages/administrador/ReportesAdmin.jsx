import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function ReportesAdmin() {
  const [reportes, setReportes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formReporte, setFormReporte] = useState({ tipo: "", descripcion: "", usuario_id: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/reportes")
      .then(res => setReportes(res.data))
      .catch(err => console.error(err));
  }, []);

  const crearReporte = async (nuevoReporte) => {
    try {
      const res = await api.post("/reportes", nuevoReporte);
      setReportes([...reportes, res.data]);
      alert("Reporte creado correctamente");
    } catch (err) {
      alert("Error al crear reporte");
    }
  };

  const editarReporte = async (id, datosActualizados) => {
    try {
      const res = await api.put(`/reportes/${id}`, datosActualizados);
      setReportes(reportes.map(r => r.id === id ? res.data : r));
      alert("Reporte actualizado");
    } catch (err) {
      alert("Error al actualizar reporte");
    }
  };

  const eliminarReporte = async (id) => {
    try {
      await api.delete(`/reportes/${id}`);
      setReportes(reportes.filter(r => r.id !== id));
      alert("Reporte eliminado");
    } catch (err) {
      alert("Error al eliminar reporte");
    }
  };

  const abrirModalCrear = () => {
    setFormReporte({ tipo: "", descripcion: "", usuario_id: "" });
    setEditMode(false);
    setModalOpen(true);
  };

  const abrirModalEditar = (rep) => {
    setFormReporte({ tipo: rep.tipo, descripcion: rep.descripcion, usuario_id: rep.usuario_id });
    setEditId(rep.id);
    setEditMode(true);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormReporte({ ...formReporte, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await editarReporte(editId, formReporte);
    } else {
      await crearReporte(formReporte);
    }
    setModalOpen(false);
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
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <i className="fas fa-user-shield"></i>
              </div>
              <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-1 rounded-full">A</span>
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
          <Link to="/admin/reportes" className="block py-2 px-3 bg-gray-700 rounded-lg transition">
            <i className="fas fa-chart-bar mr-2"></i> Reportes
          </Link>
          <Link to="/admin/configuracion" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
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
              <h2 className="text-xl font-bold text-gray-800">Reportes y Estadísticas</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500 relative">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500 relative">
                  <i className="fas fa-envelope text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                      <i className="fas fa-user-shield"></i>
                    </div>
                    <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-1 rounded-full">A</span>
                  </div>
                  <span className="font-medium">Admin</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Reports Page */}
        <div className="p-4">
          <div className="bg-white rounded-lg shadow card-shadow">
            {/* Reports Tabs */}
            <div className="flex flex-col md:flex-row border-b border-gray-200">
              <button className="px-6 py-3 text-left font-medium bg-blue-500 text-white report-tab active">
                <i className="fas fa-chart-pie mr-2"></i> Resumen
              </button>
              <button className="px-6 py-3 text-left font-medium report-tab">
                <i className="fas fa-users mr-2"></i> Usuarios
              </button>
              <button className="px-6 py-3 text-left font-medium report-tab">
                <i className="fas fa-calendar-check mr-2"></i> Asistencia
              </button>
              <button className="px-6 py-3 text-left font-medium report-tab">
                <i className="fas fa-book mr-2"></i> Asignaturas
              </button>
              <button className="px-6 py-3 text-left font-medium report-tab">
                <i className="fas fa-file-alt mr-2"></i> Evaluaciones
              </button>
            </div>
            {/* Aquí puedes seguir migrando el contenido de los reportes y las gráficas */}
            {reportes.map(rep => (
              <div key={rep.id} className="bg-white rounded-xl shadow p-4 mb-4">
                <h4 className="font-bold">{rep.tipo}</h4>
                <p>{rep.descripcion}</p>
                <p>Fecha: {rep.fecha}</p>
                <p>Usuario: {rep.usuario_id}</p>
                <button onClick={() => abrirModalEditar(rep)} className="text-blue-600 hover:text-blue-900 mr-2">Editar</button>
                <button onClick={() => eliminarReporte(rep.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editMode ? "Editar Reporte" : "Nuevo Reporte"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Tipo</label>
                <input
                  type="text"
                  name="tipo"
                  value={formReporte.tipo}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Descripción</label>
                <textarea
                  name="descripcion"
                  value={formReporte.descripcion}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Usuario ID</label>
                <input
                  type="number"
                  name="usuario_id"
                  value={formReporte.usuario_id}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editMode ? "Guardar" : "Crear"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
