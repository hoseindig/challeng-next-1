import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    createdAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, index: true },
        password: { type: String, required: true },
    },
    { timestamps: true }
);

const modelName = "User";

export default (mongoose.models[modelName] as mongoose.Model<IUser>) || mongoose.model<IUser>(modelName, UserSchema);
