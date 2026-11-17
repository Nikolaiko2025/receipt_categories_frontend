/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Body_create_receipt_category_api_receipt_categories_post */
export interface BodyCreateReceiptCategoryApiReceiptCategoriesPost {
  /**
   * Title
   * название услуги
   * @maxLength 100
   */
  title: string;
  /**
   * Type
   * income — поступление, expense — выплата
   * @maxLength 20
   * @default "income"
   */
  type?: string;
  /**
   * Tax Code
   * код операции, например 01
   * @maxLength 20
   * @default ""
   */
  tax_code?: string;
  /**
   * Description
   * описание услуги
   * @default ""
   */
  description?: string;
  /**
   * Image
   * файл изображения
   */
  image?: File | Blob | null;
  /**
   * Video
   * файл короткого видео
   */
  video?: File | Blob | null;
}

/**
 * FeedOut
 * Лента: текущая услуга плюс ид и видео следующей (лента зациклена).
 */
export interface FeedOut {
  /** Id Receipt Category */
  id_receipt_category: number;
  /** Title */
  title: string;
  /**
   * Type
   * income — поступление, expense — выплата
   */
  type?: string | null;
  /**
   * Tax Code
   * код операции, например 01 или 02
   */
  tax_code?: string | null;
  /** Description */
  description?: string | null;
  /** Image Url */
  image_url: string;
  /** Video Url */
  video_url: string;
  /** Date Created */
  date_created?: string | null;
  /** Date Formed */
  date_formed?: string | null;
  /** Date Completed */
  date_completed?: string | null;
  /**
   * Likes
   * @default 0
   */
  likes?: number;
  /**
   * Is Creator
   * 1 — услуга принадлежит текущему пользователю
   * @default 0
   */
  is_creator?: number;
  /**
   * Liked
   * 1 — текущий пользователь поставил лайк
   * @default 0
   */
  liked?: number;
  /**
   * Next Id Receipt Category
   * ид следующей опубликованной услуги в ленте
   */
  next_id_receipt_category?: number | null;
  /**
   * Next Video Url
   * видео следующей услуги — можно предзагрузить заранее
   * @default ""
   */
  next_video_url?: string;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** PublishIn */
export interface PublishIn {
  /**
   * Id Receipt Category
   * ид черновика; можно не указывать — будет найден черновик текущего пользователя
   */
  id_receipt_category?: number | null;
  /**
   * Type
   * income — поступление, expense — выплата
   */
  type?: string | null;
  /**
   * Tax Code
   * код операции, например 01
   */
  tax_code?: string | null;
  /**
   * Description
   * описание услуги
   */
  description?: string | null;
}

/** ReceiptOut */
export interface ReceiptOut {
  /** Id Receipt Category */
  id_receipt_category: number;
  /** Title */
  title: string;
  /**
   * Type
   * income — поступление, expense — выплата
   */
  type?: string | null;
  /**
   * Tax Code
   * код операции, например 01 или 02
   */
  tax_code?: string | null;
  /** Description */
  description?: string | null;
  /** Image Url */
  image_url: string;
  /** Video Url */
  video_url: string;
  /** Date Created */
  date_created?: string | null;
  /** Date Formed */
  date_formed?: string | null;
  /** Date Completed */
  date_completed?: string | null;
  /**
   * Likes
   * @default 0
   */
  likes?: number;
  /**
   * Is Creator
   * 1 — услуга принадлежит текущему пользователю
   * @default 0
   */
  is_creator?: number;
  /**
   * Liked
   * 1 — текущий пользователь поставил лайк
   * @default 0
   */
  liked?: number;
}

/** UserIn */
export interface UserIn {
  /**
   * Username
   * логин пользователя; должен быть уникальным
   * @minLength 1
   * @maxLength 50
   */
  username: string;
  /**
   * Password
   * пароль; не более 72 байт, на сервере хранится как bcrypt-хеш
   * @minLength 1
   * @maxLength 255
   */
  password: string;
}

/** UserOut */
export interface UserOut {
  /** Id User */
  id_user: number;
  /** Username */
  username: string;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
  /** Input */
  input?: any;
  /** Context */
  ctx?: object;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title receipt_categories
 * @version 4.0
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description Список опубликованных услуг с фильтрами.
     *
     * @tags Услуги
     * @name ListReceiptCategoriesApiReceiptCategoriesGet
     * @summary Список услуг
     * @request GET:/api/receipt_categories
     */
    listReceiptCategoriesApiReceiptCategoriesGet: (
      query?: {
        /**
         * Type
         * income — поступление, expense — выплата
         */
        type?: string | null;
        /**
         * Tax Code
         * код операции, например 01
         */
        tax_code?: string | null;
        /**
         * Title
         * поиск по названию (частичный, без учёта регистра)
         */
        title?: string | null;
        /**
         * Expense
         * true — только выплаты (type = expense)
         */
        expense?: boolean | null;
        /**
         * Mine
         * true — только услуги текущего пользователя (нужна авторизация)
         */
        mine?: boolean | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<ReceiptOut[], void | HTTPValidationError>({
        path: `/api/receipt_categories`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Добавление услуги с изображением и видео.
     *
     * @tags Услуги
     * @name CreateReceiptCategoryApiReceiptCategoriesPost
     * @summary Добавить услугу
     * @request POST:/api/receipt_categories
     * @secure
     */
    createReceiptCategoryApiReceiptCategoriesPost: (
      data: BodyCreateReceiptCategoryApiReceiptCategoriesPost,
      params: RequestParams = {},
    ) =>
      this.request<ReceiptOut, void | HTTPValidationError>({
        path: `/api/receipt_categories`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Опубликованная услуга ленты и данные следующей (ид и видео). В ответе у каждой услуги есть next_id_receipt_category и next_video_url: клиент показывает текущее видео и заранее подгружает следующее. После последней услуги лента начинается сначала (next — первая услуга).
     *
     * @tags Услуги
     * @name FeedApiReceiptCategoriesFeedGet
     * @summary Лента
     * @request GET:/api/receipt_categories/feed
     */
    feedApiReceiptCategoriesFeedGet: (
      query?: {
        /**
         * Id
         * ид услуги из ленты; без параметра — первая опубликованная
         */
        id?: number | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<FeedOut, void | HTTPValidationError>({
        path: `/api/receipt_categories/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Черновик текущего пользователя.
     *
     * @tags Услуги
     * @name GetDraftApiReceiptCategoriesDraftGet
     * @summary Черновик
     * @request GET:/api/receipt_categories/draft
     * @secure
     */
    getDraftApiReceiptCategoriesDraftGet: (params: RequestParams = {}) =>
      this.request<ReceiptOut, void>({
        path: `/api/receipt_categories/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Публикация черновика.
     *
     * @tags Услуги
     * @name PublishReceiptCategoryApiReceiptCategoriesPublishPut
     * @summary Опубликовать услугу
     * @request PUT:/api/receipt_categories/publish
     * @secure
     */
    publishReceiptCategoryApiReceiptCategoriesPublishPut: (
      data: PublishIn | null,
      params: RequestParams = {},
    ) =>
      this.request<ReceiptOut, void | HTTPValidationError>({
        path: `/api/receipt_categories/publish`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Мягкое удаление своей услуги.
     *
     * @tags Услуги
     * @name DeleteReceiptCategoryApiReceiptCategoriesReceiptCategoryIdDelete
     * @summary Удалить услугу
     * @request DELETE:/api/receipt_categories/{receipt_category_id}
     * @secure
     */
    deleteReceiptCategoryApiReceiptCategoriesReceiptCategoryIdDelete: (
      receiptCategoryId: number,
      params: RequestParams = {},
    ) =>
      this.request<ReceiptOut, void | HTTPValidationError>({
        path: `/api/receipt_categories/${receiptCategoryId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Поставить или снять лайк.
     *
     * @tags Услуги
     * @name LikeReceiptCategoryApiReceiptCategoriesReceiptCategoryIdLikePost
     * @summary Лайк
     * @request POST:/api/receipt_categories/{receipt_category_id}/like
     * @secure
     */
    likeReceiptCategoryApiReceiptCategoriesReceiptCategoryIdLikePost: (
      receiptCategoryId: number,
      data: Record<string, any> | null,
      query?: {
        /**
         * Value
         * 0 — снять лайк, 1 — поставить
         */
        value?: number | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<ReceiptOut, void | HTTPValidationError>({
        path: `/api/receipt_categories/${receiptCategoryId}/like`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Регистрация пользователя и автоматический вход.
     *
     * @tags Пользователи
     * @name RegisterUserApiUsersRegisterPost
     * @summary Регистрация
     * @request POST:/api/users/register
     */
    registerUserApiUsersRegisterPost: (
      data: UserIn,
      params: RequestParams = {},
    ) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Проверка логина и пароля, создание сессии.
     *
     * @tags Пользователи
     * @name LoginUserApiUsersLoginPost
     * @summary Вход
     * @request POST:/api/users/login
     */
    loginUserApiUsersLoginPost: (data: UserIn, params: RequestParams = {}) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Выход из системы. С указанной сессией (cookie session_id) — завершается только она. Без сессии (пусто) — завершаются все сессии всех пользователей.
     *
     * @tags Пользователи
     * @name LogoutUserApiUsersLogoutPost
     * @summary Выход
     * @request POST:/api/users/logout
     */
    logoutUserApiUsersLogoutPost: (params: RequestParams = {}) =>
      this.request<any, HTTPValidationError>({
        path: `/api/users/logout`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
}
