import { generateAcord25Pdf, getAcord25DefaultData, type Acord25Data } from "@/lib/pdf";
import { generateGenericAcordPdf } from "@/lib/pdf";
import { getAcordTemplate } from "@/data/acord-templates";

export async function POST(request: Request) {
  let body: { formNumber: string; fieldValues: Record<string, string> };

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { formNumber, fieldValues } = body;

  if (!formNumber) {
    return Response.json({ error: "formNumber is required" }, { status: 400 });
  }

  let pdfBytes: Uint8Array;

  if (formNumber === "25") {
    // Full ACORD 25 generation
    const defaults = getAcord25DefaultData();
    const data: Acord25Data = {
      ...defaults,
      ...Object.fromEntries(
        Object.entries(fieldValues).map(([key, value]) => {
          // Convert "true"/"false" strings to booleans for checkbox fields
          if (value === "true") return [key, true];
          if (value === "false") return [key, false];
          return [key, value];
        })
      ),
    } as unknown as Acord25Data;

    pdfBytes = await generateAcord25Pdf(data);
  } else {
    // Generic form generation
    const template = getAcordTemplate(formNumber);
    if (!template) {
      return Response.json({ error: `ACORD ${formNumber} template not found` }, { status: 404 });
    }

    pdfBytes = await generateGenericAcordPdf(formNumber, template.name, fieldValues);
  }

  return new Response(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="ACORD-${formNumber}.pdf"`,
    },
  });
}
