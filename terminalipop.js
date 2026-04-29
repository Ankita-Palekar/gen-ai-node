import OpenAI from "openai";
import dotenv from "dotenv"
dotenv.config()
const client = new OpenAI({apiKey: process.env.open_ai_key})


const context = [
    {
        role: 'system',
        content: 'keep answer short and simple'
    }
]

async function aiAnswers(qsn){
    context.push({role: 'user', content: qsn});
    const response = await client.responses.create({
        model: "gpt-4o-mini",
        input : context
    })

    context.push({role: 'assistant', content: response.output_text})
    console.log(response.output_text);
}

process.stdout.write("Ask your Question: ");
process.stdin.on("data", (data) => {
    console.log(data.toString().trim());
    const qsn = data.toString().trim();
    if(qsn == "exit"){
        process.exit();
    }else{
        aiAnswers(qsn)
    }
})