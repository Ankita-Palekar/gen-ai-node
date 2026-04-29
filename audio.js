import OpenAI from "openai";
import dotenv from "dotenv"
import {createReadStream} from "fs" 
import express from "express"
import multer from "multer"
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