import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { QuizData } from '../types';

if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            description: "Una lista de preguntas para el quiz.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "El texto de la pregunta." },
                    options: { 
                        type: Type.ARRAY, 
                        description: "Una lista de 4 posibles respuestas.",
                        items: { type: Type.STRING } 
                    },
                    correctAnswer: { type: Type.STRING, description: "La respuesta correcta exacta de la lista de opciones." },
                    explanation: { type: Type.STRING, description: "Una breve explicación de por qué la respuesta es correcta." }
                },
                required: ["question", "options", "correctAnswer", "explanation"]
            }
        }
    },
    required: ["questions"]
};


export const generateQuiz = async (topic: string): Promise<QuizData> => {
    try {
        const prompt = `Eres un experto lingüista y catedrático de la Real Academia Española. Genera un quiz de 5 preguntas de opción múltiple de **alta dificultad** sobre el tema: '${topic}'. Las preguntas deben poner a prueba un conocimiento profundo y sutil de las reglas, excepciones y casos complejos. Las opciones incorrectas deben ser verosímiles y diseñadas para confundir a un hablante avanzado. Cada pregunta debe tener 4 opciones. Una sola opción debe ser la correcta. Devuelve la respuesta en formato JSON, siguiendo el esquema proporcionado.`;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            }
        });
        
        const jsonText = response.text.trim();
        const quizData: QuizData = JSON.parse(jsonText);
        return quizData;

    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("No se pudo generar el quiz. Inténtalo de nuevo.");
    }
};

export const generateWrittenExercise = async (topic: string): Promise<string> => {
    try {
        const prompt = `Eres un experto en gramática española y estilística. Crea un párrafo corto (3-4 frases) en español con 2 o 3 errores gramaticales o de estilo de **alta dificultad** relacionados con el siguiente tema: '${topic}'. Los errores deben ser muy sutiles, de los que incluso un hablante nativo podría cometer, evitando errores obvios o de principiante. No expliques los errores en tu respuesta, solo proporciona el párrafo.`;
        
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                thinkingConfig: { thinkingBudget: 0 }
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Error generating written exercise:", error);
        throw new Error("No se pudo generar el ejercicio. Inténtalo de nuevo.");
    }
};

export const validateWrittenExercise = async (originalText: string, userCorrection: string): Promise<string> => {
    try {
        const prompt = `Eres un corrector de estilo y gramático experto de la Real Academia Española. Tu tono es académico pero claro. El siguiente es un párrafo original que contiene errores sutiles y complejos: '${originalText}'. Un usuario ha propuesto la siguiente corrección: '${userCorrection}'. Analiza la corrección con rigor. Explica de forma detallada y precisa si la corrección es totalmente correcta. Si no lo es, señala los errores que persisten o los nuevos errores introducidos, y proporciona la versión perfectamente corregida, justificando cada cambio con la regla gramatical o de estilo correspondiente. Tu respuesta debe ser exhaustiva y útil para un estudiante avanzado de español.`;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error validating written exercise:", error);
        throw new Error("No se pudo validar la corrección. Inténtalo de nuevo.");
    }
};