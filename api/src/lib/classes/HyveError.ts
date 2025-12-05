import fs from "fs";
import path from "path";
import { Response } from "express";
import { BAD, SERVER_ERROR } from "../../globals";

export default class HyveError {
  private constructor() {}

  // Statics ------------------------------------------------------------------
  public static handle = (err: any): ApiResponse => {
    const msg = err.message || SERVER_ERROR.msg;
    HyveError.log({ ...SERVER_ERROR, msg });
    return { ...SERVER_ERROR, data: err, msg };
  };

  public static log = (data: ApiResponse): void => {
    const logDir: string = path.join(process.cwd(), ".logs");
    const logFile: string = path.join(logDir, "error.log");
    if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
    if (!fs.existsSync(logFile)) fs.openSync(logFile, "a");
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${data.err ? "ERROR" : "_LOG_"}: ${data.status} | ${data.msg}\n`;
    console.log(logEntry);
    fs.appendFile(logFile, logEntry, (err) => {
      if (err) console.error("Failed to write to error log:", err);
    });
  };

  public static missingValuesError = (res: Response, inputs: string[]) => {
    return res.json({ ...BAD, msg: `Missing required value(s): ${inputs.join(", ")}` });
  };
}
