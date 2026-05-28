import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // Yahan aapka main code aayega
    return NextResponse.json({ message: "Hello from the API!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}