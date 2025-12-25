import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import User from "../../../../models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password } = body;
        if (!email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        await connectToDatabase();

        const user = await User.findOne({ email: email.toLowerCase() }).exec();
        if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

        // For now return a success response. In production, issue a secure session or JWT.
        return NextResponse.json({ ok: true, user: { id: user._id, email: user.email } }, { status: 200 });
    } catch (err: unknown) {
        console.error(err);
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message || "Server error" }, { status: 500 });
    }
}
