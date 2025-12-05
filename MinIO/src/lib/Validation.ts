import Response, { MinIOResponse } from "./Response.js";

export default class Validation {
  private constructor() {}

  public static init = (): Validation => new Validation();

  //-------------------------------------------------------------------------------------------------------------------
  //TODO
  public static bucketName = (value: string): MinIOResponse => Response.ok;

  //TODO
  public static objectName = (value: string): MinIOResponse => Response.ok;

  public static parseJSON = (str: string): MinIOResponse => {
    try {
      const data = JSON.parse(str);
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public static stringifyJSON = (json: any): MinIOResponse => {
    try {
      const data = JSON.stringify(json);
      return { ...Response.ok, data };
    } catch (err: any) {
      return Response.errorFromErr(err);
    }
  };

  public value = (): {} => ({});
}
