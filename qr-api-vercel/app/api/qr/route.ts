import { NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";

export async function POST(req: NextRequest) {
  try {
    const { data, color = "#000000", background = "#ffffff" } = await req.json();

    const buffer = await QRCode.toBuffer(data || "https://example.com", {
      color: { dark: color, light: background },
      errorCorrectionLevel: "H",
      margin: 2,
      scale: 8,
    });

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": "inline; filename=qr.png",
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
