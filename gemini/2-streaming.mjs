import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const stream = await ai.interactions.create({
    model: 'gemini-3.6-flash',
    input: 'Explain how AI works',
    stream: true
});

for await (const event of stream) {
    console.log(event);
}