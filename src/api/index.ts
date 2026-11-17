import { Api } from "./Api";

// Экземпляр сгенерированного клиента: пути уже начинаются с /api, запросы идут через прокси Vite
export const api = new Api({
  baseURL: "",
});
