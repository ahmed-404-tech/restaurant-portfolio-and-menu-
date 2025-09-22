import React from "react";
import { useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import MealCart from "../components/MealCart";

const meals = {
  pizza: [
    {
      id: 1,
      name: "Margherita Pizza",
      desc: "Classic cheese and tomato pizza",
      img: "/categories/pizza.png",
      price: 22,
      people: 2,
      time: "20 - 30",
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      desc: "Cheese pizza topped with pepperoni",
      img: "/categories/pizza-2.png",
      price: 30,
      people: 3,
      time: "20 - 45",
    },
  ],
  burger: [
    {
      id: 1,
      name: "Cheeseburger",
      desc: "Beef patty with cheese and vegetables",
      img: "/categories/burger.png",
      price: 13,
      people: 1,
      time: "20 - 25",
    },
    {
      id: 2,
      name: "Chicken Burger",
      desc: "Grilled chicken patty with fresh veggies",
      img: "/categories/burger-2.png",
      price: 10,
      people: 1,
      time: "20 - 25",
    },
  ],
  pasta: [
    {
      id: 1,
      name: "Spaghetti Carbonara",
      desc: "Classic Italian pasta with creamy sauce",
      img: "/categories/pasta-2.png",
      price: 25,
      people: 2,
      time: "20 - 25",
    },
    {
      id: 2,
      name: "Penne Arrabbiata",
      desc: "Spicy pasta with tomato sauce",
      img: "/categories/pasta.png",
      price: 20,
      people: 2,
      time: "23 - 25",
    },
    {
      id: 2,
      name: "Penne Arrabbiata",
      desc: "Spicy pasta with tomato sauce",
      img: "/categories/pasta.png",
      price: 20,
      people: 2,
      time: "23 - 25",
    },
    {
      id: 2,
      name: "Penne Arrabbiata",
      desc: "Spicy pasta with tomato sauce",
      img: "/categories/pasta.png",
      price: 20,
      people: 2,
      time: "23 - 25",
    },
    {
      id: 2,
      name: "Penne Arrabbiata",
      desc: "Spicy pasta with tomato sauce",
      img: "/categories/pasta.png",
      price: 20,
      people: 2,
      time: "23 - 25",
    },
  ],
};

function Menu() {
  const { slug } = useParams();
  const categoryMeals = meals[slug] || [];

  return (
    <div className="p-4 flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link to={"/categories"}>
          <ChevronLeft size={40} color="#4C4C4C" />
        </Link>
        <h1 className="text-4xl font-bold text-text">
          {slug.charAt(0).toUpperCase() + slug.slice(1)} Menu
        </h1>
      </div>

      <div className="flex flex-col w-full gap-4 md:flex-row flex-wrap">
        {categoryMeals.length > 0 ? (
          categoryMeals.map((meal) => (
            <MealCart
              img={meal.img}
              title={meal.name}
              desc={meal.desc}
              price={meal.price}
              time={meal.time}
              people={meal.people}
            />
          ))
        ) : (
          <div className="flex flex-col w-full items-center justify-center h-[80vh]">
            <p className="text-2xl text-text">No meals found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
