import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "吴忠衡 | AI 应用 · Agent · 工业软件",
  description: "2027 届信息科技本科生，方向为 AI 应用与 Agent 工程，做过产线 OCR 追溯系统、个人 AI Agent 与企业业务平台。",
  metadataBase: new URL("https://wu-zhongheng-portfolio.vercel.app"),
  openGraph: {
    title: "吴忠衡 | AI 应用 · Agent · 工业软件",
    description: "2027 届信息科技本科生，方向为 AI 应用与 Agent 工程，做过产线 OCR 追溯系统、个人 AI Agent 与企业业务平台。",
    type: "website",
    locale: "zh_CN",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080c13",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
