import { z } from "zod";

export const ReceiptItemSchema = z.object({
  name: z.string().min(1, "Item name cannot be empty"),
  price: z.number().positive("Price must be positive"),
  quantity: z.number().int().positive("Quantity must be a positive integer").default(1),
});

export type ReceiptItem = z.infer<typeof ReceiptItemSchema>;

export const ParsedReceiptSchema = z.object({
  items: z.array(ReceiptItemSchema).min(1, "Receipt must have at least one item"),
  total: z.number().positive("Total must be positive"),
  currency: z.string().length(3, "Currency must be a 3-letter code (e.g., USD, EUR)").default("USD"),
  subtotal: z.number().positive().optional(),
  tax: z.number().nonnegative().optional(),
  tip: z.number().nonnegative().optional(),
  date: z.string().optional(),
  merchant: z.string().optional(),
  location: z.string().optional(),
});

export type ParsedReceipt = z.infer<typeof ParsedReceiptSchema>;

export function validateReceiptTotal(receipt: ParsedReceipt, tolerance: number = 0.01): boolean {
  const calculatedTotal = receipt.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const difference = Math.abs(receipt.total - calculatedTotal);
  return difference <= tolerance;
}

export function validateReceipt(data: unknown): ParsedReceipt {
  const receipt = ParsedReceiptSchema.parse(data);
  
  if (!validateReceiptTotal(receipt)) {
    const calculatedTotal = receipt.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    throw new Error(
      `Receipt total (${receipt.total}) does not match sum of items (${calculatedTotal})`
    );
  }
  
  return receipt;
}
