import { BAD } from "../globals";
import User from "../lib/classes/User";
import HyveError from "../lib/classes/HyveError";
import express, { Router, Request, Response } from "express";

const user = User.init();
const router: Router = express.Router();

// Delete user
router.route("/").delete(async (request: Request, response: Response) => {
  try {
    const { _id } = request.body;
    if (!_id) return response.json({ ...BAD, msg: "Missing required value(s): _id" });
    const res = await user.remove(_id);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// Update user
router.route("/").patch(async (request: Request, response: Response) => {
  try {
    const { _id, update, filters } = request.body;
    if (!_id || !update) return HyveError.missingValuesError(response, ["_id", "update"]);
    const res = await user.update(_id, update, filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// Get user info
router.route("/").post(async (request: Request, response: Response) => {
  try {
    const { _id, filters } = request.body;
    if (!_id) return HyveError.missingValuesError(response, ["_id"]);
    const res = await user.get(_id, filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// Create user
router.route("/").put(async (request: Request, response: Response) => {
  try {
    const { username, permissions, company_id, first_name, last_name, minio } = request.body;
    if (!last_name || !username || !first_name) return HyveError.missingValuesError(response, ["username", "last_name", "first_name"]);
    const res = await user.create({ username, permissions, company_id, first_name, last_name, minio });
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// Delete all users
router.route("/all").delete(async (_, response: Response) => {
  try {
    const res = await user.removeAll();
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// List users
router.route("/all").post(async (request: Request, response: Response) => {
  try {
    const { filters } = request.body;
    const res = await user.getAll(filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

// Check username exists
router.route("/exists").post(async (request: Request, response: Response) => {
  try {
    const { username } = request.body;
    if (!username) return HyveError.missingValuesError(response, ["username"]);
    const res = await user.exists(username);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

//TODO: Placeholder functions / route
// User login
router.route("/login").post(async (request: Request, response: Response) => {
  try {
    const { username, password, filters } = request.body;
    if (!username || !password) return HyveError.missingValuesError(response, ["username", "password"]);
    const res = await user.login(username, password, filters);
    return response.json(res);
  } catch (err: any) {
    return HyveError.handle(err);
  }
});

export default router;
