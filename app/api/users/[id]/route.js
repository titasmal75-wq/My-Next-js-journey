import { NextResponse } from "next/server";
import { data } from "../../../util/db";

export async function GET(_request, { params }) {
    const { id } = await params;
    const userId = Number(id);

    if (!Number.isInteger(userId) || userId < 1) {
        return NextResponse.json(
            { result: "A valid user id is required", status: false },
            { status: 400 }
        );
    }

    const user = data.find((item) => item.id === userId);

    if (!user) {
        return NextResponse.json(
            { result: "No data", status: false },
            { status: 404 }
        );
    }

    return NextResponse.json({ result: user, status: true });
}
