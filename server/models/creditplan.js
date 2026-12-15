import mongoose from "mongoose";

const creditPlanSchema = new mongoose.Schema({

    _id: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    credits: {
        type: Number,
        required: true
    },

    features: {
        type: [String],
        default: []
    }

}, {
    timestamps: true
});

const CreditPlan = mongoose.model("CreditPlan", creditPlanSchema);

export default CreditPlan;