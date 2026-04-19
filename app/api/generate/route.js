import { connectDB } from "@/lib/db";
import Url from "@/lib/url_model"

export async function POST(request) {
    try {
        // 1. Connect DB
        await connectDB();

        // 2. Get request body
        const body = await request.json();

        // 3. Check if short URL exists
        const existing = await Url.findOne({ shorturl: body.shorturl });

        if (existing) {
            return Response.json({
                success: false,
                error: true,
                message: "URL already exists!",
            });
        }

        // 4. Insert new document
        await Url.create({
            url: body.url,
            shorturl: body.shorturl,
        });

        // 5. Return success response
        return Response.json({
            success: true,
            error: false,
            message: "URL Generated Successfully",
        });

    } catch (error) {
        return Response.json({
            success: false,
            error: true,
            message: "Something went wrong",
        });
    }
}