import type { FC, SubmitEvent } from "react";
import { Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import { getReceiptCategoriesList, setExpense } from "../slices/receiptCategoriesSlice";

// Фильтр по типу операции хранится в Redux: снят — поступления, отмечен — выплаты
export const ReceiptCategoriesFilterForm: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { expense, loading } = useSelector((state: RootState) => state.receiptCategories);

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    dispatch(getReceiptCategoriesList());
  };

  return (
    <Form className="filter-form" onSubmit={handleSubmit}>
      <label className="filter-check">
        <input
          type="checkbox"
          name="expense"
          checked={expense}
          onChange={(event) => dispatch(setExpense(event.target.checked))}
        />
        <span className="checkmark"></span>
        <span className="filter-check-label">Поступление/Выплата</span>
      </label>
      <button type="submit" className="filter-submit" disabled={loading}>
        Применить
      </button>
    </Form>
  );
};
