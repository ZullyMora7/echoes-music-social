// Publicacion.jsx

import React from "react";
import "./Publicacion.css";

import { useNavigate } from "react-router-dom";

const Publicacion = () => {

  const navigate = useNavigate();

  return (
    <div className="publicacion-page">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon"></div>
          <h1>ECHOES</h1>
        </div>

        <nav className="menu">

          <button
            onClick={() => navigate("/feed")}
          >
            🏠 Inicio
          </button>

          <button>🔍 Explorar</button>
          <button>🔔 Notificaciones</button>
          <button>💬 Mensajes</button>
          <button>🔖 Guardados</button>
          <button>🎵 Playlists</button>

        </nav>

        <div className="library">

          <h3>TU BIBLIOTECA</h3>

          <button>♡ Canciones favoritas</button>
          <button>💿 Álbumes</button>
          <button>🎤 Artistas</button>
          <button>🕓 Escuchado recientemente</button>

        </div>

        {/* PLAYER */}
        <div className="music-player">

          <div className="player-top">

            <div className="player-cover"></div>

            <div>
              <h4>After Hours</h4>
              <p>The Weeknd</p>
            </div>

          </div>

          <div className="player-controls">
            <button>⏮</button>
            <button className="play-btn">▶</button>
            <button>⏭</button>
          </div>

          <div className="progress"></div>

        </div>

        {/* MINI PROFILE */}
        <div className="mini-profile">

          <div className="mini-left">

            <div className="mini-avatar"></div>

            <div>
              <h4>valen.music</h4>
              <p>Ver perfil</p>
            </div>

          </div>

          <span>⋮</span>

        </div>

      </aside>

      {/* MAIN */}
      <main className="publicacion-content">

        {/* TOPBAR */}
        <div className="topbar">

          <input
            type="text"
            placeholder="Buscar canciones, artistas o usuarios..."
          />

          <div className="topbar-right">

            <div className="notification">
              🔔
            </div>

            <div className="profile-photo"></div>

          </div>

        </div>

        {/* CONTENT */}
        <div className="publicacion-layout">

          {/* LEFT */}
          <div className="create-section">

            <div className="section-title">
              ← Crear publicación
            </div>

            {/* STEP 1 */}
            <div className="step">

              <div className="step-number">
                1
              </div>

              <h3>Elige la canción</h3>

            </div>

            <div className="song-search">

              <input
                type="text"
                value="blinding lights"
                readOnly
              />

              <span>✕</span>

            </div>

            <div className="song-result">

              <div className="song-left">

                <div className="song-cover"></div>

                <div>
                  <h3>Blinding Lights</h3>
                  <p>The Weeknd</p>
                </div>

              </div>

              <div className="song-right">

                <span>3:20</span>

                <button>▶</button>

              </div>

            </div>

            {/* STEP 2 */}
            <div className="step">

              <div className="step-number">
                2
              </div>

              <h3>¿Qué opinas?</h3>

            </div>

            <div className="opinion-box">

              <textarea
                defaultValue="Esta canción nunca pasa de moda. La vibra, la letra, todo es perfecto. 💜"
              ></textarea>

              <div className="opinion-footer">

                <div className="opinion-icons">
                  😀 🖼 GIF
                </div>

                <span>78/500</span>

              </div>

            </div>

            {/* STEP 3 */}
            <div className="step">

              <div className="step-number">
                3
              </div>

              <h3>¿Cómo te hace sentir?</h3>

            </div>

            <div className="moods">

              <button className="active-mood">
                🔥 Increíble
              </button>

              <button>😌 Tranquila</button>
              <button>😢 Triste</button>
              <button>💪 Motivadora</button>
              <button>🎉 Alegre</button>

            </div>

            {/* STEP 4 */}
            <div className="step">

              <div className="step-number">
                4
              </div>

              <h3>Comparte con la comunidad</h3>

            </div>

            <div className="visibility">
              🌎 Público ⌄
            </div>

            {/* ACTIONS */}
            <div className="actions">

              <button
                className="cancel-btn"
                onClick={() => navigate("/feed")}
              >
                Cancelar
              </button>

              <button className="publish-btn">
                Publicar
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="preview-section">

            <h2>Vista previa</h2>

            <div className="preview-card">

              <div className="preview-header">

                <div className="preview-user">

                  <div className="mini-avatar"></div>

                  <div>
                    <h4>valen.music</h4>
                    <span>Ahora</span>
                  </div>

                </div>

                <span>⋮</span>

              </div>

              <div className="preview-song">

                <div className="preview-cover"></div>

                <div className="preview-info">

                  <h3>Blinding Lights</h3>
                  <p>The Weeknd</p>

                </div>

                <button>▶</button>

              </div>

              <p className="preview-text">
                Esta canción nunca pasa de moda.
                La vibra, la letra, todo es perfecto. 💜
              </p>

              <div className="tag">
                🔥 Increíble
              </div>

              <div className="preview-stats">
                <span>❤️ 245</span>
                <span>💬 32</span>
                <span>🔁 18</span>
                <span>🔖</span>
              </div>

            </div>

            {/* CONSEJO */}
            <div className="tip-box">

              <h3>✨ Consejo</h3>

              <p>
                Las publicaciones con opiniones auténticas
                generan más conversación.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Publicacion;