import { notFound } from "next/navigation";
import { desserts } from "../../data";
import DessertPageClient from "./DessertPageClient";

export function generateStaticParams() {
  return desserts.map((dessert) => ({
    id: dessert.id
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const dessert = desserts.find((item) => item.id === id);

  if (!dessert) {
    return {
      title: "Десерт не найден"
    };
  }

  return {
    title: `${dessert.name} | Aiza Desserts`,
    description: dessert.description
  };
}

export default async function DessertPage({ params }) {
  const { id } = await params;
  const dessert = desserts.find((item) => item.id === id);

  if (!dessert) {
    notFound();
  }

  return <DessertPageClient dessert={dessert} />;
}
