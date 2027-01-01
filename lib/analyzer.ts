import { analysisSchema, type Analysis } from "./schema.ts";

/** هر ارائه‌دهنده‌ی مدل فقط این رابط را پیاده می‌کند. */
export interface AnalysisProvider {
  analyze(input: { ad: string }): Promise<unknown>;
}

export class InvalidModelOutputError extends Error {}

/** خروجی مدل را اعتبارسنجی می‌کند و در صورت خرابی یک بار دیگر تلاش می‌کند. */
export async function runAnalysis(provider: AnalysisProvider, ad: string, attempts = 2): Promise<Analysis> {
  for (let i = 0; i < attempts; i++) {
    const parsed = analysisSchema.safeParse(await provider.analyze({ ad }));
    if (parsed.success) return parsed.data;
  }
  throw new InvalidModelOutputError("خروجی مدل معتبر نبود.");
}
