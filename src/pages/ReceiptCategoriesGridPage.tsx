import { useEffect } from "react";
import type { FC } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../Routes";
import { ReceiptCategoryCard } from "../components/ReceiptCategoryCard";
import { ReceiptCategoriesFilterForm } from "../components/ReceiptCategoriesFilterForm";
import type { AppDispatch, RootState } from "../store";
import { deleteReceiptCategory, getReceiptCategoriesList } from "../slices/receiptCategoriesSlice";

export const ReceiptCategoriesGridPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { list, loading } = useSelector((state: RootState) => state.receiptCategories);
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);

  // при открытии страницы — список с текущим фильтром из Redux
  useEffect(() => {
    dispatch(getReceiptCategoriesList());
  }, [dispatch, isAuthenticated]);

  return (
    <main className="main-gird">
      <h1 className="page-title">Все операции</h1>

      <ReceiptCategoriesFilterForm />

      <div className="receipt-categories-grid">
        {list.length ? (
          list.map((item) => (
            <ReceiptCategoryCard
              key={item.id_receipt_category}
              title={item.title}
              type={item.type}
              tax_code={item.tax_code}
              image_url={item.image_url}
              likes={item.likes}
              canDelete={isAuthenticated && item.is_creator === 1}
              loading={loading}
              onClick={() => navigate(`${ROUTES.FEED}/${item.id_receipt_category}`)}
              onDelete={() => dispatch(deleteReceiptCategory(item.id_receipt_category))}
            />
          ))
        ) : (
          !loading && (
            <div className="empty-state full-width">
              <h3>Нет операций</h3>
              <p>Попробуйте изменить фильтр</p>
            </div>
          )
        )}
      </div>
    </main>
  );
};
