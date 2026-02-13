
import { GoogleGenAI, Type } from "@google/genai";
import { DesignState, GenerationResult } from "../types";

export const generateDesignContent = async (design: DesignState): Promise<GenerationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // 1. Generate text details & Specs
  const textResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a luxurious marketing description and technical specifications for a private jet. 
    Design Specs:
    Model: ${design.modelName}
    Brand Identity/Logo Vibe: ${design.brandIdentity}
    Type: ${design.type}
    Exterior: ${design.exteriorTheme}
    Interior: ${design.interiorStyle}
    Amenities: ${design.amenities.join(', ')}
    Target Range: ${design.range} nm
    Capacity: ${design.capacity} passengers`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING },
          specs: {
            type: Type.OBJECT,
            properties: {
              maxSpeed: { type: Type.STRING },
              range: { type: Type.STRING },
              engines: { type: Type.STRING },
              avionics: { type: Type.STRING }
            },
            required: ["maxSpeed", "range", "engines", "avionics"]
          }
        },
        required: ["description", "specs"]
      }
    }
  });

  const parsedText = JSON.parse(textResponse.text || '{}');

  // 2. Generate Brand Logo
  const logoResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A professional, minimalist, ultra-luxury aviation logo. 
          Concept: ${design.brandIdentity}. 
          Style: Vector, flat design, clean lines, metallic gold or silver finish on a dark charcoal background. 
          Symbolic, sophisticated, expensive feel. No text unless it is a single elegant letter. 
          Centered, symmetrical.`
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  let logoUrl = '';
  for (const part of logoResponse.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      logoUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  // 3. Generate Exterior Image (Full Body)
  const exteriorResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A hyper-realistic, professional 3/4 profile view of a sleek, modern ultra-luxury private jet flying high above the clouds. 
          The jet has a pristine, glossy finish reflecting the soft orange light of a sunset. 
          The airframe is the ${design.modelName} model. 
          The livery is subtle and elegant. High-altitude, wide-angle aviation photography. 8k resolution, cinematic lighting.`
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  let exteriorImageUrl = '';
  for (const part of exteriorResponse.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      exteriorImageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  // 4. Generate Interior Image (Cabin)
  const interiorResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A hyper-realistic, professional wide-angle interior shot of an ultra-luxurious private jet cabin. 
          The interior style is ${design.interiorStyle}. It features ${design.amenities.join(' and ')}. 
          The branding theme is ${design.brandIdentity}.
          The lighting is cinematic and warm. High-end materials like leather, polished wood, and gold trim are visible. 
          The exterior visible through the window shows the sunset over the clouds. No people. 8k resolution, architectural photography style.`
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  let imageUrl = '';
  for (const part of interiorResponse.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  return {
    imageUrl: imageUrl || 'https://picsum.photos/1200/800',
    exteriorImageUrl: exteriorImageUrl || 'https://picsum.photos/1200/801',
    logoUrl: logoUrl || 'https://picsum.photos/400/400',
    description: parsedText.description,
    specs: parsedText.specs
  };
};
