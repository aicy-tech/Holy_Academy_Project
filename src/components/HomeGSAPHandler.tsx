"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HomeGSAPHandler() {
  useEffect(() => {
    // Simple checks to guarantee execution strictly on client
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Fade up entrance animation for hero elements
    gsap.fromTo(
      ".hero-anim-element",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" }
    );

    // Scroll trigger reveals on Program Cards
    gsap.fromTo(
      ".premium-shadow-hover",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#programs-grid",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );

    // Scroll trigger reveals on Testimonial Cards
    gsap.fromTo(
      "#testimonials-grid div",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#testimonials-grid",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);

  return null; // Invisible structural helper component
}
