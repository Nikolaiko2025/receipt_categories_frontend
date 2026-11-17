import { useEffect, useState } from "react";
import type { FC } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { DEFAULT_VIDEO, ROUTES } from "../Routes";
import { toProxyUrl } from "../modules/media";
import type { AppDispatch, RootState } from "../store";
import { getReceiptCategoryFeed, likeReceiptCategory } from "../slices/receiptCategoriesSlice";

export const ReceiptCategoriesFeedPage: FC = () => {
  // без id в адресе (вкладка «Лента») — первая опубликованная услуга
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { feed, loading } = useSelector((state: RootState) => state.receiptCategories);
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const [showMore, setShowMore] = useState(false);

  // при смене id в адресе загружаем услугу ленты
  useEffect(() => {
    setShowMore(false);
    dispatch(getReceiptCategoryFeed(id === undefined ? undefined : Number(id)));
  }, [dispatch, id, isAuthenticated]);

  if (!feed) {
    return (
      <main className="main-context">
        {!loading && (
          <div className="empty-state full-width">
            <h3>Нет опубликованных услуг</h3>
            <p>Создайте услугу в разделе «Добавление»</p>
          </div>
        )}
      </main>
    );
  }

  const isExpense = feed.type === "expense";

  // лайк ставит только вошедший пользователь: 1 — поставить, 0 — снять
  const handleLike = () => {
    if (isAuthenticated && !loading) {
      dispatch(likeReceiptCategory({ id: feed.id_receipt_category, value: feed.liked ? 0 : 1 }));
    }
  };

  return (
    <main className="main-context">
      <video
        key={feed.id_receipt_category}
        className="video"
        src={toProxyUrl(feed.video_url) || DEFAULT_VIDEO}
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
        <span className="feed-tax-code">Код {feed.tax_code || "—"}</span>
        <span className={`feed-type ${isExpense ? "expense" : "income"}`}>
          {isExpense ? "Выплата" : "Поступление"}
        </span>
      </div>
      <div className={showMore ? "container-description1 expanded" : "container-description1"}>
        <div className={isAuthenticated ? "heart clickable" : "heart"} onClick={handleLike}>
          <p>{feed.liked ? "❤️" : "🤍"} {feed.likes ?? 0}</p>
        </div>
        <h2 className="receipt-category-title">{feed.title}</h2>
        <p className="receipt-category-description">{feed.description}</p>
        <div className="show-more" onClick={() => setShowMore((value) => !value)}>
          {showMore ? "Показать меньше" : "Показать ещё"}
        </div>
        <button
          type="button"
          className="next-button"
          disabled={loading}
          onClick={() => navigate(`${ROUTES.FEED}/${feed.next_id_receipt_category}`)}
        >
          &gt;
        </button>
      </div>
    </main>
  );
};
