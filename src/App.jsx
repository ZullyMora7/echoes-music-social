// App.jsx

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./components/Login";
import Logueo from "./components/Logueo";
import Feed from "./components/Feed";
import Perfil from "./components/Perfil";
import Publicacion from "./components/Publicacion";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* LANDING */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* LOGUEO */}
        <Route
          path="/logueo"
          element={<Logueo />}
        />

        {/* FEED */}
        <Route
          path="/feed"
          element={<Feed />}
        />

        {/* PERFIL */}
        <Route
          path="/perfil"
          element={<Perfil />}
        />

        {/* PUBLICACIÓN */}
        <Route
          path="/publicacion"
          element={<Publicacion />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;