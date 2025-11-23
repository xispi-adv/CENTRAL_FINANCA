import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (transactions: Transaction[], userQuestion: string): Promise<string> => {
  try {
    // Simplify data for the prompt to save tokens and improve focus
    const simplifiedData = transactions.map(t => ({
      d: t.date,
      a: t.amount,
      c: t.category,
      t: t.type,
      desc: t.description
    }));

    const dataString = JSON.stringify(simplifiedData);

    const prompt = `
      Você é um consultor financeiro especialista e amigável do app "OrçaMente".
      Analise os seguintes dados de transações financeiras (JSON):
      ${dataString}

      O usuário perguntou: "${userQuestion}"

      Com base nos dados fornecidos:
      1. Forneça uma resposta direta, prática e em português do Brasil.
      2. Use formatação Markdown (negrito, listas) para facilitar a leitura.
      3. Seja empático mas objetivo. Se o saldo for negativo, sugira cortes específicos.
      4. Se não houver dados suficientes para responder, peça mais informações gentilmente.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Desculpe, não consegui analisar seus dados no momento.";
  } catch (error) {
    console.error("Error fetching Gemini advice:", error);
    return "Ocorreu um erro ao consultar o assistente financeiro. Verifique sua chave de API ou tente novamente mais tarde.";
  }
};