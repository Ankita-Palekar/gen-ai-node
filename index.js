// import OpenAI from "openai"
// import dotenv from "dotenv"
// import  {encoding_for_model} from "tiktoken"

// const prompt = "I am the smartest"
// const model  = "gpt-4o-mini"
// dotenv.config();
// const client = new OpenAI({apiKey: process.env.open_ai_key})
// const response = await client.responses.create({
//     instructions: "give result in 2 sentences",
//     input:[
//         // {role: "system", content: "answer in marathi"},
//         // {role: "developer", content: "give a basic example in js"},
//         {role: "system", content:  prompt}],  
//     model: model
// })

// function calculateToken ()  {
//     const encoder = encoding_for_model(model);
//     const tokenData = encoder.encode(prompt);
//     console.log(tokenData);
// }

// calculateToken();

// console.log(response)



import OpenAI from "openai";
import dotenv from "dotenv"
import express from "express"
// import multer from "multer"
const app = express()

app.get("/",(req, rsp) => {
    rsp.send(`<form action="/upload" enctype="multipart/form-data">
            <input type="file" name="audio">
            <button>Uplaod File</button>
        </form>`)
})

dotenv.config()
const client = new OpenAI({apiKey: process.env.open_ai_key})

app.listen(3200)