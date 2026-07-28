// Import and configure OpenAI, database, and axios for AI operations
import OpenAI from "openai";
import sql from "../configs/db.js";
import axios from "axios";
import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";

// Initialize OpenAI client for Gemini API
const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


// This function generates an article using AI and saves it to the database.
// Steps:
// 1. Get user info and request data (prompt and length)
// 2. Check if the user is allowed to use this feature (free or premium)
// 3. Ask the AI to write an article based on the prompt
// 4. Save the article to the database
// 5. If the user is free, update their usage count
// 6. Send the article back to the client
export const generateArticle = async (req, res) => {
    try {
        const userId = req.userId || 'anonymous';
        const { prompt, userPrompt, length } = req.body; // Get both prompts and length from the request
        const plan = req.plan; // User's plan (free or premium)
        const freeUsage = req.free_usage; // How many free uses the user has left

        // If the user is free and has used up their limit, block the request
        if (plan !== 'premium' && freeUsage >= 10) {
            return res.json({
                success: false,
                message: 'Free usage limit exceeded. Upgrade to premium for unlimited access.'
            });
        }

        // Ask the AI to generate an article using the full prompt with instructions
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt, // Use full prompt with AI instructions for generation
                },
            ],
            temperature: 0.7,
            max_tokens: length * 2, // Allow more tokens than word count to ensure completion
        });

        const content = response.choices[0].message.content; // Get the article text from the AI response

        // Save the article to the database using the clean user prompt for display
        await sql`
            INSERT INTO creations (user_id, prompt, content, type)
            VALUES (${userId}, ${userPrompt || prompt}, ${content}, 'article')
        `;

        // If the user is free, increase their usage count
        if (plan !== 'premium') {
            // free usage tracking is disabled for anonymous access
        }

        // Send the article back to the client
        res.json({
            success: true,
            content
        });

    } catch (error) {
        console.log(error.message);
        res.json({
            success: false,
            message: error.message
        });
    }
}


// This function generates blog titles using AI and saves them to the database.
// Steps are similar to generateArticle, but for blog titles.
export const generateBlogTitle = async (req, res) => {
    try {
        const userId = req.userId || 'anonymous';
        const { prompt } = req.body;
        const plan = req.plan;
        const freeUsage = req.free_usage;

        // Check usage limit for free users
        if (plan !== 'premium' && freeUsage >= 10) {
            return res.json({
                success: false,
                message: 'Free usage limit exceeded. Upgrade to premium for unlimited access.'
            });
        }

        // Ask the AI to generate blog titles
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 100,
        });

        const content = response.choices[0].message.content; // Get the blog titles from the AI response

        // Save the blog titles to the database
        await sql`
            INSERT INTO creations (user_id, prompt, content, type)
            VALUES (${userId}, ${prompt}, ${content}, 'blog-title')
        `;

        // If the user is free, increase their usage count
        if (plan !== 'premium') {
            // free usage tracking is disabled for anonymous access
        }

        // Send the blog titles back to the client
        res.json({
            success: true,
            content
        });

    } catch (error) {
        console.log(error.message);
        res.json({
            success: false,
            message: error.message
        });
    }
}


// This function generates an image using ClipDrop and stores the result directly.
// Steps:
// 1. Check if the user is premium (only premium users can use this)
// 2. Send the prompt to the ClipDrop API to generate an image
// 3. Convert the image data to base64 format
// 4. Save the image data in the database
// 5. Return the image to the client
export const generateImage = async (req, res) => {
    try {
        const userId = req.userId || 'anonymous';
        const { prompt, publish } = req.body;
        const plan = req.plan;

        // Only premium users can generate images
        if (plan !== 'premium') {
            return res.json({
                success: false,
                message: "Free users cannot generate images. Upgrade to premium for this feature."
            });
        }

        // Prepare the prompt for the ClipDrop API
        const formData = new FormData()
        formData.append('prompt', prompt);
        // Call the ClipDrop API to generate an image
        const {data} = await axios.post("https://clipdrop-api.co/text-to-image/v1", formData, {
            headers: {'x-api-key': process.env.CLIPDROP_API_KEY,},
            responseType: 'arraybuffer',
        })

        // Use a data URL so no third-party image hosting service is required.
        const base64Image = `data:image/png;base64,${Buffer.from(data, 'binary').toString('base64')}`;

        // Save the generated image directly to the database.
        await sql`
            INSERT INTO creations (user_id, prompt, content, type, publish)
            VALUES (${userId}, ${prompt}, ${base64Image}, 'image', ${publish ?? false})
        `;

        // Send the image URL back to the client
        res.json({
            success: true,
            content: base64Image
        });

    } catch (error) {
        console.log(error.message);
        res.json({
            success: false,
            message: error.message
        });
    }
}



// This function reviews a user's uploaded resume (PDF), generates AI feedback, and saves the review in the database.
// Only premium users can use this feature.
export const resumeReview = async (req, res) => {
    try {
        const userId = req.userId || 'anonymous'; // Get the user's ID from the request
        const resume = req.file;   // Get the uploaded resume file
        const plan = req.plan;       // Get the user's plan (free or premium)

        if (!resume || resume.mimetype !== 'application/pdf') {
            return res.status(400).json({ success: false, message: 'Please upload a PDF resume.' });
        }

        // Only premium users can use this feature
        if (plan !== 'premium') {
            return res.json({
                success: false,
                message: "Free users cannot use this feature. Upgrade to premium for resume review."
            });
        }

        // Check if the resume file size exceeds 5MB
        if(resume.size > 5 * 1024 * 1024){
            return res.json({
                success: false,
                message: "Resume file size exceeds 5MB limit."
            });
        } 

        // Read the resume file into a buffer
        const dataBuffer = fs.readFileSync(resume.path);
        // Parse the PDF to extract text content
        const pdfData = await pdf(dataBuffer);

        // Create a comprehensive prompt for the AI to review the resume with word count guidance
        const prompt = `Please provide a detailed review of the following resume in approximately 800 words. Include specific feedback on strengths, weaknesses, and actionable improvements. Resume content:\n\n${pdfData.text}`;

        // Ask the AI to generate comprehensive feedback for the resume
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 1600, // 800 words * 2 = adequate tokens for complete response
        });

        const content = response.choices[0].message.content; // Get the feedback text from the AI response
        // Save the feedback in the database
        await sql`
            INSERT INTO creations (user_id, prompt, content, type)
            VALUES (${userId}, 'review the uploaded resume', ${content}, 'resume-review')
        `;

        // Send the feedback back to the client
        res.json({
            success: true,
            content
        });

    } catch (error) {
        console.log(error.message);
        res.json({
            success: false,
            message: error.message
        });
    }
}
