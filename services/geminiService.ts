
import { GoogleGenAI } from "@google/genai";
import { Profession, AspectRatio, ShotType, Resolution, Quality } from "../types";

// Helper to strip the data URL prefix if present
const stripBase64Prefix = (base64: string) => {
  return base64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
};

export const generateProfessionImage = async (
  originalImageBase64: string,
  profession: Profession,
  shotType: ShotType = 'Half Body',
  aspectRatio: AspectRatio = '1:1',
  resolution: Resolution = '4K',
  quality: Quality = 'High',
  backgroundImageBase64?: string | null
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Determine keywords based on resolution selection
  let resolutionKeywords = "highly detailed";
  if (resolution === '4K') resolutionKeywords = "4k resolution, sharp focus, highly detailed texture";
  if (resolution === '8K') resolutionKeywords = "8k resolution, hyper-realistic, uncompressed, raw photo";
  if (resolution === 'HD') resolutionKeywords = "HD quality, clear image";

  // Determine keywords based on quality selection
  let qualityKeywords = "professional photo";
  if (quality === 'Standard') qualityKeywords = "good quality, balanced lighting, clear";
  if (quality === 'High') qualityKeywords = "high quality, professional photography, studio lighting, high fidelity";
  if (quality === 'Ultra') qualityKeywords = "best quality, masterpiece, award-winning photography, incredibly intricate details, perfect composition, cinematic lighting";

  // Construct prompt
  let promptText = `Transform the person in the first image into a ${profession.title}.`;

  if (backgroundImageBase64) {
    promptText += `\n\nCONTEXT: The second image provided is the desired BACKGROUND. Place the subject (from the first image) into the environment depicted in the second image. Adjust the lighting on the subject to match the background perfectly.`;
  }
  
  promptText += `\n\nRequired Style & Context:
  ${profession.promptSuffix}`;

  if (backgroundImageBase64) {
     promptText += `\n(IMPORTANT: Prioritize the visual environment of the provided background image over the generic location description in the style above. However, keep the profession-specific props and attire described.)`;
  }

  promptText += `\n\nTechnical Requirements:
  - View: ${shotType} shot.
  - Resolution: ${resolutionKeywords}.
  - Quality: ${qualityKeywords}.
  - Framing: Ensure the image is perfectly framed. ZOOM OUT slightly to avoid cropping the head, hair, or limbs. The subject must be fully contained within the canvas.
  
  CRITICAL IDENTITY & APPEARANCE INSTRUCTIONS:
  1. **GENDER & IDENTITY**: STRICTLY PRESERVE the gender and facial identity of the source subject (Image 1). Do not swap genders.
  2. **RELIGIOUS ATTIRE (HIJAB/NIQAB)**: If the subject is wearing a **Hijab** (headscarf) or **Niqab** (face veil), you MUST PRESERVE IT. Do not remove it. Adapt the profession's uniform to respect the headwear (e.g., a doctor with a hijab).
  3. **FACE VISIBILITY**: 
     - If wearing a Niqab: Keep the face covered as per the original image, focusing on the eyes.
     - If NOT wearing a Niqab: The face must be FULLY VISIBLE. Do not cover the face with masks, helmets, sunglasses, or shadows. If the profession implies a mask (e.g. Surgeon, Firefighter), hold it in hand.
  4. **SKIN & BEAUTY**: Apply high-quality beauty retouching. Make the skin look smoother, cleaner, and more radiant (flawless skin texture), while keeping the natural facial structure and identity intact.
  5. **CLARITY**: Ensure the image is sharp, not pixelated, and the face is the focal point.
  `;

  const cleanBase64 = stripBase64Prefix(originalImageBase64);

  const parts: any[] = [
    {
      inlineData: {
        mimeType: 'image/jpeg',
        data: cleanBase64,
      },
    }
  ];

  if (backgroundImageBase64) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: stripBase64Prefix(backgroundImageBase64),
      }
    });
  }

  parts.push({ text: promptText });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio
        }
      }
    });

    // Iterate through parts to find the image
    if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data returned from Gemini.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
