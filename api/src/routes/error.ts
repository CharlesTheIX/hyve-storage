import { OK } from "../globals";
import HyveError from "../lib/classes/HyveError";
import express, { Router, Request, Response } from "express";

const router: Router = express.Router();
router.route("/").post(async (request: Request, response: Response) => {
  try {
    const { data } = request.body;
    HyveError.log(data);
    return response.json(OK);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});
export default router;
