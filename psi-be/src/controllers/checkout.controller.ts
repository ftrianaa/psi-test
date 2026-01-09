import { Request, Response, NextFunction } from "express";
import { checkoutService } from "../services/checkout.service";

const postCheckout = (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = checkoutService(req.body);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export { postCheckout };
