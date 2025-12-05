export type MinIOResponse = {
  data: any;
  msg: string;
  err: boolean;
  status?: number;
};

export const status = {
  OK: 200,
  DB_UPDATED: 201,
  NO_CONTENT: 204,
  PARTIAL_UPDATE: 222,
  BAD: 400,
  UNAUTHORISED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  SERVER_ERROR: 500,
};

export default class Response {
  private _data: any;
  private _msg: string;
  private _err: boolean;
  private _status: number;

  private constructor(err?: boolean, msg?: string, data?: any, status?: number) {
    this._err = !!err;
    this._status = status || 500;
    this._data = data || "No available data";
    this._msg = msg || "No available message";
  }

  public static init = (err?: boolean, msg?: string, data?: any, status?: number): Response => new Response(err, msg, data, status);

  //-------------------------------------------------------------------------------------------------------------------
  public get data() {
    return this._data;
  }

  public get msg() {
    return this._msg;
  }

  public get err() {
    return this._err;
  }

  public get status() {
    return this._status;
  }

  //-------------------------------------------------------------------------------------------------------------------
  public static bad: MinIOResponse = {
    err: true,
    data: null,
    status: status.BAD,
    msg: "An error occurred whilst processing the request",
  };

  public static conflict: MinIOResponse = {
    err: true,
    data: null,
    status: status.CONFLICT,
    msg: "An error occurred whilst processing the request",
  };

  public static critical = (msg: string, data?: any): void => {
    console.log(`\n${"A CRITICAL ERROR OCCURRED"}\n${msg}\n`);
    console.log(data);
    console.log("");
    process.exit(1);
  };

  public static db_update: MinIOResponse = {
    err: false,
    data: null,
    msg: "Database updated",
    status: status.DB_UPDATED,
  };

  public static errorFromErr = (err: any, status: number = 500): MinIOResponse => ({ err: true, msg: err.message, data: err, status });

  public static forbidden: MinIOResponse = {
    err: true,
    data: null,
    msg: "Forbidden",
    status: status.FORBIDDEN,
  };

  public static log = (res: MinIOResponse): void => {
    console.log(`\n${"Hyve MinIO Response"}\nStatus: ${res.status}\n${res.msg}\n`);
    console.log(res.data);
    console.log("");
  };

  public static missingValuesError = (values: string[], delimiter: string = ", "): MinIOResponse => {
    return { ...Response.bad, msg: `Missing required values: ${values.join(delimiter)}` };
  };

  public static no_content: MinIOResponse = {
    err: false,
    data: null,
    status: status.NO_CONTENT,
    msg: "No content available",
  };

  public static not_found: MinIOResponse = {
    err: true,
    data: null,
    msg: "No content found",
    status: status.NOT_FOUND,
  };

  public static ok: MinIOResponse = {
    err: false,
    data: null,
    msg: "Success",
    status: status.OK,
  };

  public static partial_update: MinIOResponse = {
    err: false,
    data: null,
    status: status.PARTIAL_UPDATE,
    msg: "Database partially updated updated",
  };

  public static server_error: MinIOResponse = {
    err: true,
    data: null,
    status: status.SERVER_ERROR,
    msg: "An error occurred on the server - refer to the data for more details",
  };

  public static unauthorised: MinIOResponse = {
    err: true,
    data: null,
    msg: "Unauthorised",
    status: status.UNAUTHORISED,
  };

  public value = (): MinIOResponse => ({ err: this._err, msg: this._msg, data: this._data, status: this._status });
}
