import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { AppLayout } from "./AppLayout";
import { ROUTES } from "./Routes";
import { store } from "./store";
import { LoginPage } from "./pages/LoginPage";
import { ReceiptCategoriesAddPage } from "./pages/ReceiptCategoriesAddPage";
import { ReceiptCategoriesFeedPage } from "./pages/ReceiptCategoriesFeedPage";
import { ReceiptCategoriesGridPage } from "./pages/ReceiptCategoriesGridPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to={ROUTES.GRID} replace /> },
      { path: ROUTES.FEED, element: <ReceiptCategoriesFeedPage /> },
      { path: `${ROUTES.FEED}/:id`, element: <ReceiptCategoriesFeedPage /> },
      { path: ROUTES.ADD, element: <ReceiptCategoriesAddPage /> },
      { path: ROUTES.GRID, element: <ReceiptCategoriesGridPage /> },
      { path: ROUTES.LOGIN, element: <LoginPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
