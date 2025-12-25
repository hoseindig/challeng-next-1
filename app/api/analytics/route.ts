import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongodb";
import Analytics from "../../../models/Analytics";

export async function GET() {
    try {
        await connectToDatabase();

        // Fetch all analytics data sorted by date
        const data = await Analytics.find({}).sort({ date: 1 }).exec();

        if (data.length === 0) {
            return NextResponse.json({ message: "No data found. Run /api/analytics/seed first." }, { status: 200 });
        }

        return NextResponse.json({ ok: true, data }, { status: 200 });
    } catch (err: unknown) {
        console.error(err);
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message || "Fetch failed" }, { status: 500 });
    }
}
