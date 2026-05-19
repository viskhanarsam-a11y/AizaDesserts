import "./globals.css";
import { CartProvider } from "./CartProvider";
import MiniCart from "./MiniCart";

export const metadata = {
  title: "Aiza Desserts",
  description: "Домашние десерты на заказ в Грозном"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <CartProvider>
          {children}
          <MiniCart />
        </CartProvider>
      </body>
    </html>
  );
}
