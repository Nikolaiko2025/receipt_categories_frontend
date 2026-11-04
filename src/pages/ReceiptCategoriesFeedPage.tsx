import { useEffect, useState } from "react";
import type { FC } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { DEFAULT_VIDEO, ROUTES } from "../Routes";
import { getReceiptCategoryFeed } from "../modules/receiptCategoriesApi";
import type { ReceiptCategoryFeed } from "../modules/receiptCategoriesApi";

export const ReceiptCategoriesFeedPage: FC = () => {
  // без id в адресе (вкладка «Лента») — первая опубликованная услуга
  const { id } = useParams();
  const [receiptCategory, setReceiptCategory] = useState<ReceiptCategoryFeed>();
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const navigate = useNavigate();

  // при смене id в адресе загружаем услугу ленты
  useEffect(() => {
    setLoading(true);
    setShowMore(false);
    getReceiptCategoryFeed(id === undefined ? undefined : Number(id))
      .then(setReceiptCategory)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="main-context">
        <div className="empty-state full-width">
          <Spinner animation="border" variant="primary" />
        </div>
      </main>
    );
  }

  if (!receiptCategory) {
    return (
      <main className="main-context">
        <div className="empty-state full-width">
          <h3>Нет опубликованных услуг</h3>
          <p>Создайте услугу в разделе «Добавление»</p>
        </div>
      </main>
    );
  }

  const isExpense = receiptCategory.type === "expense";

  return (
    <main className="main-context">
      <video
        key={receiptCategory.id_receipt_category}
        className="video"
        src={receiptCategory.video_url || DEFAULT_VIDEO}
        onError={(event) => {
          // файл по ссылке недоступен — показываем видео по умолчанию
          const video = event.currentTarget;
          if (!video.src.endsWith(DEFAULT_VIDEO)) video.src = DEFAULT_VIDEO;
        }}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="feed-meta">
        <span className="feed-tax-code">Код {receiptCategory.tax_code || "—"}</span>
        <span className={`feed-type ${isExpense ? "expense" : "income"}`}>
          {isExpense ? "Выплата" : "Поступление"}
        </span>
      </div>
      <div className={showMore ? "container-description1 expanded" : "container-description1"}>
        <div className="heart">
          <p>❤️ {receiptCategory.likes}</p>
        </div>
        <h2 className="receipt-category-title">{receiptCategory.title}</h2>
        <p className="receipt-category-description">{receiptCategory.description}</p>
        <div className="show-more" onClick={() => setShowMore((value) => !value)}>
          {showMore ? "Показать меньше" : "Показать ещё"}
        </div>
        <button
          type="button"
          className="next-button"
          onClick={() =>
            navigate(`${ROUTES.FEED}/${receiptCategory.next_id_receipt_category}`)
          }
        >
          &gt;
        </button>
      </div>
    </main>
  );
};
