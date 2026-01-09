import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user.service";

const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await userService(req.query);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};


export { getUsers };
