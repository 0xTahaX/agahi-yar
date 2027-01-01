import { z } from "zod";

export const MAX_AD_LENGTH = 6000;

export const analyzeRequestSchema = z.object({
  ad: z
    .string()
    .trim()
    .min(1, "متن آگهی را وارد کنید.")
    .max(MAX_AD_LENGTH, `متن آگهی نباید بیشتر از ${MAX_AD_LENGTH.toLocaleString("fa-IR")} نویسه باشد.`),
});

export const analysisSchema = z.object({
  summary: z.string().min(1),
  projectType: z.string().min(1),
  skills: z.array(z.string()).min(1),
  fit: z.object({ score: z.number().int().min(0).max(100), reasons: z.array(z.string()).min(1) }),
  risks: z.array(z.object({ title: z.string(), detail: z.string() })),
  questions: z.array(z.string()),
  proposal: z.string().min(1),
});

export type Analysis = z.infer<typeof analysisSchema>;
