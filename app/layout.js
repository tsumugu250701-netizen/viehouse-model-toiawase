import "./globals.css";

export const metadata = {
  title: "Viehouse | 2つのモデルハウス見学",
  description:
    "プロヴァンススタイルとスマートハウスの2棟を見て、比べて、体感できるモデルハウス見学LPです。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
