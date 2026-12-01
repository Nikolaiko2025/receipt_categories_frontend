export const ROUTES = {
  FEED: "/receipt_categories_feed",
  ADD: "/receipt_categories_add",
  GRID: "/receipt_categories_grid",
  LOGIN: "/login",
} as const;

// Изображение и видео по умолчанию (лежат в public/ самого проекта)
export const DEFAULT_IMAGE = `${import.meta.env.BASE_URL}DefaultImage.jpg`;
export const DEFAULT_VIDEO = `${import.meta.env.BASE_URL}DefaultVideo.mp4`;
export const PAGES_MODE = import.meta.env.MODE === "pages";
