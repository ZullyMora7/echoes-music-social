// Login.jsx

import React from "react";
import "./Login.css";

import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  return (
    <div className="login-page">

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">
          <div className="logo-icon"></div>
          <h1>ECHOES</h1>
        </div>

        <div className="nav-links">

          {/* INICIO */}
          <a
            href="#"
            onClick={() => navigate("/logueo")}
          >
            Inicio
          </a>

          <a href="/">Comunidad</a>

          <a href="/">Sobre nosotros</a>

          {/* INICIAR SESIÓN */}
          <button
            className="login-nav-btn"
            onClick={() => navigate("/logueo")}
          >
            Iniciar sesión
          </button>

        </div>

      </nav>

      {/* Hero */}
      <section className="hero">

        {/* Left */}
        <div className="hero-left">

          <div className="badge">
            <span className="dot"></span>
            Red social musical
          </div>

          <h1>
            Donde la música
            <span> se convierte en conversación.</span>
          </h1>

          <p>
            Descubre, comparte y debate sobre la música
            que define tu identidad. Conecta con personas
            que escuchan lo mismo que tú escuchas.
          </p>

          <div className="buttons">

            {/* CONTINUAR CON SPOTIFY */}
            <button
              className="spotify-btn"
              onClick={() => navigate("/logueo")}
            >
              Continuar con Spotify
            </button>

            {/* INVITADO */}
            <button
              className="guest-btn"
              onClick={() => navigate("/feed")}
            >
              Explorar como invitado
            </button>

          </div>

          <div className="users">

            <div className="avatars">
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
            </div>

            <div className="users-text">
              <strong>+2K personas</strong>
              <span>ya son parte de Echoes</span>
            </div>

          </div>

        </div>

        {/* Right */}
        <div className="hero-right">

          <div className="phone">

            <div className="phone-notch"></div>

            <div className="phone-content">

              <h2>ECHOES</h2>

              <div className="tabs">
                <span className="active">Para ti</span>
                <span>Siguiendo</span>
                <span>Trending</span>
              </div>

              <div className="music-card">

                <div className="album-cover"></div>

                <div className="card-info">

                  <h3>Blinding Lights</h3>
                  <p>The Weeknd</p>

                  <div className="interactions">
                    <span>❤️ 234</span>
                    <span>💬 51</span>
                  </div>

                </div>

              </div>

              <div className="music-card second">

                <div className="album-cover second-cover"></div>

                <div className="card-info">

                  <h3>505</h3>
                  <p>Arctic Monkeys</p>

                  <div className="interactions">
                    <span>❤️ 143</span>
                    <span>💬 37</span>
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Floating cards */}
          <div className="floating-card top-card">

            <h4>After Hours</h4>
            <p>The Weeknd</p>

            <div className="floating-stats">
              <span>❤️ 201</span>
              <span>💬 18</span>
            </div>

          </div>

          <div className="floating-card bottom-card">

            <h4>Good 4 U</h4>
            <p>Olivia Rodrigo</p>

            <div className="floating-stats">
              <span>❤️ 189</span>
              <span>💬 16</span>
            </div>

          </div>

        </div>

      </section>

      {/* Trending */}
      <section className="trending">

        <div className="trending-header">
          <h2>Trending today</h2>
          <span>Ver más →</span>
        </div>

        <div className="albums">
          <div className="album lime"></div>
          <div className="album orange"></div>
          <div className="album white"></div>
          <div className="album dark"></div>
          <div className="album purple"></div>
        </div>

      </section>

    </div>
  );
};

export default Login;