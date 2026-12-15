import CreditPlan from "../models/creditplan.js";


// Get all credit plans
export const getCreditPlans = async (req, res) => {

    try {

        const plans = await CreditPlan.find();

        res.json({
            success: true,
            plans
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });

    }
};