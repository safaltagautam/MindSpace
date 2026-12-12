import { AppError } from "./AppError.js";


export function getId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    throw new AppError("Invalid id", 400);
  }
  return id;
}
