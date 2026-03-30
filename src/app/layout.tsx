import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "힐링케어 시트 | 원적외선 기능성 좌석 케어 방석",
  description:
    "좌욕의 원리에서 착안한 원적외선 돌출 구조 기능성 방석. 장시간 착석으로 인한 불편함을 케어하는 프리미엄 웰니스 방석입니다. 사무실 기능성 방석, 회음부 케어, 원적외선 방석.",
  keywords:
    "원적외선 방석, 기능성 방석, 좌욕 원리, 회음부 케어, 사무실 기능성 방석, 힐링케어 시트",
  openGraph: {
    title: "힐링케어 시트 | 원적외선 기능성 좌석 케어 방석",
    description:
      "좌욕의 원리에서 착안한 원적외선 돌출 구조 기능성 방석. 장시간 착석 불편함을 케어합니다.",
    type: "website",
    siteName: "힐링케어 시트",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.className} scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
