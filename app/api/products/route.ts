import { ConnectDb } from "@/models";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await ConnectDb();
    const products = await Product.find();
    // return new Response(JSON.stringify(products), {
    //     status: 200,
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    // });
    return NextResponse.json(products, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
