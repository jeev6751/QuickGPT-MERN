import Community from "../models/community.js";


// Get all published community images
export const getCommunityImages = async (req, res) => {

    try {

        const images = await Community
            .find()
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            images
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });

    }
};
