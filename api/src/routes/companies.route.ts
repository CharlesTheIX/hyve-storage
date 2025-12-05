import { BAD } from "../globals";
import Company from "../lib/classes/Company";
import HyveError from "../lib/classes/HyveError";
import express, { Router, Request, Response } from "express";

const C = Company.init();
const router: Router = express.Router();

router.route("/").delete(async (request: Request, response: Response) => {
  try {
    const { _id } = request.body;
    if (!_id) return response.json({ ...BAD, msg: "Missing required value(s): _id" });
    const res = await C.remove(_id);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/").patch(async (request: Request, response: Response) => {
  try {
    const { _id, update, filters } = request.body;
    if (!_id || !update) return response.json({ ...BAD, msg: "Missing required value(s): _id, update" });
    const res = await C.update(_id, update, filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/").post(async (request: Request, response: Response) => {
  try {
    const { _id, filters } = request.body;
    if (!_id) return response.json({ ...BAD, msg: "Missing required value(s): _id" });
    const res = await C.get(_id, filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/").put(async (request: Request, response: Response) => {
  try {
    const { name, user_ids, bucket_ids, minio } = request.body;
    if (!name) return response.json({ ...BAD, msg: `Missing required value(s): name` });
    const res = await C.create({ name, user_ids, bucket_ids, minio });
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/all").delete(async (_, response: Response) => {
  try {
    const res = await C.removeAll();
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/all").post(async (request: Request, response: Response) => {
  try {
    const { filters } = request.body;
    const res = await C.getAll(filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

router.route("/exists").post(async (request: Request, response: Response) => {
  try {
    const { name } = request.body;
    if (!name) return response.json({ ...BAD, msg: `Missing required value(s): name` });
    const res = await C.exists(name);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

export default router;
