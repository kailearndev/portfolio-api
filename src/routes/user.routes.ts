import { UserController } from "@/controllers/user.controller.js";
import { Router } from "express";

const router = Router();
router.get("/user", UserController.getUser);
router.post("/user", UserController.createUser);
router.delete("/user/:id", UserController.deleteUser);
router.get("/user/:email", UserController.getUserById);

export default router;
