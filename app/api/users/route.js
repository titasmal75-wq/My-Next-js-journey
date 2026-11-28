import { NextResponse } from "next/server";

export function GET() {
    return NextResponse.json(
        { name: "Titas", age: "21" },
        { status: 201 }
    );
}