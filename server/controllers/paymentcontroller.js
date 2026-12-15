import CreditPlan from "../models/creditplan.js";
import User from "../models/User.js";


// Simulated credit purchase
export const createOrder = async (req, res) => {

    try {

        const { planId } = req.body;


        // Find the selected plan
        const plan = await CreditPlan.findById(planId);

        if (!plan) {

            return res.json({
                success: false,
                message: "Credit plan not found"
            });

        }


        // Get the logged-in user
        const user = await User.findById(req.user._id);

        if (!user) {

            return res.json({
                success: false,
                message: "User not found"
            });

        }


        // User can purchase only when
        // credits are 20 or below
        if (user.credits > 20) {

            return res.json({

                success: false,

                message:
                    "You can purchase credits only when your credits are 20 or below."

            });

        }


        // Add purchased credits
        user.credits += plan.credits;

        await user.save();


        res.json({

            success: true,

            message: "Credits purchased successfully",

            credits: user.credits

        });

    } catch (error) {

        console.log(error);

        res.json({

            success: false,

            message: error.message

        });

    }
};