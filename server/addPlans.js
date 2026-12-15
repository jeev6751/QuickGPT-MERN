import "dotenv/config";
import connectDB from "./configs/db.js";
import CreditPlan from "./models/creditplan.js";

await connectDB();

const plans = [
    {
        _id: "basic",
        name: "Basic",
        price: 5,
        credits: 50,
        features: [
            "50 credits",
            "Text generation",
            "Image generation"
        ]
    },
    {
        _id: "pro",
        name: "Pro",
        price: 10,
        credits: 120,
        features: [
            "120 credits",
            "Text generation",
            "Image generation",
            "Priority access"
        ]
    },
    {
        _id: "premium",
        name: "Premium",
        price: 20,
        credits: 300,
        features: [
            "300 credits",
            "Text generation",
            "Image generation",
            "Priority access"
        ]
    }
];

await CreditPlan.deleteMany();

await CreditPlan.insertMany(plans);

console.log("Credit plans added successfully");

process.exit();