import OpenAI from "openai";
import { readFileSync } from "fs";
import { validateReceipt, ParsedReceipt, ReceiptItem } from "../../../lib/receipt-schema.js";

function getOpenAIClient(): OpenAI {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is required");
  }
  
  return new OpenAI({
    apiKey: OPENAI_API_KEY,
  });
}

/**
 * Parse a receipt image into structured JSON data
 * 
 * @param imagePath - Path to the receipt image file
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Parsed receipt data validated against schema
 * @throws {Error} if parsing fails or validation fails
 */
export async function parseReceiptFromImage(
  imagePath: string,
  maxRetries: number = 3
): Promise<ParsedReceipt> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const imageBuffer = readFileSync(imagePath);
      const base64Image = imageBuffer.toString("base64");
      const imageFormat = imagePath.toLowerCase().endsWith(".png") ? "png" : "jpeg";
      const imageUrl = `data:image/${imageFormat};base64,${base64Image}`;

      const openai = getOpenAIClient();
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are a receipt parsing expert. Extract all items, prices, quantities, and totals from the receipt image. 
            Return a JSON object with this exact structure:
            {
              "items": [{"name": "string", "price": number, "quantity": number}],
              "total": number,
              "currency": "string (3-letter code)",
              "subtotal": number (optional),
              "tax": number (optional),
              "tip": number (optional),
              "date": "string (optional)",
              "merchant": "string (optional)",
              "location": "string (optional)"
            }
            
            Important:
            - Extract ALL line items with their prices
            - Include quantity if multiple of same item
            - Currency should be 3-letter code (USD, EUR, etc.)
            - Ensure total matches sum of items
            - Return ONLY valid JSON, no markdown formatting`,
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                  detail: "high",
                },
              },
              {
                type: "text",
                text: "Extract all items, prices, and totals from this receipt. Return valid JSON only.",
              },
            ],
          },
        ],
        max_tokens: 2000,
        temperature: 0.1,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("OpenAI API returned empty response");
      }

      let jsonString = content.trim();
      
      if (jsonString.startsWith("```")) {
        const lines = jsonString.split("\n");
        lines.shift();
        if (lines[lines.length - 1]?.trim() === "```") {
          lines.pop();
        }
        jsonString = lines.join("\n");
      }

      const parsedData = JSON.parse(jsonString);
      const validatedReceipt = validateReceipt(parsedData);
      
      return validatedReceipt;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (error instanceof Error && error.message.includes("does not match sum")) {
        throw error;
      }
      
      if (attempt < maxRetries) {
        console.warn(`Parsing attempt ${attempt} failed, retrying...`, lastError.message);
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw new Error(
    `Failed to parse receipt after ${maxRetries} attempts: ${lastError?.message}`
  );
}

/**
 * Parse a receipt from a base64-encoded image string
 * 
 * @param base64Image - Base64-encoded image data
 * @param imageFormat - Image format ("png" or "jpeg", default: "jpeg")
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Parsed receipt data validated against schema
 */
export async function parseReceiptFromBase64(
  base64Image: string,
  imageFormat: "png" | "jpeg" = "jpeg",
  maxRetries: number = 3
): Promise<ParsedReceipt> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const imageUrl = `data:image/${imageFormat};base64,${base64Image}`;

      const openai = getOpenAIClient();
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are a receipt parsing expert. Extract all items, prices, quantities, and totals from the receipt image. 
            Return a JSON object with this exact structure:
            {
              "items": [{"name": "string", "price": number, "quantity": number}],
              "total": number,
              "currency": "string (3-letter code)",
              "subtotal": number (optional),
              "tax": number (optional),
              "tip": number (optional),
              "date": "string (optional)",
              "merchant": "string (optional)",
              "location": "string (optional)"
            }
            
            Important:
            - Extract ALL line items with their prices
            - Include quantity if multiple of same item
            - Currency should be 3-letter code (USD, EUR, etc.)
            - Ensure total matches sum of items
            - Return ONLY valid JSON, no markdown formatting`,
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                  detail: "high",
                },
              },
              {
                type: "text",
                text: "Extract all items, prices, and totals from this receipt. Return valid JSON only.",
              },
            ],
          },
        ],
        max_tokens: 2000,
        temperature: 0.1,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("OpenAI API returned empty response");
      }

      let jsonString = content.trim();
      
      if (jsonString.startsWith("```")) {
        const lines = jsonString.split("\n");
        lines.shift();
        if (lines[lines.length - 1]?.trim() === "```") {
          lines.pop();
        }
        jsonString = lines.join("\n");
      }

      const parsedData = JSON.parse(jsonString);
      const validatedReceipt = validateReceipt(parsedData);
      
      return validatedReceipt;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (error instanceof Error && error.message.includes("does not match sum")) {
        throw error;
      }
      
      if (attempt < maxRetries) {
        console.warn(`Parsing attempt ${attempt} failed, retrying...`, lastError.message);
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw new Error(
    `Failed to parse receipt after ${maxRetries} attempts: ${lastError?.message}`
  );
}
