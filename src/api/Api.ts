/* eslint-disable */
/* tslint:disable */
// @ts-nocheck

export interface BodyCreateReceiptCategory {
  title: string;
  type?: string;
  tax_code?: string;
  description?: string;
  image?: File | Blob | null;
  video?: File | Blob | null;
}

export interface FeedOut {
  id_receipt_category: number;
  title: string;
  type?: string | null;
  tax_code?: string | null;
  description?: string | null;
  image_url: string;
  video_url: string;
  date_created?: string | null;
  date_formed?: string | null;
  date_completed?: string | null;
  likes?: number;
  is_creator?: number;
  liked?: number;
  next_id_receipt_category?: number | null;
  next_video_url?: string;
}

export interface HTTPValidationError {
  detail?: ValidationError[];
}

export interface PublishIn {
  id_receipt_category?: number | null;
  type?: string | null;
  tax_code?: string | null;
  description?: string | null;
}

export interface ReceiptOut {
  id_receipt_category: number;
  title: string;
  type?: string | null;
  tax_code?: string | null;
  description?: string | null;
  image_url: string;
  video_url: string;
  date_created?: string | null;
  date_formed?: string | null;
  date_completed?: string | null;
  likes?: number;
  is_creator?: number;
  liked?: number;
}

export interface UserIn {
  username: string;
  password: string;
}

export interface UserOut {
  id_user: number;
  username: string;
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
  input?: any;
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
  secure?: boolean;
  path: string;
  type?: ContentType;
  query?: QueryParamsType;
  format?: ResponseType;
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

export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    listReceiptCategories: (
      query?: {
        type?: string | null;
        tax_code?: string | null;
        title?: string | null;
        expense?: boolean | null;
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

    createReceiptCategory: (
      data: BodyCreateReceiptCategory,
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

    feed: (
      query?: {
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

    getDraft: (params: RequestParams = {}) =>
      this.request<ReceiptOut, void>({
        path: `/api/receipt_categories/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    publishReceiptCategory: (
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

    deleteReceiptCategory: (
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

    likeReceiptCategory: (
      receiptCategoryId: number,
      data: Record<string, any> | null,
      query?: {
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

    registerUser: (data: UserIn, params: RequestParams = {}) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    loginUser: (data: UserIn, params: RequestParams = {}) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    logoutUser: (params: RequestParams = {}) =>
      this.request<any, HTTPValidationError>({
        path: `/api/users/logout`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
}
