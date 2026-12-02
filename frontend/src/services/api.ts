import axios from "axios";
import { z } from "zod";

const healthSchema = z.object({ status: z.literal("ok") });
const errorSchema = z.object({ detail: z.string() });
export const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",
  timeout: 8000,
});

export async function getHealth(signal?: AbortSignal) {
  const { data } = await api.get<unknown>("/health", { signal });
  return healthSchema.parse(data);
}

export function apiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const result = errorSchema.safeParse(error.response?.data);
    if (result.success) return result.data.detail;
  }
  return "Could not reach the DocMind API.";
}
