import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET = "waterlily-secret";

export function auth(req: any, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.sendStatus(401); // Unauthorized: no token
  }

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.sendStatus(403); // Forbidden: invalid token
  }
}
