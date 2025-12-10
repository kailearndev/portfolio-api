import { UserService } from "@/services/user.service.js";
import { Request, Response } from "express";

// Get User Controller//

const getUser = async (req: Request, res: Response) => {
  try {
    const user = await UserService.getUser();
    if (!user) {
      return res.json({
        id: null,
        email: "",
        name: "",
        fileCV: "",
        projects: [],
        work: [],
        skills: [],
        education: [],
        socialLinks: [],
      });
    }

    return res.json(user);
  } catch (error) {
    console.error("GET USER ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// Create User Controller

const createUser = async (req: Request, res: Response) => {
  const userData = req.body;
  try {
    const newUser = await UserService.createUser(userData);
    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(400).json({ message: "Error creating user", error });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  try {
    await UserService.deleteUser(userId);
    return res.status(204).send();
  } catch (error) {
    return res.status(400).json({ message: "Error deleting user", error });
  }
};
const getUserById = async (req: Request, res: Response) => {
  const email = req.params.email;
  try {
    const user = await UserService.getUserById(email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
export const UserController = {
  getUser,
  createUser,
  deleteUser,
  getUserById,
};
