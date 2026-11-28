import { NextResponse } from "next/server";
import { data } from "../../util/db";

export function GET() {
    return NextResponse.json({
        result: data,
        status: true
    });
}

export async function POST(req) {

    const payload = await req.json();

    console.log(payload);

    if (!payload.name || !payload.age || !payload.email) {
        return NextResponse.json(
            {
                result: "Required fields not found",
                success: false
            },
            { status: 400 }
        );
    }

    return NextResponse.json({
        result: "Hello",
        data: payload,
        success: true
    });
}