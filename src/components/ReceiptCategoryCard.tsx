import type { FC } from "react";
import { Card } from "react-bootstrap";
import { DEFAULT_IMAGE } from "../Routes";
import type { ReceiptCategoryType } from "../modules/receiptCategoriesApi";

interface Props {
  title: string;
  type: ReceiptCategoryType;
  tax_code: string;
  image_url: string;
  likes: number;
  onClick: () => void;
}

export const ReceiptCategoryCard: FC<Props> = ({
  title,
  type,
  tax_code,
  image_url,
  likes,
  onClick,
}) => (
  <div className="grid-card-wrap">
    <Card className="grid-card" onClick={onClick}>
      <div className="card-image">
        <img
          src={image_url || DEFAULT_IMAGE}
          alt={title}
          onError={(event) => {
            // файл по ссылке недоступен — показываем изображение по умолчанию
            event.currentTarget.onerror = null;
            event.currentTarget.src = DEFAULT_IMAGE;
          }}
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-tax-code">Код {tax_code || "—"}</div>
        <div className="card-footer">
          <span className={`card-type ${type}`}>
            {type === "expense" ? "Выплата" : "Поступление"}
          </span>
          <span className="card-likes">❤️ {likes}</span>
        </div>
      </div>
    </Card>
  </div>
);
