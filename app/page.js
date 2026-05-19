"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, desserts, whatsappNumber } from "./data";
import { formatPrice, getCategoryName } from "./helpers";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDesserts = useMemo(() => {
    if (activeCategory === "all") {
      return desserts;
    }

    return desserts.filter((dessert) => dessert.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="pageShell catalogPage">
      <section className="intro catalogIntro" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Домашние десерты в Грозном</p>
          <h1 id="page-title">Aiza Desserts</h1>
          <p className="introText">
            Светлая витрина маминых десертов: выбирайте торт, моти или набор, открывайте карточку и спокойно оформляйте заказ в WhatsApp.
          </p>
        </div>
        <a className="quickContact" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
          WhatsApp: +7 928 017-88-22
        </a>
      </section>

      <section className="catalogSection" aria-label="Каталог десертов">
        <nav className="categoryRail" aria-label="Категории десертов">
          {categories.map((category) => (
            <button
              className={category.id === activeCategory ? "categoryButton active" : "categoryButton"}
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </nav>

        <div className="catalogHeader">
          <div>
            <p className="eyebrow">Каталог</p>
            <h2>{activeCategory === "all" ? "Все десерты" : getCategoryName(activeCategory)}</h2>
          </div>
          <span>{filteredDesserts.length} позиций</span>
        </div>

        <div className="dessertGrid">
          {filteredDesserts.map((dessert) => (
            <Link className="dessertCard" key={dessert.id} href={`/desserts/${dessert.id}`}>
              <div className="cardPhoto">
                {dessert.photos[0] ? <img src={dessert.photos[0]} alt={dessert.name} /> : <span>Фото скоро появится</span>}
              </div>
              <div className="cardBody">
                <small>{getCategoryName(dessert.category)}</small>
                <strong>{dessert.name}</strong>
                <p>{dessert.description}</p>
                <div className="cardFooter">
                  <span>{formatPrice(dessert.price)}</span>
                  <em>Подробнее</em>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
