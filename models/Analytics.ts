import mongoose, { Schema, Document } from "mongoose";

export interface IAnalytics extends Document {
    date: Date;
    lineChartValue: number;
    pieChartValue: number;
    donutChartValue: number;
    barChartValue: number;
    label: string;
    category: string;
    createdAt: Date;
}

const AnalyticsSchema: Schema = new Schema(
    {
        date: { type: Date, required: true, index: true },
        lineChartValue: { type: Number, required: true },
        pieChartValue: { type: Number, required: true },
        donutChartValue: { type: Number, required: true },
        barChartValue: { type: Number, required: true },
        label: { type: String, required: true },
        category: { type: String, required: true },
    },
    { timestamps: true }
);

const modelName = "Analytics";

export default (mongoose.models[modelName] as mongoose.Model<IAnalytics>) || mongoose.model<IAnalytics>(modelName, AnalyticsSchema);
