import { model, models, Schema } from "mongoose";

export interface IProduct {
    name: string;
    images: string[];
    coverImage: string;
    price: number;
    description?: string;
    owner: string; 
}

const productSchema = new Schema<IProduct>({
    name: {type: String, trim: true, required:true},
    images: [String],
    coverImage: String,
    price: {type: Number, min: 0},
    description:{ type: String, trim :true},
    owner: {type: String, ref: "User"}
});

const Product = models.Product || model<IProduct>("Product", productSchema);

export default Product;