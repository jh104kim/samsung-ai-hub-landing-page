import "./globals.css";

export const metadata = {
  title: "Samsung compressor AI Hub",
  description: "C&M Biz. Team AI app hub landing page for compressor and motor business workflows.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
