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
      ? `Здравствуйте! Хочу оформить заказ: ${dessert.name}. Количество: ${quantity}. Подскажите, пожалуйста, детали, цену и когда можно забрать.`
      : `Здравствуйте! Хочу уточнить по поводу десерта: ${dessert.name}. Подскажите, пожалуйста, состав, начинку и оформление.`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
