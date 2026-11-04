import type { FC } from "react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { ROUTES } from "../Routes";

interface TabItem {
  to: string;
  icon: string;
  label: string;
  disabled: boolean;
}

// В 5 лабораторной доступны только «Лента» и «Плитка»
const TABS: TabItem[] = [
  { to: ROUTES.FEED, icon: "📊", label: "Лента", disabled: false },
  { to: ROUTES.ADD, icon: "➕", label: "Добавление", disabled: true },
  { to: ROUTES.GRID, icon: "📋", label: "Плитка", disabled: false },
  { to: ROUTES.LOGIN, icon: "👤", label: "Вход", disabled: true },
];

export const TabBar: FC = () => (
  <Nav as="nav" className="bottom-nav">
    {TABS.map((tab) =>
      tab.disabled ? (
        <span key={tab.to} className="nav-item disabled">
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </span>
      ) : (
        <NavLink key={tab.to} to={tab.to} className="nav-item">
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </NavLink>
      )
    )}
  </Nav>
);
