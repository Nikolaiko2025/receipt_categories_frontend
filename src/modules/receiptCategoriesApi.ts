import { RECEIPT_CATEGORIES_MOCK } from "./mock";

// income — поступление, expense — выплата
export type ReceiptCategoryType = "income" | "expense";

// Услуга в формате ответа веб-сервиса (ReceiptOut)
export interface ReceiptCategory {
  id_receipt_category: number;
  title: string;
  type: ReceiptCategoryType;
  tax_code: string;
  description: string;
  image_url: string;
  video_url: string;
  likes: number;
}

// Лента: услуга + ид и видео следующей (FeedOut)
export interface ReceiptCategoryFeed extends ReceiptCategory {
  next_id_receipt_category: number;
  next_video_url: string;
}

// В 5 лабораторной данные берутся только из mock-коллекции, без веб-сервиса.

// Список услуг с фильтрацией, как GET /api/receipt_categories?expense=:
// expense = true — только выплаты, false — только поступления
export const getReceiptCategories = async (
  expense: boolean
): Promise<ReceiptCategory[]> =>
  RECEIPT_CATEGORIES_MOCK.filter(
    (item) => item.type === (expense ? "expense" : "income")
  );

// Лента, как GET /api/receipt_categories/feed?id=:
// без id — первая услуга, после последней — снова первая
export const getReceiptCategoryFeed = async (
  id?: number
): Promise<ReceiptCategoryFeed | undefined> => {
  const index =
    id === undefined
      ? 0
      : RECEIPT_CATEGORIES_MOCK.findIndex(
          (item) => item.id_receipt_category === id
        );
  if (index < 0) return undefined;

  const receiptCategory = RECEIPT_CATEGORIES_MOCK[index];
  const next =
    RECEIPT_CATEGORIES_MOCK[(index + 1) % RECEIPT_CATEGORIES_MOCK.length];
  return {
    ...receiptCategory,
    next_id_receipt_category: next.id_receipt_category,
    next_video_url: next.video_url,
  };
};
