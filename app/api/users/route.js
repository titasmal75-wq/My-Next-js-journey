import { NextResponse } from "next/server";
import { data } from "../../util/db";

export function GET() {
    return NextResponse.json({ result: data, status: true });
}
   

