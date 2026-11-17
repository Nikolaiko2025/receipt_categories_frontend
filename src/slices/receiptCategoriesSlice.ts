import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction, UnknownAction } from "@reduxjs/toolkit";
import { api } from "../api";
import type { FeedOut, ReceiptOut } from "../api/Api";
import { mockFeed, mockList } from "../modules/mock";
import type { RootState } from "../store";
import { resetUser } from "./userSlice";

interface ReceiptCategoriesState {
  expense: boolean;          // фильтр: false — поступления, true — выплаты
  list: ReceiptOut[];        // плитка
  feed: FeedOut | null;      // лента
  draft: ReceiptOut | null;  // черновик на странице «Добавление»
  loading: boolean;          // идёт запрос — кнопки заблокированы
}

const initialState: ReceiptCategoriesState = {
  expense: false,
  list: [],
  feed: null,
  draft: null,
  loading: false,
};

// GET /api/receipt_categories — плитка с фильтром из Redux
export const getReceiptCategoriesList = createAsyncThunk(
  "receiptCategories/getReceiptCategoriesList",
  async (_, { getState, rejectWithValue }) => {
    const { receiptCategories, user } = getState() as RootState;
    try {
      const response = await api.api.listReceiptCategoriesApiReceiptCategoriesGet({
        expense: receiptCategories.expense,
      });
      return response.data;
    } catch {
      return rejectWithValue({ guest: !user.isAuthenticated });
    }
  }
);

// GET /api/receipt_categories/feed — лента (без id — первая услуга)
export const getReceiptCategoryFeed = createAsyncThunk(
  "receiptCategories/getReceiptCategoryFeed",
  async (id: number | undefined, { getState, rejectWithValue }) => {
    const { user } = getState() as RootState;
    try {
      const response = await api.api.feedApiReceiptCategoriesFeedGet({ id });
      return response.data;
    } catch {
      return rejectWithValue({ guest: !user.isAuthenticated, id });
    }
  }
);

// GET /api/receipt_categories/draft — черновик текущего пользователя
export const getReceiptCategoryDraft = createAsyncThunk(
  "receiptCategories/getReceiptCategoryDraft",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.api.getDraftApiReceiptCategoriesDraftGet();
      return response.data;
    } catch {
      return rejectWithValue("Черновика нет");
    }
  }
);

// POST /api/receipt_categories — создание черновика с изображением и видео
export const createReceiptCategory = createAsyncThunk(
  "receiptCategories/createReceiptCategory",
  async ({ title, image, video }: { title: string; image?: File; video?: File }, { rejectWithValue }) => {
    try {
      // файлы необязательны: без них веб-сервис подставит изображение и видео по умолчанию
      const response = await api.api.createReceiptCategoryApiReceiptCategoriesPost({
        title,
        ...(image && { image }),
        ...(video && { video }),
      });
      return response.data;
    } catch {
      return rejectWithValue("Ошибка при создании");
    }
  }
);

// PUT /api/receipt_categories/publish — публикация черновика
export const publishReceiptCategory = createAsyncThunk(
  "receiptCategories/publishReceiptCategory",
  async (data: { type: string; tax_code: string; description: string }, { getState, rejectWithValue }) => {
    const { receiptCategories } = getState() as RootState;
    try {
      const response = await api.api.publishReceiptCategoryApiReceiptCategoriesPublishPut({
        id_receipt_category: receiptCategories.draft?.id_receipt_category,
        ...data,
      });
      return response.data;
    } catch {
      return rejectWithValue("Ошибка при публикации");
    }
  }
);

// DELETE /api/receipt_categories/{id} — удаление своей услуги
export const deleteReceiptCategory = createAsyncThunk(
  "receiptCategories/deleteReceiptCategory",
  async (id: number, { dispatch, rejectWithValue }) => {
    try {
      await api.api.deleteReceiptCategoryApiReceiptCategoriesReceiptCategoryIdDelete(id);
      await dispatch(getReceiptCategoriesList());
      return id;
    } catch {
      return rejectWithValue("Ошибка при удалении");
    }
  }
);

// POST /api/receipt_categories/{id}/like — поставить (1) или снять (0) лайк
export const likeReceiptCategory = createAsyncThunk(
  "receiptCategories/likeReceiptCategory",
  async ({ id, value }: { id: number; value: number }, { rejectWithValue }) => {
    try {
      const response = await api.api.likeReceiptCategoryApiReceiptCategoriesReceiptCategoryIdLikePost(id, { value });
      return response.data;
    } catch {
      return rejectWithValue("Ошибка при лайке");
    }
  }
);

const isThunk = (action: UnknownAction, status: string) =>
  action.type.startsWith("receiptCategories/") && action.type.endsWith(status);

const receiptCategoriesSlice = createSlice({
  name: "receiptCategories",
  initialState,
  reducers: {
    setExpense(state, action: PayloadAction<boolean>) {
      state.expense = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getReceiptCategoriesList.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(getReceiptCategoriesList.rejected, (state, action) => {
        // веб-сервис недоступен — mock-коллекция, только для гостя
        const { guest } = action.payload as { guest: boolean };
        state.list = guest ? mockList(state.expense) : [];
      })
      .addCase(getReceiptCategoryFeed.fulfilled, (state, action) => {
        state.feed = action.payload;
      })
      .addCase(getReceiptCategoryFeed.rejected, (state, action) => {
        const { guest, id } = action.payload as { guest: boolean; id?: number };
        state.feed = guest ? mockFeed(id) : null;
      })
      .addCase(getReceiptCategoryDraft.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(getReceiptCategoryDraft.rejected, (state) => {
        state.draft = null;
      })
      .addCase(createReceiptCategory.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(publishReceiptCategory.fulfilled, (state) => {
        state.draft = null;
      })
      .addCase(likeReceiptCategory.fulfilled, (state, action) => {
        if (state.feed) {
          state.feed.likes = action.payload.likes;
          state.feed.liked = action.payload.liked;
        }
      })
      // при выходе фильтр пользователя сбрасывается
      .addCase(resetUser, (state) => {
        state.expense = false;
        state.draft = null;
      })
      // анимация загрузки на время любого запроса
      .addMatcher((action) => isThunk(action, "/pending"), (state) => {
        state.loading = true;
      })
      .addMatcher((action) => isThunk(action, "/fulfilled") || isThunk(action, "/rejected"), (state) => {
        state.loading = false;
      });
  },
});

export const { setExpense } = receiptCategoriesSlice.actions;
export default receiptCategoriesSlice.reducer;
