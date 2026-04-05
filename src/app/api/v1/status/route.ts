export async function GET() {
  return Response.json({
    status: "ok",
    service: "FormFlow API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}
