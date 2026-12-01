import { PAGES_MODE } from "../Routes";

// Ссылки на S3 (MinIO) из веб-сервиса переводим на маршрут прокси /image — без CORS
export const toProxyUrl = (url?: string | null): string =>
  !PAGES_MODE && url ? url.replace(/^https?:\/\/(?:localhost|127\.0\.0\.1):9000(?=\/)/, "") : "";
