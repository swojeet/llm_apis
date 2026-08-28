import { GoogleGenAI } from "@google/genai";
import * as fs from 'node:fs';

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
    model: 'gemini-2.5-flash-image',
    input: 'Generate an image of a futuristic city skyline at sunset',
});

const generatedImage = interaction.output_image;
if (generatedImage) {
    const buffer = Buffer.from(generatedImage.data, 'base64');
    fs.writeFileSync('generated_image.png', buffer)
}