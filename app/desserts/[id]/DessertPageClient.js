"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../CartProvider";
import { buildWhatsAppLink, formatPrice, getCategoryName } from "../../helpers";

function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <div className="quantity" aria-label="Выбор количества">
      <button type="button" onClick={onDecrease} aria-label="Уменьшить количество">
        −
      </button>
      <span>{value}</span>
      <button type="button" onClick={onIncrease} aria-label="Увеличить количество">
        +
      </button>
    </div>
  );
}

function DetailPhoto({ dessert, activePhoto, onNextPhoto }) {
  const hasPhoto = dessert.photos.length > 0;
  const photo = dessert.photos[activePhoto] || dessert.photos[0];

  if (!hasPhoto) {
    return (
      <div className="photoPlaceholder detailPhoto" aria-label="Фото скоро появится">
        <span className="placeholderMark">Aiza</span>
        <strong>Фото скоро появится</strong>
        <small>Пока оставили аккуратную заглушку без чужих изображений</small>
      </div>
    );
  }

  return (
    <button className="photoButton detailPhoto" type="button" onClick={onNextPhoto} aria-label="Показать следующее фото">
      <img src={photo} alt={dessert.name} />
      {dessert.photos.length > 1 ? <span className="photoCounter">{activePhoto + 1}/{dessert.photos.length}</span> : null}
    </button>
  );
}

export default function DessertPageClient({ dessert }) {
  const [quantity, setQuantity] = useState(1);
  const [activePhoto, setActivePhoto] = useState(0);
  const [notice, setNotice] = useState("");
  const { addItem } = useCart();
  const itemTotal = dessert.price ? dessert.price * quantity : null;

  function nextPhoto() {
    if (dessert.photos.length < 2) {
      return;
    }

    setActivePhoto((current) => (current + 1) % dessert.photos.length);
  }

  function addDessertToCart() {
    addItem(dessert, quantity);
    setNotice(`${dessert.name} добавлен в общий заказ`);
  }

  return (
    <main className="pageShell dessertPage">
      <Link className="backLink" href="/">
        ← Вернуться в каталог
      </Link>

      <section className="dessertDetailLayout" aria-label={`Карточка десерта ${dessert.name}`}>
        <DetailPhoto dessert={dessert} activePhoto={activePhoto} onNextPhoto={nextPhoto} />

        <div className="detailPanel staticPanel">
          <div className="detailContent">
            <p className="categoryLabel">{getCategoryName(dessert.category)}</p>
            <h1>{dessert.name}</h1>
            <p>{dessert.description}</p>

            <div className="priceRow">
              <strong>{formatPrice(dessert.price)}</strong>
              <span>{dessert.available ? "Можно заказать" : "Временно недоступно"}</span>
              {itemTotal ? <em>Итого: {formatPrice(itemTotal)}</em> : null}
            </div>

            <div className="orderControls">
              <QuantityControl value={quantity} onDecrease={() => setQuantity((current) => Math.max(1, current - 1))} onIncrease={() => setQuantity((current) => current + 1)} />
            </div>

            <div className="whatsappActions">
              <a className="orderButton" href={buildWhatsAppLink("order", dessert, quantity)} target="_blank" rel="noreferrer">
                Оформить заказ
              </a>
              <button className="secondaryButton" type="button" onClick={addDessertToCart}>
                Добавить в общий заказ
              </button>
              <a className="questionButton" href={buildWhatsAppLink("question", dessert, quantity)} target="_blank" rel="noreferrer">
                Задать вопрос в WhatsApp
              </a>
            </div>
            {notice ? <p className="notice">{notice}</p> : null}
          </div>
        </div>
      </section>
    </main>
  );
}
