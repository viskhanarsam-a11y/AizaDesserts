import { categories, whatsappNumber } from "./data";

export function formatPrice(price) {
  if (!price) {
    return "Цена по запросу";
  }

  return `${price.toLocaleString("ru-RU")} ₽`;
}

export function getCategoryName(categoryId) {
  return categories.find((category) => category.id === categoryId)?.name || "Десерт";
}

export function buildWhatsAppLink(type, dessert, quantity) {
  const text =
    type === "order"
      ? `Ассаляму алейкум! Хочу оформить заказ: ${dessert.name}. Количество: ${quantity} шт.`
      : `Ассаляму алейкум! Хочу уточнить по поводу десерта: ${dessert.name}.`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildCartWhatsAppLink(items) {
  const lines = items.map((item, index) => `${index + 1}. ${item.name} - ${item.quantity} шт.`);
  const text = `Ассаляму алейкум! Хочу оформить заказ:\n\n${lines.join("\n")}`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
