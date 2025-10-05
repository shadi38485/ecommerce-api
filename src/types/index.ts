// محل قرارگیری Typeهای سراسری پروژه
export type ApiResponse<T> = { data: T; meta?: Record<string, unknown> };
export type Id = string;

export type Ref<T extends string> = {
  _id: Id;
} & Record<string, unknown>;

export type ApiList<T> = { data: T[]; meta?: Record<string, unknown> };
export type ApiItem<T> = { data: T; meta?: Record<string, unknown> };
