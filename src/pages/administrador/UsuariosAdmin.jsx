import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios"; // Ajusta la ruta si es necesario

const UsuariosAdmin = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [calificaciones, setCalificaciones] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formUsuario, setFormUsuario] = useState({ nombre: "", email: "", tipo: "estudiante", activo: true });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/usuarios")
      .then(res => setUsuarios(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/calificaciones?email=${email}`)
      .then(res => setCalificaciones(res.data))
      .catch(err => console.error(err));
  }, []);

  const registrarUsuario = async (nuevoUsuario) => {
    try {
      const res = await api.post("/usuarios", nuevoUsuario);
      setUsuarios([...usuarios, res.data]);
      alert("Usuario registrado correctamente");
    } catch (err) {
      alert("Error al registrar usuario");
    }
  };

  const eliminarUsuario = async (id) => {
    try {
      await api.delete(`/usuarios/${id}`);
      setUsuarios(usuarios.filter(u => u.id !== id));
      alert("Usuario eliminado");
    } catch (err) {
      alert("Error al eliminar usuario");
    }
  };

  const editarUsuario = async (id, datosActualizados) => {
    try {
      const res = await api.put(`/usuarios/${id}`, datosActualizados);
      setUsuarios(usuarios.map(u => u.id === id ? res.data : u));
      alert("Usuario actualizado");
    } catch (err) {
      alert("Error al actualizar usuario");
    }
  };

  const abrirModalCrear = () => {
    setFormUsuario({ nombre: "", email: "", tipo: "estudiante", activo: true });
    setEditMode(false);
    setModalOpen(true);
  };

  const abrirModalEditar = (usuario) => {
    setFormUsuario({
      nombre: usuario.nombre,
      email: usuario.email,
      tipo: usuario.tipo,
      activo: usuario.activo
    });
    setEditId(usuario.id);
    setEditMode(true);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormUsuario({
      ...formUsuario,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await editarUsuario(editId, formUsuario);
    } else {
      await registrarUsuario(formUsuario);
    }
    setModalOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside className="sidebar bg-gray-800 text-white w-64 flex-shrink-0">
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
          <Link to="/admin/usuarios" className="block py-2 px-3 bg-gray-700 rounded-lg transition active">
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
          <Link to="/admin/configuracion" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-cog mr-2"></i> Configuración
          </Link>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button className="w-full py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition">
            <i className="fas fa-sign-out-alt mr-2"></i> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="md:hidden text-gray-600">
                <i className="fas fa-bars text-xl"></i>
              </button>
              <h2 className="text-xl font-bold text-gray-800">Gestión de Usuarios</h2>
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

        {/* Users Management Page */}
        <section className="p-4">
          {/* Users Header with Actions */}
          <div className="bg-white rounded-lg p-6 shadow mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Gestión de Usuarios</h2>
              <div className="flex space-x-3 mt-4 md:mt-0">
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
                  onClick={abrirModalCrear}
                >
                  <i className="fas fa-plus mr-2"></i> Nuevo Usuario
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center">
                  <i className="fas fa-filter mr-2"></i> Filtros
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center">
                  <i className="fas fa-file-export mr-2"></i> Exportar
                </button>
              </div>
            </div>
            {/* Aquí puedes agregar la tabla de usuarios, filtros, y más acciones */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Correo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {usuarios.map(usuario => (
                    <tr key={usuario.id}>
                      <td className="px-6 py-4 whitespace-nowrap">{usuario.nombre}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{usuario.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{usuario.tipo}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {usuario.activo ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Activo
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                            Inactivo
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-blue-600 hover:text-blue-900 mr-2"
                          onClick={() => abrirModalEditar(usuario)}
                        >
                          Editar
                        </button>
                        <button className="text-red-600 hover:text-red-900" onClick={() => eliminarUsuario(usuario.id)}>Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <form
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
            onSubmit={handleSubmit}
          >
            <h3 className="text-xl font-bold mb-4">{editMode ? "Editar Usuario" : "Nuevo Usuario"}</h3>
            <div className="mb-2">
              <label className="block text-sm font-medium">Nombre</label>
              <input
                type="text"
                name="nombre"
                value={formUsuario.nombre}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div className="mb-2">
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formUsuario.email}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div className="mb-2">
              <label className="block text-sm font-medium">Tipo</label>
              <select
                name="tipo"
                value={formUsuario.tipo}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option value="estudiante">Estudiante</option>
                <option value="profesor">Profesor</option>
                <option value="administrador">Administrador</option>
              </select>
            </div>
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                name="activo"
                checked={formUsuario.activo}
                onChange={handleChange}
                className="mr-2"
              />
              <label className="text-sm">Activo</label>
            </div>
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
              <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">{editMode ? "Actualizar" : "Crear"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default UsuariosAdmin;
