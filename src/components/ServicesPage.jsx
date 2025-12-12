import React from "react";
import "../pages/Services.css";

const services = [
  {
    title: "Personal Training",
    description: "Get one-on-one sessions with certified trainers to achieve your fitness goals.",
    icon: "💪"
  },
  {
    title: "Yoga & Meditation",
    description: "Relax and strengthen your body with guided yoga and meditation sessions.",
    icon: "🧘"
  },
  {
    title: "Nutrition Plans",
    description: "Customized meal plans to support your fitness and health goals.",
    icon: "🥗"
  },
  {
    title: "Cardio Workouts",
    description: "High-intensity cardio sessions to improve stamina and burn calories.",
    icon: "🏃"
  },
  {
    title: "Strength Training",
    description: "Build muscle and strength with expert-designed workout routines.",
    icon: "🏋️"
  },
  {
    title: "Wellness Programs",
    description: "Holistic programs focusing on mental and physical wellbeing.",
    icon: "🌿"
  }
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <h1>Our Fitness Services</h1>
      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <button>Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
}
