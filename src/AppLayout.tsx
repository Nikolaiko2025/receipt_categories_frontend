import type { FC } from "react";
import { Spinner } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { StatusBar } from "./components/StatusBar";
import { TabBar } from "./components/TabBar";
import type { RootState } from "./store";

// Каркас «телефона» 390×844: строка состояния, страница, нижняя панель вкладок
export const AppLayout: FC = () => {
  const loading = useSelector((state: RootState) => state.receiptCategories.loading);

  return (
    <div className="app-container">
      <StatusBar />
      <Outlet />
      <TabBar />
      {/* пока идёт запрос — анимация поверх страницы, кнопки недоступны */}
      {loading && (
        <div className="loading-overlay">
          <Spinner animation="border" variant="primary" />
        </div>
      )}
    </div>
  );
};
