import type { FeedOut, ReceiptOut } from "../api/Api";

// Mock-коллекция опубликованных услуг — используется гостем, когда веб-сервис недоступен.
// Пустые image_url / video_url — для показа изображения и видео по умолчанию.
export const RECEIPT_CATEGORIES_MOCK: ReceiptOut[] = [
  {
    id_receipt_category: 1,
    title: "Оплата по дебиторке",
    type: "income",
    tax_code: "01",
    description: "Поступление от ООО «Ромашка» по договору №45",
    image_url: "http://localhost:9000/image/oplata_po_debitorke.jpg",
    video_url: "http://localhost:9000/image/oplata_po_debitorke.mp4",
    likes: 5,
  },
  {
    id_receipt_category: 2,
    title: "Продажа товаров",
    type: "income",
    tax_code: "01",
    description: "Реализация товаров через маркетплейс",
    image_url: "",
    video_url: "",
    likes: 3,
  },
  {
    id_receipt_category: 3,
    title: "Погашение кредита",
    type: "expense",
    tax_code: "02",
    description: "Ежемесячный платеж по кредитному договору",
    image_url: "http://localhost:9000/image/pogashenie_kredita.png",
    video_url: "http://localhost:9000/image/pogashenie_kredita.mp4",
    likes: 2,
  },
  {
    id_receipt_category: 4,
    title: "Выплата зарплаты",
    type: "expense",
    tax_code: "02",
    description: "Заработная плата сотрудников за август",
    image_url: "",
    video_url: "",
    likes: 4,
  },
  {
    id_receipt_category: 5,
    title: "Расчет с поставщиками",
    type: "expense",
    tax_code: "03",
    description: "Оплата за поставленные материалы",
    image_url: "http://localhost:9000/image/raschet_s_postavshchikami.jpg",
    video_url: "http://localhost:9000/image/raschet_s_postavshchikami.mp4",
    likes: 2,
  },
];

// Плитка из mock: expense = true — только выплаты, false — только поступления
export const mockList = (expense: boolean): ReceiptOut[] =>
  RECEIPT_CATEGORIES_MOCK.filter((item) => item.type === (expense ? "expense" : "income"));

// Лента из mock: без id — первая услуга, после последней — снова первая
export const mockFeed = (id?: number): FeedOut | null => {
  const index = id === undefined ? 0 : RECEIPT_CATEGORIES_MOCK.findIndex((item) => item.id_receipt_category === id);
  if (index < 0) return null;
  const next = RECEIPT_CATEGORIES_MOCK[(index + 1) % RECEIPT_CATEGORIES_MOCK.length];
  return {
    ...RECEIPT_CATEGORIES_MOCK[index],
    next_id_receipt_category: next.id_receipt_category,
    next_video_url: next.video_url,
  };
};
