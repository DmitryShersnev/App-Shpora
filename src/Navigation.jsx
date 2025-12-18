import { Route, Routes, NavLink } from "react-router";

import Components from "./Themes/Components";
import Props from "./Themes/Props";
import State from "./Themes/State";
import LifeCycle from "./Themes/LifeCycle";
import VirtualDOM from "./Themes/VirtualDOM";
import Events from "./Themes/Events";
import Dop from "./Themes/Dop";
import Optimization from "./Themes/Optimization";
import Context from "./Themes/Context";
import HOC from "./Themes/HOC";
import Routing from "./Themes/Routing";
import Forms from "./Themes/Forms";
import Storages from "./Themes/Storages";
import Hooks from "./Themes/Hooks";

function Navigation() {
  return (
    <>
      <div className="layout">
        <nav className="sidebar">
          <div>
            <NavLink
              to="/components"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              1.1 Компоненты
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/props"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              1.2 Пропсы
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/state"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              1.3 Стейт
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/lifecycle"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              1.4 Life Cycle
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/virtualdom"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              1.5 VirtualDOM
            </NavLink>
          </div>
          <br />
          <div>
            <NavLink
              to="/events"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              2.1 Events
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/dop"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              2.2 Дополнения
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/optimization"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              2.3 Оптимизация
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/context"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              2.4 Context
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/hoc"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              2.5 HOC
            </NavLink>
          </div>
          <br />
          <div>
            <NavLink
              to="/routing"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              3.1 Роутинг
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/forms"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              3.2 Формы
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/storages"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              3.3 Storages
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/hooks"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              3.4 Хуки
            </NavLink>
          </div>
        </nav>
        <main className="main">
          <Routes>
            <Route path="/components" element={<Components />} />
            <Route path="/props" element={<Props />} />
            <Route path="/state" element={<State />} />
            <Route path="/lifecycle" element={<LifeCycle />} />
            <Route path="/virtualdom" element={<VirtualDOM />} />
            <Route path="/events" element={<Events />} />
            <Route path="/dop" element={<Dop />} />
            <Route path="/optimization" element={<Optimization />} />
            <Route path="/context" element={<Context />} />
            <Route path="/hoc" element={<HOC />} />
            <Route path="/routing" element={<Routing />} />
            <Route path="/forms" element={<Forms />} />
            <Route path="/storages" element={<Storages />} />
            <Route path="/hooks" element={<Hooks />} />

            <Route path="/" element={<h2>Выберите тему из списка слева</h2>} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default Navigation;
