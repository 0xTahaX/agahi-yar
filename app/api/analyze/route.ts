import { analyzeRequestSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = analyzeRequestSchema.safeParse(body);
  if (!parsed.success) {
    const message = body ? parsed.error.issues[0].message : "درخواست نامعتبر است.";
    return Response.json({ error: message }, { status: 400 });
  }
  // مدل هنوز وصل نشده است. نتیجه‌ی ساختگی برنمی‌گردانیم.
  return Response.json(
    { error: "تحلیل واقعی هنوز فعال نیست. فعلاً «تحلیل نمونه» را ببینید." },
    { status: 501 },
  );
}
