"use client";

import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

interface ChartDataPoint {
  label: string;
  lineValue: number;
  pieValue: number;
  donutValue: number;
  barValue: number;
  category: string;
}

interface RawDataPoint {
  label: string;
  lineChartValue: number;
  pieChartValue: number;
  donutChartValue: number;
  barChartValue: number;
  category: string;
}

export default function ClientDashboard() {
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const res = await fetch("/api/analytics");
      const json = await res.json();

      if (json.data && json.data.length > 0) {
        const formatted = json.data.map((d: RawDataPoint) => ({
          label: d.label,
          lineValue: d.lineChartValue,
          pieValue: d.pieChartValue,
          donutValue: d.donutChartValue,
          barValue: d.barChartValue,
          category: d.category,
        }));
        setData(formatted);
        setError(null);
      } else {
        setError("No data found");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleSeed() {
    try {
      setSeeding(true);
      const res = await fetch("/api/analytics/seed", { method: "POST" });
      if (res.ok) {
        await fetchData();
      } else {
        setError("Seed failed");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setSeeding(false);
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          mb: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h4">
          📊 Analytics Dashboard (Client Component)
        </Typography>
        {data.length === 0 && !loading && (
          <Button variant="contained" onClick={handleSeed} disabled={seeding}>
            {seeding ? "Seeding..." : "Seed Data"}
          </Button>
        )}
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      ) : error && data.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="body1" color="error" gutterBottom>
            {error}
          </Typography>
          <Button
            variant="contained"
            onClick={handleSeed}
            sx={{ mt: 2 }}
            disabled={seeding}
          >
            {seeding ? "Seeding..." : "Generate Sample Data"}
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={2}>
          {/* Line Chart */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                📈 Line Chart - Trend Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="lineValue"
                    stroke="#8884d8"
                    name="Line Trend"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Pie Chart (Circle) */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                🥧 Circle Chart (Pie)
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={data.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: ChartDataPoint) => entry.label}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="pieValue"
                  >
                    {data
                      .slice(0, 5)
                      .map((_: ChartDataPoint, index: number) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Donut Chart */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                🍩 Donut Chart
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={data.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: ChartDataPoint) => entry.label}
                    outerRadius={80}
                    innerRadius={40}
                    fill="#8884d8"
                    dataKey="donutValue"
                  >
                    {data
                      .slice(0, 5)
                      .map((_: ChartDataPoint, index: number) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Bar Chart */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                📊 Bar Chart
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="barValue" fill="#82ca9d" name="Bar Data" />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      )}

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" color="textSecondary">
          Client Component Version: Data fetched on mount using useEffect.
          Interactive charts built with Recharts.
        </Typography>
      </Box>
    </Container>
  );
}
