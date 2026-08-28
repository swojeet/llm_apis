import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
    model: 'gemini-3.6-flash',
    input: 'I have 2 dogs in my house.',
});
console.log('Response 1: ', interaction.output_text);

const interaction2 = await ai.interactions.create({
    model: 'gemini-3.6-flash',
    input: 'How many paws are in my house?',
    previous_interaction_id: interaction.id,
});

console.log('Response 2: ', interaction2.output_text);