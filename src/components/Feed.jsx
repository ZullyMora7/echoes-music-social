// Feed.jsx

import React from "react";
import "./Feed.css";

import { useNavigate } from "react-router-dom";

const Feed = () => {

  const navigate = useNavigate();

  return (
    <div className="feed-page">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon"></div>
          <h1>ECHOES</h1>
        </div>

        <nav className="menu">
          <button className="active">🏠 Inicio</button>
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
              <h4>In My Head</h4>
              <p>Tame Impala</p>
            </div>

          </div>

          <div className="player-controls">
            <button>⏮</button>
            <button className="play-btn">▶</button>
            <button>⏭</button>
          </div>

          <div className="progress"></div>

        </div>

        {/* USER PROFILE */}
        <div
          className="mini-profile"
          onClick={() => navigate("/perfil")}
        >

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

      {/* MAIN CONTENT */}
      <main className="feed-content">

        {/* TOP BAR */}
        <div className="topbar">

          <input
            type="text"
            placeholder="Buscar canciones, artistas o usuarios..."
          />

          <button
             className="publish-btn"
              onClick={() => navigate("/publicacion")}
        >
          + Publicar
        </button>

        </div>

        {/* TABS */}
        <div className="tabs">
          <span className="active-tab">Para ti</span>
          <span>Siguiendo</span>
          <span>Tendencias</span>
        </div>

        {/* CREATE POST */}
        <div className="create-post">

          <div className="create-top">

            <div className="avatar"></div>

            <input
              type="text"
              placeholder="¿Qué estás escuchando?"
            />

          </div>

          <div className="post-options">
            <button>🎵 Canción</button>
            <button>🖼 Imagen</button>
            <button>💬 Opinión</button>
          </div>

        </div>

        {/* POST 1 */}
        <div className="post-card">

          <div className="post-header">

            <div className="post-user">

              <div className="avatar purple"></div>

              <div>
                <h4>alejandrorock</h4>
                <span>2h</span>
              </div>

            </div>

            <span>•••</span>

          </div>

          <div className="post-body">

            <div className="album-image starboy"></div>

            <div className="post-info">

              <div className="song-header">

                <button className="play-song">
                  ▶
                </button>

                <div>
                  <h2>Starboy</h2>
                  <p>The Weeknd, Daft Punk</p>
                </div>

              </div>

              <span className="spotify-tag">
                Spotify
              </span>

              <p className="description">
                Este álbum es una obra maestra.
                Cada canción tiene su propio universo.
                The Weeknd nunca decepciona. 🔥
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

              <div className="avatar green"></div>

              <div>
                <h4>music.love</h4>
                <span>5h</span>
              </div>

            </div>

            <span>•••</span>

          </div>

          <div className="post-body">

            <div className="album-image monkeys"></div>

            <div className="post-info">

              <div className="song-header">

                <button className="play-song">
                  ▶
                </button>

                <div>
                  <h2>Do I Wanna Know?</h2>
                  <p>Arctic Monkeys</p>
                </div>

              </div>

              <span className="spotify-tag">
                Spotify
              </span>

              <p className="description">
                ¿Alguien más siente que esta canción
                describe perfectamente ese momento
                de la noche? 🌙
              </p>

            </div>

          </div>

          <div className="interactions">
            <span>❤️ 183</span>
            <span>💬 27</span>
            <span>🔁 11</span>
            <span>🔖</span>
          </div>

        </div>

      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="right-sidebar">

        {/* TRENDING */}
        <div className="widget">

          <h3>📈 Tendencias</h3>

          <div className="trend-item">

            <span>1</span>

            <div className="trend-cover"></div>

            <div>
              <h4>Luther</h4>
              <p>Kendrick Lamar, SZA</p>
            </div>

          </div>

          <div className="trend-item">

            <span>2</span>

            <div className="trend-cover second-cover"></div>

            <div>
              <h4>Beautiful Things</h4>
              <p>Benson Boone</p>
            </div>

          </div>

          <div className="trend-item">

            <span>3</span>

            <div className="trend-cover third-cover"></div>

            <div>
              <h4>Birds of a Feather</h4>
              <p>Billie Eilish</p>
            </div>

          </div>

        </div>

        {/* USERS */}
        <div className="widget">

          <h3>A quién seguir</h3>

          <div className="follow-user">

            <div className="follow-left">

              <div className="avatar"></div>

              <div>
                <h4>indie.vibes</h4>
                <p>@indievibes</p>
              </div>

            </div>

            <button>Seguir</button>

          </div>

          <div className="follow-user">

            <div className="follow-left">

              <div className="avatar yellow"></div>

              <div>
                <h4>sofiamusic</h4>
                <p>@sofiamusic</p>
              </div>

            </div>

            <button>Seguir</button>

          </div>

        </div>

      </aside>

    </div>
  );
};

export default Feed;