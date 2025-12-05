/* A */
type ApiFilters = {
  skip: number;
  limit: number;
  fields: string[];
  populate: string[];
  sort: { order: "asc" | "desc"; field: string };
};

type ApiMeta = {
  total: number;
};

type ApiResponse = {
  data: any;
  msg: string;
  err: boolean;
  status?: number;
  meta?: Partial<ApiMeta>;
};

/* E */
type ErrorLog = {
  msg: string;
  status: number;
};

/* M */
type MongoDoc = MongoTimestamp & {
  _id: string;
  __v: number;
};

type MongoProjection = {
  [key: string]: 1 | 0;
};

type MongoTimestamp = {
  createdAt: Date;
  updatedAt: Date;
};

/* S */
type SimpleError = { err: boolean; msg: string };
