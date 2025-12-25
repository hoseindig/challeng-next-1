This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Auth (Signup / Login) & MongoDB

This project includes example `signup` and `login` pages using Material UI and simple API routes that save users to MongoDB.

- Install dependencies:

```bash
npm install
```

- Required environment variable:

Create a `.env.local` (or set environment variables) with:

```
MONGODB_URI="your-mongodb-connection-string"
```

- Run dev server:

```bash
npm run dev
```

Notes:
- The API currently returns a simple success payload; for production add secure sessions or JWTs and more validation.
- Passwords are hashed with `bcryptjs` before saving.

## Dashboard & Analytics

Two dashboard implementations are provided to demonstrate both approaches:

- **Server Component Dashboard**: [/dashboard-server](http://localhost:3000/dashboard-server)
  - Data fetched server-side at request time
  - No hydration issues, SEO-friendly
  - Use `async/await` and direct database access

- **Client Component Dashboard**: [/dashboard-client](http://localhost:3000/dashboard-client)
  - Data fetched on client mount with useEffect
  - Interactive charts using Recharts
  - Loading states and error handling

Both dashboards display:
- 📈 **Line Chart** - Trend over time
- 🥧 **Circle Chart (Pie)** - Data distribution
- 🍩 **Donut Chart** - Segmented data
- 📊 **Bar Chart** - Comparative values

To populate dashboards with sample data:
```bash
# POST to seed endpoint (from browser or curl)
curl -X POST http://localhost:3000/api/analytics/seed

# Or click "Seed Data" button in the dashboard UI
```

Data is stored in MongoDB with fields:
- `lineChartValue`, `pieChartValue`, `donutChartValue`, `barChartValue`
- `label` (e.g., "Jan 2025"), `category`, `date`

