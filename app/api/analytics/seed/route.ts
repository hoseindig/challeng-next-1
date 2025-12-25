import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import Analytics from "../../../../models/Analytics";

export async function POST() {
    try {
        await connectToDatabase();

        // Clear existing data
        await Analytics.deleteMany({});

        // Generate fake data for the last 12 months
        const fakeData = [];
        const now = new Date();
        const categories = ["Sales", "Revenue", "Users", "Engagement"];

        for (let i = 0; i < 12; i++) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthName = date.toLocaleDateString("en-US", { month: "short", year: "numeric" });

            fakeData.push({
                date,
                lineChartValue: Math.floor(Math.random() * 1000) + 200,
                pieChartValue: Math.floor(Math.random() * 500) + 100,
                donutChartValue: Math.floor(Math.random() * 800) + 150,
                barChartValue: Math.floor(Math.random() * 600) + 300,
                label: monthName,
                category: categories[Math.floor(Math.random() * categories.length)],
            });
        }

        await Analytics.insertMany(fakeData);

        return NextResponse.json({ ok: true, count: fakeData.length }, { status: 201 });
    } catch (err: unknown) {
        console.error(err);
        const message = err instanceof Error ? err.message : String(err);
        return NextResponse.json({ error: message || "Seed failed" }, { status: 500 });
    }
}
