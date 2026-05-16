import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "我的AI使用进化史",
  description: "一个普通大学生的个人 AI 觉醒史互动展览。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
