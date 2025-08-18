'use client';

import { useState } from 'react';

export default function Page() {
  const [url, setUrl] = useState('https://example.com/my-long-url');
  const [label, setLabel] = useState('Scan me');
  const [color, setColor] = useState('#000000');
  const [qrSrc, setQrSrc] = useState<string | null>(null);

  const generateQR = async () => {
    const res = await fetch('/api/qr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: url, color }),
    });
    if (!res.ok) {
      alert('生成二维码失败');
      return;
    }
    const blob = await res.blob();
    setQrSrc(URL.createObjectURL(blob));
  };

  return (
    <main className="mx-auto max-w-3xl p-6 grid md:grid-cols-2 gap-6">
      <div className="card space-y-4">
        <h1 className="text-xl font-semibold">通过 API 生成二维码</h1>

        <div>
          <label className="block text-sm mb-1">URL</label>
          <input className="input" value={url} onChange={e => setUrl(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm mb-1">文案</label>
          <input className="input" value={label} onChange={e => setLabel(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm mb-1">颜色</label>
          <input type="color" className="w-16 h-10" value={color} onChange={e => setColor(e.target.value)} />
        </div>

        <button className="btn" onClick={generateQR}>生成二维码</button>
      </div>

      <div className="flex flex-col items-center justify-center">
        {qrSrc && (
          <div className="space-y-3 text-center">
            <img src={qrSrc} alt="QR Code" className="border rounded-2xl" />
            <div className="text-lg font-medium">{label}</div>
            <a href={qrSrc} download="qr.png" className="btn inline-block">下载二维码</a>
          </div>
        )}
      </div>
    </main>
  );
}
