import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Episodes from "./pages/Episodes";
import Locations from "./pages/Locations";
import Characters from "./pages/Characters";
import Character from "./pages/Character";
import Location from "./pages/Location";
import Episode from "./pages/Episode";

function App() {
  return (
    <>
      <div className="app">
        <div className="app__header">
          <div className="header__container">
            <ul className="header__menu">
              <li>
                <Link to="/">Главная</Link>
              </li>
              <li>
                <Link to="/characters">Герои</Link>
              </li>
              <li>
                <Link to="/locations">Локации</Link>
              </li>
              <li>
                <Link to="/episodes">Эпизоды</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="app__container">
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/characters">
              <Route index element={<Characters />}></Route>
              <Route path="/characters/:id" element={<Character />}></Route>
            </Route>
            <Route path="/locations">
              <Route index element={<Locations />}></Route>
              <Route path="/locations/:id" element={<Location />}></Route>
            </Route>
            <Route path="/episodes">
              <Route index element={<Episodes />}></Route>
              <Route path="/episodes/:id" element={<Episode />}></Route>
            </Route>
            <Route path="*" element={<NotFound />}></Route>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
