import { model, models, Schema } from "mongoose";
export type Role = "admin" | "customer";
export interface IUser {
  email: string;
  password: string;
  name?: string;
  username?: string;
  role: Role;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, lowercase: true, unique: true, trim: true },
  password: { type: String, required: true, select: false },
  name: { type: String, trim: true },
  username: { type: String, trim: true },
  role: {
    type: String,
    required: true,
    enum: ["admin", "customer"],
    lowercase: true,
    default: "customer",
  },
});

export const User = models.User || model<IUser>("User", userSchema);
