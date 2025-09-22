import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";

function Contact() {
  return (
    <div className="py-10 px-4 md:p-10 md:pt-24 flex flex-col items-center">
      <h1
        data-aos="fade-down"
        className="text-[#FFFFFF] drop-shadow-md min-h-12 w-[100%] md:w-[88%] self-center text-lg md:text-2xl font-bold text-center bg-primary flex justify-center items-center"
      >
        Contact Us
      </h1>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.9495911037316!2d42.955055699999996!3d36.8676254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40088d4a03c9be71%3A0xf200f4418bdfa1a7!2sMedia%20Saray%20Restaurant%20%26%20Cafe!5e0!3m2!1sen!2siq!4v1742257200054!5m2!1sen!2siq"
        style={{ border: 0 }}
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        className="mt-10 rounded-md w-96 h-72"
      ></iframe>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between w-full px-8 md:px-20 mt-10">
        <div className="flex flex-col gap-4 md:gap-16 items-center md:items-start">
          <p className="flex flex-col md:flex-row gap-2 items-center">
            <MapPin
              size={40}
              color="#CDA45E"
              className="bg-bg drop-shadow-md rounded-full p-2"
            />
            <span className="text-lg text-center md:text-start">
              Zari Land Street, Infront of Duhok Mall
            </span>
          </p>
          <p className="flex flex-col md:flex-row gap-2 items-center">
            <Mail
              size={40}
              color="#CDA45E"
              className="bg-bg drop-shadow-md rounded-full p-2"
            />
            <span className="text-lg text-center md:text-start">info@mediasaray.com</span>
          </p>
          <p className="flex flex-col md:flex-row gap-2 items-center">
            <Phone
              size={40}
              color="#CDA45E"
              className="bg-bg drop-shadow-md rounded-full p-2"
            />
            <span className="text-lg text-center md:text-start">+9647501969009</span>
          </p>
        </div>
        <form className="flex md:flex-wrap flex-col justify-between gap-y-6 md:flex-row mt-4 md:mt-0">
            <input type="text" placeholder="Your Name" className="w-full md:w-[48%] border border-accent outline-none text-lg py-2 px-4 rounded-md"/>
            <input type="text" placeholder="Your Email" className="w-full md:w-[48%] border border-accent outline-none text-lg py-2 px-4 rounded-md"/>
            <input type="text" placeholder="Subject" className="w-full md:w-[48%] border border-accent outline-none text-lg py-2 px-4 rounded-md"/>
            <textarea name="message" id="message" placeholder="Message" className="w-full border border-accent outline-none text-lg py-2 px-4 rounded-md resize-none h-32"></textarea>
            <button className="bg-primary text-[#FFFFFF] w-full py-3 rounded-md hover:scale-105 duration-300 text-lg" >Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
