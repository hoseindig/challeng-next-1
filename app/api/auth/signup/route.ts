import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import User from "../../../../models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password } = body;
        if (!name || !email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        await connectToDatabase();

        const existing = await User.findOne({ email: email.toLowerCase() }).exec();
        if (existing) {
            return NextResponse.json({ error: "User already exists" }, { status: 409 });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email: email.toLowerCase(), password: hashed });

        return NextResponse.json({ ok: true, user: { id: user._id, email: user.email } }, { status: 201 });
    } catch (err: unknown) {
        console.error(err);
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message || "Server error" }, { status: 500 });
    }
}
