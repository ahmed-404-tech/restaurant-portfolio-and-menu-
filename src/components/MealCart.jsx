import React from "react";
import { Clock, Users } from "lucide-react";

function MealCart({ img, title, desc, price, time, people }) {
  return (
    <div className="bg-bg-200 w-[100%] md:w-[350px] h-[460px] justify-evenly rounded-3xl flex flex-col items-center p-4 gap-2">
      <div className="w-64 rounded-full">
        <img
          className="w-full h-full object-cover"
          src={img}
          alt=""
        />
      </div>

      <div className="flex flex-col items-start w-full px-4 py-2 gap-2">
        <div className="w-full flex justify-between items-center">
          <h2 className="text-2xl md:text-xl font-bold text-text">{title}</h2>
          <h1 className="text-4xl md:text-3xl text-text">
            <span className="text-primary">$</span>{price}
          </h1>
        </div>
        <p className="text-xl md:text-lg text-text-200">{desc}</p>
        <div className="flex justify-between items-center gap-8 mt-2">
          <p className="flex gap-2 items-center text-xl text-text">
            <Clock size={28} color="#CDA45E"/>
            {time}M
          </p>
          <p className="flex gap-2 items-center text-xl text-text">
            <Users size={28} color="#CDA45E"/>
            {people}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MealCart;
