import type { FC } from "react";
import { Outlet } from "react-router-dom";
import { StatusBar } from "./components/StatusBar";
import { TabBar } from "./components/TabBar";

// Каркас «телефона» 390×844: строка состояния, страница, нижняя панель вкладок
export const AppLayout: FC = () => (
  <div className="app-container">
    <StatusBar />
    <Outlet />
    <TabBar />
  </div>
);
