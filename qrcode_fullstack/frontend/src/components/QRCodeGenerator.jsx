import React, { useState } from "react";

export default function QRCodeGenerator() {
  const [url, setUrl] = useState("");
  const [footerText, setFooterText] = useState("Scan me");
  const [color, setColor] = useState("black");
  const [qrCode, setQrCode] = useState(null);

  const generateQR = async () => {
    const res = await fetch("http://localhost:8000/api/generate/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, footer_text: footerText, color }),
    });
    const blob = await res.blob();
    setQrCode(URL.createObjectURL(blob));
  };

  return (
    <div className="grid grid-cols-2 gap-6 p-6 bg-white rounded-2xl shadow-md">
      <div className="space-y-4">
        <input
          type="text"
          className="border p-2 w-full rounded"
          placeholder="Enter your URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <input
          type="text"
          className="border p-2 w-full rounded"
          placeholder="Label under QR"
          value={footerText}
          onChange={(e) => setFooterText(e.target.value)}
        />

        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={generateQR}
        >
          Generate QR
        </button>
      </div>

      <div className="flex flex-col items-center justify-center">
        {qrCode ? (
          <img src={qrCode} alt="QR Code" />
        ) : (
          <p className="text-gray-400">QR Code preview</p>
        )}
        <p className="mt-2 font-medium">{footerText}</p>
      </div>
    </div>
  );
}