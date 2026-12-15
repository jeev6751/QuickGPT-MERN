import Chat from "../models/Chat.js";
import ai from "../configs/gemini.js";
import Community from "../models/community.js";


// Create a new chat
export const createChat = async (req, res) => {

    try {

        const userId = req.user._id;

        const chatData = {
            userId,
            messages: [],
            name: "New Chat",
            userName: req.user.name
        };

        await Chat.create(chatData);

        res.json({
            success: true,
            message: "Chat created"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


// Get all chats
export const getChats = async (req, res) => {

    try {

        const userId = req.user._id;

        const chats = await Chat
            .find({ userId })
            .sort({ updatedAt: -1 });

        res.json({
            success: true,
            chats
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


// Delete a chat
export const deleteChat = async (req, res) => {

    try {

        const userId = req.user._id;
        const { chatId } = req.body;

        await Chat.deleteOne({
            _id: chatId,
            userId
        });

        res.json({
            success: true,
            message: "Chat Deleted"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


// Generate text or image response
export const generateResponse = async (req, res) => {

    try {

        const {
            chatId,
            prompt,
            mode,
            isPublished
        } = req.body;

        const user = req.user;

        const requiredCredits = mode === "image" ? 3 : 1;

        if (user.credits < requiredCredits) {

            return res.json({
                success: false,
                message: `You need at least ${requiredCredits} credits to generate this response.`
            });

        }

        // Find the chat
        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user._id
        });

        if (!chat) {

            return res.json({
                success: false,
                message: "Chat not found"
            });

        }


        // Save user's message
        chat.messages.push({
            role: "user",
            content: prompt,
            isImage: false,
            timestamp: Date.now()
        });


        // =====================================================
        // TEXT MODE
        // =====================================================

        if (mode === "text") {

            const interaction = await ai.interactions.create({

                model: "gemini-3.5-flash-lite",

                input: prompt

            });


            const response = interaction.output_text;
            user.credits -= 1;
            await user.save();


            // Save AI response
            chat.messages.push({
                role: "assistant",
                content: response,
                isImage: false,
                timestamp: Date.now()
            });


            // Give chat a name
            if (chat.name === "New Chat") {

                chat.name = prompt.slice(0, 30);

            }


            await chat.save();


            return res.json({

                success: true,

                response,

                isImage: false

            });

        }


        // =====================================================
        // IMAGE MODE
        // =====================================================

        if (mode === "image") {

            /*
                ImageKit generates the image directly
                from the text prompt.

                Example:

                https://ik.imagekit.io/your_id/
                ik-genimg-prompt-a cute cat/
                quickgpt-123456.jpg
            */


            const urlEndpoint =
                process.env.IMAGEKIT_URL_ENDPOINT;

            


            if (!urlEndpoint) {

                return res.json({
                    success: false,
                    message: "ImageKit URL endpoint is missing"
                });

            }


            // Encode prompt so special characters
            // don't break the URL
            const encodedPrompt =
                encodeURIComponent(prompt);


            // Create a unique filename
            const fileName =
                `quickgpt-${Date.now()}.jpg`;


            // ImageKit AI generation URL
            const imageUrl =
                `${urlEndpoint}/ik-genimg-prompt-${encodedPrompt}/${fileName}`;


            user.credits -= 3;
            await user.save();

            console.log("ImageKit image URL:");
            console.log(imageUrl);


                // Publish image to Community
            if (isPublished) {

                await Community.create({

                    userId: req.user._id,

                    userName: req.user.name,

                    imageUrl: imageUrl,

                    prompt: prompt

                });

            }


            // Save generated image in MongoDB
            chat.messages.push({

            role: "assistant",

            content: imageUrl,

            isImage: true,

            isPublished: isPublished,

            timestamp: Date.now()

        });


            // Give chat a name
            if (chat.name === "New Chat") {

                chat.name = prompt.slice(0, 30);

            }


            // Save chat
            await chat.save();


            // Send image URL to frontend
            return res.json({

                success: true,

                response: imageUrl,

                isImage: true

            });

        }


        // Invalid mode
        return res.json({

            success: false,

            message: "Invalid mode"

        });


    } catch (error) {

        console.log(
            "Generate response error:",
            error
        );

        res.json({

            success: false,

            message: error.message

        });

    }
};