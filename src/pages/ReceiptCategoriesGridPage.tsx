import { useEffect, useState } from "react";
import type { FC } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../Routes";
import { ReceiptCategoryCard } from "../components/ReceiptCategoryCard";
import { ReceiptCategoriesFilterForm } from "../components/ReceiptCategoriesFilterForm";
import { getReceiptCategories } from "../modules/receiptCategoriesApi";
import type { ReceiptCategory } from "../modules/receiptCategoriesApi";

export const ReceiptCategoriesGridPage: FC = () => {
  const [expense, setExpense] = useState(false);
  const [receiptCategories, setReceiptCategories] = useState<ReceiptCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadReceiptCategories = (onlyExpense: boolean) => {
    setLoading(true);
    getReceiptCategories(onlyExpense)
      .then(setReceiptCategories)
      .finally(() => setLoading(false));
  };

  // при монтировании страницы — галочка снята, показываем поступления
  useEffect(() => {
    loadReceiptCategories(false);
  }, []);

  return (
    <main className="main-gird">
      <h1 className="page-title">Все операции</h1>

      <ReceiptCategoriesFilterForm
        expense={expense}
        loading={loading}
        onChange={setExpense}
        onSubmit={() => loadReceiptCategories(expense)}
      />

      <div className="receipt-categories-grid">
        {loading ? (
          <div className="empty-state full-width">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : receiptCategories.length ? (
          receiptCategories.map((item) => (
            <ReceiptCategoryCard
              key={item.id_receipt_category}
              title={item.title}
              type={item.type}
              tax_code={item.tax_code}
              image_url={item.image_url}
              likes={item.likes}
              onClick={() =>
                navigate(`${ROUTES.FEED}/${item.id_receipt_category}`)
              }
            />
          ))
        ) : (
          <div className="empty-state full-width">
            <h3>Нет операций</h3>
            <p>Попробуйте изменить фильтр</p>
          </div>
        )}
      </div>
    </main>
  );
};
