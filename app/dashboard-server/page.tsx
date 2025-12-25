import { connectToDatabase } from "../../lib/mongodb";
import Analytics from "../../models/Analytics";

interface ChartData {
  label: string;
  category: string;
  date: string;
  lineChartValue: number;
  pieChartValue: number;
  donutChartValue: number;
  barChartValue: number;
  _id: string;
}

async function fetchAnalyticsData() {
  try {
    await connectToDatabase();
    const data = await Analytics.find({}).sort({ date: 1 }).lean().exec();
    return data.map((d: any) => ({
      label: d.label,
      category: d.category,
      date: d.date instanceof Date ? d.date.toISOString() : String(d.date),
      lineChartValue: Number(d.lineChartValue || 0),
      pieChartValue: Number(d.pieChartValue || 0),
      donutChartValue: Number(d.donutChartValue || 0),
      barChartValue: Number(d.barChartValue || 0),
      _id: String(d._id),
    }));
  } catch (error) {
    console.error("Failed to fetch analytics:", error);
    return [];
  }
}

export default async function ServerDashboard() {
  const analyticsData: ChartData[] = await fetchAnalyticsData();

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, Arial, sans-serif" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h1 style={{ margin: 0 }}>📊 Analytics Dashboard (Server Rendered)</h1>
        <div>
          <a href="/api/analytics/seed" style={{ marginRight: 12 }}>
            Seed Data
          </a>
          <a href="/dashboard-client">Open Client Dashboard</a>
        </div>
      </header>

      {analyticsData.length === 0 ? (
        <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
          <p>
            No analytics data found. Use the Seed Data link to generate sample
            data.
          </p>
        </div>
      ) : (
        <section>
          <p>
            Showing {analyticsData.length} data points (server-rendered, no
            MUI).
          </p>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th
                  style={{
                    textAlign: "left",
                    borderBottom: "1px solid #eee",
                    padding: "8px",
                  }}
                >
                  Label
                </th>
                <th
                  style={{
                    textAlign: "right",
                    borderBottom: "1px solid #eee",
                    padding: "8px",
                  }}
                >
                  Line
                </th>
                <th
                  style={{
                    textAlign: "right",
                    borderBottom: "1px solid #eee",
                    padding: "8px",
                  }}
                >
                  Pie
                </th>
                <th
                  style={{
                    textAlign: "right",
                    borderBottom: "1px solid #eee",
                    padding: "8px",
                  }}
                >
                  Donut
                </th>
                <th
                  style={{
                    textAlign: "right",
                    borderBottom: "1px solid #eee",
                    padding: "8px",
                  }}
                >
                  Bar
                </th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.map((d) => (
                <tr key={d._id}>
                  <td
                    style={{
                      padding: "8px",
                      borderBottom: "1px solid #f6f6f6",
                    }}
                  >
                    {d.label}
                  </td>
                  <td
                    style={{
                      padding: "8px",
                      textAlign: "right",
                      borderBottom: "1px solid #f6f6f6",
                    }}
                  >
                    {d.lineChartValue}
                  </td>
                  <td
                    style={{
                      padding: "8px",
                      textAlign: "right",
                      borderBottom: "1px solid #f6f6f6",
                    }}
                  >
                    {d.pieChartValue}
                  </td>
                  <td
                    style={{
                      padding: "8px",
                      textAlign: "right",
                      borderBottom: "1px solid #f6f6f6",
                    }}
                  >
                    {d.donutChartValue}
                  </td>
                  <td
                    style={{
                      padding: "8px",
                      textAlign: "right",
                      borderBottom: "1px solid #f6f6f6",
                    }}
                  >
                    {d.barChartValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
