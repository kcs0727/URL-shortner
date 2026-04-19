import { redirect } from "next/navigation"
import { connectDB } from "@/lib/db";
import Url from "@/lib/url_model"


export default async function Page({ params }) {

    await connectDB();
    const shorturl = (await params).shorturl

    const doc = await Url.findOne({ shorturl })
    if (doc) {
        redirect(doc.url)
    }
    else {
        redirect(`${process.env.NEXT_PUBLIC_HOST}`)
    }

}