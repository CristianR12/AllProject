import logoUni from "../assets/imagenes/logo_uni.png";
import iaImg from "../assets/imagenes/IA.png";

export function Header() {
    return (
        <>
      {/* Cabecera */}
      <div className="cabecera">
        <div style={{ width: "150px", display: "flex", justifyContent: "center" }}>
          <img src={logoUni} alt="Logo Universidad" className="logo-universidad" />
        </div>

        <div className="mensaje-central">Inicio de Sesión</div>

        <div style={{ width: "150px", display: "flex", justifyContent: "center" }}>
          <img src={iaImg} alt="Imagen IA" className="imagen-ia" />
        </div>
      </div>
      </>
    )
}