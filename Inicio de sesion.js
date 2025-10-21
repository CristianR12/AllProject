let datosActuales = [];

// ========================
// Firebase Config
// ========================
const firebaseConfig = {
  apiKey: "AIzaSyDF3JbaIXh7niaPJcshu1KnJl9dNGPCUHk",
  authDomain: "asistenciaconreconocimiento.firebaseapp.com",
  projectId: "asistenciaconreconocimiento",
  storageBucket: "asistenciaconreconocimiento.firebasestorage.app",
  messagingSenderId: "973062515655",
  appId: "1:973062515655:web:d249787d1c89a9f27147e2",
  measurementId: "G-PSGDE2EG85"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

// ========================
// LOGIN y LOGOUT
// ========================
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginGoogle");
  const emailForm = document.getElementById("loginForm"); // formulario de usuario/contraseña
  const logoutBtn = document.getElementById("logout");

  // ---- Login con Google ----
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      auth.signInWithPopup(provider)
        .then(result => {
          console.log("Usuario logueado con Google:", result.user.displayName);
          window.location.href = "ListadoAsistencias.html"; // 🔹 Redirección
        })
        .catch(error => {
          console.error("Error en login con Google:", error);
          alert("No se pudo iniciar sesión con Google.");
        });
    });
  }

  // ---- Login con Email y Contraseña ----
  if (emailForm) {
    emailForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      auth.signInWithEmailAndPassword(email, password)
        .then(userCredential => {
          console.log("Usuario logueado con email:", userCredential.user.email);
          window.location.href = "ListadoAsistencias.html"; // 🔹 Redirección
        })
        .catch(error => {
          console.error("Error en login:", error);
          alert("Correo o contraseña incorrectos.");
        });
    });
  }

  // ---- Logout ----
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      auth.signOut()
        .then(() => {
          console.log("Sesión cerrada.");
          window.location.href = "index.html"; // 🔹 Regresar al login
        })
        .catch(error => console.error("Error al cerrar sesión:", error));
    });
  }

  // ---- Detectar cambios de sesión ----
  auth.onAuthStateChanged(user => {
    if (user) {
      console.log("Sesión activa:", user.email || user.displayName);
    } else {
      console.log("No hay sesión activa.");
    }
  });
});
