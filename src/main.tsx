import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, createHashRouter, Navigate, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { AppLayout } from "./AppLayout";
import { PAGES_MODE, ROUTES } from "./Routes";
import { store } from "./store";
import { LoginPage } from "./pages/LoginPage";
import { ReceiptCategoriesAddPage } from "./pages/ReceiptCategoriesAddPage";
import { ReceiptCategoriesFeedPage } from "./pages/ReceiptCategoriesFeedPage";
import { ReceiptCategoriesGridPage } from "./pages/ReceiptCategoriesGridPage";

const createRouter = PAGES_MODE ? createHashRouter : createBrowserRouter;
const router = createRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to={ROUTES.GRID} replace /> },
      { path: ROUTES.FEED, element: <ReceiptCategoriesFeedPage /> },
      { path: `${ROUTES.FEED}/:id`, element: <ReceiptCategoriesFeedPage /> },
      { path: ROUTES.ADD, element: PAGES_MODE ? <Navigate to={ROUTES.GRID} replace /> : <ReceiptCategoriesAddPage /> },
      { path: ROUTES.GRID, element: <ReceiptCategoriesGridPage /> },
      { path: ROUTES.LOGIN, element: PAGES_MODE ? <Navigate to={ROUTES.GRID} replace /> : <LoginPage /> },
    ],
  },
]);

if (PAGES_MODE && import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(console.error);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
