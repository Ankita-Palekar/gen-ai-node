import OpenAI from "openai";
import dotenv from "dotenv"
import {writeFileSync} from 'fs'
dotenv.config()
const client = new OpenAI({apiKey: process.env.open_ai_key})
async function main(){
    const response = await client.images.generate({
        model: "dall-e-2",prompt:"generate a gibli art  for a girl holding a cat on a beach",
        size: "512x512",
        response_format:"b64_json",
        n:1
    })
    console.log(response)

    const rowImage = response.data[0].b64_json
    const path = "./generateImg1.png"
    const buffer = Buffer.from(rowImage, 'base64')
    writeFileSync(path, buffer);
    console.log("Image is saved and path is "+path)

}

main();