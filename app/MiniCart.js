"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { buildCartWhatsAppLink, formatPrice } from "./helpers";

function CartQuantity({ item }) {
  const { updateQuantity } = useCart();

  return (
    <div className="miniCartQuantity" aria-label={`Количество для ${item.name}`}>
      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Уменьшить количество">
        −
      </button>
      <span>{item.quantity}</span>
      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Увеличить количество">
        +
      </button>
    </div>
  );
}

export default function MiniCart() {
  const { items, totalQuantity, knownTotal, hasUnknownPrice, removeItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  if (items.length === 0) {
    return null;
  }

  const totalText = hasUnknownPrice ? "Есть позиции с ценой по запросу" : `Итого: ${formatPrice(knownTotal)}`;

  return (
    <aside className={isOpen ? "miniCart open" : "miniCart"} aria-label="Мини-корзина заказа">
      <button className="miniCartToggle" type="button" onClick={() => setIsOpen((current) => !current)} aria-expanded={isOpen}>
        <span>Ваш заказ</span>
        <strong>{items.length} поз.</strong>
      </button>

      {isOpen ? (
        <div className="miniCartPanel">
          <div className="miniCartHeader">
            <div>
              <p className="eyebrow">Общий заказ</p>
              <h2>Ваш заказ</h2>
            </div>
            <button className="miniCartClose" type="button" onClick={() => setIsOpen(false)} aria-label="Закрыть мини-корзину">
              ×
            </button>
          </div>

          <div className="miniCartList">
            {items.map((item) => (
              <div className="miniCartItem" key={item.id}>
                <div className="miniCartItemText">
                  <strong>{item.name}</strong>
                  <span>{item.price ? `${formatPrice(item.price)} за шт.` : "Цена по запросу"}</span>
                </div>
                <CartQuantity item={item} />
                <button className="miniCartRemove" type="button" onClick={() => removeItem(item.id)}>
                  Удалить
                </button>
              </div>
            ))}
          </div>

          <p className="miniCartTotal">{totalText}</p>
          <p className="miniCartPieces">Всего десертов: {totalQuantity} шт.</p>

          <a className="orderButton miniCartOrder" href={buildCartWhatsAppLink(items)} target="_blank" rel="noreferrer">
            Оформить в WhatsApp
          </a>
        </div>
      ) : null}
    </aside>
  );
}
