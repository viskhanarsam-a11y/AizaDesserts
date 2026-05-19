import "./globals.css";

export const metadata = {
  title: "Aiza Desserts",
  description: "Домашние десерты на заказ в Грозном"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
