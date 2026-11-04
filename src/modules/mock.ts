import type { ReceiptCategory } from "./receiptCategoriesApi";

// Mock-коллекция опубликованных услуг. Пустые image_url / video_url —
// для демонстрации изображения и видео по умолчанию.
export const RECEIPT_CATEGORIES_MOCK: ReceiptCategory[] = [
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
