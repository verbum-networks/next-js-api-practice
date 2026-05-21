import { Document } from "mongoose";
import { model, models, Schema } from "mongoose";
export type Categories = "hoodies" | "jeans" | "t-shirts" | "jackets";

export interface IProduct extends Document {
  name: string;
  images: string[];
  coverImage: string;
  price: number;
  category: Categories;
  quantity: number;
  description?: string;
  stockThreshold?: number;
  owner: string;
  sizes?: string[];
}

const productSchema = new Schema<IProduct>({
  name: { type: String, trim: true, required: true },
  images: [String],
  coverImage: String,
  price: { type: Number, min: 0 },
  description: { type: String, trim: true },
  owner: { type: String, ref: "User" },
  category: {
    type: String,
    enum: ["hoodies", "jeans", "t-shirts", "jackets"],
    required: true,
    default: "hoodies",
  },
  quantity: { type: Number, min: 0, default: 0 },
  stockThreshold: { type: Number, min: 0, default: 10 },
  sizes: [String],
});
const Product = models.Product || model<IProduct>("Product", productSchema);

export default Product;
