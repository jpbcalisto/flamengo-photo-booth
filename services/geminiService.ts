import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateFlamengoImage = async (
  prompt: string,
  imageBase64: string,
  mimeType: string
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstCandidate = response.candidates?.[0];
    const imagePart = firstCandidate?.content?.parts?.find(p => p.inlineData);

    if (imagePart?.inlineData) {
      return imagePart.inlineData.data;
    }
    
    // If no image is returned, provide more specific error feedback.
    console.error("Image generation failed. Full response:", JSON.stringify(response, null, 2));
    const finishReason = firstCandidate?.finishReason;

    // FIX: Cast finishReason to string to handle potential values not in the SDK's FinishReason enum.
    // The API might return more specific reasons for image generation failures.
    switch (finishReason as string) {
      case 'SAFETY':
        throw new Error("A geração da imagem foi bloqueada por motivos de segurança. Por favor, tente uma foto diferente.");
      case 'IMAGE_NO_FACES_FOUND':
         throw new Error("A IA não conseguiu encontrar um rosto nítido em sua foto. Por favor, envie outra imagem.");
      case 'IMAGE_OTHER':
        throw new Error("A IA não conseguiu criar uma imagem com o tema selecionado. Por favor, tente um tema ou foto diferente.");
      default:
        throw new Error("Nenhum dado de imagem encontrado na resposta da IA. O modelo pode ter se recusado a gerar uma imagem para este comando.");
    }

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    // Re-throw the caught error to be handled by the UI component.
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("Falha ao gerar a imagem. O modelo de IA pode estar sobrecarregado ou a entrada era inválida.");
  }
};