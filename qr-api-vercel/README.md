# QR via API (Vercel)

这是一个示例项目，演示如何通过 **Next.js API** 生成二维码，而不是前端直接生成。

## 技术栈
- Next.js 14 + App Router
- Tailwind CSS
- [qrcode](https://www.npmjs.com/package/qrcode) (Node.js 库)

## 功能
- 前端输入 URL、颜色、自定义文案
- 请求 `/api/qr` 接口生成 PNG 二维码
- 前端展示二维码并可下载

## 开发
```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 测试。

## 部署
推送到 GitHub/GitLab，然后在 Vercel 导入即可。
