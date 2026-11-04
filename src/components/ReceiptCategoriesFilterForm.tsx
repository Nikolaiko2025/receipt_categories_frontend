import type { FC, SubmitEvent } from "react";
import { Form } from "react-bootstrap";

interface Props {
  expense: boolean;
  loading: boolean;
  onChange: (expense: boolean) => void;
  onSubmit: () => void;
}

// Фильтр по типу операции: снят — поступления (income), отмечен — выплаты (expense)
export const ReceiptCategoriesFilterForm: FC<Props> = ({
  expense,
  loading,
  onChange,
  onSubmit,
}) => {
  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <Form className="filter-form" onSubmit={handleSubmit}>
      <label className="filter-check">
        <input
          type="checkbox"
          name="expense"
          checked={expense}
          onChange={(event) => onChange(event.target.checked)}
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
