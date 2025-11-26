import { GoogleGenAI } from "@google/genai";
import { Ticker } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketAnalysis = async (ticker: Ticker, timeframe: string = "24h") => {
  try {
    const prompt = `
      Act as a senior crypto market analyst. 
      Analyze the following market data for ${ticker.symbol}:
      - Current Price: $${ticker.price.toFixed(2)}
      - 24h Change: ${ticker.change24h.toFixed(2)}%
      - 24h Volume: ${ticker.volume.toLocaleString()}
      - 24h High: $${ticker.high.toFixed(2)}
      - 24h Low: $${ticker.low.toFixed(2)}
      
      Provide a concise, professional 2-sentence summary of the market sentiment (Bullish, Bearish, or Neutral) and a key key technical level to watch. 
      Do not give financial advice. Keep it strictly analytical.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Market analysis currently unavailable. Please check your network connection.";
  }
};

export const getGeneralMarketNews = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 3 short, realistic, breaking news headlines for the cryptocurrency market today. Format as a JSON array of strings.",
      config: {
        responseMimeType: "application/json"
      }
    });
    
    return JSON.parse(response.text) as string[];
  } catch (error) {
    return [
      "Bitcoin consolidates above support levels as institutional interest grows.",
      "Ethereum upgrade scheduled for next quarter, developers confirm.",
      "Global regulatory framework discussions heat up in G20 summit."
    ];
  }
}
