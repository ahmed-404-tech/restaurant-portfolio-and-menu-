import React from "react";
import CategoryCard from "../components/CategoryCard";
import { Link } from "react-router-dom";

const categories = [
  { img: "pizza", title: "Pizza", desc: "Cheesy and delicious.", slug: "pizza" },
  { img: "burger", title: "Burger", desc: "Juicy and flavorful.", slug: "burger" },
  { img: "pasta", title: "Pasta", desc: "Rich and creamy.", slug: "pasta" },
  { img: "sushi", title: "Sushi", desc: "Fresh and tasty.", slug: "sushi" },
  { img: "soup", title: "Soup", desc: "Warm and comforting.", slug: "soup" },
  { img: "salad", title: "Salad", desc: "Fresh and healthy.", slug: "salad" },
  { img: "hummus", title: "Cold Appetizer", desc: "Cool and creamy.", slug: "cold-appetizer" },
  { img: "potato", title: "Hot Appetizer", desc: "Crispy and hot.", slug: "hot-appetizer" },
  { img: "mandi", title: "Eastern Meal", desc: "Spiced and tender.", slug: "eastern-meal" },
  { img: "fish", title: "Fish", desc: "Fresh and zesty.", slug: "fish" },
];

function Categories() {
  return (
    <div className="flex items-start justify-start flex-col bg-bg-100">
      <div className="mb-2 p-8 flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-text">Select Category</h2>
        <p className="text-xl text-text-200">What do you like to eat?</p>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-8 w-full h-full pl-2 last:pr-2">
        {categories.map((category, index) => (
          <Link key={index} to={`/menu/${category.slug}`}>
          <CategoryCard
            title={category.title}
            img={category.img}
            desc={category.desc}
            slug={category.slug}
          />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
