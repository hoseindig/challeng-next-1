import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.NEXT_PUBLIC_MONGODB_URI;

if (!MONGODB_URI) {
    // Don't throw here to keep errors controllable in serverless environments — handlers will check.
    console.warn("MONGODB_URI is not set. Set it in your environment to enable DB features.");
}

declare global {
    // eslint-disable-next-line no-var
    var _mongoClientPromise: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

const cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } = globalThis._mongoClientPromise || { conn: null, promise: null };

if (!cached.promise) {
    const opts = {};
    cached.promise = mongoose.connect(MONGODB_URI || "", opts).then((m) => {
        return m;
    });
}

export async function connectToDatabase() {
    if (cached.conn) return cached.conn;
    if (!cached.promise) throw new Error("No MongoDB connection promise available");
    cached.conn = await cached.promise;
    globalThis._mongoClientPromise = cached;
    return cached.conn;
}
