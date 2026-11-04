import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { AppLayout } from "./AppLayout";
import { ROUTES } from "./Routes";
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
      { path: ROUTES.GRID, element: <ReceiptCategoriesGridPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
