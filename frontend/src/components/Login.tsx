import { useState } from "react";
import { auth, provider } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

const Login = () => {
const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ---- Login con correo y contraseña ----
  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Usuario logueado:", userCredential.user.email);

      navigate("/home");
    } catch (error) {
      console.error("Error en login:", error);
      alert("Correo o contraseña incorrectos.");
    }
  };

  // ---- Login con Google ----
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Usuario Google:", result.user.displayName);
      navigate("/home");
    } catch (error) {
      console.error("Error en login con Google:", error);
      alert("No se pudo iniciar sesión con Google.");
    }
  };

  // ---- Detectar sesión activa ----
  onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log("Sesión activa:", user.email || user.displayName);
    } else {
      console.log("No hay sesión activa.");
    }
  });

  // ---- Cerrar sesión ----
  const handleLogout = async () => {
    await signOut(auth);
    console.log("Sesión cerrada");
    navigate("/");
  };
  

  return (
     <>
      
      {/* Formulario de Login */}
      <div className="login-container">
        <div className="login-card">
          <h2>Bienvenido</h2>
          <p>Inicia sesión con tu cuenta institucional</p>

          <input
            type="email"
            placeholder="Correo institucional"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-login" onClick={handleLogin}>
            Iniciar sesión
          </button>

          <p style={{ margin: "15px 0", fontSize: "0.9rem", color: "#666" }}>o</p>

          <button className="btn-google" onClick={handleGoogleLogin}>
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google logo"
            />
            Iniciar sesión con Google
          </button>

          <button onClick={handleLogout} style={{ marginTop: "20px" }}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
