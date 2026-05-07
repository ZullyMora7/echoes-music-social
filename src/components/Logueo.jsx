// Logueo.jsx

import React from "react";
import "./Logueo.css";

import { useNavigate } from "react-router-dom";

const Logueo = () => {

  const navigate = useNavigate();

  return (
    <div className="logueo-page">

      {/* BACKGROUND */}
      <div className="bg-glow left"></div>
      <div className="bg-glow right"></div>

      {/* CARD */}
      <div className="login-card">

        {/* LOGO */}
        <div className="logo">

          <div className="logo-icon"></div>

          <h1>ECHOES</h1>

        </div>

        {/* TEXT */}
        <div className="login-text">

          <h2>
            Bienvenido de nuevo 🎵
          </h2>

          <p>
            Inicia sesión para seguir compartiendo
            tu música favorita con la comunidad.
          </p>

        </div>

        {/* FORM */}
        <form className="login-form">

          <div className="input-group">

            <label>Correo electrónico</label>

            <input
              type="email"
              placeholder="ejemplo@email.com"
            />

          </div>

          <div className="input-group">

            <label>Contraseña</label>

            <input
              type="password"
              placeholder="••••••••"
            />

          </div>

          <div className="remember-row">

            <label className="checkbox">

              <input type="checkbox" />

              Recordarme

            </label>

            <span className="forgot">
              ¿Olvidaste tu contraseña?
            </span>

          </div>

          {/* LOGIN */}
          <button
            type="button"
            className="login-btn"
            onClick={() => navigate("/feed")}
          >
            Iniciar sesión
          </button>

          {/* DIVIDER */}
          <div className="divider">
            <span></span>
            <p>o continúa con</p>
            <span></span>
          </div>

          {/* SPOTIFY */}
          <button
            type="button"
            className="spotify-btn"
            onClick={() => navigate("/feed")}
          >
            🎵 Continuar con Spotify
          </button>

        </form>

        {/* FOOTER */}
        <div className="register-text">

          ¿No tienes cuenta?
          <span> Crear cuenta</span>

        </div>

      </div>

    </div>
  );
};

export default Logueo;