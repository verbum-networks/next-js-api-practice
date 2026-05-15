import { connect } from "mongoose";

export * from "./User";
export * from "./Product"
export async function ConnectDb() {
  try {
    await connect(process.env.MONGO_URL!);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(err);
  }
}
