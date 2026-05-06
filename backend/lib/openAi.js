import dotenv from "dotenv"
dotenv.config()
import OpenAI from "openai";
import fs from "fs"

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

const extractInfoFromCV = async (cvText) => {
  const prompt = `
    You are an AI agent tasked with extracting key information from a CV. Please extract the following details:

    1. **Name**: Full name of the individual.
    2. **Email**: Email address provided in the CV.
    3. **Phone/Contact Number**: Any phone or contact number listed.
    4. **Address**: Any address mentioned (street, city, country).
    5. **Skills**: List of skills mentioned (both technical and soft skills).
    6. **Total Experience**: The total years of professional experience, including previous roles.
    7. **Education**: Any education or degree information mentioned (include degree, university, and years).
    8. **Work Experience**: List of past job titles, companies, and durations.
    9. **Certifications**: Any certifications or courses listed.
    10. **Languages**: Any languages spoken or written.

    Extract the information and present it in a structured JSON format. If any information is missing or unclear in the CV, mark it as unavailable.

    CV Content: ${cvText}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // or another appropriate model
      messages: [
        { role: 'system', content: prompt },
      ],
      response_format: {
                type: "json_object",
                schema: {
                    "name": "string",
                    "email": "string",
                    "phone": "string",
                    "address": "string",
                    "skills": "array",
                    "linkedin": "string",
                    "github": "string",
                    "facebook": "string",
                    "instagram": "string",
                    "twitter": "string",
                    "totalExperience": "number",
                    "education": "array",
                    "workExperience": "array",
                    "certifications": "array",
                    "spokenLangiages": "array",
                }
            },

    });

    return JSON.parse(response.choices[0].message.content);

  } catch (error) {
    console.error('Error extracting information:', error);
    return null;
  }
};


export default extractInfoFromCV;

// const cvText = fs.readFileSync('cv.txt', 'utf-8'); // Read CV from a text file

// xtractInfoFromCV(cvText).then((result) => {
//   console.log('Extracted Information:', result);
// });