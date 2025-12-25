"use client";

import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";

interface ChartData {
  label: string;
  category: string;
}

interface ServerDashboardClientProps {
  analyticsData: ChartData[];
}

function ChartComponent({
  data,
  title,
  chartType,
}: {
  data: ChartData[];
  title: string;
  chartType: string;
}) {
  return (
    <Paper sx={{ p: 2, height: 350, display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="body2" color="textSecondary">
          Chart Type: {chartType} | Data Points: {data.length}
        </Typography>
      </Box>
    </Paper>
  );
}

export function ServerDashboardClient({
  analyticsData,
}: ServerDashboardClientProps) {
  const hasData = analyticsData.length > 0;

  const handleSeed = async () => {
    const res = await fetch("/api/analytics/seed", { method: "POST" });
    if (res.ok) {
      window.location.reload();
    }
  };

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
          📊 Analytics Dashboard (Server Component)
        </Typography>
        {!hasData && (
          <Button variant="contained" onClick={handleSeed}>
            Seed Data
          </Button>
        )}
      </Box>

      {!hasData ? (
        <Paper sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="body1" gutterBottom>
            No analytics data found. Click &ldquo;Seed Data&rdquo; to generate
            sample data.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={6}>
            <ChartComponent
              data={analyticsData}
              title="Line Chart - Trend"
              chartType="Line"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <ChartComponent
              data={analyticsData}
              title="Circle Chart (Pie)"
              chartType="Pie"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <ChartComponent
              data={analyticsData}
              title="Donut Chart"
              chartType="Donut"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <ChartComponent
              data={analyticsData}
              title="Bar Chart"
              chartType="Bar"
            />
          </Grid>
        </Grid>
      )}

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" color="textSecondary">
          Server Component Version: Data fetched at request time; UI rendered as
          client component.
        </Typography>
      </Box>
    </Container>
  );
}
