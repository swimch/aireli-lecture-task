import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PlatformUser } from "@enterprise-commerce/core/platform/types"
import { createUser } from "../models/User"

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  const newUser: PlatformUser = {
    id: null,
    email,
    password
  };

  if (!email || !password) {
    res.status(400).json({message: "Email and password can't be empty!"});
    return;
  }
  try {
    const createdUser = await createUser({ id: "", email, password });
    res.status(201).json(createdUser);
  } catch (error: any) {
    if (
      error?.code === "SQLITE_CONSTRAINT" ||
      String(error?.message || "").includes("UNIQUE constraint failed: users.email")
    ) {
      res.status(409).json({ message: "Email already exists" });
      return;
    }
    res.status(500).json({ message: "Failed to register user" });
  }
};