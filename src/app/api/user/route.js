// Notice from where NextResponse is imported:
import { NextResponse } from "next/server";
import connectMongoDB from "@/helpers/db";

// Notice the funciton definiton:
export async function GET(req) {
  try {
    await connectMongoDB();
    return NextResponse.json({ name: 'John Doe' });
  } catch (err) {
    return NextResponse.error(err);
  }
}