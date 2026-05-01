/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDb, User } from "@/models";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const { name, email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ message: "Missing fields" }, { status: 400 });
  }
  try {
    await ConnectDb();
    await User.create({ name, email, password });
    // const user = new User({ name, email, password });
    // await user.save()
    return NextResponse.json(
      {
        message: "User created successfully!!!!",
      },
      { status: 201 },
    );
  } catch (err: any) {
    console.log(err);
    if (err.code === 11000) {
        return NextResponse.json({ message: `Email ${email} already exists` }, { status: 400 });
    }
    return NextResponse.json(
      { message: "Failed to create user" },
      { status: 500 },
    );
  }
}
