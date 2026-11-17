// Ссылки на S3 (MinIO) из веб-сервиса переводим на маршрут прокси /image — без CORS
export const toProxyUrl = (url?: string | null): string =>
  url ? url.replace(/^https?:\/\/localhost:9000/, "") : "";
