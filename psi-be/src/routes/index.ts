import { Router } from "express";
import { healthCheck } from "../controllers/health.controller";
import { postCheckout } from "../controllers/checkout.controller";
import { getUsers } from "../controllers/user.controller";
import { login } from "../controllers/auth.controller";

const router = Router();

router.get("/health", healthCheck);

router.post("/checkout", postCheckout);

router.get("/users", getUsers)

router.post("/login", login)

export default router;
