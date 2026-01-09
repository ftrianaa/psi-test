import { users } from "../models/user.model";
import { v4 as uuidv4 } from "uuid";
import { signToken } from "../utils/jwt";

export const loginService = (username: string) => {
  let user = users.find(u => u.username === username);

  if (!user) {
    user = {
      id: uuidv4(),
      username
    };
    users.push(user);
  }

  const token = signToken({
    id: user.id,
    username: user.username
  });

  return { user, token };
};
