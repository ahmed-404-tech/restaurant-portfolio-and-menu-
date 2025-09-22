import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const images = [
  "/gallery/gallery-1.jpg",
  "/gallery/gallery-2.jpg",
  "/gallery/gallery-3.jpg",
  "/gallery/gallery-4.jpg",
  "/gallery/gallery-5.jpg",
  // "/gallery/gallery-6.jpg",
  "/gallery/gallery-7.jpg",
  "/gallery/gallery-8.jpg",
  "/gallery/gallery-9.jpg",
];

function Gallery() {
  return (
    <div className="h-screen p-10 md:pt-24 flex flex-col items-center">
      <h1
        data-aos="fade-down"
        className="text-[#FFFFFF] drop-shadow-md min-h-12 w-[100%] md:w-[88%] self-center text-sm md:text-2xl font-bold text-center bg-primary flex justify-center items-center"
      >
        Some photos from Our Restaurant & Coffe Shop
      </h1>

      <div className="flex justify-center w-full flex-wrap mt-8 gap-3">
        {images.map((img, index) => (
          <img
          data-aos="fade-up"
            src={img}
            className="w-full md:w-[300px] object-cover h-72 rounded-md cursor-pointer drop-shadow-md hover:scale-105 duration-300"
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
