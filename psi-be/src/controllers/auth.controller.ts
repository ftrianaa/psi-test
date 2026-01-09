import { Request, Response } from "express";
import { loginService } from "../services/auth.service";

export const login = (req: Request, res: Response) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({
      status: false,
      message: "Username is required"
    });
  }

  const { user, token } = loginService(username);

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  });

  return res.json({
    status: true,
    message: "Login success",
    data: user
  });
};
