// Perfil.jsx

import React from "react";
import "./Perfil.css";

import { useNavigate } from "react-router-dom";

const Perfil = () => {

  const navigate = useNavigate();

  return (
    <div className="perfil-page">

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

          <button className="notification-btn">
            🔔 Notificaciones
            <span className="notification-badge">3</span>
          </button>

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

            <span className="heart">💚</span>

          </div>

          <div className="player-controls">
            <button>⏮</button>
            <button className="play-btn">▶</button>
            <button>⏭</button>
          </div>

          <div className="progress"></div>

        </div>

        {/* USER MINI */}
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
      <main className="main-content">

        {/* TOPBAR */}
        <div className="topbar">

          <input
            type="text"
            placeholder="Buscar canciones, artistas o usuarios..."
          />

          <div className="top-actions">

            <button
              className="publish-btn"
              onClick={() => navigate("/publicacion")}
            >
              + Publicar
            </button>

            <span className="bell">🔔</span>

            <div className="top-avatar"></div>

          </div>

        </div>

        {/* PROFILE HEADER */}
        <div className="profile-header">

          <div className="profile-cover"></div>

          <div className="profile-content">

            <div className="profile-avatar"></div>

            <div className="profile-info">

              <div className="name-row">
                <h1>valen.music</h1>
                <span className="verified">✔</span>
              </div>

              <p className="username">@valen.music</p>

              <p className="bio">
                La música es mi forma de decir todo
                lo que las palabras no pueden. 🎵
              </p>

              <div className="stats">

                <div>
                  <h3>128</h3>
                  <p>Publicaciones</p>
                </div>

                <div>
                  <h3>2.4K</h3>
                  <p>Seguidores</p>
                </div>

                <div>
                  <h3>856</h3>
                  <p>Siguiendo</p>
                </div>

                <div>
                  <h3>3.7K</h3>
                  <p>Me gusta</p>
                </div>

              </div>

            </div>

            <div className="profile-actions">

              <button>
                Editar perfil
              </button>

              <button className="dots-btn">
                ⋮
              </button>

            </div>

          </div>

          {/* TABS */}
          <div className="profile-tabs">
            <span className="active-tab">Publicaciones</span>
            <span>Gustos</span>
            <span>Playlists</span>
            <span>Sobre mí</span>
          </div>

        </div>

        {/* POSTS */}

        {/* POST 1 */}
        <div className="post-card">

          <div className="post-header">

            <div className="post-user">

              <div className="post-avatar"></div>

              <div>
                <h4>valen.music</h4>
                <span>2h</span>
              </div>

            </div>

            <span>•••</span>

          </div>

          <div className="post-body">

            <div className="album dawn"></div>

            <div className="post-info">

              <div className="song-header">

                <button className="play-song">
                  ▶
                </button>

                <div>
                  <h2>Dawn FM</h2>
                  <p>The Weeknd</p>
                </div>

              </div>

              <span className="spotify">
                Spotify
              </span>

              <p className="description">
                Este álbum es una experiencia completa.
                Absolutamente increíble de principio a fin. ✨
              </p>

            </div>

          </div>

          <div className="interactions">
            <span>❤️ 245</span>
            <span>💬 32</span>
            <span>🔁 18</span>
            <span>🔖</span>
          </div>

        </div>

        {/* POST 2 */}
        <div className="post-card">

          <div className="post-header">

            <div className="post-user">

              <div className="post-avatar"></div>

              <div>
                <h4>valen.music</h4>
                <span>1d</span>
              </div>

            </div>

            <span>•••</span>

          </div>

          <div className="post-body">

            <div className="album blond"></div>

            <div className="post-info">

              <div className="song-header">

                <button className="play-song">
                  ▶
                </button>

                <div>
                  <h2>Pink + White</h2>
                  <p>Frank Ocean</p>
                </div>

              </div>

              <span className="spotify">
                Spotify
              </span>

              <p className="description">
                Simplemente perfecta.
                Una de mis canciones favoritas
                de todos los tiempos.
              </p>

            </div>

          </div>

          <div className="interactions">
            <span>❤️ 189</span>
            <span>💬 27</span>
            <span>🔁 11</span>
            <span>🔖</span>
          </div>

        </div>

      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="right-sidebar">

        {/* ABOUT */}
        <div className="widget">

          <h2>Sobre mí</h2>

          <div className="about-item">
            📍 Lima, Perú
          </div>

          <div className="about-item">
            📅 Se unió en enero 2023
          </div>

          <div className="about-item">
            🔗 instagram.com/valen.music
          </div>

          <div className="quote">
            “Viviendo la vida a través
            de melodías.” 💜
          </div>

        </div>

        {/* TOP ARTISTS */}
        <div className="widget">

          <div className="widget-header">
            <h2>Top artistas</h2>
            <span>Ver más</span>
          </div>

          <div className="artist-item">

            <span>1</span>

            <div className="artist-avatar"></div>

            <div>
              <h4>The Weeknd</h4>
              <p>2,456 reproducciones</p>
            </div>

          </div>

          <div className="artist-item">

            <span>2</span>

            <div className="artist-avatar second"></div>

            <div>
              <h4>Frank Ocean</h4>
              <p>1,789 reproducciones</p>
            </div>

          </div>

          <div className="artist-item">

            <span>3</span>

            <div className="artist-avatar third"></div>

            <div>
              <h4>Billie Eilish</h4>
              <p>1,234 reproducciones</p>
            </div>

          </div>

        </div>

      </aside>

    </div>
  );
};

export default Perfil;