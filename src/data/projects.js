import CarRentalImage from "../assets/images/car-rental.png";
import IzaMariz from "../assets/images/iza-mariz.png";

export const projects = [
  {
    id: 1,
    title: "Car Selling Website",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    github: "#",
    live: "#",
    description:
      "Laravel + React application for buying and selling vehicles with authentication, search, and vehicle management.",
  },

  {
    id: 2,
    title: "Car Rental Website",
    category: "Full Stack",
    image: CarRentalImage,
    github: "https://github.com/dareren19/car-rental-website",
    live: "#",
    description:
      "A full-featured Car Rental Booking System built with Laravel 12, Laravel Breeze, and Tailwind CSS. This system allows users to book cars and admins to manage bookings, cars, and users through a secure admin panel.",
  },

  {
    id: 3,
    title: "Iza Mariz-Shop",
    category: "E-commerce",
    image: IzaMariz,
    github: "https://github.com/dareren19/izamariz-shop",
    live: "#",
    description:
      "A modern, Demo e-commerce website built with Laravel 12, featuring product browsing, shopping cart management, and seamless checkout integration with HitPay[DEMO] payment processing.",
  },

  {
    id: 4,
    title: "E-Commerce API",
    category: "Backend",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    github: "#",
    live: "#",
    description:
      "REST API using Laravel with authentication, CRUD operations, and role-based authorization.",
  },
];
