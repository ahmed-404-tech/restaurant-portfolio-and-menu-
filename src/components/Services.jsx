import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    img: "/services/birthday.svg",
    title: "Birthday Parties",
    description:
      "We start planning about your party early because delaying the planning process will lead to delay in arrangements and eventually to incomplete preparations.",
    features: [
      "Decorate the background",
      "Prepare food and birthday cake with drinks",
      "Capture every moment with pictures and videos",
    ],
    price: 189,
  },
  {
    img: "/services/meeting.svg",
    title: "Private Meetings",
    description:
      "We will set up the room to your specification and help you plan your event with special dishes or just have your guests order from the menu.",
    features: [
      "Organizing Seats",
      "Preparing drinks and glasses",
      "Serve guests by pouring water in their glasses and if they ordered something",
    ],
    price: 290,
  },
  {
    img: "/services/party.svg",
    title: "Custom Parties",
    description:
      "Choose us and we will make your special day a special memory in the mind of whoever attended.",
    features: [
      "Decorating the background.",
      "Serving guests all the time during the event.",
      "Capture all the moments with special pictures and videos.",
    ],
    price: 99,
  },
];

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease",
      once: true,
    });
  }, []);

  return (
    <div
      id="services"
      className="w-full h-[94vh] flex flex-col gap-20 p-10 pt-24"
    >
      <h1
        data-aos="fade-down"
        className="text-[#FFFFFF] drop-shadow-md min-h-12 w-[100%] md:w-[88%] self-center text-lg md:text-2xl font-bold text-center bg-primary flex justify-center items-center"
      >
        Organize Your Events in our Restaurant
      </h1>
      {services.map((service, index) => (
        <div key={index} data-aos="fade-right">
          <div
            className={`self-start ${
              index % 2 !== 0 ? "even:rtl" : ""
            } flex items-center justify-evenly flex-col md:flex-row w-full `}
            style={index % 2 !== 0 ? { direction: "rtl" } : {}}
          >
            <img src={service.img} alt="" className="w-80 md:w-[500px] mb-6" />
            <div className="flex flex-col gap-2 items-center md:items-start">
              <h2 className="text-xl md:text-2xl font-bold text-text">
                {service.title}
              </h2>
              <p className="text-md md:text-xl font-bold text-text-200 text-center md:text-start md:max-w-[600px]">
                {service.description}
              </p>

              {service.features.map((e, index) => (
                <ul
                  key={index}
                  className="flex flex-col items-center md:items-start text-primary gap-2"
                >
                  <li className="text-center md:text-start">{e}</li>
                </ul>
              ))}
              <h2 className="text-lg md:text-3xl text-primary-200 font-bold self-end">
                ${service.price}
              </h2>
              <button className="bg-primary w-full h-10 rounded-md drop-shadow-md text-[#FFFFFF] mt-2 hover:scale-110 duration-300">
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Services;
