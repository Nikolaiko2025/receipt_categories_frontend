import type { FC } from "react";
import axios from "axios";
import { Nav } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { PAGES_MODE, ROUTES } from "../Routes";
import type { AppDispatch, RootState } from "../store";
import { resetUser } from "../slices/userSlice";

// Нижняя панель: гость — «Вход», пользователь — «Выход»; «Добавление» доступно только пользователю
export const TabBar: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);

  // Деавторизация — только axios, состояние в Redux сбрасывается вручную (вместе с фильтром)
  const handleLogout = async () => {
    try {
      await axios.post("/api/users/logout");
    } finally {
      dispatch(resetUser());
      navigate(ROUTES.GRID);
    }
  };

  return (
    <Nav as="nav" className="bottom-nav">
      <NavLink to={ROUTES.FEED} className="nav-item">
        <span className="nav-icon">📊</span>
        <span className="nav-label">Лента</span>
      </NavLink>
      {/* гость переходит на страницу «Вход», после входа — на «Добавление» */}
      {PAGES_MODE ? (
        <span className="nav-item disabled" aria-disabled="true">
          <span className="nav-icon">➕</span>
          <span className="nav-label">Добавление</span>
        </span>
      ) : (
        <NavLink to={isAuthenticated ? ROUTES.ADD : ROUTES.LOGIN} className={() => "nav-item"}>
          {({ isActive }) => (
            <>
              <span className="nav-icon">➕</span>
              <span className={isActive && isAuthenticated ? "nav-label active-label" : "nav-label"}>Добавление</span>
            </>
          )}
        </NavLink>
      )}
      <NavLink to={ROUTES.GRID} className="nav-item">
        <span className="nav-icon">📋</span>
        <span className="nav-label">Плитка</span>
      </NavLink>
      {PAGES_MODE ? (
        <span className="nav-item disabled" aria-disabled="true">
          <span className="nav-icon">👤</span>
          <span className="nav-label">Вход</span>
        </span>
      ) : isAuthenticated ? (
        <span className="nav-item" role="button" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Выход</span>
        </span>
      ) : (
        <NavLink to={ROUTES.LOGIN} className="nav-item">
          <span className="nav-icon">👤</span>
          <span className="nav-label">Вход</span>
        </NavLink>
      )}
    </Nav>
  );
};
