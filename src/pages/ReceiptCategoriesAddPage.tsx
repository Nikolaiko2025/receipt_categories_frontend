import { useEffect, useState } from "react";
import type { FC, SubmitEvent } from "react";
import { Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../Routes";
import type { AppDispatch, RootState } from "../store";
import {
  createReceiptCategory,
  getReceiptCategoryDraft,
  publishReceiptCategory,
} from "../slices/receiptCategoriesSlice";

const createFilePreview = (file?: File) =>
  file && { file, url: URL.createObjectURL(file) };

// Добавление (как в лабораторных 1–4): шаг 1 — изображение, видео, название («Далее»);
// шаг 2 — код операции, тип операции, описание («Опубликовать»)
export const ReceiptCategoriesAddPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { draft, loading } = useSelector((state: RootState) => state.receiptCategories);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState<ReturnType<typeof createFilePreview>>();
  const [video, setVideo] = useState<ReturnType<typeof createFilePreview>>();
  const [taxCode, setTaxCode] = useState("");
  const [type, setType] = useState("income");
  const [description, setDescription] = useState("");

  useEffect(() => () => {
    if (image) URL.revokeObjectURL(image.url);
  }, [image]);

  useEffect(() => () => {
    if (video) URL.revokeObjectURL(video.url);
  }, [video]);

  // при открытии страницы — черновик текущего пользователя
  useEffect(() => {
    dispatch(getReceiptCategoryDraft());
  }, [dispatch]);

  const handleNext = (event: SubmitEvent) => {
    event.preventDefault();
    if (title.trim()) {
      dispatch(createReceiptCategory({ title, image: image?.file, video: video?.file }));
    }
  };

  const handlePublish = async (event: SubmitEvent) => {
    event.preventDefault();
    const result = await dispatch(publishReceiptCategory({ type, tax_code: taxCode, description }));
    if (publishReceiptCategory.fulfilled.match(result)) {
      navigate(`${ROUTES.FEED}/${result.payload.id_receipt_category}`);
    }
  };

  return (
    <main className="main-add">
      <div className="content-area">
        <h2>Новая операция</h2>
        {draft ? (
          <Form className="add-form" onSubmit={handlePublish}>
            <div className="add-section">
              <p>Код операции</p>
              <input
                type="text"
                maxLength={20}
                inputMode="numeric"
                placeholder="Например 01"
                required
                value={taxCode}
                onChange={(event) => setTaxCode(event.target.value)}
              />
            </div>
            <div className="add-section">
              <p>Тип операции</p>
              <div className="toggle-container">
                <input className="type-radio" type="radio" id="type-income" checked={type === "income"} onChange={() => setType("income")} />
                <input className="type-radio" type="radio" id="type-expense" checked={type === "expense"} onChange={() => setType("expense")} />
                <div className="active-toggle"></div>
                <label className="span-1" htmlFor="type-income">Поступление</label>
                <label className="span-2" htmlFor="type-expense">Выплата</label>
              </div>
            </div>
            <div className="add-section">
              <p>Описание</p>
              <textarea rows={4} placeholder="Описание" value={description} onChange={(event) => setDescription(event.target.value)} />
            </div>
            <button type="submit" className="add-btn" disabled={loading}>
              Опубликовать
            </button>
          </Form>
        ) : (
          <Form className="add-form" onSubmit={handleNext}>
            <div className="add-section">
              <label className="drop-zone">
                <input type="file" accept="image/*" onChange={(event) => setImage(createFilePreview(event.target.files?.[0]))} />
                {image ? (
                  <>
                    <img className="drop-media" src={image.url} alt="Изображение операции" />
                    <span className="drop-caption">Изображение</span>
                  </>
                ) : <span>Выбрать изображение</span>}
              </label>
              <label className="drop-zone">
                <input type="file" accept="video/*" onChange={(event) => setVideo(createFilePreview(event.target.files?.[0]))} />
                {video ? (
                  <>
                    <video
                      className="drop-media drop-media-video"
                      src={video.url}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <span className="drop-caption">Видео</span>
                  </>
                ) : <span>Выбрать видео</span>}
              </label>
            </div>
            <div className="add-section">
              <p>Название</p>
              <input type="text" placeholder="Название операции" required value={title} onChange={(event) => setTitle(event.target.value)} />
            </div>
            <button type="submit" className="add-btn add-btn--save" disabled={loading}>
              Далее
            </button>
          </Form>
        )}
      </div>
    </main>
  );
};
