import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI();

// Load local images
const imageBytes = fs.readFileSync('gemini/images/cat.jpg');
const imageB64 = imageBytes.toString('base64');

const image2Bytes = fs.readFileSync('gemini/images/dog.jpg');
const image2B64 = image2Bytes.toString('base64');

const interaction = await ai.interactions.create({
    model: 'gemini-3.6-flash',
    input: [
        { type: 'text', text: 'Compare this two local images'},
        {
            type: 'image',
            data: imageB64,
            mime_type: 'image/jpeg',
        },
        {
            type: 'image',
            data: image2B64,
            mime_type: 'image/jpeg',
        }
    ],
});

console.log(interaction.output_text);
