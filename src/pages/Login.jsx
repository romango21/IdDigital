import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"; // Ajusta la ruta si es necesario

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", tipo: "estudiante" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      alert("Por favor completa todos los campos");
      return;
    }
    try {
      const res = await api.post("/login", {
        email: form.email,
        password: form.password,
      });
      if (res.data && !res.data.error) {
        // Guarda el tipo de usuario y email en localStorage
        localStorage.setItem("tipoUsuario", res.data.tipo);
        localStorage.setItem("usuarioEmail", res.data.email);

        // Redirige según el tipo de usuario
        if (res.data.tipo === "estudiante") navigate("/estudiante/calificaciones");
        else if (res.data.tipo === "profesor") navigate("/profesor/clases");
        else if (res.data.tipo === "admin") navigate("/admin/usuarios");
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (err) {
      alert("Error de conexión o credenciales incorrectas");
    }
  };

  const tipoUsuario = localStorage.getItem("tipoUsuario");
  // Puedes usar este valor para mostrar u ocultar menús, proteger rutas, etc.

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex flex-col md:flex-row items-center justify-center p-4">
      {/* Ilustración */}
      <div className="w-full md:w-1/2 flex justify-center items-center mb-10 md:mb-0 fade-in">
        <div className="max-w-md text-center px-6">
          <div className="floating mb-8">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/online-education-5306560-4431963.png"
              alt="Educación digital"
              className="w-full h-auto max-w-md mx-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bienvenido a ID Digital
          </h1>
          <p className="text-gray-600">
            Tu plataforma educativa integral para estudiantes, profesores y administradores.
          </p>
        </div>
      </div>

      {/* Formulario de login */}
      <div className="w-full md:w-1/2 flex justify-center fade-in">
        <div className="bg-white rounded-2xl login-container p-8 w-full max-w-md shadow-lg">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-graduation-cap text-white text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Iniciar Sesión</h2>
            <p className="text-gray-500 mt-2">Ingresa tus credenciales para acceder</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-envelope text-gray-400"></i>
                </div>
                <input
                  type="email"
                  name="email"
                  className="input-field w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="usuario@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-gray-400"></i>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="input-field w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-500"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                >
                  <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-sm text-blue-600 hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de usuario
              </label>
              <select
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="estudiante">Estudiante</option>
                <option value="profesor">Profesor</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                Recordar mi cuenta
              </label>
            </div>

            <button
              type="submit"
              className="login-btn w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Iniciar Sesión
            </button>

            <div className="relative mt-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">O continúa con</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                className="social-btn flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50"
              >
                <i className="fab fa-google text-red-500 mr-2"></i> Google
              </button>
              <button
                type="button"
                className="social-btn flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50"
              >
                <i className="fab fa-microsoft text-blue-500 mr-2"></i> Microsoft
              </button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            ¿No tienes una cuenta?{" "}
            <a href="#" className="text-blue-600 hover:underline font-medium">
              Regístrate aquí
            </a>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Al iniciar sesión, aceptas nuestros{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Términos de Servicio
              </a>{" "}
              y{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Política de Privacidad
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
